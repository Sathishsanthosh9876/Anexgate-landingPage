(function(global) {
	'use strict';

	var PrintManager = {
		ui: null,
		modalEl: null,
		printers: [],
		selectedPrinter: null,
		searchQuery: '',
		options: {
			copies: 1,
			landscape: true,
			paperSize: 'A4',
			color: true,
			duplex: 'Simplex',
			fitToPage: true,
			appearance: 'light'
		},
		offscreenHost: null,
		offscreenGraph: null
	};

	function escapeHtml(str) {
		return String(str || '').replace(/[&<>"']/g, function(ch) {
			return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
		});
	}

	function getOffscreenPrintGraph() {
		if (PrintManager.offscreenGraph) return PrintManager.offscreenGraph;
		if (!global.Graph || !global.mxCodec || !global.mxUtils) return null;
		var host = document.createElement('div');
		host.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1400px;height:950px;visibility:hidden;pointer-events:none;overflow:hidden;color-scheme:light;';
		document.body.appendChild(host);
		var pg = new global.Graph(host);
		pg.defaultPageBackgroundColor = '#FFFFFF';
		pg.shapeForegroundColor = '#0F172A';
		pg.shapeBackgroundColor = '#FFFFFF';
		pg.setEnabled(false);
		pg.setTooltips(false);
		PrintManager.offscreenHost = host;
		PrintManager.offscreenGraph = pg;
		return pg;
	}

	function isMediumOrDarkHex(hex) {
		if (!hex) return false;
		var m = String(hex).trim().match(/^#([0-9a-f]{6})$/i);
		if (!m) return false;
		var n = parseInt(m[1], 16);
		var r = (n >> 16) & 255;
		var g = (n >> 8) & 255;
		var b = n & 255;
		var luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
		return luminance < 140;
	}

	function convertColorForPaper(hex, role, keepLightText) {
		if (!hex) return hex;
		var low = String(hex).trim().toLowerCase();
		if (low === '#05070b' || low === '#090d16' || low === '#060a13') {
			return (role === 'font' || role === 'stroke') ? '#0F172A' : '#F8FAFC';
		}
		if (low === '#0f172a') {
			if (role === 'font') return keepLightText ? '#FFFFFF' : '#0F172A';
			if (role === 'stroke') return '#0F172A';
			return '#F8FAFC';
		}
		if (low === '#0f3a8a') {
			if (role === 'font') return keepLightText ? '#FFFFFF' : '#1E3A8A';
			if (role === 'stroke') return '#1D4ED8';
			return '#DBEAFE';
		}
		if (low === '#ffffff' || low === '#e2e8f0' || low === '#f1f5f9' || low === '#cbd5e1') {
			if (role === 'fill') return '#FFFFFF';
			if (role === 'stroke') return '#334155';
			return keepLightText ? '#FFFFFF' : '#0F172A';
		}
		if (low === '#00f0ff') {
			return '#0284C7';
		}
		return hex;
	}

	function buildSvgForPrint(graph, appearance, grayscale) {
		if (!graph) return null;
		var svgEl = null;

		if (appearance === 'light' && PrintManager.ui && PrintManager.ui.editor) {
			var pg = getOffscreenPrintGraph();
			if (pg) {
				var xmlNode = PrintManager.ui.editor.getGraphXml();
				var model = pg.getModel();
				model.beginUpdate();
				try {
					model.clear();
					var dec = new global.mxCodec(xmlNode.ownerDocument);
					dec.decode(xmlNode, model);
					var cells = model.cells || {};
					Object.keys(cells).forEach(function(id) {
						if (id === '0' || id === '1') return;
						var c = cells[id];
						if (!c) return;
						var st = pg.getCellStyle(c) || {};
						var fill = convertColorForPaper(st.fillColor, 'fill', false);
						var stroke = convertColorForPaper(st.strokeColor, 'stroke', false);
						var keepLightFont = model.isVertex(c) && fill && fill !== 'none' && isMediumOrDarkHex(fill);
						var font = convertColorForPaper(st.fontColor || (keepLightFont ? '#FFFFFF' : '#0F172A'), 'font', keepLightFont);
						if (model.isVertex(c)) {
							if (fill && st.fillColor) pg.setCellStyles('fillColor', fill, [c]);
							if (stroke && st.strokeColor) pg.setCellStyles('strokeColor', stroke, [c]);
							pg.setCellStyles('fontColor', font || '#0F172A', [c]);
						} else if (model.isEdge(c)) {
							pg.setCellStyles('strokeColor', stroke || '#0284C7', [c]);
							pg.setCellStyles('fontColor', font || '#0F172A', [c]);
							pg.setCellStyles('flowAnimation', '0', [c]);
							pg.setCellStyles('labelBackgroundColor', '#FFFFFF', [c]);
						}
					});
				} finally {
					model.endUpdate();
				}
				pg.view.validate();
				svgEl = pg.getSvg('#FFFFFF', 2, 24, true, null, true);
			}
		}

		if (!svgEl) {
			var bg = appearance === 'light' ? '#FFFFFF' : '#05070B';
			svgEl = graph.getSvg(bg, 2, 24, true, null, true);
		}

		if (appearance === 'dark') {
			var ns = 'http://www.w3.org/2000/svg';
			var defs = svgEl.querySelector('defs') || svgEl.insertBefore(document.createElementNS(ns, 'defs'), svgEl.firstChild);
			var pat = document.createElementNS(ns, 'pattern');
			pat.setAttribute('id', 'anex-print-grid');
			pat.setAttribute('width', '40');
			pat.setAttribute('height', '40');
			pat.setAttribute('patternUnits', 'userSpaceOnUse');
			var path = document.createElementNS(ns, 'path');
			path.setAttribute('d', 'M 40 0 L 0 0 0 40');
			path.setAttribute('fill', 'none');
			path.setAttribute('stroke', 'rgba(10,156,255,0.12)');
			path.setAttribute('stroke-width', '1');
			pat.appendChild(path);
			defs.appendChild(pat);

			var gridRect = document.createElementNS(ns, 'rect');
			gridRect.setAttribute('width', '100%');
			gridRect.setAttribute('height', '100%');
			gridRect.setAttribute('fill', 'url(#anex-print-grid)');
			var firstGroup = svgEl.querySelector('g') || null;
			svgEl.insertBefore(gridRect, firstGroup);
		}

		if (grayscale) {
			svgEl.style.filter = 'grayscale(100%) contrast(1.08)';
		}
		return svgEl;
	}

	function renderSvgToPngDataUrl(svgEl, appearance, grayscale) {
		return new Promise(function(resolve, reject) {
			var markup = new XMLSerializer().serializeToString(svgEl);
			var w = parseFloat(svgEl.getAttribute('width')) || 1400;
			var h = parseFloat(svgEl.getAttribute('height')) || 900;
			var maxDim = 3200;
			var scale = Math.min(1.5, maxDim / Math.max(w, h));
			var outW = Math.max(1, Math.round(w * scale));
			var outH = Math.max(1, Math.round(h * scale));

			var img = new Image();
			img.onload = function() {
				try {
					var canvas = document.createElement('canvas');
					canvas.width = outW;
					canvas.height = outH;
					var ctx = canvas.getContext('2d');
					ctx.fillStyle = appearance === 'light' ? '#FFFFFF' : '#05070B';
					ctx.fillRect(0, 0, outW, outH);
					if (grayscale) ctx.filter = 'grayscale(100%) contrast(1.08)';
					ctx.drawImage(img, 0, 0, outW, outH);
					resolve(canvas.toDataURL('image/png'));
				} catch (err) {
					reject(err);
				}
			};
			img.onerror = function() {
				reject(new Error('Failed to rasterize SVG diagram for print'));
			};
			img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup);
		});
	}

	function setPrintStatus(text, isError) {
		var el = document.getElementById('anex-print-status');
		if (!el) return;
		el.textContent = text || '';
		el.style.color = isError ? '#DC2626' : '#0284C7';
	}

	function refreshPreviewSheet() {
		var sheet = document.getElementById('anex-print-sheet');
		var meta = document.getElementById('anex-print-sheet-meta');
		if (!sheet || !PrintManager.ui || !PrintManager.ui.editor) return;

		var graph = PrintManager.ui.editor.graph;
		var isLight = PrintManager.options.appearance === 'light';
		var grayscale = !PrintManager.options.color;
		var isLandscape = PrintManager.options.landscape;

		sheet.style.aspectRatio = isLandscape ? '297 / 210' : '210 / 297';
		sheet.style.maxHeight = isLandscape ? '210px' : '255px';
		sheet.style.background = isLight ? '#FFFFFF' : '#05070B';

		try {
			var svgEl = buildSvgForPrint(graph, PrintManager.options.appearance, grayscale);
			if (svgEl) {
				svgEl.style.width = '100%';
				svgEl.style.height = '100%';
				svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');
				sheet.innerHTML = '';
				sheet.appendChild(svgEl);
			}
		} catch (e) {
			sheet.innerHTML = '<span style="color:#94A3B8;font-size:11px;">Preview unavailable</span>';
		}

		if (meta) {
			var pName = PrintManager.selectedPrinter ? PrintManager.selectedPrinter.name : 'Browser Default';
			meta.textContent = pName + ' • ' + PrintManager.options.paperSize + ' • ' + (isLandscape ? 'Landscape' : 'Portrait') + ' • ' + PrintManager.options.copies + ' copy';
		}
	}

	function renderPrintersList() {
		var listEl = document.getElementById('anex-printer-list');
		if (!listEl) return;
		var q = (PrintManager.searchQuery || '').toLowerCase().trim();
		var filtered = PrintManager.printers.filter(function(p) {
			if (!q) return true;
			return p.name.toLowerCase().indexOf(q) !== -1
				|| (p.paperSizes && p.paperSizes.join(' ').toLowerCase().indexOf(q) !== -1)
				|| (p.supportsColor ? 'color' : 'mono black white laser').indexOf(q) !== -1;
		});

		listEl.innerHTML = '';
		if (!filtered.length) {
			listEl.innerHTML = '<div style="padding:14px;text-align:center;color:#94A3B8;font-size:11.5px;">No matching printers found. Try clearing search or use Browser Print.</div>';
			return;
		}

		filtered.forEach(function(p) {
			var isSelected = PrintManager.selectedPrinter && PrintManager.selectedPrinter.name === p.name;
			var card = document.createElement('button');
			card.type = 'button';
			card.className = 'anex-printer-item' + (isSelected ? ' active' : '');
			var badges = [];
			if (p.isDefault) badges.push('<span class="anex-pbadge default">Default</span>');
			badges.push(p.supportsColor ? '<span class="anex-pbadge color">Color</span>' : '<span class="anex-pbadge">Mono</span>');
			if (p.canDuplex) badges.push('<span class="anex-pbadge">Duplex</span>');
			if (p.isVirtual) badges.push('<span class="anex-pbadge">Virtual</span>');

			card.innerHTML = [
				'<div class="anex-printer-name">' + escapeHtml(p.name) + '</div>',
				'<div class="anex-printer-meta">' + badges.join('') + '</div>',
				'<div class="anex-printer-papers">Paper: ' + escapeHtml((p.paperSizes || []).slice(0, 5).join(', ')) + '</div>'
			].join('');
			card.onclick = function() {
				selectPrinter(p);
			};
			listEl.appendChild(card);
		});
	}

	function selectPrinter(printer) {
		PrintManager.selectedPrinter = printer;
		if (!printer) return;

		var paperSelect = document.getElementById('anex-print-paper');
		if (paperSelect) {
			paperSelect.innerHTML = '';
			(printer.paperSizes || ['A4', 'Letter']).forEach(function(sz) {
				var opt = document.createElement('option');
				opt.value = sz;
				opt.textContent = sz;
				paperSelect.appendChild(opt);
			});
			var preferred = printer.paperSizes.indexOf('A4') !== -1 ? 'A4' : printer.paperSizes[0];
			paperSelect.value = preferred;
			PrintManager.options.paperSize = preferred;
		}

		var colorSelect = document.getElementById('anex-print-color');
		if (colorSelect) {
			colorSelect.value = printer.supportsColor ? 'color' : 'mono';
			colorSelect.disabled = !printer.supportsColor;
			PrintManager.options.color = Boolean(printer.supportsColor);
		}

		var duplexSelect = document.getElementById('anex-print-duplex');
		if (duplexSelect) {
			duplexSelect.disabled = !printer.canDuplex;
			if (!printer.canDuplex) {
				duplexSelect.value = 'Simplex';
				PrintManager.options.duplex = 'Simplex';
			}
		}

		var copiesInput = document.getElementById('anex-print-copies');
		if (copiesInput) {
			copiesInput.max = String(Math.min(50, printer.maximumCopies || 50));
		}

		renderPrintersList();
		refreshPreviewSheet();
	}

	function fetchPrinters() {
		setPrintStatus('Scanning installed & network printers...', false);
		fetch('/api/printers')
			.then(function(r) { return r.json(); })
			.then(function(data) {
				var list = (data && data.printers) || [];
				PrintManager.printers = list;
				if (list.length > 0) {
					var def = list.find(function(p) { return p.isDefault; }) || list[0];
					selectPrinter(def);
					setPrintStatus('Found ' + list.length + ' printer(s). Ready to print.', false);
				} else {
					renderPrintersList();
					setPrintStatus('No direct OS printers reported; Browser Print Dialog is available.', false);
				}
			})
			.catch(function() {
				setPrintStatus('Could not scan system printers; use Browser Print Dialog.', true);
			});
	}

	function sendToDirectPrinter() {
		if (!PrintManager.selectedPrinter) {
			setPrintStatus('Please select a printer first (or click Browser Print).', true);
			return;
		}
		var graph = PrintManager.ui && PrintManager.ui.editor && PrintManager.ui.editor.graph;
		if (!graph) return;
		var hasCells = graph.getChildCells(graph.getDefaultParent(), true, true).length > 0;
		if (!hasCells) {
			setPrintStatus('Canvas is empty. Load a template or add shapes before printing.', true);
			return;
		}

		var btn = document.getElementById('anex-print-direct-btn');
		if (btn) btn.disabled = true;
		setPrintStatus('Rendering & spooling to ' + PrintManager.selectedPrinter.name + '...', false);

		var svgEl = buildSvgForPrint(graph, PrintManager.options.appearance, !PrintManager.options.color);
		renderSvgToPngDataUrl(svgEl, PrintManager.options.appearance, !PrintManager.options.color)
			.then(function(dataUrl) {
				var title = (PrintManager.ui.getBaseFilename ? PrintManager.ui.getBaseFilename(false) : 'AnexDRAW Diagram') || 'AnexDRAW Diagram';
				return fetch('/api/printers/print', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({
						printerName: PrintManager.selectedPrinter.name,
						imageDataUrl: dataUrl,
						title: title,
						copies: PrintManager.options.copies,
						landscape: PrintManager.options.landscape,
						paperSize: PrintManager.options.paperSize,
						color: PrintManager.options.color,
						duplex: PrintManager.options.duplex,
						fitToPage: PrintManager.options.fitToPage
					})
				}).then(function(res) {
					return res.json().then(function(body) {
						if (!res.ok) throw new Error(body.message || 'Print failed');
						return body;
					});
				});
			})
			.then(function(result) {
				setPrintStatus('Sent to printer: ' + result.printerName + ' (' + result.copies + ' copy, ' + result.paperSize + ')', false);
				if (PrintManager.ui && PrintManager.ui.__anexStudioMounted) {
					PrintManager.ui.__anexStudioMounted.showToast('Printed to ' + result.printerName);
				}
			})
			.catch(function(err) {
				setPrintStatus(err && err.message ? err.message : 'Failed to send print job', true);
			})
			.finally(function() {
				if (btn) btn.disabled = false;
			});
	}

	function triggerBrowserPrintDialog() {
		var graph = PrintManager.ui && PrintManager.ui.editor && PrintManager.ui.editor.graph;
		if (!graph) return;
		var svgEl = buildSvgForPrint(graph, PrintManager.options.appearance, !PrintManager.options.color);
		if (!svgEl) return;

		svgEl.style.width = '100%';
		svgEl.style.height = 'auto';
		svgEl.style.maxHeight = '95vh';
		var markup = new XMLSerializer().serializeToString(svgEl);

		var frame = document.getElementById('anex-print-iframe');
		if (!frame) {
			frame = document.createElement('iframe');
			frame.id = 'anex-print-iframe';
			frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
			document.body.appendChild(frame);
		}
		var paper = PrintManager.options.paperSize === 'Letter' ? 'letter' : 'A4';
		var orient = PrintManager.options.landscape ? 'landscape' : 'portrait';
		var bg = PrintManager.options.appearance === 'light' ? '#FFFFFF' : '#05070B';
		var doc = frame.contentDocument || frame.contentWindow.document;
		doc.open();
		doc.write([
			'<!DOCTYPE html><html><head><title>Print AnexDRAW</title>',
			'<style>@page{size:' + paper + ' ' + orient + ';margin:10mm;}body{margin:0;background:' + bg + ';display:flex;align-items:center;justify-content:center;min-height:100vh;-webkit-print-color-adjust:exact;print-color-adjust:exact;}</style>',
			'</head><body>' + markup + '</body></html>'
		].join(''));
		doc.close();

		setTimeout(function() {
			frame.contentWindow.focus();
			frame.contentWindow.print();
		}, 120);
	}

	function ensurePrintModal() {
		if (PrintManager.modalEl) return PrintManager.modalEl;
		var backdrop = document.createElement('div');
		backdrop.id = 'anex-print-backdrop';
		backdrop.innerHTML = [
			'<div id="anex-print-modal" role="dialog" aria-label="Print Diagram">',
			'  <div class="anex-panel-hdr">',
			'    <div class="anex-panel-title">&#128424; Print &amp; Printer Setup</div>',
			'    <button type="button" class="anex-icon-close" id="anex-print-close">&times;</button>',
			'  </div>',
			'  <div class="anex-print-body">',
			'    <div class="anex-print-col">',
			'      <div class="anex-label">1. Search &amp; Select Printer</div>',
			'      <div class="anex-row">',
			'        <input type="text" class="anex-input" id="anex-printer-search" placeholder="Search HP, Canon, PDF, A4, Color...">',
			'        <button type="button" class="anex-btn secondary" id="anex-printer-scan">Scan</button>',
			'      </div>',
			'      <div id="anex-printer-list"></div>',
			'      <div class="anex-label" style="margin-top:4px;">2. Print Settings</div>',
			'      <div class="anex-grid-2">',
			'        <label class="anex-field"><span>Paper Size</span><select class="anex-input" id="anex-print-paper"><option value="A4">A4</option><option value="Letter">Letter</option></select></label>',
			'        <label class="anex-field"><span>Orientation</span><select class="anex-input" id="anex-print-orient"><option value="landscape" selected>Landscape</option><option value="portrait">Portrait</option></select></label>',
			'        <label class="anex-field"><span>Copies</span><input type="number" class="anex-input" id="anex-print-copies" min="1" max="50" value="1"></label>',
			'        <label class="anex-field"><span>Color Mode</span><select class="anex-input" id="anex-print-color"><option value="color">Color</option><option value="mono">Grayscale / B&amp;W</option></select></label>',
			'        <label class="anex-field"><span>Two-Sided (Duplex)</span><select class="anex-input" id="anex-print-duplex"><option value="Simplex">One-Sided</option><option value="Vertical">Duplex (Long Edge)</option><option value="Horizontal">Duplex (Short Edge)</option></select></label>',
			'        <label class="anex-field"><span>Paper Style</span><select class="anex-input" id="anex-print-theme"><option value="light" selected>Ink-Saver Light Paper</option><option value="dark">Cyber Dark Canvas</option></select></label>',
			'      </div>',
			'    </div>',
			'    <div class="anex-print-preview-col">',
			'      <div class="anex-label">Live Sheet Preview</div>',
			'      <div class="anex-print-stage"><div id="anex-print-sheet"></div></div>',
			'      <div id="anex-print-sheet-meta" class="anex-print-sheet-meta"></div>',
			'      <div id="anex-print-status" class="anex-print-status"></div>',
			'      <div class="anex-row" style="margin-top:auto;">',
			'        <button type="button" class="anex-btn" id="anex-print-direct-btn" style="flex:1;">&#128424; Print to Selected Printer</button>',
			'        <button type="button" class="anex-btn secondary" id="anex-print-browser-btn">Browser Print (Ctrl+P)</button>',
			'      </div>',
			'    </div>',
			'  </div>',
			'</div>'
		].join('');
		document.body.appendChild(backdrop);
		PrintManager.modalEl = backdrop;

		backdrop.onclick = function(e) {
			if (e.target === backdrop) backdrop.style.display = 'none';
		};
		document.getElementById('anex-print-close').onclick = function() {
			backdrop.style.display = 'none';
		};
		document.getElementById('anex-printer-search').oninput = function(e) {
			PrintManager.searchQuery = e.target.value;
			renderPrintersList();
		};
		document.getElementById('anex-printer-scan').onclick = fetchPrinters;
		document.getElementById('anex-print-paper').onchange = function(e) {
			PrintManager.options.paperSize = e.target.value;
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-orient').onchange = function(e) {
			PrintManager.options.landscape = e.target.value === 'landscape';
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-copies').oninput = function(e) {
			var n = parseInt(e.target.value, 10);
			PrintManager.options.copies = isNaN(n) ? 1 : Math.max(1, Math.min(50, n));
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-color').onchange = function(e) {
			PrintManager.options.color = e.target.value === 'color';
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-duplex').onchange = function(e) {
			PrintManager.options.duplex = e.target.value;
		};
		document.getElementById('anex-print-theme').onchange = function(e) {
			PrintManager.options.appearance = e.target.value;
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-direct-btn').onclick = sendToDirectPrinter;
		document.getElementById('anex-print-browser-btn').onclick = triggerBrowserPrintDialog;
		return backdrop;
	}

	function createPrintButtonElement(id, extraStyle) {
		var btn = document.createElement('button');
		btn.id = id;
		btn.type = 'button';
		btn.className = 'geBtn gePrimaryBtn anex-topbar-print-btn';
		btn.title = 'Print & Search Printers';
		btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg><span>Print</span>';
		if (extraStyle) btn.style.cssText = extraStyle;
		btn.onclick = function(e) {
			if (e) e.stopPropagation();
			global.AnexPrint.open();
		};
		return btn;
	}

	function mountMenubarPrintButton(ui) {
		PrintManager.ui = ui;
		if (!ui) return;

		var ensureInBar = function() {
			var container = ui.buttonContainer || document.querySelector('.geMenubarContainer .geButtonContainer');
			if (!container) return;
			var existing = document.getElementById('anex-menubar-print-btn');
			if (!existing) {
				existing = createPrintButtonElement('anex-menubar-print-btn');
			}
			container.style.display = '';
			if (ui.shareButton && ui.shareButton.parentNode === container) {
				if (existing.nextSibling !== ui.shareButton) {
					container.insertBefore(existing, ui.shareButton);
				}
			} else if (!container.contains(existing)) {
				container.insertBefore(existing, container.firstChild);
			}
		};

		ensureInBar();
		if (typeof ui.updateUserElement === 'function' && !ui.__anexPrintWrappedUpdate) {
			ui.__anexPrintWrappedUpdate = true;
			var origUpdateUser = ui.updateUserElement;
			ui.updateUserElement = function() {
				var r = origUpdateUser.apply(this, arguments);
				ensureInBar();
				return r;
			};
		}

		if (ui.actions && typeof ui.actions.get === 'function') {
			var printAct = ui.actions.get('print');
			if (printAct && !printAct.__anexOverridden) {
				printAct.__anexOverridden = true;
				printAct.funct = function() {
					global.AnexPrint.open();
				};
			}
		}

		if (!PrintManager.__escBound) {
			PrintManager.__escBound = true;
			window.addEventListener('keydown', function(e) {
				if (e.key === 'Escape' && PrintManager.modalEl && PrintManager.modalEl.style.display === 'flex') {
					PrintManager.modalEl.style.display = 'none';
				}
			});
		}
	}

	global.AnexPrint = {
		mount: mountMenubarPrintButton,
		open: function() {
			ensurePrintModal().style.display = 'flex';
			refreshPreviewSheet();
			fetchPrinters();
		}
	};
})(window);
