import { execFile } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export interface PrinterInfo {
  name: string;
  isDefault: boolean;
  supportsColor: boolean;
  canDuplex: boolean;
  maximumCopies: number;
  isValid: boolean;
  isVirtual: boolean;
  paperSizes: string[];
  resolutions: string[];
}

export interface PrintJobRequest {
  printerName: string;
  imageDataUrl: string;
  title?: string;
  copies?: number;
  landscape?: boolean;
  paperSize?: string;
  color?: boolean;
  duplex?: 'Simplex' | 'Vertical' | 'Horizontal';
  fitToPage?: boolean;
  marginMm?: number;
}

export interface PrintJobResult {
  queued: boolean;
  printerName: string;
  copies: number;
  paperSize: string;
  landscape: boolean;
  documentName: string;
}

const VIRTUAL_PRINTER_RE = /(microsoft print to pdf|onenote|xps document writer|fax|pdf24|foxit|cute\s*pdf|adobe pdf)/i;
const MAX_PRINT_IMAGE_BYTES = 10 * 1024 * 1024;
const VALID_DUPLEX = new Set(['Simplex', 'Vertical', 'Horizontal']);

const PS_LIST_PRINTERS = `
Add-Type -AssemblyName System.Drawing
$pd = New-Object System.Drawing.Printing.PrintDocument
$defaultName = $pd.PrinterSettings.PrinterName
$list = @()
foreach ($name in [System.Drawing.Printing.PrinterSettings]::InstalledPrinters) {
  $ps = New-Object System.Drawing.Printing.PrintSettings
  $ps.PrinterName = $name
  $sizes = @($ps.PaperSizes | ForEach-Object { $_.PaperName } | Where-Object { $_ } | Select-Object -Unique -First 24)
  $res = @($ps.PrinterResolutions | ForEach-Object { $_.Kind.ToString() } | Where-Object { $_ } | Select-Object -Unique)
  $list += [PSCustomObject]@{
    name = $name
    isDefault = ($name -eq $defaultName)
    supportsColor = [bool]$ps.SupportsColor
    canDuplex = [bool]$ps.CanDuplex
    maximumCopies = [int]$ps.MaximumCopies
    isValid = [bool]$ps.IsValid
    paperSizes = $sizes
    resolutions = $res
  }
}
@($list) | ConvertTo-Json -Depth 4 -Compress
`.trim();

const PS_SPOOL_PRINT = `
Add-Type -AssemblyName System.Drawing
$pd = New-Object System.Drawing.Printing.PrintDocument
$pd.DocumentName = if ($env:ANEX_DOC_NAME) { $env:ANEX_DOC_NAME } else { 'AnexDRAW Diagram' }
$pd.PrinterSettings.PrinterName = $env:ANEX_PRINTER_NAME
if (-not $pd.PrinterSettings.IsValid) {
  throw "Selected printer is invalid or unavailable: $($env:ANEX_PRINTER_NAME)"
}
$copies = 1
if ([int]::TryParse($env:ANEX_COPIES, [ref]$copies)) {
  $pd.PrinterSettings.Copies = [int16]([Math]::Max(1, [Math]::Min(50, $copies)))
}
$pd.DefaultPageSettings.Landscape = ($env:ANEX_LANDSCAPE -eq '1')
$pd.DefaultPageSettings.Color = ($env:ANEX_COLOR -eq '1')
if ($env:ANEX_DUPLEX -and $pd.PrinterSettings.CanDuplex) {
  $pd.PrinterSettings.Duplex = [System.Drawing.Printing.Duplex]::$($env:ANEX_DUPLEX)
}
if ($env:ANEX_PAPER_SIZE) {
  foreach ($ps in $pd.PrinterSettings.PaperSizes) {
    if ($ps.PaperName -eq $env:ANEX_PAPER_SIZE) {
      $pd.DefaultPageSettings.PaperSize = $ps
      break
    }
  }
}
$marginHundredths = 47
if ([int]::TryParse($env:ANEX_MARGIN_HUNDREDTHS, [ref]$marginHundredths)) {
  $marginHundredths = [Math]::Max(0, [Math]::Min(150, $marginHundredths))
}
$pd.DefaultPageSettings.Margins = New-Object System.Drawing.Printing.Margins($marginHundredths, $marginHundredths, $marginHundredths, $marginHundredths)
$img = [System.Drawing.Image]::FromFile($env:ANEX_IMAGE_PATH)
$fit = ($env:ANEX_FIT -ne '0')
try {
  $handler = [System.Drawing.Printing.PrintPageEventHandler]{
    param($sender, $e)
    $bounds = $e.MarginBounds
    $e.Graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $e.Graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    if ($fit -or $img.Width -gt $bounds.Width -or $img.Height -gt $bounds.Height) {
      $ratio = [Math]::Min($bounds.Width / $img.Width, $bounds.Height / $img.Height)
      $w = [int]([Math]::Max(1, $img.Width * $ratio))
      $h = [int]([Math]::Max(1, $img.Height * $ratio))
    } else {
      $w = $img.Width
      $h = $img.Height
    }
    $x = $bounds.Left + [int](($bounds.Width - $w) / 2)
    $y = $bounds.Top + [int](($bounds.Height - $h) / 2)
    $e.Graphics.DrawImage($img, $x, $y, $w, $h)
    $e.HasMorePages = $false
  }
  $pd.add_PrintPage($handler)
  $pd.Print()
} finally {
  $img.Dispose()
  $pd.Dispose()
}
`.trim();

