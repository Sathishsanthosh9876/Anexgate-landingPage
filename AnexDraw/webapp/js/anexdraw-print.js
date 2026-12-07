(function(global) {
	'use strict';

	var PAPER_DIMS_MM = {
		A4: { w: 210, h: 297 },
		A3: { w: 297, h: 420 },
		Letter: { w: 215.9, h: 279.4 },
		Legal: { w: 215.9, h: 355.6 },
		Tabloid: { w: 279.4, h: 431.8 }
	};

	var PrintManager = {
		ui: null,
		modalEl: null,
		printers: [],
		selectedPrinter: null,
		searchQuery: '',
		previewZoom: 'fit',
		options: {
			copies: 1,
			landscape: true,
			paperSize: 'A4',
			color: true,
			duplex: 'Simplex',
			fitToPage: true,
			appearance: 'light',
			marginMm: 12,
			gridStyle: 'none',
			watermarkMode: 'center',
			watermarkOpacity: '0.065',
			showHeader: false,
			showFooter: false,
			showFrame: false
		},
		offscreenHost: null,
		offscreenGraph: null,
		logoDataUrl: null,
		logoLoadPromise: null
	};

	function ensureWatermarkLogoDataUrl() {
		if (PrintManager.logoDataUrl) return Promise.resolve(PrintManager.logoDataUrl);
		if (PrintManager.logoLoadPromise) return PrintManager.logoLoadPromise;
		PrintManager.logoLoadPromise = fetch('images/anexgate-icon.png')
			.then(function(res) {
				if (!res.ok) throw new Error('Logo fetch failed');
				return res.blob();
			})
			.then(function(blob) {
				return new Promise(function(resolve) {
					var reader = new FileReader();
					reader.onloadend = function() {
						PrintManager.logoDataUrl = typeof reader.result === 'string' ? reader.result : null;
						resolve(PrintManager.logoDataUrl);
					};
					reader.onerror = function() { resolve(null); };
					reader.readAsDataURL(blob);
				});
			})
			.catch(function() { return null; });
		return PrintManager.logoLoadPromise;
	}

	function parseSvgViewBox(svgEl) {
		var vb = (svgEl.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
		if (vb.length === 4 && vb.every(function(n) { return !isNaN(n); }) && vb[2] > 0 && vb[3] > 0) {
			return { x: vb[0], y: vb[1], w: vb[2], h: vb[3] };
		}
		var w = parseFloat(svgEl.getAttribute('width')) || 1200;
		var h = parseFloat(svgEl.getAttribute('height')) || 800;
		return { x: 0, y: 0, w: w, h: h };
	}

	function injectBackgroundLogoWatermark(svgEl, appearance) {
		if (!svgEl) return;
		var mode = PrintManager.options.watermarkMode || 'center';
		if (mode === 'off') return;

		var ns = 'http://www.w3.org/2000/svg';
		var xlinkNs = 'http://www.w3.org/1999/xlink';
		var existing = svgEl.querySelector('#anex-print-watermark');
		if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

		var box = parseSvgViewBox(svgEl);
		var wmGroup = document.createElementNS(ns, 'g');
		wmGroup.setAttribute('id', 'anex-print-watermark');
		wmGroup.setAttribute('pointer-events', 'none');
		var baseOp = parseFloat(PrintManager.options.watermarkOpacity || '0.065') || 0.065;
		var effectiveOp = appearance === 'dark' ? Math.min(0.2, baseOp + 0.015) : baseOp;
		wmGroup.setAttribute('opacity', String(effectiveOp));

		var appendStampAt = function(cx, cy, logoSize, includeLabel) {
			if (PrintManager.logoDataUrl) {
				var imgEl = document.createElementNS(ns, 'image');
				imgEl.setAttribute('x', String(Math.round(cx - logoSize / 2)));
				imgEl.setAttribute('y', String(Math.round(cy - logoSize / 2 - (includeLabel ? logoSize * 0.06 : 0))));
				imgEl.setAttribute('width', String(logoSize));
				imgEl.setAttribute('height', String(logoSize));
				imgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');
				imgEl.setAttribute('href', PrintManager.logoDataUrl);
				imgEl.setAttributeNS(xlinkNs, 'xlink:href', PrintManager.logoDataUrl);
				wmGroup.appendChild(imgEl);
			} else {
				var ring = document.createElementNS(ns, 'circle');
				ring.setAttribute('cx', String(Math.round(cx)));
				ring.setAttribute('cy', String(Math.round(cy - (includeLabel ? logoSize * 0.06 : 0))));
				ring.setAttribute('r', String(Math.round(logoSize * 0.42)));
				ring.setAttribute('fill', 'none');
				ring.setAttribute('stroke', appearance === 'dark' ? '#38BDF8' : '#0284C7');
				ring.setAttribute('stroke-width', String(Math.max(4, Math.round(logoSize * 0.06))));
				wmGroup.appendChild(ring);
			}
			if (includeLabel) {
				var brandText = document.createElementNS(ns, 'text');
				brandText.setAttribute('x', String(Math.round(cx)));
				brandText.setAttribute('y', String(Math.round(cy + logoSize * 0.54)));
				brandText.setAttribute('text-anchor', 'middle');
				brandText.setAttribute('font-family', 'system-ui, -apple-system, Segoe UI, sans-serif');
				brandText.setAttribute('font-size', String(Math.max(12, Math.round(logoSize * 0.14))));
				brandText.setAttribute('font-weight', '700');
				brandText.setAttribute('letter-spacing', '2.5');
				brandText.setAttribute('fill', appearance === 'dark' ? '#93C5FD' : '#0369A1');
				brandText.textContent = 'AnexDRAW';
				wmGroup.appendChild(brandText);
			}
		};

		var minSide = Math.max(120, Math.min(box.w, box.h));
		if (mode === 'tiled') {
			var stepX = Math.max(220, Math.round(box.w / 3));
			var stepY = Math.max(180, Math.round(box.h / 2.5));
			var tileSize = Math.round(Math.min(130, Math.max(64, minSide * 0.22)));
			for (var ty = box.y + stepY * 0.45; ty < box.y + box.h; ty += stepY) {
				for (var tx = box.x + stepX * 0.45; tx < box.x + box.w; tx += stepX) {
					var wrapG = document.createElementNS(ns, 'g');
					wrapG.setAttribute('transform', 'rotate(-18 ' + Math.round(tx) + ' ' + Math.round(ty) + ')');
					var prevAppend = wmGroup;
					wmGroup = wrapG;
					appendStampAt(tx, ty, tileSize, true);
					wmGroup = prevAppend;
					wmGroup.appendChild(wrapG);
				}
			}
		} else if (mode === 'corner') {
			var cornerSize = Math.round(Math.min(120, Math.max(54, minSide * 0.16)));
			appendStampAt(box.x + box.w - cornerSize * 0.72, box.y + box.h - cornerSize * 0.8, cornerSize, true);
		} else {
			var logoSize = Math.round(Math.min(340, Math.max(110, minSide * 0.38)));
			appendStampAt(box.x + box.w / 2, box.y + box.h / 2, logoSize, true);
		}

		var insertBeforeTarget = svgEl.querySelector('g') || null;
		svgEl.insertBefore(wmGroup, insertBeforeTarget);
	}

	function injectSheetChromeAndGrid(svgEl, appearance) {
		if (!svgEl) return;
		var ns = 'http://www.w3.org/2000/svg';
		var opts = PrintManager.options;
		var box = parseSvgViewBox(svgEl);
		var defs = svgEl.querySelector('defs') || svgEl.insertBefore(document.createElementNS(ns, 'defs'), svgEl.firstChild);
		var firstGroup = svgEl.querySelector('g') || null;

		var gridChoice = appearance === 'dark' && opts.gridStyle === 'none' ? 'lines' : opts.gridStyle;
		if (gridChoice === 'lines' || gridChoice === 'dots') {
			var pat = document.createElementNS(ns, 'pattern');
			pat.setAttribute('id', 'anex-print-grid');
			pat.setAttribute('width', gridChoice === 'dots' ? '20' : '40');
			pat.setAttribute('height', gridChoice === 'dots' ? '20' : '40');
			pat.setAttribute('patternUnits', 'userSpaceOnUse');
			if (gridChoice === 'dots') {
				var dot = document.createElementNS(ns, 'circle');
				dot.setAttribute('cx', '10');
				dot.setAttribute('cy', '10');
				dot.setAttribute('r', '1.15');
				dot.setAttribute('fill', appearance === 'dark' ? 'rgba(56,189,248,0.22)' : 'rgba(2,132,199,0.22)');
				pat.appendChild(dot);
			} else {
				var path = document.createElementNS(ns, 'path');
				path.setAttribute('d', 'M 40 0 L 0 0 0 40');
				path.setAttribute('fill', 'none');
				path.setAttribute('stroke', appearance === 'dark' ? 'rgba(10,156,255,0.14)' : 'rgba(2,132,199,0.10)');
				path.setAttribute('stroke-width', '1');
				pat.appendChild(path);
			}
			defs.appendChild(pat);

			var gridRect = document.createElementNS(ns, 'rect');
			gridRect.setAttribute('x', String(box.x));
			gridRect.setAttribute('y', String(box.y));
			gridRect.setAttribute('width', String(box.w));
			gridRect.setAttribute('height', String(box.h));
			gridRect.setAttribute('fill', 'url(#anex-print-grid)');
			svgEl.insertBefore(gridRect, firstGroup);
		}

		if (opts.showFrame) {
			var frame = document.createElementNS(ns, 'rect');
			frame.setAttribute('x', String(box.x + 2));
			frame.setAttribute('y', String(box.y + 2));
			frame.setAttribute('width', String(Math.max(10, box.w - 4)));
			frame.setAttribute('height', String(Math.max(10, box.h - 4)));
			frame.setAttribute('rx', '6');
			frame.setAttribute('fill', 'none');
			frame.setAttribute('stroke', appearance === 'dark' ? 'rgba(148,163,184,0.4)' : 'rgba(148,163,184,0.55)');
			frame.setAttribute('stroke-width', '1.5');
			svgEl.appendChild(frame);
		}

		if (opts.showHeader) {
			var rawName = (PrintManager.ui && PrintManager.ui.getBaseFilename ? PrintManager.ui.getBaseFilename(false) : 'AnexDRAW Diagram') || 'AnexDRAW Diagram';
			var hdrTxt = document.createElementNS(ns, 'text');
			hdrTxt.setAttribute('x', String(Math.round(box.x + 14)));
			hdrTxt.setAttribute('y', String(Math.round(box.y + 18)));
			hdrTxt.setAttribute('font-family', 'system-ui, -apple-system, Segoe UI, sans-serif');
			hdrTxt.setAttribute('font-size', '12');
			hdrTxt.setAttribute('font-weight', '700');
			hdrTxt.setAttribute('fill', appearance === 'dark' ? '#E2E8F0' : '#1E293B');
			hdrTxt.textContent = rawName.replace(/\.(anexdraw|drawio)$/i, '');
			svgEl.appendChild(hdrTxt);
		}

		if (opts.showFooter) {
			var ftrTxt = document.createElementNS(ns, 'text');
			ftrTxt.setAttribute('x', String(Math.round(box.x + box.w - 14)));
			ftrTxt.setAttribute('y', String(Math.round(box.y + box.h - 10)));
			ftrTxt.setAttribute('text-anchor', 'end');
			ftrTxt.setAttribute('font-family', 'system-ui, -apple-system, Segoe UI, sans-serif');
			ftrTxt.setAttribute('font-size', '10');
			ftrTxt.setAttribute('font-weight', '600');
			ftrTxt.setAttribute('fill', '#64748B');
			ftrTxt.textContent = 'AnexDRAW Studio • ' + (opts.paperSize || 'A4') + ' • ' + new Date().toLocaleDateString();
			svgEl.appendChild(ftrTxt);
		}
	}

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
		var ss = pg.getStylesheet && pg.getStylesheet();
		if (ss && ss.getDefaultEdgeStyle) {
			var defEdge = ss.getDefaultEdgeStyle();
			if (defEdge) {
				defEdge.strokeColor = '#0284C7';
				defEdge.fontColor = '#0F172A';
				defEdge.defaultLabelBackgroundColor = 'page';
				defEdge.labelBackgroundColor = 'default';
				defEdge.labelPadding = '2 6';
			}
		}
		pg.setEnabled(false);
		pg.setTooltips(false);
		PrintManager.offscreenHost = host;
		PrintManager.offscreenGraph = pg;
		return pg;
	}

	function frameSvgForPaperSheet(svgEl, appearance) {
		if (!svgEl) return;
		var opts = PrintManager.options;
		var box = parseSvgViewBox(svgEl);
		var rawW = Math.max(10, box.w);
		var rawH = Math.max(10, box.h);

		var pr = getPaperRatio(opts.paperSize, opts.landscape);
		var rawMargin = parseInt(opts.marginMm, 10);
		var marginMm = isNaN(rawMargin) ? 12 : Math.max(0, rawMargin);
		var printableWmm = Math.max(40, pr.w - 2 * marginMm);
		var printableHmm = Math.max(40, pr.h - 2 * marginMm);
		var paperAspect = printableWmm / printableHmm;

		// Match workspace Fit breathing room (~82-86% content fill, centered on all 4 sides)
		var contentFillRatio = opts.fitToPage !== false ? 0.82 : 0.86;
		var minPadW = rawW / contentFillRatio;
		var minPadH = rawH / contentFillRatio;

		if (opts.showHeader || opts.showFooter) {
			minPadH += Math.max(56, Math.round(rawH * 0.08));
		}

		if (opts.fitToPage === false) {
			var paperPxW = (printableWmm / 25.4) * 192;
			var paperPxH = (printableHmm / 25.4) * 192;
			minPadW = Math.max(minPadW, paperPxW);
			minPadH = Math.max(minPadH, paperPxH);
		}

		var frameW = minPadW;
		var frameH = minPadH;
		if (frameW / frameH < paperAspect) {
			frameW = frameH * paperAspect;
		} else {
			frameH = frameW / paperAspect;
		}

		var dx = (frameW - rawW) / 2;
		var dy = (frameH - rawH) / 2;
		var vbX = Math.round((box.x - dx) * 100) / 100;
		var vbY = Math.round((box.y - dy) * 100) / 100;
		var outW = Math.round(frameW * 100) / 100;
		var outH = Math.round(frameH * 100) / 100;

		svgEl.setAttribute('viewBox', vbX + ' ' + vbY + ' ' + outW + ' ' + outH);
		svgEl.setAttribute('width', Math.round(outW) + 'px');
		svgEl.setAttribute('height', Math.round(outH) + 'px');
		svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');

		var bgFill = appearance === 'light' ? '#FFFFFF' : '#05070B';
		var updatedBg = false;
		var children = svgEl.children || [];
		for (var i = 0; i < children.length; i++) {
			var ch = children[i];
			if (ch && ch.tagName && ch.tagName.toLowerCase() === 'rect' && ch.getAttribute('width') === '100%') {
				ch.setAttribute('x', String(vbX));
				ch.setAttribute('y', String(vbY));
				ch.setAttribute('width', String(outW));
				ch.setAttribute('height', String(outH));
				updatedBg = true;
				break;
			}
		}
		if (!updatedBg) {
			var ns = 'http://www.w3.org/2000/svg';
			var bgRect = document.createElementNS(ns, 'rect');
			bgRect.setAttribute('x', String(vbX));
			bgRect.setAttribute('y', String(vbY));
			bgRect.setAttribute('width', String(outW));
			bgRect.setAttribute('height', String(outH));
			bgRect.setAttribute('fill', bgFill);
			svgEl.insertBefore(bgRect, svgEl.querySelector('g') || null);
		}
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
				svgEl = pg.getSvg('#FFFFFF', 2, 12, true, null, true);
			}
		}

		if (!svgEl) {
			var bg = appearance === 'light' ? '#FFFFFF' : '#05070B';
			svgEl = graph.getSvg(bg, 2, 12, true, null, true);
		}

		if (grayscale) {
			svgEl.style.filter = 'grayscale(100%) contrast(1.08)';
		}
		frameSvgForPaperSheet(svgEl, appearance);
		injectSheetChromeAndGrid(svgEl, appearance);
		injectBackgroundLogoWatermark(svgEl, appearance);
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

	function getPaperRatio(paperSize, landscape) {
		var d = PAPER_DIMS_MM[paperSize] || PAPER_DIMS_MM.A4;
		var pw = landscape ? d.h : d.w;
		var ph = landscape ? d.w : d.h;
		return { w: pw, h: ph, aspect: pw + ' / ' + ph };
	}

	function refreshPreviewSheet() {
		var sheet = document.getElementById('anex-print-sheet');
		var stage = document.getElementById('anex-print-stage');
		var meta = document.getElementById('anex-print-sheet-meta');
		var zoomBadge = document.getElementById('anex-print-pzoom-lbl');
		if (!sheet || !PrintManager.ui || !PrintManager.ui.editor) return;

		var graph = PrintManager.ui.editor.graph;
		var opts = PrintManager.options;
		var isLight = opts.appearance === 'light';
		var grayscale = !opts.color;
		var isLandscape = opts.landscape;
		var pr = getPaperRatio(opts.paperSize, isLandscape);

		// Size paper generously to fill available preview stage cleanly
		var stageW = (stage && stage.clientWidth) ? (stage.clientWidth - 36) : 580;
		var stageH = (stage && stage.clientHeight) ? (stage.clientHeight - 36) : 460;
		var fitW = stageW;
		var fitH = fitW * (pr.h / pr.w);
		if (fitH > stageH) {
			fitH = stageH;
			fitW = fitH * (pr.w / pr.h);
		}
		var mult = PrintManager.previewZoom === 'fit' ? 1 : (parseFloat(PrintManager.previewZoom) || 1);
		var targetW = Math.max(260, Math.round(fitW * mult));
		var targetH = Math.max(200, Math.round(fitH * mult));

		var rawMargin = parseInt(opts.marginMm, 10);
		var marginMm = isNaN(rawMargin) ? 12 : Math.max(0, rawMargin);
		var padX = Math.round((marginMm / pr.w) * targetW);
		var padY = Math.round((marginMm / pr.h) * targetH);

		sheet.style.width = targetW + 'px';
		sheet.style.height = targetH + 'px';
		sheet.style.padding = padY + 'px ' + padX + 'px';
		sheet.style.background = isLight ? '#FFFFFF' : '#05070B';
		if (zoomBadge) {
			zoomBadge.textContent = PrintManager.previewZoom === 'fit' ? 'Fit' : Math.round(mult * 100) + '%';
		}

		try {
			var cells = graph.getChildCells(graph.getDefaultParent(), true, true);
			var svgEl = buildSvgForPrint(graph, opts.appearance, grayscale);
			if (svgEl && cells && cells.length > 0) {
				svgEl.style.width = '100%';
				svgEl.style.height = '100%';
				svgEl.style.display = 'block';
				svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');
				sheet.innerHTML = '';
				sheet.appendChild(svgEl);
			} else {
				sheet.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;gap:6px;color:#64748B;text-align:center;"><img src="images/anexgate-icon.png" alt="" style="width:42px;height:42px;opacity:0.24;"><div style="font-size:12px;font-weight:700;color:#475569;">Blank Print Sheet Ready</div><div style="font-size:11px;">Add shapes or load a template on the canvas to preview it here.</div></div>';
			}
		} catch (e) {
			sheet.innerHTML = '<span style="color:#94A3B8;font-size:11px;">Preview unavailable</span>';
		}

		if (meta) {
			var pName = PrintManager.selectedPrinter ? PrintManager.selectedPrinter.name : 'Browser Default';
			var wmTxt = opts.watermarkMode === 'off' ? 'No Watermark' : ('Watermark (' + opts.watermarkMode + ')');
			var pageLabel = (PrintManager.ui.pages && PrintManager.ui.pages.length > 1 && PrintManager.ui.currentPage && PrintManager.ui.currentPage.getName)
				? ('Page: ' + PrintManager.ui.currentPage.getName() + ' • ')
				: '';
			meta.textContent = pageLabel + pName + ' • ' + opts.paperSize + ' • ' + (isLandscape ? 'Landscape' : 'Portrait') + ' • Margin ' + marginMm + 'mm • ' + wmTxt + ' • ' + opts.copies + ' copy';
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
			var mergedSizes = Array.from(new Set((printer.paperSizes || []).concat(['A4', 'A3', 'Letter', 'Legal', 'Tabloid'])));
			mergedSizes.forEach(function(sz) {
				var opt = document.createElement('option');
				opt.value = sz;
				opt.textContent = sz === 'A3' ? 'A3 Poster' : sz;
				paperSelect.appendChild(opt);
			});
			var preferred = mergedSizes.indexOf('A4') !== -1 ? 'A4' : mergedSizes[0];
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

		ensureWatermarkLogoDataUrl()
			.then(function() {
				var svgEl = buildSvgForPrint(graph, PrintManager.options.appearance, !PrintManager.options.color);
				return renderSvgToPngDataUrl(svgEl, PrintManager.options.appearance, !PrintManager.options.color);
			})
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
						fitToPage: PrintManager.options.fitToPage,
						marginMm: PrintManager.options.marginMm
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
		ensureWatermarkLogoDataUrl().then(function() {
			var svgEl = buildSvgForPrint(graph, PrintManager.options.appearance, !PrintManager.options.color);
			if (!svgEl) return;

			svgEl.style.width = '100%';
			svgEl.style.height = '100%';
			svgEl.style.maxWidth = '100%';
			svgEl.style.maxHeight = '100%';
			svgEl.style.display = 'block';
			svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');
			var markup = new XMLSerializer().serializeToString(svgEl);

			var frame = document.getElementById('anex-print-iframe');
			if (!frame) {
				frame = document.createElement('iframe');
				frame.id = 'anex-print-iframe';
				frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
				document.body.appendChild(frame);
			}
			var paperMap = { A4: 'A4', A3: 'A3', Letter: 'letter', Legal: 'legal', Tabloid: '11in 17in' };
			var paper = paperMap[PrintManager.options.paperSize] || 'A4';
			var orient = PrintManager.options.landscape ? 'landscape' : 'portrait';
			var rawMargin = parseInt(PrintManager.options.marginMm, 10);
			var marginCss = (isNaN(rawMargin) ? 12 : Math.max(0, rawMargin)) + 'mm';
			var bg = PrintManager.options.appearance === 'light' ? '#FFFFFF' : '#05070B';
			var doc = frame.contentDocument || frame.contentWindow.document;
			doc.open();
			doc.write([
				'<!DOCTYPE html><html><head><title>Print AnexDRAW</title>',
				'<style>@page{size:' + paper + ' ' + orient + ';margin:' + marginCss + ';}html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:' + bg + ';-webkit-print-color-adjust:exact;print-color-adjust:exact;}body{display:flex;align-items:center;justify-content:center;}svg{width:100%;height:100%;max-width:100%;max-height:100%;display:block;}</style>',
				'</head><body>' + markup + '</body></html>'
			].join(''));
			doc.close();

			setTimeout(function() {
				frame.contentWindow.focus();
				frame.contentWindow.print();
			}, 120);
		});
	}

	function ensurePrintModal() {
		if (PrintManager.modalEl) return PrintManager.modalEl;
		var backdrop = document.createElement('div');
		backdrop.id = 'anex-print-backdrop';
		backdrop.innerHTML = [
			'<div id="anex-print-modal" role="dialog" aria-label="Print Diagram">',
			'  <div class="anex-panel-hdr">',
			'    <div class="anex-panel-title">&#128424; Print Studio &amp; Live Sheet Preview</div>',
			'    <button type="button" class="anex-icon-close" id="anex-print-close">&times;</button>',
			'  </div>',
			'  <div class="anex-print-body">',
			'    <div class="anex-print-col">',
			'      <div class="anex-label">1. Select Printer / Save PDF</div>',
			'      <div class="anex-row">',
			'        <input type="text" class="anex-input" id="anex-printer-search" placeholder="Search HP, Canon, PDF, A4, Color...">',
			'        <button type="button" class="anex-btn secondary" id="anex-printer-scan">Scan</button>',
			'      </div>',
			'      <div id="anex-printer-list"></div>',
			'      <div class="anex-label" style="margin-top:4px;">2. Page &amp; Print Layout</div>',
			'      <div class="anex-grid-2">',
			'        <label class="anex-field"><span>Paper Size</span><select class="anex-input" id="anex-print-paper"><option value="A4">A4</option><option value="A3">A3 Poster</option><option value="Letter">Letter</option><option value="Legal">Legal</option><option value="Tabloid">Tabloid</option></select></label>',
			'        <label class="anex-field"><span>Orientation</span><select class="anex-input" id="anex-print-orient"><option value="landscape" selected>Landscape</option><option value="portrait">Portrait</option></select></label>',
			'        <label class="anex-field"><span>Page Margin</span><select class="anex-input" id="anex-print-margin"><option value="0">Borderless (0mm)</option><option value="6">Narrow (6mm)</option><option value="12" selected>Standard (12mm)</option><option value="20">Wide (20mm)</option></select></label>',
			'        <label class="anex-field"><span>Scale Fit</span><select class="anex-input" id="anex-print-fit"><option value="fit" selected>Fit to Page</option><option value="actual">Actual 100%</option></select></label>',
			'        <label class="anex-field"><span>Copies</span><input type="number" class="anex-input" id="anex-print-copies" min="1" max="50" value="1"></label>',
			'        <label class="anex-field"><span>Color Mode</span><select class="anex-input" id="anex-print-color"><option value="color">Color</option><option value="mono">Grayscale / B&amp;W</option></select></label>',
			'        <label class="anex-field"><span>Two-Sided (Duplex)</span><select class="anex-input" id="anex-print-duplex"><option value="Simplex">One-Sided</option><option value="Vertical">Duplex (Long Edge)</option><option value="Horizontal">Duplex (Short Edge)</option></select></label>',
			'        <label class="anex-field"><span>Paper Style</span><select class="anex-input" id="anex-print-theme"><option value="light" selected>Ink-Saver Light Paper</option><option value="dark">Cyber Dark Canvas</option></select></label>',
			'      </div>',
			'      <div class="anex-label" style="margin-top:4px;">3. Watermark, Grid &amp; Extras</div>',
			'      <div class="anex-grid-2">',
			'        <label class="anex-field"><span>Logo Watermark</span><select class="anex-input" id="anex-print-wm-mode"><option value="center" selected>Center Logo</option><option value="tiled">Tiled Diagonal</option><option value="corner">Corner Stamp</option><option value="off">No Watermark</option></select></label>',
			'        <label class="anex-field"><span>Watermark Opacity</span><select class="anex-input" id="anex-print-wm-op"><option value="0.045">Whisper (5%)</option><option value="0.065" selected>Subtle (7%)</option><option value="0.11">Medium (11%)</option><option value="0.16">Clear (16%)</option></select></label>',
			'        <label class="anex-field" style="grid-column:span 2;"><span>Background Grid</span><select class="anex-input" id="anex-print-grid"><option value="none" selected>Clean Blank Paper</option><option value="lines">Blueprint Line Grid</option><option value="dots">Subtle Dot Grid</option></select></label>',
			'      </div>',
			'      <div class="anex-row" style="flex-wrap:wrap;gap:6px;padding-top:2px;">',
			'        <label class="anex-pcheck"><input type="checkbox" id="anex-print-hdr">Title Header</label>',
			'        <label class="anex-pcheck"><input type="checkbox" id="anex-print-ftr">Date Footer</label>',
			'        <label class="anex-pcheck"><input type="checkbox" id="anex-print-frame">Page Border</label>',
			'      </div>',
			'    </div>',
			'    <div class="anex-print-preview-col">',
			'      <div class="anex-print-preview-hdr">',
			'        <div class="anex-label" style="margin:0;">Live Sheet Preview</div>',
			'        <div class="anex-row">',
			'          <button type="button" class="anex-pill-btn" id="anex-print-pz-out" title="Zoom Out Preview">-</button>',
			'          <button type="button" class="anex-pill-btn active" id="anex-print-pz-fit" title="Fit Sheet in Preview"><span id="anex-print-pzoom-lbl">Fit</span></button>',
			'          <button type="button" class="anex-pill-btn" id="anex-print-pz-in" title="Zoom In Preview">+</button>',
			'          <button type="button" class="anex-pill-btn" id="anex-print-dl-svg" title="Download Print-Ready SVG">SVG</button>',
			'          <button type="button" class="anex-pill-btn" id="anex-print-dl-png" title="Download Print-Ready PNG">PNG</button>',
			'        </div>',
			'      </div>',
			'      <div class="anex-print-stage" id="anex-print-stage"><div id="anex-print-sheet"></div></div>',
			'      <div id="anex-print-sheet-meta" class="anex-print-sheet-meta"></div>',
			'      <div id="anex-print-status" class="anex-print-status"></div>',
			'      <div class="anex-row">',
			'        <button type="button" class="anex-btn" id="anex-print-direct-btn" style="flex:1;">&#128424; Print to Selected Printer</button>',
			'        <button type="button" class="anex-btn secondary" id="anex-print-browser-btn">Browser Print / Save PDF (Ctrl+P)</button>',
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
		document.getElementById('anex-print-margin').onchange = function(e) {
			var val = parseInt(e.target.value, 10);
			PrintManager.options.marginMm = isNaN(val) ? 12 : Math.max(0, val);
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-fit').onchange = function(e) {
			PrintManager.options.fitToPage = e.target.value === 'fit';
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
		document.getElementById('anex-print-wm-mode').onchange = function(e) {
			PrintManager.options.watermarkMode = e.target.value;
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-wm-op').onchange = function(e) {
			PrintManager.options.watermarkOpacity = e.target.value;
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-grid').onchange = function(e) {
			PrintManager.options.gridStyle = e.target.value;
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-hdr').onchange = function(e) {
			PrintManager.options.showHeader = Boolean(e.target.checked);
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-ftr').onchange = function(e) {
			PrintManager.options.showFooter = Boolean(e.target.checked);
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-frame').onchange = function(e) {
			PrintManager.options.showFrame = Boolean(e.target.checked);
			refreshPreviewSheet();
		};
		var stepPreviewZoom = function(delta) {
			var cur = PrintManager.previewZoom === 'fit' ? 1 : (parseFloat(PrintManager.previewZoom) || 1);
			var next = Math.max(0.6, Math.min(2.2, Number((cur + delta).toFixed(2))));
			PrintManager.previewZoom = String(next);
			document.getElementById('anex-print-pz-fit').classList.remove('active');
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-pz-out').onclick = function() { stepPreviewZoom(-0.2); };
		document.getElementById('anex-print-pz-in').onclick = function() { stepPreviewZoom(0.2); };
		document.getElementById('anex-print-pz-fit').onclick = function() {
			PrintManager.previewZoom = 'fit';
			this.classList.add('active');
			refreshPreviewSheet();
		};
		document.getElementById('anex-print-dl-svg').onclick = function() {
			var graph = PrintManager.ui && PrintManager.ui.editor && PrintManager.ui.editor.graph;
			if (!graph) return;
			ensureWatermarkLogoDataUrl().then(function() {
				var svgEl = buildSvgForPrint(graph, PrintManager.options.appearance, !PrintManager.options.color);
				if (!svgEl) return;
				var markup = new XMLSerializer().serializeToString(svgEl);
				var a = document.createElement('a');
				a.href = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml;charset=utf-8' }));
				a.download = 'AnexDRAW-Print-Sheet.svg';
				document.body.appendChild(a); a.click(); document.body.removeChild(a);
				setPrintStatus('Downloaded print-ready SVG sheet', false);
			});
		};
		document.getElementById('anex-print-dl-png').onclick = function() {
			var graph = PrintManager.ui && PrintManager.ui.editor && PrintManager.ui.editor.graph;
			if (!graph) return;
			ensureWatermarkLogoDataUrl().then(function() {
				var svgEl = buildSvgForPrint(graph, PrintManager.options.appearance, !PrintManager.options.color);
				return renderSvgToPngDataUrl(svgEl, PrintManager.options.appearance, !PrintManager.options.color);
			}).then(function(dataUrl) {
				var a = document.createElement('a');
				a.href = dataUrl;
				a.download = 'AnexDRAW-Print-Sheet.png';
				document.body.appendChild(a); a.click(); document.body.removeChild(a);
				setPrintStatus('Downloaded high-res PNG print sheet', false);
			});
		};
		window.addEventListener('resize', function() {
			if (PrintManager.modalEl && PrintManager.modalEl.style.display === 'flex') refreshPreviewSheet();
		});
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
		mount: function(ui) {
			ensureWatermarkLogoDataUrl();
			mountMenubarPrintButton(ui);
		},
		open: function() {
			PrintManager.previewZoom = 'fit';
			ensurePrintModal().style.display = 'flex';
			var fitPill = document.getElementById('anex-print-pz-fit');
			if (fitPill) fitPill.classList.add('active');
			requestAnimationFrame(refreshPreviewSheet);
			ensureWatermarkLogoDataUrl().then(function(url) {
				if (url && PrintManager.modalEl && PrintManager.modalEl.style.display === 'flex') {
					refreshPreviewSheet();
				}
			});
			fetchPrinters();
		}
	};
})(window);
