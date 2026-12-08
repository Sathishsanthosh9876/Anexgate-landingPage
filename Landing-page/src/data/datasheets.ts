export interface DatasheetEntry {
  id: string;
  modelName: string;
  seriesLabel: string;
  fileName: string;
  productSlugs: string[];
}

export const DATASHEETS: DatasheetEntry[] = [
  {
    id: 'ag25',
    modelName: 'AG25',
    seriesLabel: 'Unified Security Gateway · Desktop / Branch',
    fileName: 'AnexGATE - AG25 Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag25-plus',
    modelName: 'AG25 Plus',
    seriesLabel: 'Unified Security Gateway · Desktop / Branch',
    fileName: 'AnexGATE - AG25 Plus Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag50',
    modelName: 'AG50',
    seriesLabel: 'Unified Security Gateway · Branch UTM',
    fileName: 'AnexGATE - AG50 Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag50-plus',
    modelName: 'AG50 Plus',
    seriesLabel: 'Unified Security Gateway · Branch UTM',
    fileName: 'AnexGATE - AG50 Plus Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag100',
    modelName: 'AG100',
    seriesLabel: 'Unified Security Gateway · Mid-Office',
    fileName: 'AnexGATE - AG100 Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag100-plus',
    modelName: 'AG100 Plus',
    seriesLabel: 'Unified Security Gateway · Mid-Office',
    fileName: 'AnexGATE - AG100 Plus Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag200',
    modelName: 'AG200',
    seriesLabel: 'Unified Security Gateway · Enterprise Campus',
    fileName: 'AnexGATE - AG200 Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag200-plus',
    modelName: 'AG200 Plus',
    seriesLabel: 'Unified Security Gateway · Enterprise Campus',
    fileName: 'AnexGATE - AG200 Plus Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag200-plus-pro',
    modelName: 'AG200 Plus Pro',
    seriesLabel: 'Unified Security Gateway · Enterprise Campus',
    fileName: 'AnexGATE - AG200 Plus Pro Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag500',
    modelName: 'AG500',
    seriesLabel: 'Unified Security Gateway · 1U Rackmount',
    fileName: 'AnexGATE - AG500 Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag500-plus',
    modelName: 'AG500 Plus',
    seriesLabel: 'Unified Security Gateway · 1U Rackmount',
    fileName: 'AnexGATE - AG500 Plus Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag500-plus-pro',
    modelName: 'AG500 Plus Pro',
    seriesLabel: 'Unified Security Gateway · 1U High-Speed SFP+',
    fileName: 'AnexGATE - AG500 Plus Pro Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag750',
    modelName: 'AG750',
    seriesLabel: 'Unified Security Gateway · High-Throughput Core',
    fileName: 'AnexGATE - AG750 Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag750-plus',
    modelName: 'AG750 Plus',
    seriesLabel: 'Unified Security Gateway · High-Throughput Core',
    fileName: 'AnexGATE - AG750 Plus Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag1000',
    modelName: 'AG1000',
    seriesLabel: 'Unified Security Gateway · Data Center Perimeter',
    fileName: 'AnexGATE - AG1000 Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag1000-plus',
    modelName: 'AG1000 Plus',
    seriesLabel: 'Unified Security Gateway · Data Center Perimeter',
    fileName: 'AnexGATE - AG1000 Plus Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag2000',
    modelName: 'AG2000',
    seriesLabel: 'Unified Security Gateway · Core Enterprise',
    fileName: 'AnexGATE - AG2000 Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag5000',
    modelName: 'AG5000',
    seriesLabel: 'Unified Security Gateway · Carrier & Flagship',
    fileName: 'AnexGATE - AG5000 Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'ag5000-plus',
    modelName: 'AG5000 Plus',
    seriesLabel: 'Unified Security Gateway · Carrier & Flagship',
    fileName: 'AnexGATE - AG5000 Plus Datasheet.pdf',
    productSlugs: ['usg'],
  },
  {
    id: 'awp',
    modelName: 'AWP',
    seriesLabel: 'Unified Security Gateway · Wireless & SD-WAN Edge',
    fileName: 'AnexGATE - AWP Datasheet.pdf',
    productSlugs: ['usg', 'ace-sdwan'],
  },
];

export function getDatasheetUrl(fileName: string): string {
  return `/Datasheet/${encodeURIComponent(fileName)}`;
}

export function getDatasheetsForProduct(slug: string): DatasheetEntry[] {
  return DATASHEETS.filter((d) => d.productSlugs.includes(slug));
}

export function findDatasheetByFileName(fileName: string): DatasheetEntry | undefined {
  return DATASHEETS.find((d) => d.fileName === fileName);
}

export function triggerBrowserDownload(fileName: string): void {
  if (typeof document === 'undefined') return;
  const link = document.createElement('a');
  link.href = getDatasheetUrl(fileName);
  link.download = fileName;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