function encodePowershellScript(script: string): string {
  return Buffer.from(script, 'utf16le').toString('base64');
}

export async function listSystemPrinters(): Promise<PrinterInfo[]> {
  if (process.platform !== 'win32') {
    return [];
  }
  const { stdout } = await execFileAsync(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-EncodedCommand', encodePowershellScript(PS_LIST_PRINTERS)],
    { timeout: 15000, maxBuffer: 2 * 1024 * 1024 }
  );
  const trimmed = String(stdout || '').trim();
  if (!trimmed) {
    return [];
  }
  const rawParsed = JSON.parse(trimmed) as Array<Partial<PrinterInfo>> | Partial<PrinterInfo>;
  const items = Array.isArray(rawParsed) ? rawParsed : [rawParsed];
  return items
    .filter((item): item is Partial<PrinterInfo> & { name: string } => typeof item?.name === 'string' && item.name.length > 0)
    .map((item) => ({
      name: item.name,
      isDefault: Boolean(item.isDefault),
      supportsColor: Boolean(item.supportsColor),
      canDuplex: Boolean(item.canDuplex),
      maximumCopies: typeof item.maximumCopies === 'number' && item.maximumCopies > 0 ? item.maximumCopies : 99,
      isValid: item.isValid !== false,
      isVirtual: VIRTUAL_PRINTER_RE.test(item.name),
      paperSizes: Array.isArray(item.paperSizes) && item.paperSizes.length > 0 ? item.paperSizes : ['A4', 'Letter'],
      resolutions: Array.isArray(item.resolutions) && item.resolutions.length > 0 ? item.resolutions : ['Medium', 'High'],
    }))
    .sort((a, b) => Number(b.isDefault) - Number(a.isDefault) || a.name.localeCompare(b.name));
}

export function validatePrintJobPayload(body: Partial<PrintJobRequest>): string | null {
  if (typeof body.printerName !== 'string' || body.printerName.trim().length === 0) {
    return 'printerName is required';
  }
  if (typeof body.imageDataUrl !== 'string' || !body.imageDataUrl.startsWith('data:image/png;base64,')) {
    return 'imageDataUrl must be a base64 PNG data URL';
  }
  const b64 = body.imageDataUrl.slice('data:image/png;base64,'.length);
  if (!b64 || Buffer.byteLength(b64, 'base64') > MAX_PRINT_IMAGE_BYTES) {
    return 'Rendered diagram image is empty or exceeds 10MB limit';
  }
  if (body.copies !== undefined && (!Number.isInteger(body.copies) || body.copies < 1 || body.copies > 50)) {
    return 'copies must be an integer between 1 and 50';
  }
  if (body.duplex !== undefined && !VALID_DUPLEX.has(body.duplex)) {
    return 'duplex must be Simplex, Vertical, or Horizontal';
  }
  return null;
}

export async function printToSystemPrinter(req: PrintJobRequest): Promise<PrintJobResult> {
  if (process.platform !== 'win32') {
    throw new Error('Direct spool printing is only supported on Windows');
  }

  const printers = await listSystemPrinters();
  const matched = printers.find((p) => p.name === req.printerName);
  if (!matched) {
    throw new Error(`Printer not found: ${req.printerName}`);
  }

  const b64 = req.imageDataUrl.slice('data:image/png;base64,'.length);
  const pngBuffer = Buffer.from(b64, 'base64');
  const tmpFile = path.join(os.tmpdir(), `anexdraw-print-${crypto.randomBytes(6).toString('hex')}.png`);
  const copies = Math.max(1, Math.min(50, Math.round(req.copies || 1)));
  const landscape = req.landscape !== false;
  const paperSize = (req.paperSize || matched.paperSizes[0] || 'A4').trim();
  const docName = ((req.title || 'AnexDRAW Diagram').trim().slice(0, 80)) || 'AnexDRAW Diagram';
  const duplex = req.duplex && VALID_DUPLEX.has(req.duplex) ? req.duplex : 'Simplex';
  const marginMm = typeof req.marginMm === 'number' && Number.isFinite(req.marginMm) ? Math.max(0, Math.min(40, req.marginMm)) : 12;
  const marginHundredths = Math.round((marginMm / 25.4) * 100);

  await fs.writeFile(tmpFile, pngBuffer);
  try {
    await execFileAsync(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-EncodedCommand', encodePowershellScript(PS_SPOOL_PRINT)],
      {
        timeout: 30000,
        env: {
          ...process.env,
          ANEX_PRINTER_NAME: matched.name,
          ANEX_IMAGE_PATH: tmpFile,
          ANEX_COPIES: String(copies),
          ANEX_LANDSCAPE: landscape ? '1' : '0',
          ANEX_COLOR: req.color !== false && matched.supportsColor ? '1' : '0',
          ANEX_DUPLEX: duplex,
          ANEX_PAPER_SIZE: paperSize,
          ANEX_FIT: req.fitToPage === false ? '0' : '1',
          ANEX_MARGIN_HUNDREDTHS: String(marginHundredths),
          ANEX_DOC_NAME: docName,
        },
      }
    );
  } finally {
    await fs.unlink(tmpFile).catch(() => {});
  }

  return {
    queued: true,
    printerName: matched.name,
    copies,
    paperSize,
    landscape,
    documentName: docName,
  };
}
