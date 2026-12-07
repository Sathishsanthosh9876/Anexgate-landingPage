(function(global) {
	'use strict';

	var AUTOSAVE_KEY = 'anexdraw_autosave_current_v1';
	var RECENT_KEY = 'anexdraw_recent_diagrams_v1';

	function AnexStudioController(ui) {
		this.ui = ui;
		this.graph = ui.editor.graph;
		this.flowEnabled = true;
		this.flowSpeed = '500';
		this.flowType = 'dash';
		this.quizState = { active: false, originals: new Map(), hiddenOrder: [], revealed: new Set() };
		this.walkState = { active: false, steps: [], index: 0, timer: null };
		this.darkStyleState = { active: false, snapshots: [] };
		this.minimapCollapsed = false;
		this.outline = null;
		this.activeTab = 'cidr';
		this.autosaveTimer = null;
		this.suppressAutosave = false;
		this.currentShareId = null;

		this.buildUI();
		this.bindEvents();
		this.initMinimap();
		this.handleStartupRestoreOrShare();
		this.syncPositions();
	}

	AnexStudioController.prototype.showToast = function(msg) {
		var el = this.toastEl;
		if (!el) return;
		el.textContent = msg;
		el.style.display = 'block';
		clearTimeout(this.toastTimer);
		this.toastTimer = setTimeout(function() {
			el.style.display = 'none';
		}, 2600);
	};

	AnexStudioController.prototype.getAllCells = function(filterFn) {
		var cellsObj = this.graph.getModel().cells || {};
		var result = [];
		var keys = Object.keys(cellsObj);
		for (var i = 0; i < keys.length; i++) {
			var c = cellsObj[keys[i]];
			if (!c || c.id === '0' || c.id === '1') continue;
			if (!filterFn || filterFn(c)) result.push(c);
		}
		return result;
	};

	AnexStudioController.prototype.getXmlString = function() {
		var node = this.ui.editor.getGraphXml();
		return global.mxUtils ? global.mxUtils.getXml(node) : '';
	};

	AnexStudioController.prototype.loadXmlString = function(xmlStr) {
		var doc = global.mxUtils.parseXml(xmlStr);
		this.exitAllModes();
		this.ui.editor.setGraphXml(doc.documentElement);
		var b = this.graph.getGraphBounds();
		if (b && b.width > 0 && b.height > 0) {
			this.graph.fit(100, false, 0, true, false, false);
		}
		if (this.ui.editor && typeof this.ui.editor.setModified === 'function') {
			this.ui.editor.setModified(false);
		}
	};

	AnexStudioController.prototype.exitAllModes = function() {
		if (this.quizState.active) this.exitQuizMode();
		if (this.walkState.active) this.exitWalkthrough();
		this.resetDarkStyleState();
	};

	// --- 1 & 2. Flow Animation Speed / Style & Cyber Dark Theme ---
	AnexStudioController.prototype.applyFlowSettings = function() {
		var g = this.graph;
		var edges = this.getAllCells(function(c) { return g.getModel().isEdge(c); });
		var model = g.getModel();

		model.beginUpdate();
		try {
			if (edges.length > 0) {
				g.setCellStyles('flowAnimation', this.flowEnabled ? '1' : '0', edges);
				g.setCellStyles('flowAnimationDuration', this.flowSpeed, edges);
				g.setCellStyles('flowAnimationType', this.flowType, edges);
			}
			var defEdge = g.getStylesheet() && g.getStylesheet().getDefaultEdgeStyle();
			if (defEdge) {
				defEdge.flowAnimation = this.flowEnabled ? '1' : '0';
				defEdge.flowAnimationDuration = this.flowSpeed;
				defEdge.flowAnimationType = this.flowType;
			}
		} finally {
			model.endUpdate();
		}
		g.refresh();
		this.updateFlowButtons();
	};

	AnexStudioController.prototype.updateDarkStyleButton = function() {
		var btn = document.getElementById('anex-dark-btn');
		if (!btn) return;
		var isStyled = Boolean(this.darkStyleState && this.darkStyleState.active);
		btn.classList.toggle('active', isStyled);
		if (isStyled) {
			btn.innerHTML = '&#8617; Restore Original';
			btn.title = 'Click to return shapes back to their previous original style';
		} else {
			btn.innerHTML = '&#10024; Light Glass';
			btn.title = 'Apply AnexGATE Light Glass style to selected or all shapes';
		}
		this.syncPositions();
	};

	AnexStudioController.prototype.resetDarkStyleState = function() {
		this.darkStyleState = { active: false, snapshots: [] };
		this.updateDarkStyleButton();
	};

	AnexStudioController.prototype.restoreOriginalStyle = function() {
		var g = this.graph;
		var model = g.getModel();
		var snapshots = (this.darkStyleState && this.darkStyleState.snapshots) || [];
		if (!snapshots.length) {
			this.resetDarkStyleState();
			return;
		}

		var restored = 0;
		model.beginUpdate();
		try {
			for (var i = 0; i < snapshots.length; i++) {
				var entry = snapshots[i];
				if (entry && entry.cell && model.contains(entry.cell)) {
					model.setStyle(entry.cell, entry.style);
					restored++;
				}
			}
		} finally {
			model.endUpdate();
		}
		g.refresh();
		this.resetDarkStyleState();
		this.showToast(restored > 0
			? ('Original style restored (' + restored + ' items)')
			: 'Original style state reset');
	};

	AnexStudioController.prototype.applyCyberDarkToSelection = function() {
		if (this.darkStyleState && this.darkStyleState.active) {
			this.restoreOriginalStyle();
			return;
		}

		var g = this.graph;
		var model = g.getModel();
		var selected = g.getSelectionCells();
		var targets = selected && selected.length > 0
			? selected
			: this.getAllCells(function(c) { return model.isVertex(c) || model.isEdge(c); });

		if (!targets.length) {
			this.showToast('Add shapes or select elements first');
			return;
		}

		var snapshots = [];
		for (var i = 0; i < targets.length; i++) {
			var cell = targets[i];
			snapshots.push({
				cell: cell,
				style: model.getStyle(cell)
			});
		}

		var vertices = targets.filter(function(c) { return model.isVertex(c); });
		var edges = targets.filter(function(c) { return model.isEdge(c); });

		model.beginUpdate();
		try {
			if (vertices.length > 0) {
				g.setCellStyles('fillColor', '#FFFFFF', vertices);
				g.setCellStyles('strokeColor', '#0284C7', vertices);
				g.setCellStyles('fontColor', '#0F172A', vertices);
				g.setCellStyles('strokeWidth', '2', vertices);
				g.setCellStyles('rounded', '1', vertices);
			}
			if (edges.length > 0) {
				g.setCellStyles('strokeColor', '#0284C7', edges);
				g.setCellStyles('fontColor', '#0284C7', edges);
				g.setCellStyles('strokeWidth', '2', edges);
				g.setCellStyles('flowAnimation', '1', edges);
				g.setCellStyles('defaultLabelBackgroundColor', 'page', edges);
				g.setCellStyles('labelBackgroundColor', 'default', edges);
				g.setCellStyles('labelPadding', '2 6', edges);
			}
		} finally {
			model.endUpdate();
		}
		g.refresh();
		this.darkStyleState = { active: true, snapshots: snapshots };
		this.updateDarkStyleButton();
		this.showToast('Light Glass style applied (' + targets.length + ' items) — click Restore Original to revert');
	};

	// --- 3. Step-by-Step Packet Walkthrough ---
	AnexStudioController.prototype.collectWalkthroughSteps = function() {
		var g = this.graph;
		var model = g.getModel();
		var edges = this.getAllCells(function(c) { return model.isEdge(c); });

		if (edges.length === 0) {
			return this.getAllCells(function(c) { return model.isVertex(c); }).map(function(v, idx) {
				return {
					label: 'Node ' + (idx + 1) + ': ' + stripHtml(v.value || v.id),
					cells: [v]
				};
			});
		}

		edges.sort(function(a, b) {
			var av = String(a.value || '');
			var bv = String(b.value || '');
			var an = av.match(/^(\d+)\s*[.):-]/);
			var bn = bv.match(/^(\d+)\s*[.):-]/);
			if (an && bn) return Number(an[1]) - Number(bn[1]);
			if (an) return -1;
			if (bn) return 1;
			var ag = a.source && a.source.geometry ? a.source.geometry : { x: 0, y: 0 };
			var bg = b.source && b.source.geometry ? b.source.geometry : { x: 0, y: 0 };
			return (ag.x - bg.x) || (ag.y - bg.y);
		});

		return edges.map(function(edge, idx) {
			var src = model.getTerminal(edge, true);
			var dst = model.getTerminal(edge, false);
			var focus = [edge];
			if (src) focus.push(src);
			if (dst) focus.push(dst);

			var edgeTxt = stripHtml(edge.value || '');
			var srcTxt = src ? stripHtml(src.value || 'Source') : 'Source';
			var dstTxt = dst ? stripHtml(dst.value || 'Target') : 'Target';
			var desc = edgeTxt ? (srcTxt + ' --[' + edgeTxt + ']--> ' + dstTxt) : (srcTxt + ' -> ' + dstTxt);
			return {
				label: 'Step ' + (idx + 1) + '/' + edges.length + ': ' + desc,
				cells: focus
			};
		});
	};

	AnexStudioController.prototype.toggleWalkthrough = function() {
		if (this.walkState.active) {
			this.exitWalkthrough();
			return;
		}
		if (this.quizState.active) this.exitQuizMode();

		var steps = this.collectWalkthroughSteps();
		if (!steps.length) {
			this.showToast('Load a template or add connected nodes first');
			return;
		}
		this.walkState.active = true;
		this.walkState.steps = steps;
		this.walkState.index = 0;
		this.renderWalkthroughStep();
		this.updateModeButtons();
	};

	AnexStudioController.prototype.exitWalkthrough = function() {
		this.walkState.active = false;
		clearInterval(this.walkState.timer);
		this.walkState.timer = null;
		this.applyWalkthroughVisuals(null);
		this.hudBanner.style.display = 'none';
		this.updateModeButtons();
	};

	AnexStudioController.prototype.renderWalkthroughStep = function() {
		if (!this.walkState.active) return;
		var step = this.walkState.steps[this.walkState.index];
		if (!step) return;
		this.applyWalkthroughVisuals(step.cells);
		if (step.cells[0]) {
			this.graph.scrollCellToVisible(step.cells[0], true);
		}
		this.showWalkthroughHud(step.label);
	};

	AnexStudioController.prototype.applyWalkthroughVisuals = function(activeCells) {
		var g = this.graph;
		var all = this.getAllCells();
		var activeSet = activeCells ? new Set(activeCells) : null;

		for (var i = 0; i < all.length; i++) {
			var st = g.view.getState(all[i]);
			if (!st) continue;
			var opacity = !activeSet ? '' : (activeSet.has(all[i]) ? '1' : '0.2');
			if (st.shape && st.shape.node) st.shape.node.style.opacity = opacity;
			if (st.text && st.text.node) st.text.node.style.opacity = opacity;
		}
	};

	// --- 4. Student Practice / Quiz Mode ---
	AnexStudioController.prototype.toggleQuizMode = function() {
		if (this.quizState.active) {
			this.exitQuizMode();
			return;
		}
		if (this.walkState.active) this.exitWalkthrough();

		var model = this.graph.getModel();
		var cells = this.getAllCells(function(c) {
			return (model.isVertex(c) || model.isEdge(c)) && String(c.value || '').trim().length > 0;
		});
		if (!cells.length) {
			this.showToast('Load a diagram with labels to practice');
			return;
		}

		this.suppressAutosave = true;
		this.quizState.active = true;
		this.quizState.originals.clear();
		this.quizState.revealed.clear();
		this.quizState.hiddenOrder = cells.map(function(c) { return c.id; });

		model.beginUpdate();
		try {
			cells.forEach(function(cell, idx) {
				this.quizState.originals.set(cell.id, cell.value);
				model.setValue(cell, '? [' + (idx + 1) + ']');
			}, this);
		} finally {
			model.endUpdate();
		}

		this.showQuizHud();
		this.updateModeButtons();
		this.showToast('Quiz Mode ON: Click any "? [n]" label to reveal');
	};

	AnexStudioController.prototype.revealQuizCell = function(cell) {
		if (!this.quizState.active || !cell || !this.quizState.originals.has(cell.id)) return;
		if (this.quizState.revealed.has(cell.id)) return;
		var model = this.graph.getModel();
		model.beginUpdate();
		try {
			model.setValue(cell, this.quizState.originals.get(cell.id));
		} finally {
			model.endUpdate();
		}
		this.quizState.revealed.add(cell.id);
		this.showQuizHud();
	};

	AnexStudioController.prototype.revealAllQuiz = function() {
		if (!this.quizState.active) return;
		var model = this.graph.getModel();
		model.beginUpdate();
		try {
			this.quizState.originals.forEach(function(val, id) {
				var c = model.getCell(id);
				if (c) model.setValue(c, val);
				this.quizState.revealed.add(id);
			}, this);
		} finally {
			model.endUpdate();
		}
		this.showQuizHud();
	};

	AnexStudioController.prototype.exitQuizMode = function() {
		if (!this.quizState.active) return;
		var model = this.graph.getModel();
		model.beginUpdate();
		try {
			this.quizState.originals.forEach(function(val, id) {
				var c = model.getCell(id);
				if (c) model.setValue(c, val);
			});
		} finally {
			model.endUpdate();
		}
		this.quizState.active = false;
		this.quizState.originals.clear();
		this.quizState.revealed.clear();
		this.quizState.hiddenOrder = [];
		this.suppressAutosave = false;
		this.hudBanner.style.display = 'none';
		this.updateModeButtons();
	};

	// --- 5. Light Blueprint Export (PNG / SVG / .anexdraw) ---
	AnexStudioController.prototype.buildDarkSvgElement = function() {
		var svg = this.graph.getSvg('#F6FAFF', 2, 28, true, null, true);
		var ns = 'http://www.w3.org/2000/svg';
		var defs = svg.querySelector('defs') || svg.insertBefore(document.createElementNS(ns, 'defs'), svg.firstChild);
		var pat = document.createElementNS(ns, 'pattern');
		pat.setAttribute('id', 'anex-cyber-grid');
		pat.setAttribute('width', '40');
		pat.setAttribute('height', '40');
		pat.setAttribute('patternUnits', 'userSpaceOnUse');
		var pPath = document.createElementNS(ns, 'path');
		pPath.setAttribute('d', 'M 40 0 L 0 0 0 40');
		pPath.setAttribute('fill', 'none');
		pPath.setAttribute('stroke', 'rgba(2,132,199,0.10)');
		pPath.setAttribute('stroke-width', '1');
		pat.appendChild(pPath);
		defs.appendChild(pat);

		var gridBg = document.createElementNS(ns, 'rect');
		gridBg.setAttribute('width', '100%');
		gridBg.setAttribute('height', '100%');
		gridBg.setAttribute('fill', 'url(#anex-cyber-grid)');

		var firstGroup = svg.querySelector('g') || null;
		if (!svg.querySelector('rect')) {
			var bg = document.createElementNS(ns, 'rect');
			bg.setAttribute('width', '100%');
			bg.setAttribute('height', '100%');
			bg.setAttribute('fill', '#F6FAFF');
			svg.insertBefore(bg, firstGroup);
		}
		svg.insertBefore(gridBg, firstGroup);
		return svg;
	};

	AnexStudioController.prototype.exportDarkDiagram = function(format) {
		var baseName = (this.ui.getBaseFilename ? this.ui.getBaseFilename(false) : 'AnexDRAW-Diagram') || 'AnexDRAW-Diagram';
		if (format === 'anexdraw') {
			var xmlBlob = new Blob([this.getXmlString()], { type: 'application/xml;charset=utf-8' });
			triggerDownload(xmlBlob, baseName + '.anexdraw');
			this.showToast('Downloaded ' + baseName + '.anexdraw');
			return;
		}

		var svg = this.buildDarkSvgElement();
		var svgMarkup = new XMLSerializer().serializeToString(svg);
		if (format === 'svg') {
			var svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
			triggerDownload(svgBlob, baseName + '-light.svg');
			this.showToast('Downloaded ' + baseName + '-light.svg');
			return;
		}

		var w = parseFloat(svg.getAttribute('width')) || 1200;
		var h = parseFloat(svg.getAttribute('height')) || 800;
		var img = new Image();
		var url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgMarkup);
		var self = this;
		img.onload = function() {
			var canvas = document.createElement('canvas');
			canvas.width = Math.max(1, Math.round(w));
			canvas.height = Math.max(1, Math.round(h));
			var ctx = canvas.getContext('2d');
			ctx.fillStyle = '#F6FAFF';
			ctx.fillRect(0, 0, canvas.width, canvas.height);
			ctx.drawImage(img, 0, 0);
			canvas.toBlob(function(blob) {
				if (blob) {
					triggerDownload(blob, baseName + '-light.png');
					self.showToast('Downloaded ' + baseName + '-light.png');
				}
			}, 'image/png');
		};
		img.src = url;
	};

	// --- 6. Auto-Save & NestJS Save / Share ---
	AnexStudioController.prototype.scheduleAutosave = function() {
		if (this.suppressAutosave || this.quizState.active) return;
		var self = this;
		clearTimeout(this.autosaveTimer);
		this.autosaveTimer = setTimeout(function() {
			self.persistAutosaveNow();
		}, 2000);
	};

	AnexStudioController.prototype.persistAutosaveNow = function() {
		try {
			var cells = this.getAllCells();
			if (!cells.length) return;
			var title = (this.ui.getBaseFilename ? this.ui.getBaseFilename(false) : 'AnexDRAW Diagram') || 'AnexDRAW Diagram';
			var payload = { title: title, xml: this.getXmlString(), updatedAt: new Date().toISOString(), count: cells.length };
			localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(payload));
		} catch (e) {}
	};

	AnexStudioController.prototype.saveToRecentHistory = function(title, xml) {
		try {
			var list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
			if (!Array.isArray(list)) list = [];
			list.unshift({ title: title, xml: xml, updatedAt: new Date().toISOString() });
			localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 8)));
		} catch (e) {}
	};

	AnexStudioController.prototype.handleStartupRestoreOrShare = function() {
		var params = new URLSearchParams(window.location.search);
		var sharedId = params.get('diagram');
		var self = this;

		if (sharedId) {
			fetch('/api/diagrams/' + encodeURIComponent(sharedId))
				.then(function(r) { return r.ok ? r.json() : null; })
				.then(function(data) {
					if (data && data.xml) {
						self.currentShareId = data.id;
						self.loadXmlString(data.xml);
						self.showToast('Loaded shared diagram: ' + data.title);
					}
				})
				.catch(function() {});
			return;
		}

		try {
			var raw = localStorage.getItem(AUTOSAVE_KEY);
			if (!raw) return;
			var saved = JSON.parse(raw);
			if (saved && saved.xml && saved.count > 0 && this.getAllCells().length === 0) {
				this.showAutosaveRestorePrompt(saved);
			}
		} catch (e) {}
	};

	// --- 7. Topology Auto-Builder ---
	AnexStudioController.prototype.generateTopologyOnCanvas = function(text) {
		var parsed = global.AnexNetLab.parseTopologyText(text);
		if (!parsed.nodes.length) {
			this.showToast('Enter flow syntax like: Client -> Firewall -> Server');
			return;
		}

		var g = this.graph;
		var model = g.getModel();
		var parent = g.getDefaultParent();
		var insertedByName = Object.create(null);

		model.beginUpdate();
		try {
			parsed.nodes.forEach(function(n) {
				var style = 'rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=' + n.color + ';fontColor=#0F172A;fontStyle=1;strokeWidth=2;';
				insertedByName[n.label] = g.insertVertex(parent, null, n.label, n.x, n.y, n.w, n.h, style);
			});
			parsed.edges.forEach(function(e) {
				var src = insertedByName[e.from];
				var dst = insertedByName[e.to];
				if (src && dst) {
					var edgeStyle = 'edgeStyle=orthogonalEdgeStyle;rounded=1;strokeColor=#0284C7;fontColor=#0284C7;strokeWidth=2;flowAnimation=1;defaultLabelBackgroundColor=page;labelBackgroundColor=default;labelPadding=2 6;';
					g.insertEdge(parent, null, '', src, dst, edgeStyle);
				}
			});
		} finally {
			model.endUpdate();
		}
		g.fit(100, false, 0, true, false, false);
		this.showToast('Generated ' + parsed.nodes.length + ' nodes and ' + parsed.edges.length + ' animated links');
	};

	// --- UI Construction ---
	AnexStudioController.prototype.buildUI = function() {
		var self = this;

		// Bottom Floating Dock
		var dock = document.createElement('div');
		dock.id = 'anex-studio-dock';
		dock.innerHTML = [
			'<div class="anex-dock-group">',
			'  <button type="button" class="anex-pill-btn active" id="anex-flow-toggle" title="Pause or Resume line animation">&#9654; Flow</button>',
			'  <select class="anex-pill-select" id="anex-flow-speed" title="Packet flow speed">',
			'    <option value="1200">Slow</option>',
			'    <option value="500" selected>Normal</option>',
			'    <option value="200">Fast</option>',
			'  </select>',
			'  <select class="anex-pill-select" id="anex-flow-type" title="Animation style">',
			'    <option value="dash" selected>Dash</option>',
			'    <option value="dot">Dot</option>',
			'    <option value="ring">Ring</option>',
			'  </select>',
			'</div>',
			'<span class="anex-dock-sep"></span>',
			'<button type="button" class="anex-pill-btn accent-emerald" id="anex-walk-btn" title="Step-by-step packet walkthrough">&#127916; Walkthrough</button>',
			'<button type="button" class="anex-pill-btn accent-amber" id="anex-quiz-btn" title="Hide labels to test yourself">&#127891; Quiz</button>',
			'<button type="button" class="anex-pill-btn" id="anex-dark-btn" title="Apply Light Glass style to selected or all shapes">&#10024; Light Glass</button>',
			'<span class="anex-dock-sep"></span>',
			'<button type="button" class="anex-pill-btn" id="anex-tools-btn" title="CIDR, Topology Builder, Export & Share">&#9881; Lab Tools</button>'
		].join('');
		document.body.appendChild(dock);
		this.dockEl = dock;

		// HUD Banner (Walkthrough / Quiz)
		var hud = document.createElement('div');
		hud.id = 'anex-hud-banner';
		hud.innerHTML = '<span id="anex-hud-text"></span><div id="anex-hud-actions" class="anex-row"></div>';
		document.body.appendChild(hud);
		this.hudBanner = hud;
		this.hudText = document.getElementById('anex-hud-text');
		this.hudActions = document.getElementById('anex-hud-actions');

		// Minimap & Zoom Pill
		var miniWrap = document.createElement('div');
		miniWrap.id = 'anex-minimap-wrap';
		miniWrap.innerHTML = [
			'<div id="anex-minimap-canvas"></div>',
			'<div class="anex-zoom-bar">',
			'  <button type="button" class="anex-pill-btn" id="anex-zoom-out" title="Zoom Out">-</button>',
			'  <button type="button" class="anex-pill-btn" id="anex-zoom-pct" title="Reset 100%">100%</button>',
			'  <button type="button" class="anex-pill-btn" id="anex-zoom-in" title="Zoom In">+</button>',
			'  <button type="button" class="anex-pill-btn" id="anex-zoom-fit" title="Fit Diagram">Fit</button>',
			'  <button type="button" class="anex-pill-btn" id="anex-minimap-toggle" title="Toggle Minimap">Map</button>',
			'</div>'
		].join('');
		document.body.appendChild(miniWrap);
		this.minimapWrap = miniWrap;
		this.minimapCanvas = document.getElementById('anex-minimap-canvas');
		this.zoomPctBtn = document.getElementById('anex-zoom-pct');

		// Tools Drawer
		var panel = document.createElement('div');
		panel.id = 'anex-studio-panel';
		panel.innerHTML = [
			'<div class="anex-panel-hdr">',
			'  <div class="anex-panel-title">&#128736; AnexDRAW Student &amp; Network Lab Tools</div>',
			'  <button type="button" class="anex-icon-close" id="anex-panel-close">&times;</button>',
			'</div>',
			'<div class="anex-tabs">',
			'  <button type="button" class="anex-tab-btn active" data-tab="cidr">CIDR &amp; Ports</button>',
			'  <button type="button" class="anex-tab-btn" data-tab="topo">Auto Topology</button>',
			'  <button type="button" class="anex-tab-btn" data-tab="export">Light Export</button>',
			'  <button type="button" class="anex-tab-btn" data-tab="share">Save &amp; Share</button>',
			'</div>',
			'<div class="anex-panel-body" id="anex-panel-body"></div>'
		].join('');
		document.body.appendChild(panel);
		this.panelEl = panel;
		this.panelBody = document.getElementById('anex-panel-body');

		// Toast & Autosave Restore Prompt
		var toast = document.createElement('div');
		toast.id = 'anex-studio-toast';
		document.body.appendChild(toast);
		this.toastEl = toast;

		var autoToast = document.createElement('div');
		autoToast.id = 'anex-autosave-toast';
		document.body.appendChild(autoToast);
		this.autoToastEl = autoToast;

		// Dock Listeners
		document.getElementById('anex-flow-toggle').onclick = function() {
			self.flowEnabled = !self.flowEnabled;
			self.applyFlowSettings();
			self.showToast(self.flowEnabled ? 'Flow Animation Enabled' : 'Flow Animation Paused');
		};
		document.getElementById('anex-flow-speed').onchange = function(e) {
			self.flowSpeed = e.target.value;
			self.flowEnabled = true;
			self.applyFlowSettings();
		};
		document.getElementById('anex-flow-type').onchange = function(e) {
			self.flowType = e.target.value;
			self.flowEnabled = true;
			self.applyFlowSettings();
		};
		document.getElementById('anex-walk-btn').onclick = function() { self.toggleWalkthrough(); };
		document.getElementById('anex-quiz-btn').onclick = function() { self.toggleQuizMode(); };
		document.getElementById('anex-dark-btn').onclick = function() { self.applyCyberDarkToSelection(); };
		document.getElementById('anex-tools-btn').onclick = function() {
			var ws = self.ui && self.ui.__anexWorkspaceMounted;
			if (ws) {
				var alreadyOpen = ws.activeTab === 'lab' && !ws.collapsed;
				ws.setCollapsed(alreadyOpen);
				if (!alreadyOpen) ws.openTab('lab', self.activeTab);
				document.getElementById('anex-tools-btn').classList.toggle('active', !alreadyOpen);
				return;
			}
			var open = panel.style.display === 'flex';
			panel.style.display = open ? 'none' : 'flex';
			document.getElementById('anex-tools-btn').classList.toggle('active', !open);
			if (!open) self.renderTabContent();
			self.syncPositions();
		};
		document.getElementById('anex-panel-close').onclick = function() {
			panel.style.display = 'none';
			document.getElementById('anex-tools-btn').classList.remove('active');
		};

		panel.querySelectorAll('.anex-tab-btn').forEach(function(tabBtn) {
			tabBtn.onclick = function() {
				self.activeTab = tabBtn.getAttribute('data-tab');
				panel.querySelectorAll('.anex-tab-btn').forEach(function(b) {
					b.classList.toggle('active', b === tabBtn);
				});
				self.renderTabContent();
			};
		});

		// Zoom & Minimap Listeners
		document.getElementById('anex-zoom-out').onclick = function() { self.graph.zoomOut(); };
		document.getElementById('anex-zoom-in').onclick = function() { self.graph.zoomIn(); };
		document.getElementById('anex-zoom-pct').onclick = function() { self.graph.zoomTo(1); };
		document.getElementById('anex-zoom-fit').onclick = function() { self.graph.fit(90, false, 0, true, false, false); };
		document.getElementById('anex-minimap-toggle').onclick = function() {
			self.minimapCollapsed = !self.minimapCollapsed;
			self.minimapCanvas.style.display = self.minimapCollapsed ? 'none' : 'block';
			document.getElementById('anex-minimap-toggle').classList.toggle('active', !self.minimapCollapsed);
			self.syncPositions();
		};
		document.getElementById('anex-minimap-toggle').classList.add('active');

		dock.style.display = 'flex';
		miniWrap.style.display = 'flex';
	};

	AnexStudioController.prototype.updateFlowButtons = function() {
		var toggleBtn = document.getElementById('anex-flow-toggle');
		if (!toggleBtn) return;
		toggleBtn.classList.toggle('active', this.flowEnabled);
		toggleBtn.innerHTML = this.flowEnabled ? '&#9654; Flow' : '&#9208; Flow';
	};

	AnexStudioController.prototype.updateModeButtons = function() {
		var walkBtn = document.getElementById('anex-walk-btn');
		var quizBtn = document.getElementById('anex-quiz-btn');
		if (walkBtn) walkBtn.classList.toggle('active', this.walkState.active);
		if (quizBtn) quizBtn.classList.toggle('active', this.quizState.active);
	};

	AnexStudioController.prototype.showWalkthroughHud = function(label) {
		var self = this;
		this.hudText.textContent = label;
		this.hudActions.innerHTML = '';

		var prevBtn = makeMiniBtn('Prev', function() {
			self.walkState.index = (self.walkState.index - 1 + self.walkState.steps.length) % self.walkState.steps.length;
			self.renderWalkthroughStep();
		});
		var playBtn = makeMiniBtn(this.walkState.timer ? 'Pause' : 'Auto', function() {
			if (self.walkState.timer) {
				clearInterval(self.walkState.timer);
				self.walkState.timer = null;
			} else {
				self.walkState.timer = setInterval(function() {
					self.walkState.index = (self.walkState.index + 1) % self.walkState.steps.length;
					self.renderWalkthroughStep();
				}, 2200);
			}
			self.showWalkthroughHud(self.walkState.steps[self.walkState.index].label);
		});
		var nextBtn = makeMiniBtn('Next', function() {
			self.walkState.index = (self.walkState.index + 1) % self.walkState.steps.length;
			self.renderWalkthroughStep();
		});
		var exitBtn = makeMiniBtn('Exit', function() { self.exitWalkthrough(); });

		this.hudActions.appendChild(prevBtn);
		this.hudActions.appendChild(playBtn);
		this.hudActions.appendChild(nextBtn);
		this.hudActions.appendChild(exitBtn);
		this.hudBanner.style.display = 'flex';
		this.syncPositions();
	};

	AnexStudioController.prototype.showQuizHud = function() {
		var self = this;
		var total = this.quizState.hiddenOrder.length;
		var rev = this.quizState.revealed.size;
		this.hudText.textContent = 'Quiz Mode: Revealed ' + rev + ' / ' + total + ' (Click ? labels)';
		this.hudActions.innerHTML = '';
		this.hudActions.appendChild(makeMiniBtn('Reveal All', function() { self.revealAllQuiz(); }));
		this.hudActions.appendChild(makeMiniBtn('Exit Quiz', function() { self.exitQuizMode(); }));
		this.hudBanner.style.display = 'flex';
		this.syncPositions();
	};

	AnexStudioController.prototype.showAutosaveRestorePrompt = function(saved) {
		var self = this;
		this.autoToastEl.innerHTML = '<span>Unsaved session found: <strong>' + escapeHtml(saved.title) + '</strong> (' + saved.count + ' items)</span>';
		this.autoToastEl.appendChild(makeMiniBtn('Restore', function() {
			self.loadXmlString(saved.xml);
			self.autoToastEl.style.display = 'none';
			self.showToast('Session restored');
		}));
		this.autoToastEl.appendChild(makeMiniBtn('Dismiss', function() {
			self.autoToastEl.style.display = 'none';
		}));
		this.autoToastEl.style.display = 'flex';
	};

	// --- Tab Panels ---
	AnexStudioController.prototype.openTab = function(tabName) {
		this.activeTab = tabName || 'cidr';
		if (this.ui && this.ui.__anexWorkspaceMounted) {
			this.ui.__anexWorkspaceMounted.openTab('lab', this.activeTab);
			var tb = document.getElementById('anex-tools-btn');
			if (tb) tb.classList.add('active');
			return;
		}
		if (this.panelEl) {
			this.panelEl.style.display = 'flex';
			var toolsBtn = document.getElementById('anex-tools-btn');
			if (toolsBtn) toolsBtn.classList.add('active');
			this.panelEl.querySelectorAll('.anex-tab-btn').forEach(function(b) {
				b.classList.toggle('active', b.getAttribute('data-tab') === this.activeTab);
			}, this);
			this.renderTabContent();
			this.syncPositions();
		}
	};

	AnexStudioController.prototype.renderTabContent = function() {
		if (this.activeTab === 'cidr') return this.renderCidrTab();
		if (this.activeTab === 'topo') return this.renderTopologyTab();
		if (this.activeTab === 'export') return this.renderExportTab();
		return this.renderShareTab();
	};

	AnexStudioController.prototype.renderCidrTab = function() {
		var self = this;
		this.panelBody.innerHTML = [
			'<div class="anex-card">',
			'  <div class="anex-label">IPv4 Subnet / CIDR Calculator</div>',
			'  <div class="anex-row">',
			'    <input class="anex-input" id="anex-cidr-in" value="192.168.10.0/24" placeholder="e.g. 10.0.1.0/26">',
			'    <button type="button" class="anex-btn" id="anex-cidr-apply">Apply Node</button>',
			'  </div>',
			'  <div class="anex-grid-2" id="anex-cidr-out"></div>',
			'</div>',
			'<div class="anex-card">',
			'  <div class="anex-label">Quick TCP/UDP Ports (Click to Append to Node)</div>',
			'  <div class="anex-chip-grid" id="anex-port-chips"></div>',
			'</div>'
		].join('');

		var input = document.getElementById('anex-cidr-in');
		var out = document.getElementById('anex-cidr-out');
		var updateCalc = function() {
			var res = global.AnexNetLab.parseCidr(input.value);
			if (res.error) {
				out.innerHTML = '<div class="anex-kv" style="grid-column:span 2"><span>Error</span><strong style="color:#EF4444">' + escapeHtml(res.error) + '</strong></div>';
				return null;
			}
			out.innerHTML = [
				kvHtml('Network', res.network),
				kvHtml('Mask', res.mask),
				kvHtml('First Usable', res.firstHost),
				kvHtml('Last Usable', res.lastHost),
				kvHtml('Broadcast', res.broadcast),
				kvHtml('Usable Hosts', res.usableHosts)
			].join('');
			return res;
		};
		input.oninput = updateCalc;
		var currentCalc = updateCalc();

		document.getElementById('anex-cidr-apply').onclick = function() {
			currentCalc = updateCalc();
			if (!currentCalc) return;
			var sel = self.graph.getSelectionCell();
			if (!sel) {
				self.showToast('Select a router/subnet node first');
				return;
			}
			var prev = String(sel.value || '').trim();
			var block = currentCalc.cidr + '\nMask: ' + currentCalc.mask + '\nRange: ' + currentCalc.firstHost + ' - ' + currentCalc.lastHost;
			self.graph.getModel().beginUpdate();
			try {
				self.graph.getModel().setValue(sel, prev ? (prev + '\n' + block) : block);
			} finally {
				self.graph.getModel().endUpdate();
			}
			self.showToast('Applied subnet info to selected node');
		};

		var chips = document.getElementById('anex-port-chips');
		global.AnexNetLab.COMMON_PORTS.forEach(function(p) {
			var chip = document.createElement('button');
			chip.type = 'button';
			chip.className = 'anex-chip';
			chip.textContent = p.name + ' (' + p.port + ')';
			chip.onclick = function() {
				var sel = self.graph.getSelectionCell();
				if (!sel) {
					self.showToast('Select a node or line first');
					return;
				}
				var cur = String(sel.value || '').trim();
				var tag = p.name + ':' + p.port + '/' + p.proto;
				self.graph.getModel().beginUpdate();
				try {
					self.graph.getModel().setValue(sel, cur ? (cur + ' [' + tag + ']') : tag);
				} finally {
					self.graph.getModel().endUpdate();
				}
				self.showToast('Inserted ' + tag);
			};
			chips.appendChild(chip);
		});
	};

	AnexStudioController.prototype.renderTopologyTab = function() {
		var self = this;
		this.panelBody.innerHTML = [
			'<div class="anex-card">',
			'  <div class="anex-label">Quick Presets</div>',
			'  <div class="anex-chip-grid" id="anex-topo-presets"></div>',
			'</div>',
			'<div class="anex-card">',
			'  <div class="anex-label">Flow Syntax (Stage1 -&gt; Stage2, Branch -&gt; DB)</div>',
			'  <textarea class="anex-textarea" id="anex-topo-input"></textarea>',
			'  <div class="anex-row">',
			'    <button type="button" class="anex-btn" id="anex-topo-build" style="flex:1">Generate Animated Topology</button>',
			'  </div>',
			'</div>'
		].join('');

		var ta = document.getElementById('anex-topo-input');
		ta.value = global.AnexNetLab.TOPOLOGY_PRESETS.campus;

		var presetsBox = document.getElementById('anex-topo-presets');
		[
			{ id: 'campus', name: 'Campus LAN' },
			{ id: 'cloud', name: 'Cloud WAF + LB' },
			{ id: 'vpn', name: 'IPsec VPN' },
			{ id: 'microservices', name: 'Microservices' }
		].forEach(function(item) {
			var b = document.createElement('button');
			b.type = 'button';
			b.className = 'anex-chip';
			b.textContent = item.name;
			b.onclick = function() { ta.value = global.AnexNetLab.TOPOLOGY_PRESETS[item.id]; };
			presetsBox.appendChild(b);
		});

		document.getElementById('anex-topo-build').onclick = function() {
			self.generateTopologyOnCanvas(ta.value);
		};
	};

	AnexStudioController.prototype.renderExportTab = function() {
		var self = this;
		this.panelBody.innerHTML = [
			'<div class="anex-card">',
			'  <div class="anex-label">High-Res Light Blueprint Exports</div>',
			'  <div style="font-size:11.5px;color:#475569;line-height:1.45;">Exports your diagram with the #F6FAFF glossy blueprint grid background baked in cleanly for lab records, reports, and slides.</div>',
			'  <div class="anex-row">',
			'    <button type="button" class="anex-btn" id="anex-exp-png" style="flex:1">Export Light PNG (2x)</button>',
			'    <button type="button" class="anex-btn secondary" id="anex-exp-svg" style="flex:1">Export Light SVG</button>',
			'  </div>',
			'  <button type="button" class="anex-btn secondary" id="anex-exp-xml">Download .anexdraw Project File</button>',
			'</div>'
		].join('');
		document.getElementById('anex-exp-png').onclick = function() { self.exportDarkDiagram('png'); };
		document.getElementById('anex-exp-svg').onclick = function() { self.exportDarkDiagram('svg'); };
		document.getElementById('anex-exp-xml').onclick = function() { self.exportDarkDiagram('anexdraw'); };
	};

	AnexStudioController.prototype.renderShareTab = function() {
		var self = this;
		var defaultTitle = (this.ui.getBaseFilename ? this.ui.getBaseFilename(false) : 'Lab Topology') || 'Lab Topology';
		this.panelBody.innerHTML = [
			'<div class="anex-card">',
			'  <div class="anex-label">Save &amp; Generate Share Link (/api/diagrams)</div>',
			'  <input class="anex-input" id="anex-save-title" placeholder="Diagram Title" value="' + escapeHtml(defaultTitle) + '">',
			'  <div class="anex-row">',
			'    <input class="anex-input" id="anex-save-author" placeholder="Student / Author Name" value="Student">',
			'    <button type="button" class="anex-btn" id="anex-save-btn">Save &amp; Copy Link</button>',
			'    <button type="button" class="anex-btn secondary" id="anex-share-print-btn" title="Open Printer Setup">&#128424; Print</button>',
			'  </div>',
			'  <div id="anex-share-url-box" style="font-size:11px;color:#0284C7;word-break:break-all;"></div>',
			'</div>',
			'<div class="anex-card">',
			'  <div class="anex-label">Saved Workspace Diagrams</div>',
			'  <div id="anex-saved-list" style="display:flex;flex-direction:column;gap:6px;">Loading...</div>',
			'</div>'
		].join('');

		var shareBox = document.getElementById('anex-share-url-box');
		if (this.currentShareId) {
			shareBox.textContent = window.location.origin + '/?diagram=' + this.currentShareId;
		}

		var refreshList = function() {
			var box = document.getElementById('anex-saved-list');
			if (!box) return;
			fetch('/api/diagrams')
				.then(function(r) { return r.json(); })
				.then(function(data) {
					var items = (data && data.diagrams) || [];
					box.innerHTML = '';
					if (!items.length) {
						box.innerHTML = '<div style="font-size:11px;color:#64748B;">No diagrams saved on server yet.</div>';
						return;
					}
					items.forEach(function(item) {
						var row = document.createElement('div');
						row.className = 'anex-saved-item';
						row.innerHTML = '<div class="anex-saved-meta"><strong>' + escapeHtml(item.title) + '</strong><small>' + escapeHtml(item.author) + ' &bull; ' + item.cellCount + ' cells</small></div>';
						var acts = document.createElement('div');
						acts.className = 'anex-row';
						acts.appendChild(makeMiniBtn('Open', function() {
							fetch('/api/diagrams/' + encodeURIComponent(item.id))
								.then(function(r) { return r.json(); })
								.then(function(full) {
									if (full && full.xml) {
										self.currentShareId = full.id;
										window.history.replaceState(null, '', '/?diagram=' + encodeURIComponent(full.id));
										self.loadXmlString(full.xml);
										self.showToast('Opened ' + full.title);
									}
								});
						}));
						acts.appendChild(makeMiniBtn('Del', function() {
							fetch('/api/diagrams/' + encodeURIComponent(item.id), { method: 'DELETE' })
								.then(function() { refreshList(); });
						}));
						row.appendChild(acts);
						box.appendChild(row);
					});
				})
				.catch(function() {
					box.innerHTML = '<div style="font-size:11px;color:#DC2626;">Failed to fetch diagrams.</div>';
				});
		};
		refreshList();

		var printFromShareBtn = document.getElementById('anex-share-print-btn');
		if (printFromShareBtn) {
			printFromShareBtn.onclick = function() {
				if (global.AnexPrint && typeof global.AnexPrint.open === 'function') {
					global.AnexPrint.open();
				}
			};
		}

		document.getElementById('anex-save-btn').onclick = function() {
			var title = document.getElementById('anex-save-title').value;
			var author = document.getElementById('anex-save-author').value;
			var xml = self.getXmlString();
			fetch('/api/diagrams', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					id: self.currentShareId || undefined,
					title: title,
					author: author,
					xml: xml
				})
			})
				.then(function(r) { return r.json(); })
				.then(function(saved) {
					if (saved && saved.id) {
						self.currentShareId = saved.id;
						var shareUrl = window.location.origin + '/?diagram=' + encodeURIComponent(saved.id);
						window.history.replaceState(null, '', '/?diagram=' + encodeURIComponent(saved.id));
						shareBox.textContent = shareUrl;
						self.saveToRecentHistory(saved.title, xml);
						if (navigator.clipboard && navigator.clipboard.writeText) {
							navigator.clipboard.writeText(shareUrl).catch(function() {});
						}
						self.showToast('Saved! Share link copied');
						refreshList();
					}
				})
				.catch(function() {
					self.showToast('Failed to save diagram');
				});
		};
	};

	AnexStudioController.prototype.initMinimap = function() {
		if (global.mxOutline && this.minimapCanvas) {
			this.minimapCanvas.style.colorScheme = 'light';
			this.outline = new global.mxOutline(this.graph, this.minimapCanvas);
		}
	};

	AnexStudioController.prototype.bindEvents = function() {
		var self = this;
		var g = this.graph;

		var updateZoomLabel = function() {
			if (self.zoomPctBtn) {
				self.zoomPctBtn.textContent = Math.round((g.view.scale || 1) * 100) + '%';
			}
		};
		g.view.addListener(global.mxEvent.SCALE, updateZoomLabel);
		g.view.addListener(global.mxEvent.SCALE_AND_TRANSLATE, updateZoomLabel);
		g.view.addListener(global.mxEvent.AFTER_RENDER, function() {
			if (self.walkState.active) {
				var step = self.walkState.steps[self.walkState.index];
				self.applyWalkthroughVisuals(step ? step.cells : null);
			}
		});
		g.getModel().addListener(global.mxEvent.CHANGE, function() {
			self.scheduleAutosave();
			if (self.darkStyleState && self.darkStyleState.active) {
				var anyAlive = self.darkStyleState.snapshots.some(function(entry) {
					return entry && entry.cell && g.getModel().contains(entry.cell);
				});
				if (!anyAlive) {
					self.resetDarkStyleState();
				}
			}
		});
		g.addListener(global.mxEvent.CLICK, function(_sender, evt) {
			if (!self.quizState.active) return;
			var cell = evt.getProperty('cell');
			if (cell) self.revealQuizCell(cell);
		});

		window.addEventListener('resize', function() { self.syncPositions(); });
		window.addEventListener('mouseup', function() { setTimeout(function() { self.syncPositions(); }, 40); });
		setInterval(function() { self.syncPositions(); }, 700);
	};

	AnexStudioController.prototype.syncPositions = function() {
		var container = document.querySelector('.geDiagramContainer');
		if (!container) return;
		var r = container.getBoundingClientRect();
		if (r.width <= 0 || r.height <= 0) return;

		var miniW = this.minimapWrap ? (this.minimapWrap.offsetWidth || 170) : 170;
		var miniH = this.minimapWrap ? (this.minimapWrap.offsetHeight || 138) : 138;
		var dockW = this.dockEl ? (this.dockEl.offsetWidth || 560) : 560;
		var centerX = r.left + r.width / 2;

		if (this.minimapWrap) {
			this.minimapWrap.style.left = Math.max(r.left + 8, r.right - miniW - 12) + 'px';
			this.minimapWrap.style.top = Math.max(r.top + 8, r.bottom - miniH - 12) + 'px';
		}
		if (this.dockEl) {
			var maxDockRight = r.right - miniW - 22;
			var desiredLeft = centerX - dockW / 2;
			if (desiredLeft + dockW > maxDockRight) {
				desiredLeft = Math.max(r.left + 10, maxDockRight - dockW);
			}
			this.dockEl.style.left = Math.max(r.left + 10, desiredLeft) + 'px';
			this.dockEl.style.top = (r.bottom - 44) + 'px';
			this.dockEl.style.transform = 'none';
			this.dockEl.style.maxWidth = Math.max(260, r.width - miniW - 34) + 'px';
		}
		if (this.hudBanner && this.hudBanner.style.display === 'flex') {
			this.hudBanner.style.left = centerX + 'px';
			this.hudBanner.style.top = (r.top + 12) + 'px';
			this.hudBanner.style.transform = 'translateX(-50%)';
		}
		if (this.panelEl && this.panelEl.style.display === 'flex') {
			this.panelEl.style.left = centerX + 'px';
			this.panelEl.style.bottom = (window.innerHeight - r.bottom + 54) + 'px';
			this.panelEl.style.transform = 'translateX(-50%)';
		}
	};

	// Helpers
	function stripHtml(val) {
		var tmp = document.createElement('div');
		tmp.innerHTML = String(val || '');
		return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
	}

	function escapeHtml(str) {
		return String(str || '').replace(/[&<>"']/g, function(ch) {
			return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
		});
	}

	function kvHtml(k, v) {
		return '<div class="anex-kv"><span>' + escapeHtml(k) + '</span><strong>' + escapeHtml(v) + '</strong></div>';
	}

	function makeMiniBtn(label, onClick) {
		var b = document.createElement('button');
		b.type = 'button';
		b.className = 'anex-pill-btn';
		b.textContent = label;
		b.onclick = onClick;
		return b;
	}

	function triggerDownload(blob, filename) {
		var url = URL.createObjectURL(blob);
		var a = document.createElement('a');
		a.href = url;
		a.download = filename;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
	}

	global.AnexStudio = {
		mount: function(ui) {
			if (!ui || !ui.editor || !ui.editor.graph || ui.__anexStudioMounted) return null;
			ui.__anexStudioMounted = new AnexStudioController(ui);
			return ui.__anexStudioMounted;
		}
	};
})(window);
