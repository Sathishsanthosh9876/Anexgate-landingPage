(function(global) {
	'use strict';

	var AUTOSAVE_KEY = 'anexdraw_autosave_current_v1';
	var RECENT_KEY = 'anexdraw_recent_diagrams_v1';
	var UPLOADS_KEY = 'anexdraw_uploads_v1';
	var FAV_TEMPLATES_KEY = 'anexdraw_fav_templates_v1';
	var CANVAS_THEME_KEY = 'anexdraw_canvas_theme_v1';

	function tabIco(inner, size, extraCls) {
		var s = size || 12;
		var cls = 'anex-tab-ico' + (extraCls ? (' ' + extraCls) : '');
		return '<span class="' + cls + '"><svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg></span>';
	}

	var RAIL_ITEMS = [
		{ id: 'elements', label: 'Elements', desc: 'Click Quick Add or drag shapes onto canvas', icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2.2" fill="currentColor" fill-opacity="0.18"/><circle cx="17" cy="7" r="4" fill="currentColor" fill-opacity="0.24"/><polygon class="anex-ico-diamond" points="7.5 13 12 17.5 7.5 22 3 17.5" fill="currentColor" fill-opacity="0.28"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" fill="currentColor" fill-opacity="0.14"/></svg>' },
		{ id: 'text', label: 'Text', desc: 'Headings, sticky notes, step badges & callouts', icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3.5" width="18" height="4.5" rx="1.6" fill="currentColor" fill-opacity="0.2"/><path d="M5 4.5v2M19 4.5v2M12 6v14M8.5 20h7"/><line class="anex-ico-cursor" x1="18.5" y1="11.5" x2="18.5" y2="18.5" stroke-width="2.2"/></svg>' },
		{ id: 'edit', label: 'Edit', desc: 'Style presets, colors, borders, text & arrange', badge: true, icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle class="anex-ico-knob1" cx="8.5" cy="6" r="2.6" fill="currentColor" fill-opacity="0.28"/><circle class="anex-ico-knob2" cx="15.5" cy="12" r="2.6" fill="currentColor" fill-opacity="0.32"/><circle class="anex-ico-knob3" cx="10.5" cy="18" r="2.6" fill="currentColor" fill-opacity="0.28"/></svg>' },
		{ id: 'layout', label: 'Layout', desc: 'Auto-arrange, align, page size & canvas glow', icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3.2" fill="currentColor" fill-opacity="0.1"/><rect class="anex-ico-card-back" x="5.5" y="5.5" width="13" height="4.5" rx="1.2" fill="currentColor" fill-opacity="0.28"/><rect x="5.5" y="12.5" width="5.5" height="6" rx="1.2" fill="currentColor" fill-opacity="0.2"/><rect x="13" y="12.5" width="5.5" height="6" rx="1.2" fill="currentColor" fill-opacity="0.2"/></svg>' },
		{ id: 'templates', label: 'Templates', desc: '190+ starter diagrams, favorites & blueprints', icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect class="anex-ico-card-back" x="3.5" y="5" width="12.5" height="15" rx="2.5" fill="currentColor" fill-opacity="0.16"/><rect x="7" y="3.5" width="12.5" height="15" rx="2.5" fill="currentColor" fill-opacity="0.22"/><path d="M10.5 8.5h5.5M10.5 12h4"/><path class="anex-ico-spark" d="M19.5 15l1.1 2.4 2.4 1.1-2.4 1.1-1.1 2.4-1.1-2.4-2.4-1.1 2.4-1.1z" fill="currentColor" fill-opacity="0.45"/></svg>' },
		{ id: 'recent', label: 'Recent', desc: 'Snapshots, autosave history & cloud projects', icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.16"/><circle cx="12" cy="12" r="5.5" stroke-dasharray="2 2.5" stroke-opacity="0.45"/><path class="anex-ico-hand" d="M12 7v5l3.5 2"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>' },
		{ id: 'upload', label: 'Upload', desc: 'Images, brand badges, SVGs & .anexdraw files', icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3" fill="currentColor" fill-opacity="0.16"/><g class="anex-ico-upload-arrow"><polyline points="17 8.5 12 3.5 7 8.5"/><line x1="12" y1="3.5" x2="12" y2="16"/></g></svg>' },
		{ id: 'lab', label: 'Lab', desc: 'CIDR calculator, topology AI, export & share', icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v5.5L5.2 17.3A2.4 2.4 0 0 0 7.3 21h9.4a2.4 2.4 0 0 0 2.1-3.7L14 8.5V3"/><path d="M6.8 15h10.4L18.5 17.5A2 2 0 0 1 16.7 20.5H7.3A2 2 0 0 1 5.5 17.5z" fill="currentColor" fill-opacity="0.28" stroke="none"/><circle class="anex-ico-bubble1" cx="10.5" cy="17.5" r="1.1" fill="currentColor"/><circle class="anex-ico-bubble2" cx="14" cy="15.5" r="0.95" fill="currentColor"/></svg>' }
	];

	var CANVAS_THEMES = [
		{ id: 'prism-ice', name: 'Prism Ice', swatch: 'linear-gradient(135deg, #E0F2FE 0%, #EDE9FE 55%, #F6FAFF 100%)', bgColor: '#F6FAFF', bgImage: 'radial-gradient(circle at 18% 20%, rgba(10, 156, 255, 0.09) 0%, transparent 45%), radial-gradient(circle at 82% 78%, rgba(124, 58, 237, 0.07) 0%, transparent 48%), linear-gradient(to right, rgba(2, 132, 199, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(2, 132, 199, 0.08) 1px, transparent 1px), linear-gradient(to right, rgba(148, 163, 184, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.07) 1px, transparent 1px)' },
		{ id: 'pure-pearl', name: 'Pure Pearl', swatch: 'linear-gradient(135deg, #FFFFFF 0%, #F1F5F9 100%)', bgColor: '#FFFFFF', bgImage: 'linear-gradient(to right, rgba(148, 163, 184, 0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.10) 1px, transparent 1px), linear-gradient(to right, rgba(203, 213, 225, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(203, 213, 225, 0.12) 1px, transparent 1px)' },
		{ id: 'lavender-cloud', name: 'Lavender Glow', swatch: 'linear-gradient(135deg, #EDE9FE 0%, #E0E7FF 50%, #F8FAFC 100%)', bgColor: '#F7F6FF', bgImage: 'radial-gradient(circle at 16% 18%, rgba(124, 58, 237, 0.09) 0%, transparent 46%), radial-gradient(circle at 84% 82%, rgba(14, 165, 233, 0.07) 0%, transparent 46%), linear-gradient(to right, rgba(99, 102, 241, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.08) 1px, transparent 1px), linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)' },
		{ id: 'aqua-mint', name: 'Aqua Mint', swatch: 'linear-gradient(135deg, #CCFBF1 0%, #E0F2FE 55%, #F0FDFA 100%)', bgColor: '#F3FCFA', bgImage: 'radial-gradient(circle at 20% 22%, rgba(20, 184, 166, 0.08) 0%, transparent 46%), radial-gradient(circle at 80% 78%, rgba(14, 165, 233, 0.08) 0%, transparent 48%), linear-gradient(to right, rgba(13, 148, 136, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(13, 148, 136, 0.08) 1px, transparent 1px), linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)' },
		{ id: 'warm-studio', name: 'Warm Studio', swatch: 'linear-gradient(135deg, #FEF3C7 0%, #FFF7ED 55%, #FFFBEB 100%)', bgColor: '#FFFDF8', bgImage: 'radial-gradient(circle at 18% 18%, rgba(245, 158, 11, 0.07) 0%, transparent 45%), linear-gradient(to right, rgba(217, 119, 6, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 119, 6, 0.07) 1px, transparent 1px), linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)' }
	];

	var EDIT_SWATCHES = [
		{ label: 'Ice', fill: '#FFFFFF', stroke: '#0284C7', font: '#0F172A', bg: '#FFFFFF' },
		{ label: 'Sky', fill: '#E0F2FE', stroke: '#0A9CFF', font: '#0C4A6E', bg: '#E0F2FE' },
		{ label: 'Violet', fill: '#F3E8FF', stroke: '#7C3AED', font: '#4C1D95', bg: '#F3E8FF' },
		{ label: 'Mint', fill: '#ECFDF5', stroke: '#059669', font: '#064E3B', bg: '#ECFDF5' },
		{ label: 'Amber', fill: '#FEF3C7', stroke: '#D97706', font: '#78350F', bg: '#FEF3C7' },
		{ label: 'Rose', fill: '#FFE4E6', stroke: '#E11D48', font: '#881337', bg: '#FFE4E6' },
		{ label: 'Navy', fill: '#0F172A', stroke: '#38BDF8', font: '#FFFFFF', bg: '#0F172A' },
		{ label: 'Ghost', fill: 'none', stroke: '#64748B', font: '#0F172A', bg: 'transparent', dashed: '1' }
	];

	var BRAND_BADGES = [
		{ name: 'AnexGATE Emblem', url: 'images/anexgate-icon.png', w: 96, h: 96 },
		{ name: 'AnexGATE Logo', url: 'images/anexgate-logo.png', w: 180, h: 64 },
		{ name: 'Firewall Shield', w: 88, h: 88, svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="14" fill="#EFF6FF" stroke="#2563EB" stroke-width="3"/><path d="M32 14L17 20v12c0 10.2 6.4 17.5 15 20 8.6-2.5 15-9.8 15-20V20L32 14z" fill="#0A9CFF" opacity="0.2" stroke="#0284C7" stroke-width="2.6"/><path d="M26 32l4 4 9-9" fill="none" stroke="#1D4ED8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
		{ name: 'Cloud Cluster', w: 100, h: 76, svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 60"><path d="M22 48h38a12 12 0 0 0 2-23.8A16 16 0 0 0 30.8 18 14 14 0 0 0 22 48z" fill="#F0F9FF" stroke="#0A9CFF" stroke-width="3"/></svg>' },
		{ name: 'Server Rack', w: 84, h: 92, svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 72"><rect x="10" y="6" width="44" height="18" rx="4" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5"/><rect x="10" y="27" width="44" height="18" rx="4" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5"/><rect x="10" y="48" width="44" height="18" rx="4" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.5"/><circle cx="19" cy="15" r="2.5" fill="#10B981"/><circle cx="19" cy="36" r="2.5" fill="#0A9CFF"/><circle cx="19" cy="57" r="2.5" fill="#6366F1"/></svg>' },
		{ name: 'Core Router', w: 92, h: 92, svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="#FFFFFF" stroke="#0284C7" stroke-width="3"/><path d="M32 14v36M14 32h36" stroke="#0A9CFF" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="32" r="5" fill="#2563EB"/></svg>' }
	];

	function escapeHtml(str) {
		return String(str || '').replace(/[&<>"']/g, function(ch) {
			return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
		});
	}

	function formatTimeAgo(iso) {
		if (!iso) return 'Just now';
		var diffSec = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
		if (isNaN(diffSec) || diffSec < 60) return 'Just now';
		if (diffSec < 3600) return Math.floor(diffSec / 60) + 'm ago';
		if (diffSec < 86400) return Math.floor(diffSec / 3600) + 'h ago';
		return Math.floor(diffSec / 86400) + 'd ago';
	}

	function toSafeJsonList(key) {
		try {
			var parsed = JSON.parse(localStorage.getItem(key) || '[]');
			return Array.isArray(parsed) ? parsed : [];
		} catch (e) {
			return [];
		}
	}

	function AnexWorkspaceController(ui, hooks) {
		this.ui = ui;
		this.graph = ui.editor.graph;
		this.hooks = hooks || {};
		this.activeTab = 'elements';
		this.collapsed = false;
		this.recentFilter = 'all';
		this.recentSearch = '';
		this.uploadFilter = 'all';
		this.uploadFramed = false;
		this.templateCategory = 'all';
		this.templateQuery = '';
		this.templateGroups = [];
		this.allExpandedTemplates = false;
		this.layoutSpacing = 'balanced';
		this.canvasThemeId = 'prism-ice';
		this.copiedStyle = null;
		this.heroDismissed = false;
		this.uploads = toSafeJsonList(UPLOADS_KEY);
		this.favTemplates = new Set(toSafeJsonList(FAV_TEMPLATES_KEY));

		try {
			var savedTheme = localStorage.getItem(CANVAS_THEME_KEY);
			if (savedTheme) this.canvasThemeId = savedTheme;
		} catch (e) {}

		this.buildWorkspaceShell();
		this.buildEmptyHero();
		this.buildGuideModal();
		this.adoptNativeSidebars();
		this.hookEditorUi();
		this.bindEvents();
		this.initTemplatesData();
		this.applyCanvasTheme(this.canvasThemeId, true);
		this.selectTab('elements', true);
		this.syncEmptyHeroVisibility();
		this.syncEditSelectionBanner();
	}

	AnexWorkspaceController.prototype.showToast = function(msg) {
		if (this.ui && this.ui.__anexStudioMounted && typeof this.ui.__anexStudioMounted.showToast === 'function') {
			this.ui.__anexStudioMounted.showToast(msg);
		}
	};

	AnexWorkspaceController.prototype.getViewportCenter = function(w, h) {
		var g = this.graph;
		var c = g.container;
		var s = g.view.scale || 1;
		var tr = g.view.translate || { x: 0, y: 0 };
		var x = c ? ((c.scrollLeft + c.clientWidth / 2) / s - tr.x - w / 2) : 180;
		var y = c ? ((c.scrollTop + c.clientHeight / 2) / s - tr.y - h / 2) : 140;
		var jitter = Math.round((Math.random() - 0.5) * 28);
		return { x: Math.round(x + jitter), y: Math.round(y + jitter) };
	};

	AnexWorkspaceController.prototype.insertStyledNode = function(label, w, h, style) {
		var g = this.graph;
		var pt = this.getViewportCenter(w, h);
		var cell = null;
		g.getModel().beginUpdate();
		try {
			cell = g.insertVertex(g.getDefaultParent(), null, label, pt.x, pt.y, w, h, style);
		} finally {
			g.getModel().endUpdate();
		}
		if (cell) {
			g.setSelectionCell(cell);
			g.scrollCellToVisible(cell, true);
		}
		return cell;
	};

	AnexWorkspaceController.prototype.buildWorkspaceShell = function() {
		var self = this;
		var root = document.createElement('div');
		root.id = 'anex-left-workspace';

		var rail = document.createElement('nav');
		rail.className = 'anex-left-rail';
		rail.setAttribute('aria-label', 'Workspace Panels');

		this.railButtons = {};
		RAIL_ITEMS.forEach(function(item) {
			var btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'anex-rail-item';
			btn.setAttribute('data-rail-tab', item.id);
			btn.title = item.label + ' — ' + item.desc;
			btn.innerHTML = [
				item.badge ? '<span class="anex-rail-badge" aria-hidden="true"></span>' : '',
				'<span class="anex-rail-icon">' + item.icon + '</span>',
				'<span class="anex-rail-label">' + item.label + '</span>'
			].join('');
			btn.onclick = function() {
				if (self.activeTab === item.id && !self.collapsed) {
					self.setCollapsed(true);
				} else {
					self.setCollapsed(false);
					self.selectTab(item.id);
				}
			};
			rail.appendChild(btn);
			self.railButtons[item.id] = btn;
		});

		var spacer = document.createElement('div');
		spacer.className = 'anex-rail-spacer';
		rail.appendChild(spacer);

		var bottomRow = document.createElement('div');
		bottomRow.className = 'anex-rail-bottom-row';

		var helpBtn = document.createElement('button');
		helpBtn.type = 'button';
		helpBtn.className = 'anex-rail-util';
		helpBtn.id = 'anex-rail-help-btn';
		helpBtn.title = 'Quick Guide & Keyboard Shortcuts';
		helpBtn.innerHTML = tabIco('<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.16"/><path d="M9.5 9.2a2.5 2.5 0 0 1 4.9.8c0 1.6-2.4 2.1-2.4 3.5"/><circle cx="12" cy="17" r="1" fill="currentColor"/>', 12) + '<span>Guide</span>';
		helpBtn.onclick = function() { self.openGuideModal(); };
		bottomRow.appendChild(helpBtn);

		var collapseBtn = document.createElement('button');
		collapseBtn.type = 'button';
		collapseBtn.className = 'anex-rail-util';
		collapseBtn.title = 'Collapse or expand left panel';
		collapseBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/><polyline points="19 18 13 12 19 6" stroke-opacity="0.45"/></svg>';
		collapseBtn.onclick = function() { self.setCollapsed(!self.collapsed); };
		bottomRow.appendChild(collapseBtn);
		this.collapseBtn = collapseBtn;

		rail.appendChild(bottomRow);

		var drawer = document.createElement('div');
		drawer.className = 'anex-left-drawer';
		this.drawerEl = drawer;
		this.panes = {};

		RAIL_ITEMS.forEach(function(item) {
			var pane = document.createElement('section');
			pane.className = 'anex-drawer-pane';
			pane.setAttribute('data-pane', item.id);

			var hdr = document.createElement('div');
			hdr.className = 'anex-pane-hdr';
			hdr.innerHTML = '<div class="anex-pane-hdr-left"><span class="anex-pane-hdr-icon">' + item.icon + '</span><div class="anex-pane-title-wrap"><div class="anex-pane-title">' + item.label + '</div><div class="anex-pane-sub">' + item.desc + '</div></div></div>';
			pane.appendChild(hdr);

			drawer.appendChild(pane);
			self.panes[item.id] = pane;
		});

		root.appendChild(rail);
		root.appendChild(drawer);
		this.rootEl = root;

		var container = this.ui.container || document.body;
		container.classList.add('anex-left-active');
		container.insertBefore(root, container.firstChild);

		this.buildElementsQuickBar();
		this.buildTextPane();
		this.buildEditControls();
		this.buildLayoutPane();
		this.buildTemplatesPane();
		this.buildRecentPane();
		this.buildUploadPane();
		this.buildLabPane();
	};

	AnexWorkspaceController.prototype.adoptNativeSidebars = function() {
		var elementsPane = this.panes.elements;
		var editPane = this.panes.edit;

		if (this.ui.sidebarContainer && elementsPane) {
			elementsPane.appendChild(this.ui.sidebarContainer);
			this.ui.sidebarContainer.style.display = 'flex';
			this.ui.sidebarContainer.style.width = '100%';
			var oldHdr = elementsPane.querySelector('.anex-pane-hdr');
			if (oldHdr) oldHdr.style.display = 'none';
		}

		if (this.ui.formatContainer && editPane) {
			editPane.appendChild(this.ui.formatContainer);
			this.ui.formatContainer.style.display = 'block';
			this.ui.formatContainer.style.width = '100%';
			this.ui.formatContainer.style.visibility = 'visible';
		}
	};

	AnexWorkspaceController.prototype.hookEditorUi = function() {
		var self = this;
		var ui = this.ui;
		ui.formatWidth = 240;

		if (!ui.__anexWorkspaceHooked) {
			ui.__anexWorkspaceHooked = true;

			var origRefresh = ui.refresh;
			ui.refresh = function(sizeDidChange) {
				if (ui.sidebarContainer) ui.sidebarContainer.style.width = '100%';
				if (ui.formatContainer) ui.formatContainer.style.width = '100%';
				if (ui.editor && ui.editor.graph && sizeDidChange) {
					ui.editor.graph.sizeDidChange();
				} else if (typeof origRefresh === 'function') {
					var sw = ui.hsplitPosition;
					ui.formatWidth = 240;
					origRefresh.call(this, sizeDidChange);
					if (ui.sidebarContainer) ui.sidebarContainer.style.width = '100%';
					if (ui.formatContainer) ui.formatContainer.style.width = '100%';
					ui.hsplitPosition = sw;
				}
				self.syncDiagramOffsets();
			};

			ui.toggleFormatPanel = function(visible) {
				if (visible === false) {
					if (self.activeTab === 'edit') self.setCollapsed(true);
					return;
				}
				if (self.activeTab === 'edit' && !self.collapsed && visible == null) {
					self.setCollapsed(true);
				} else {
					self.setCollapsed(false);
					self.selectTab('edit');
				}
				ui.formatWidth = 240;
				ui.fireEvent(new global.mxEventObject('formatWidthChanged'));
			};

			if (ui.actions && typeof ui.actions.get === 'function') {
				['formatPanel', 'format'].forEach(function(name) {
					var act = ui.actions.get(name);
					if (act) act.funct = function() { ui.toggleFormatPanel(); };
				});
				var shapesAct = ui.actions.get('shapes');
				if (shapesAct) {
					shapesAct.funct = function() {
						if (self.activeTab === 'elements' && !self.collapsed) {
							self.setCollapsed(true);
						} else {
							self.setCollapsed(false);
							self.selectTab('elements');
						}
					};
				}
			}
		}

		var tplBtn = document.getElementById('anexdraw-practice-btn');
		if (tplBtn && !tplBtn.__anexWorkspaceBound) {
			tplBtn.__anexWorkspaceBound = true;
			tplBtn.onclick = function(e) {
				if (e) e.stopPropagation();
				self.setCollapsed(false);
				self.selectTab('templates');
			};
		}

		var legacyMenu = document.getElementById('anexdraw-practice-menu');
		if (legacyMenu) legacyMenu.style.display = 'none';
	};

	AnexWorkspaceController.prototype.setCollapsed = function(isCollapsed) {
		this.collapsed = Boolean(isCollapsed);
		this.rootEl.classList.toggle('collapsed', this.collapsed);
		if (this.collapseBtn) {
			this.collapseBtn.style.transform = this.collapsed ? 'rotate(180deg)' : 'rotate(0deg)';
		}
		var self = this;
		setTimeout(function() {
			if (self.graph) self.graph.sizeDidChange();
			self.syncDiagramOffsets();
		}, 200);
	};

	AnexWorkspaceController.prototype.selectTab = function(tabId, silent) {
		if (!this.panes[tabId]) return;
		this.activeTab = tabId;

		var self = this;
		Object.keys(this.railButtons).forEach(function(id) {
			self.railButtons[id].classList.toggle('active', id === tabId);
		});
		Object.keys(this.panes).forEach(function(id) {
			self.panes[id].classList.toggle('active', id === tabId);
		});

		if (tabId === 'edit' && this.ui.format) {
			this.ui.formatWidth = 240;
			if (typeof this.ui.format.immediateRefresh === 'function') this.ui.format.immediateRefresh();
			else if (typeof this.ui.format.refresh === 'function') this.ui.format.refresh();
			this.syncEditSelectionBanner();
		} else if (tabId === 'recent') {
			this.refreshRecentList();
		} else if (tabId === 'layout') {
			this.syncLayoutPaneState();
		} else if (tabId === 'lab') {
			this.syncLabPaneContent();
		}

		if (!silent) {
			setTimeout(function() {
				if (self.graph) self.graph.sizeDidChange();
				self.syncDiagramOffsets();
			}, 45);
		}
	};

	AnexWorkspaceController.prototype.openTab = function(tabId, subTab) {
		this.setCollapsed(false);
		this.selectTab(tabId);
		if (tabId === 'lab' && subTab && this.ui.__anexStudioMounted) {
			this.ui.__anexStudioMounted.activeTab = subTab;
			this.syncLabPaneContent();
		}
	};

	AnexWorkspaceController.prototype.syncDiagramOffsets = function() {
		if (this.ui && this.ui.__anexStudioMounted && typeof this.ui.__anexStudioMounted.syncPositions === 'function') {
			this.ui.__anexStudioMounted.syncPositions();
		}
		var recBtn = document.getElementById('anexdraw-recenter-btn');
		if (recBtn) recBtn.style.right = '18px';
		this.positionEmptyHero();
	};

	// --- 1. Elements Quick-Add Strip ---
	AnexWorkspaceController.prototype.buildElementsQuickBar = function() {
		var self = this;
		var pane = this.panes.elements;
		var bar = document.createElement('div');
		bar.className = 'anex-quick-bar';
		bar.innerHTML = [
			'<div class="anex-sec-title"><span>Quick Add</span><span style="font-size:9.5px;color:#64748B;text-transform:none;font-weight:500;">1-click insert</span></div>',
			'<div class="anex-quick-grid">',
			'  <button type="button" class="anex-quick-block" data-qshape="process"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284C7" stroke-width="2"><rect x="3" y="6" width="18" height="12" rx="3"/></svg><span>Process</span></button>',
			'  <button type="button" class="anex-quick-block" data-qshape="decision"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2"><polygon points="12 2 22 12 12 22 2 12"/></svg><span>Decision</span></button>',
			'  <button type="button" class="anex-quick-block" data-qshape="server"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2"><rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/></svg><span>Server</span></button>',
			'  <button type="button" class="anex-quick-block" data-qshape="note"><svg width="16" height="16" viewBox="0 0 24 24" fill="#FEF3C7" stroke="#D97706" stroke-width="2"><path d="M4 4h16v11l-5 5H4z"/></svg><span>Note</span></button>',
			'  <button type="button" class="anex-quick-block" data-qshape="pill"><svg width="16" height="16" viewBox="0 0 24 24" fill="#E0F2FE" stroke="#0A9CFF" stroke-width="2"><rect x="2" y="7" width="20" height="10" rx="5"/></svg><span>Stage Pill</span></button>',
			'  <button type="button" class="anex-quick-block" data-qshape="arrow"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.2"><line x1="4" y1="12" x2="18" y2="12"/><polyline points="13 7 19 12 13 17"/></svg><span>Flow Link</span></button>',
			'</div>'
		].join('');
		pane.appendChild(bar);

		var presets = {
			process: { label: 'Process Step', w: 150, h: 64, style: 'rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#0284C7;fontColor=#0F172A;fontSize=12;fontStyle=1;strokeWidth=2;shadow=1;' },
			decision: { label: 'Condition?', w: 128, h: 86, style: 'rhombus;whiteSpace=wrap;html=1;fillColor=#F5F3FF;strokeColor=#7C3AED;fontColor=#0F172A;fontSize=12;fontStyle=1;strokeWidth=2;' },
			server: { label: 'App Server\n10.0.1.10', w: 146, h: 72, style: 'rounded=1;whiteSpace=wrap;html=1;fillColor=#EFF6FF;strokeColor=#2563EB;fontColor=#0F172A;fontSize=12;fontStyle=1;strokeWidth=2;shadow=1;' },
			note: { label: 'Quick Note:\nExplain this step here', w: 170, h: 90, style: 'shape=note;whiteSpace=wrap;html=1;backgroundOutline=1;size=14;fillColor=#FEF3C7;strokeColor=#D97706;fontColor=#78350F;fontSize=11;align=left;spacingLeft=10;' },
			pill: { label: 'Stage 01', w: 124, h: 40, style: 'rounded=1;arcSize=50;whiteSpace=wrap;html=1;fillColor=#E0F2FE;strokeColor=#0A9CFF;fontColor=#0369A1;fontSize=12;fontStyle=1;strokeWidth=1.5;' }
		};

		bar.querySelectorAll('[data-qshape]').forEach(function(btn) {
			btn.onclick = function() {
				var key = btn.getAttribute('data-qshape');
				if (key === 'arrow') {
					var pt = self.getViewportCenter(150, 40);
					var edge = null;
					self.graph.getModel().beginUpdate();
					try {
						edge = self.graph.insertEdge(self.graph.getDefaultParent(), null, 'Flow', null, null, 'edgeStyle=orthogonalEdgeStyle;rounded=1;strokeColor=#0284C7;fontColor=#0284C7;strokeWidth=2;flowAnimation=1;');
						edge.geometry.setTerminalPoint(new global.mxPoint(pt.x, pt.y + 20), true);
						edge.geometry.setTerminalPoint(new global.mxPoint(pt.x + 150, pt.y + 20), false);
					} finally {
						self.graph.getModel().endUpdate();
					}
					if (edge) self.graph.setSelectionCell(edge);
					return;
				}
				var p = presets[key];
				if (p) self.insertStyledNode(p.label, p.w, p.h, p.style);
			};
		});
	};

	// --- 2. Canva-Style Text & Annotate Pane ---
	AnexWorkspaceController.prototype.buildTextPane = function() {
		var self = this;
		var pane = this.panes.text;
		var body = document.createElement('div');
		body.className = 'anex-pane-scroll';

		body.innerHTML = [
			'<div class="anex-helper-tip">' + tabIco('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1.2 1.8 1.2 2.5h5.6c0-.7.4-1.7 1.2-2.5A6 6 0 0 0 12 3z" fill="currentColor" fill-opacity="0.18"/>', 14) + '<span>Click any card below to drop styled text onto the canvas, then double-click to edit.</span></div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Typography Presets</span></div>',
			'  <button type="button" class="anex-text-card" data-tpreset="heading"><span style="font-size:16px;font-weight:800;color:#0F172A;">Add a Heading</span><span class="anex-tpl-tag">24px Bold</span></button>',
			'  <button type="button" class="anex-text-card" data-tpreset="subhead"><span style="font-size:13.5px;font-weight:700;color:#1E293B;">Add a Subheading</span><span class="anex-tpl-tag">16px</span></button>',
			'  <button type="button" class="anex-text-card" data-tpreset="body"><span style="font-size:11.5px;color:#475569;">Add clean body paragraph text...</span><span class="anex-tpl-tag">12px</span></button>',
			'  <button type="button" class="anex-text-card" data-tpreset="banner"><span style="font-size:11.5px;font-weight:700;color:#1D4ED8;">Zone / Layer Banner</span><span class="anex-tpl-tag">Glass Pill</span></button>',
			'  <button type="button" class="anex-text-card" data-tpreset="sticky"><span style="font-size:11.5px;font-weight:600;color:#92400E;">Sticky Note Reminder</span><span class="anex-tpl-tag">Note</span></button>',
			'  <button type="button" class="anex-text-card" data-tpreset="code"><span style="font-family:monospace;font-size:11px;color:#0F172A;">$ ping 10.0.1.1 / CLI</span><span class="anex-tpl-tag">Mono</span></button>',
			'</div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Step Number Badges</span></div>',
			'  <div class="anex-step-badge-row">',
			'    <button type="button" class="anex-step-badge-btn" data-step="1">1</button>',
			'    <button type="button" class="anex-step-badge-btn" data-step="2">2</button>',
			'    <button type="button" class="anex-step-badge-btn" data-step="3">3</button>',
			'    <button type="button" class="anex-step-badge-btn" data-step="4">4</button>',
			'    <button type="button" class="anex-step-badge-btn" data-step="5">5</button>',
			'  </div>',
			'</div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Quick Status / Network Tags</span></div>',
			'  <div class="anex-filter-row">',
			'    <button type="button" class="anex-filter-pill" data-ntag="10.0.0.0/24">' + tabIco('<circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.16"/><path d="M4 12h16M12 4a12 12 0 0 1 0 16"/>', 11) + '<span>10.0.0.0/24</span></button>',
			'    <button type="button" class="anex-filter-pill" data-ntag="HTTPS :443">' + tabIco('<rect x="5" y="11" width="14" height="9" rx="2" fill="currentColor" fill-opacity="0.16"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', 11) + '<span>HTTPS :443</span></button>',
			'    <button type="button" class="anex-filter-pill" data-ntag="TLS 1.3 Secure">' + tabIco('<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" fill="currentColor" fill-opacity="0.2"/>', 11) + '<span>TLS 1.3</span></button>',
			'    <button type="button" class="anex-filter-pill" data-ntag="ALLOW RULE">' + tabIco('<polyline points="20 6 9 17 4 12"/>', 11) + '<span>ALLOW</span></button>',
			'    <button type="button" class="anex-filter-pill" data-ntag="BLOCKED">' + tabIco('<circle cx="12" cy="12" r="8"/><line x1="8" y1="8" x2="16" y2="16"/>', 11) + '<span>BLOCK</span></button>',
			'  </div>',
			'</div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Format Selected Text</span></div>',
			'  <div class="anex-filter-row">',
			'    <button type="button" class="anex-action-btn" data-fsize="11">11px</button>',
			'    <button type="button" class="anex-action-btn" data-fsize="14">14px</button>',
			'    <button type="button" class="anex-action-btn" data-fsize="18">18px</button>',
			'    <button type="button" class="anex-action-btn" data-fsize="24">24px</button>',
			'  </div>',
			'  <div class="anex-filter-row">',
			'    <button type="button" class="anex-action-btn" style="flex:1" id="anex-txt-bold"><b>Bold</b></button>',
			'    <button type="button" class="anex-action-btn" style="flex:1" id="anex-txt-italic"><i>Italic</i></button>',
			'    <button type="button" class="anex-action-btn" data-talign="left">L</button>',
			'    <button type="button" class="anex-action-btn" data-talign="center">C</button>',
			'    <button type="button" class="anex-action-btn" data-talign="right">R</button>',
			'  </div>',
			'</div>'
		].join('');

		pane.appendChild(body);

		var textPresets = {
			heading: { label: 'Architecture Title', w: 260, h: 46, style: 'text;html=1;strokeColor=none;fillColor=none;align=center;verticalAlign=middle;whiteSpace=wrap;fontSize=24;fontStyle=1;fontColor=#0F172A;' },
			subhead: { label: 'Section Subheading', w: 220, h: 36, style: 'text;html=1;strokeColor=none;fillColor=none;align=center;verticalAlign=middle;whiteSpace=wrap;fontSize=16;fontStyle=1;fontColor=#1E293B;' },
			body: { label: 'Write your explanation or summary note here.', w: 240, h: 54, style: 'text;html=1;strokeColor=none;fillColor=none;align=left;verticalAlign=top;whiteSpace=wrap;fontSize=12;fontColor=#475569;' },
			banner: { label: 'DMZ / SECURITY ZONE', w: 230, h: 38, style: 'rounded=1;arcSize=50;whiteSpace=wrap;html=1;fillColor=#E0F2FE;strokeColor=#2563EB;fontColor=#1D4ED8;fontSize=12;fontStyle=1;strokeWidth=1.5;' },
			sticky: { label: 'Key Takeaway:\nExplain step or rule here', w: 190, h: 96, style: 'shape=note;whiteSpace=wrap;html=1;backgroundOutline=1;size=16;fillColor=#FEF3C7;strokeColor=#F59E0B;fontColor=#78350F;fontSize=12;align=left;spacingLeft=10;' },
			code: { label: '$ show ip route\n10.0.1.0/24 via 10.0.0.1', w: 230, h: 66, style: 'rounded=1;whiteSpace=wrap;html=1;fillColor=#F8FAFC;strokeColor=#64748B;fontColor=#0F172A;fontFamily=Courier New;fontSize=11;align=left;spacingLeft=10;strokeWidth=1.5;' }
		};

		body.querySelectorAll('[data-tpreset]').forEach(function(btn) {
			btn.onclick = function() {
				var p = textPresets[btn.getAttribute('data-tpreset')];
				if (p) self.insertStyledNode(p.label, p.w, p.h, p.style);
			};
		});

		body.querySelectorAll('[data-step]').forEach(function(btn) {
			btn.onclick = function() {
				var num = btn.getAttribute('data-step');
				self.insertStyledNode(num, 36, 36, 'ellipse;whiteSpace=wrap;html=1;aspect=fixed;fillColor=#2563EB;strokeColor=#FFFFFF;fontColor=#FFFFFF;fontSize=14;fontStyle=1;strokeWidth=2;shadow=1;');
			};
		});

		body.querySelectorAll('[data-ntag]').forEach(function(btn) {
			btn.onclick = function() {
				var txt = btn.getAttribute('data-ntag');
				var isWarn = /BLOCK/i.test(txt);
				var isOk = /ALLOW|TLS/i.test(txt);
				var fill = isWarn ? '#FFE4E6' : (isOk ? '#ECFDF5' : '#EEF2FF');
				var stroke = isWarn ? '#E11D48' : (isOk ? '#059669' : '#6366F1');
				var font = isWarn ? '#9F1239' : (isOk ? '#065F46' : '#3730A3');
				self.insertStyledNode(txt, 118, 30, 'rounded=1;arcSize=50;whiteSpace=wrap;html=1;fillColor=' + fill + ';strokeColor=' + stroke + ';fontColor=' + font + ';fontSize=10.5;fontStyle=1;strokeWidth=1.5;');
			};
		});

		body.querySelectorAll('[data-fsize]').forEach(function(btn) {
			btn.onclick = function() {
				if (self.graph.isSelectionEmpty()) { self.showToast('Select text or shape first'); return; }
				self.graph.setCellStyles('fontSize', btn.getAttribute('data-fsize'), self.graph.getSelectionCells());
			};
		});

		body.querySelectorAll('[data-talign]').forEach(function(btn) {
			btn.onclick = function() {
				if (self.graph.isSelectionEmpty()) { self.showToast('Select text or shape first'); return; }
				self.graph.setCellStyles('align', btn.getAttribute('data-talign'), self.graph.getSelectionCells());
			};
		});

		body.querySelector('#anex-txt-bold').onclick = function() {
			var act = self.ui.actions && self.ui.actions.get('bold');
			if (act && act.funct) act.funct();
		};
		body.querySelector('#anex-txt-italic').onclick = function() {
			var act = self.ui.actions && self.ui.actions.get('italic');
			if (act && act.funct) act.funct();
		};
	};

	// --- 3. Edit Pane Enhancements (Moved Format Panel + Swatches + Format Painter + Actions) ---
	AnexWorkspaceController.prototype.buildEditControls = function() {
		var self = this;
		var pane = this.panes.edit;
		var hdr = pane.querySelector('.anex-pane-hdr');
		if (hdr) {
			var glassBtn = document.createElement('button');
			glassBtn.type = 'button';
			glassBtn.className = 'anex-action-btn primary';
			glassBtn.style.cssText = 'height:26px;padding:0 9px;font-size:10px;flex-shrink:0;';
			glassBtn.innerHTML = tabIco('<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" fill="currentColor" fill-opacity="0.35"/>', 11) + '<span>Light Glass</span>';
			glassBtn.title = 'Apply Light Liquid Glass styling to selection or diagram';
			glassBtn.onclick = function() {
				if (self.ui.__anexStudioMounted && typeof self.ui.__anexStudioMounted.applyCyberDarkToSelection === 'function') {
					self.ui.__anexStudioMounted.applyCyberDarkToSelection();
				}
			};
			hdr.appendChild(glassBtn);
		}

		var quickWrap = document.createElement('div');
		quickWrap.className = 'anex-edit-quick-wrap';
		quickWrap.innerHTML = [
			'<div class="anex-selection-banner" id="anex-edit-sel-banner"><span id="anex-edit-sel-txt">Click a shape on canvas to style</span></div>',
			'<div class="anex-swatch-grid" id="anex-edit-swatches"></div>',
			'<div class="anex-filter-row">',
			'  <button type="button" class="anex-action-btn" style="flex:1;height:25px;font-size:10px;" id="anex-copy-style" title="Copy style from selected item">' + tabIco('<rect x="9" y="9" width="11" height="11" rx="2" fill="currentColor" fill-opacity="0.16"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', 11) + '<span>Copy</span></button>',
			'  <button type="button" class="anex-action-btn" style="flex:1;height:25px;font-size:10px;" id="anex-paste-style" title="Apply copied style">' + tabIco('<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" fill="currentColor" fill-opacity="0.2"/>', 11) + '<span>Paste</span></button>',
			'  <button type="button" class="anex-action-btn" style="height:25px;font-size:10px;" id="anex-dup-sel" title="Duplicate selected">' + tabIco('<rect x="8" y="8" width="12" height="12" rx="2" fill="currentColor" fill-opacity="0.18"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', 11) + '<span>Dup</span></button>',
			'  <button type="button" class="anex-action-btn" style="height:25px;font-size:10px;" id="anex-del-sel" title="Delete selected">' + tabIco('<polyline points="3 6 5 6 21 6"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>', 11) + '<span>Del</span></button>',
			'</div>',
			'<div class="anex-filter-row">',
			'  <button type="button" class="anex-filter-pill" id="anex-tgl-round">' + tabIco('<rect x="4" y="5" width="16" height="14" rx="5" fill="currentColor" fill-opacity="0.16"/>', 10) + '<span>Rounded</span></button>',
			'  <button type="button" class="anex-filter-pill" id="anex-tgl-shadow">' + tabIco('<rect x="4" y="4" width="13" height="13" rx="2"/><path d="M9 17v3h10V10h-3" stroke-opacity="0.55"/>', 10) + '<span>Shadow</span></button>',
			'  <button type="button" class="anex-filter-pill" id="anex-tgl-dash">' + tabIco('<line x1="4" y1="12" x2="8" y2="12"/><line x1="10.5" y1="12" x2="14" y2="12"/><line x1="16.5" y1="12" x2="20" y2="12"/>', 10) + '<span>Dashed</span></button>',
			'  <button type="button" class="anex-filter-pill" id="anex-front-sel">' + tabIco('<rect x="8" y="4" width="12" height="12" rx="2" fill="currentColor" fill-opacity="0.22"/><path d="M4 8v12h12" stroke-opacity="0.55"/>', 10) + '<span>Front</span></button>',
			'  <button type="button" class="anex-filter-pill" id="anex-back-sel">' + tabIco('<rect x="4" y="8" width="12" height="12" rx="2" fill="currentColor" fill-opacity="0.15"/><path d="M8 4h12v12"/>', 10) + '<span>Back</span></button>',
			'</div>'
		].join('');
		pane.appendChild(quickWrap);

		var swBox = quickWrap.querySelector('#anex-edit-swatches');
		EDIT_SWATCHES.forEach(function(sw) {
			var chip = document.createElement('button');
			chip.type = 'button';
			chip.className = 'anex-style-chip';
			chip.textContent = sw.label;
			chip.style.background = sw.bg;
			chip.style.borderColor = sw.stroke;
			chip.style.color = sw.font;
			if (sw.dashed) chip.style.borderStyle = 'dashed';
			chip.onclick = function() {
				var g = self.graph;
				var cells = g.isSelectionEmpty() ? null : g.getSelectionCells();
				if (!cells) {
					self.showToast('Select a shape or connector on canvas first');
					return;
				}
				var m = g.getModel();
				m.beginUpdate();
				try {
					g.setCellStyles('fillColor', sw.fill, cells);
					g.setCellStyles('strokeColor', sw.stroke, cells);
					g.setCellStyles('fontColor', sw.font, cells);
					g.setCellStyles('dashed', sw.dashed || '0', cells);
					g.setCellStyles('strokeWidth', '2', cells);
				} finally {
					m.endUpdate();
				}
				g.refresh();
			};
			swBox.appendChild(chip);
		});

		var toggleStyleFlag = function(key) {
			var g = self.graph;
			if (g.isSelectionEmpty()) { self.showToast('Select shape or connector first'); return; }
			var cells = g.getSelectionCells();
			var st = g.getCellStyle(cells[0]) || {};
			var nextVal = String(st[key]) === '1' ? '0' : '1';
			g.setCellStyles(key, nextVal, cells);
		};

		quickWrap.querySelector('#anex-copy-style').onclick = function() {
			var cell = self.graph.getSelectionCell();
			if (!cell) { self.showToast('Select a shape to copy style from'); return; }
			self.copiedStyle = self.graph.getModel().getStyle(cell);
			self.showToast('Style copied — select target & click Paste Style');
		};
		quickWrap.querySelector('#anex-paste-style').onclick = function() {
			if (!self.copiedStyle) { self.showToast('Copy a style first'); return; }
			var cells = self.graph.getSelectionCells();
			if (!cells || !cells.length) { self.showToast('Select target shapes first'); return; }
			var m = self.graph.getModel();
			m.beginUpdate();
			try {
				cells.forEach(function(c) { m.setStyle(c, self.copiedStyle); });
			} finally {
				m.endUpdate();
			}
			self.showToast('Applied copied style to ' + cells.length + ' item(s)');
		};
		quickWrap.querySelector('#anex-dup-sel').onclick = function() {
			var act = self.ui.actions && self.ui.actions.get('duplicate');
			if (act && act.funct) act.funct();
		};
		quickWrap.querySelector('#anex-del-sel').onclick = function() {
			var act = self.ui.actions && self.ui.actions.get('delete');
			if (act && act.funct) act.funct();
		};
		quickWrap.querySelector('#anex-tgl-round').onclick = function() { toggleStyleFlag('rounded'); };
		quickWrap.querySelector('#anex-tgl-shadow').onclick = function() { toggleStyleFlag('shadow'); };
		quickWrap.querySelector('#anex-tgl-dash').onclick = function() { toggleStyleFlag('dashed'); };
		quickWrap.querySelector('#anex-front-sel').onclick = function() {
			var act = self.ui.actions && self.ui.actions.get('toFront');
			if (act && act.funct) act.funct();
		};
		quickWrap.querySelector('#anex-back-sel').onclick = function() {
			var act = self.ui.actions && self.ui.actions.get('toBack');
			if (act && act.funct) act.funct();
		};

		this.editSelBanner = quickWrap.querySelector('#anex-edit-sel-banner');
		this.editSelTxt = quickWrap.querySelector('#anex-edit-sel-txt');
	};

	AnexWorkspaceController.prototype.syncEditSelectionBanner = function() {
		if (!this.editSelBanner || !this.editSelTxt) return;
		var count = this.graph.getSelectionCount();
		if (count === 0) {
			this.editSelBanner.classList.remove('active');
			this.editSelTxt.textContent = 'No selection • Click a shape to pick swatches or edit below';
		} else {
			this.editSelBanner.classList.add('active');
			this.editSelTxt.textContent = count + (count === 1 ? ' item selected • Pick preset or fine-tune' : ' items selected • Style & align');
		}
	};

	// --- 4. Layout Pane (Auto-Arrange + Spacing + Geometry + Align + Page Size + Themes + Zoom) ---
	AnexWorkspaceController.prototype.buildLayoutPane = function() {
		var self = this;
		var pane = this.panes.layout;
		var body = document.createElement('div');
		body.className = 'anex-pane-scroll';

		body.innerHTML = [
			'<div class="anex-helper-tip">' + tabIco('<path d="M12 2l2 5.5L19.5 9.5 14 11.5 12 17l-2-5.5L4.5 9.5 10 7.5z" fill="currentColor" fill-opacity="0.24"/>', 14) + '<span>Organize messy diagrams automatically or customize your canvas backdrop.</span></div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Auto Arrange</span><div class="anex-filter-row" id="anex-spacing-pills"><button type="button" class="anex-filter-pill" data-space="compact" style="height:20px;font-size:9.5px;padding:0 7px;">Tight</button><button type="button" class="anex-filter-pill active" data-space="balanced" style="height:20px;font-size:9.5px;padding:0 7px;">Normal</button><button type="button" class="anex-filter-pill" data-space="airy" style="height:20px;font-size:9.5px;padding:0 7px;">Airy</button></div></div>',
			'  <div class="anex-layout-grid">',
			'    <button type="button" class="anex-layout-tile" data-layout="flow-h"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="9" width="5" height="6" rx="1.2" fill="currentColor" fill-opacity="0.2"/><rect x="10" y="4" width="5" height="6" rx="1.2" fill="currentColor" fill-opacity="0.16"/><rect x="10" y="14" width="5" height="6" rx="1.2" fill="currentColor" fill-opacity="0.16"/><path d="M7 12h3M15 7h4M15 17h4"/></svg><span>Flow L -&gt; R</span></button>',
			'    <button type="button" class="anex-layout-tile" data-layout="tree-v"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="5" rx="1.2" fill="currentColor" fill-opacity="0.22"/><rect x="3" y="14" width="6" height="5" rx="1.2" fill="currentColor" fill-opacity="0.16"/><rect x="15" y="14" width="6" height="5" rx="1.2" fill="currentColor" fill-opacity="0.16"/><path d="M12 7v4M6 14v-3h12v3"/></svg><span>Vertical Tree</span></button>',
			'    <button type="button" class="anex-layout-tile" data-layout="compact-tree"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="6" height="4" rx="1" fill="currentColor" fill-opacity="0.22"/><rect x="12" y="4" width="8" height="4" rx="1" fill="currentColor" fill-opacity="0.14"/><rect x="12" y="11" width="8" height="4" rx="1" fill="currentColor" fill-opacity="0.14"/><rect x="12" y="18" width="8" height="4" rx="1" fill="currentColor" fill-opacity="0.14"/><path d="M8 6h4M10 6v14h2M10 13h2"/></svg><span>Compact Tree</span></button>',
			'    <button type="button" class="anex-layout-tile" data-layout="circle"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/><circle cx="12" cy="4" r="2" fill="currentColor"/><circle cx="19" cy="15" r="2" fill="currentColor"/><circle cx="5" cy="15" r="2" fill="currentColor"/></svg><span>Circle Ring</span></button>',
			'    <button type="button" class="anex-layout-tile" data-layout="organic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="7" r="2.5" fill="currentColor" fill-opacity="0.22"/><circle cx="17" cy="6" r="2.5" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="13" r="2.5" fill="currentColor" fill-opacity="0.28"/><circle cx="7" cy="19" r="2" fill="currentColor" fill-opacity="0.18"/><circle cx="18" cy="18" r="2" fill="currentColor" fill-opacity="0.18"/><path d="M8 8.5l2.5 3M15 7.5l-2 3.5M10.5 14.5l-2 3M13.8 14.5l2.5 2"/></svg><span>Organic Web</span></button>',
			'    <button type="button" class="anex-layout-tile" data-layout="fit-center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg><span>Fit &amp; Center</span></button>',
			'  </div>',
			'</div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Align, Match &amp; Flip</span></div>',
			'  <div class="anex-mini-btn-row">',
			'    <button type="button" class="anex-action-btn" data-align="left">Left</button>',
			'    <button type="button" class="anex-action-btn" data-align="center">Center</button>',
			'    <button type="button" class="anex-action-btn" data-align="right">Right</button>',
			'    <button type="button" class="anex-action-btn" data-align="top">Top</button>',
			'    <button type="button" class="anex-action-btn" data-align="middle">Middle</button>',
			'    <button type="button" class="anex-action-btn" data-align="bottom">Bottom</button>',
			'  </div>',
			'  <div class="anex-filter-row">',
			'    <button type="button" class="anex-action-btn" style="flex:1" data-action="distributeHorizontally">Distribute H</button>',
			'    <button type="button" class="anex-action-btn" style="flex:1" data-action="distributeVertically">Distribute V</button>',
			'  </div>',
			'  <div class="anex-mini-btn-row">',
			'    <button type="button" class="anex-action-btn" id="anex-match-size" title="Resize selected boxes to match first">Same Size</button>',
			'    <button type="button" class="anex-action-btn" id="anex-flip-h" title="Mirror layout horizontally">Flip H</button>',
			'    <button type="button" class="anex-action-btn" id="anex-flip-v" title="Mirror layout vertically">Flip V</button>',
			'  </div>',
			'</div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Page Frame &amp; Zoom</span></div>',
			'  <div class="anex-filter-row">',
			'    <button type="button" class="anex-filter-pill" data-pframe="infinite">' + tabIco('<path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/>', 11) + '<span>Infinite</span></button>',
			'    <button type="button" class="anex-filter-pill" data-pframe="16-9">' + tabIco('<rect x="3" y="6" width="18" height="12" rx="2" fill="currentColor" fill-opacity="0.16"/>', 11) + '<span>16:9 Slide</span></button>',
			'    <button type="button" class="anex-filter-pill" data-pframe="a4">' + tabIco('<rect x="6" y="3" width="12" height="18" rx="2" fill="currentColor" fill-opacity="0.16"/>', 11) + '<span>A4 Print</span></button>',
			'    <button type="button" class="anex-filter-pill" data-pframe="square">' + tabIco('<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" fill-opacity="0.16"/>', 11) + '<span>1:1 Card</span></button>',
			'  </div>',
			'  <div class="anex-filter-row">',
			'    <button type="button" class="anex-action-btn" style="flex:1" data-zoom="0.5">50%</button>',
			'    <button type="button" class="anex-action-btn" style="flex:1" data-zoom="0.75">75%</button>',
			'    <button type="button" class="anex-action-btn" style="flex:1" data-zoom="1">100%</button>',
			'    <button type="button" class="anex-action-btn" style="flex:1" data-zoom="1.5">150%</button>',
			'  </div>',
			'</div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Canvas Theme Glow</span></div>',
			'  <div class="anex-theme-swatches" id="anex-theme-swatches"></div>',
			'  <div class="anex-pane-sub" id="anex-theme-active-name">Prism Ice</div>',
			'</div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Canvas View</span></div>',
			'  <label class="anex-toggle-row"><span>Show Blueprint Grid</span><input type="checkbox" id="anex-opt-grid"></label>',
			'  <label class="anex-toggle-row"><span>Page Sheet Bounds</span><input type="checkbox" id="anex-opt-page"></label>',
			'  <label class="anex-toggle-row"><span>Alignment Guides</span><input type="checkbox" id="anex-opt-guides"></label>',
			'  <label class="anex-toggle-row"><span>Connection Arrows</span><input type="checkbox" id="anex-opt-arrows"></label>',
			'  <div class="anex-toggle-row"><span>Grid Step</span><div class="anex-filter-row" id="anex-grid-sizes"><button type="button" class="anex-filter-pill" data-grid="10">10pt</button><button type="button" class="anex-filter-pill" data-grid="20">20pt</button><button type="button" class="anex-filter-pill" data-grid="40">40pt</button></div></div>',
			'</div>'
		].join('');

		pane.appendChild(body);

		var swatchBox = body.querySelector('#anex-theme-swatches');
		CANVAS_THEMES.forEach(function(theme) {
			var sw = document.createElement('button');
			sw.type = 'button';
			sw.className = 'anex-swatch-btn';
			sw.title = theme.name;
			sw.style.background = theme.swatch;
			sw.setAttribute('data-canvas-theme', theme.id);
			sw.onclick = function() { self.applyCanvasTheme(theme.id); };
			swatchBox.appendChild(sw);
		});

		body.querySelectorAll('[data-space]').forEach(function(btn) {
			btn.onclick = function() {
				self.layoutSpacing = btn.getAttribute('data-space');
				body.querySelectorAll('[data-space]').forEach(function(b) { b.classList.toggle('active', b === btn); });
			};
		});

		body.querySelectorAll('[data-layout]').forEach(function(btn) {
			btn.onclick = function() { self.runAutoLayout(btn.getAttribute('data-layout')); };
		});

		body.querySelectorAll('[data-align]').forEach(function(btn) {
			btn.onclick = function() {
				if (!self.graph.isSelectionEmpty()) self.graph.alignCells(btn.getAttribute('data-align'));
				else self.showToast('Select 2+ shapes to align');
			};
		});

		body.querySelectorAll('[data-action]').forEach(function(btn) {
			btn.onclick = function() {
				var act = self.ui.actions && self.ui.actions.get(btn.getAttribute('data-action'));
				if (act && typeof act.funct === 'function') act.funct();
			};
		});

		body.querySelector('#anex-match-size').onclick = function() { self.matchSelectedSizes(); };
		body.querySelector('#anex-flip-h').onclick = function() { self.mirrorSelection('h'); };
		body.querySelector('#anex-flip-v').onclick = function() { self.mirrorSelection('v'); };

		body.querySelectorAll('[data-pframe]').forEach(function(btn) {
			btn.onclick = function() {
				var f = btn.getAttribute('data-pframe');
				if (f === 'infinite') {
					if (typeof self.ui.setPageVisible === 'function') self.ui.setPageVisible(false);
					else self.graph.setPageVisible(false);
					self.showToast('Switched to Infinite Canvas');
				} else {
					var sizes = { '16-9': [1280, 720], a4: [1169, 827], square: [900, 900] }[f];
					if (sizes && typeof self.ui.setPageFormat === 'function') {
						self.ui.setPageFormat(new global.mxRectangle(0, 0, sizes[0], sizes[1]));
					}
					if (typeof self.ui.setPageVisible === 'function') self.ui.setPageVisible(true);
					else self.graph.setPageVisible(true);
					self.showToast('Applied ' + btn.textContent + ' frame');
				}
				self.syncLayoutPaneState();
			};
		});

		body.querySelectorAll('[data-zoom]').forEach(function(btn) {
			btn.onclick = function() {
				self.graph.zoomTo(parseFloat(btn.getAttribute('data-zoom')) || 1);
			};
		});

		var bindToggle = function(id, getter, setter) {
			var el = body.querySelector('#' + id);
			if (!el) return;
			el.checked = Boolean(getter());
			el.onchange = function() { setter(el.checked); };
		};
		bindToggle('anex-opt-grid', function() { return self.graph.isGridEnabled(); }, function(v) {
			self.graph.setGridEnabled(v);
			self.applyCanvasTheme(self.canvasThemeId, true);
		});
		bindToggle('anex-opt-page', function() { return self.graph.pageVisible; }, function(v) {
			if (typeof self.ui.setPageVisible === 'function') self.ui.setPageVisible(v);
			else self.graph.setPageVisible(v);
		});
		bindToggle('anex-opt-guides', function() { return self.graph.graphHandler.guidesEnabled; }, function(v) {
			self.graph.graphHandler.setGuidesEnabled(v);
		});
		bindToggle('anex-opt-arrows', function() { return self.graph.connectionArrowsEnabled; }, function(v) {
			self.graph.setConnectionArrowsEnabled(v);
		});

		body.querySelectorAll('[data-grid]').forEach(function(btn) {
			btn.onclick = function() {
				var sz = parseInt(btn.getAttribute('data-grid'), 10);
				if (sz > 0) {
					self.graph.setGridSize(sz);
					self.syncLayoutPaneState();
				}
			};
		});

		this.layoutBody = body;
	};

	AnexWorkspaceController.prototype.matchSelectedSizes = function() {
		var g = this.graph;
		var verts = (g.getSelectionCells() || []).filter(function(c) { return g.getModel().isVertex(c); });
		if (verts.length < 2) { this.showToast('Select 2+ shapes to match sizes'); return; }
		var refGeo = g.getCellGeometry(verts[0]);
		if (!refGeo) return;
		g.getModel().beginUpdate();
		try {
			for (var i = 1; i < verts.length; i++) {
				var cur = g.getCellGeometry(verts[i]);
				if (cur) {
					g.resizeCell(verts[i], new global.mxRectangle(cur.x, cur.y, refGeo.width, refGeo.height));
				}
			}
		} finally {
			g.getModel().endUpdate();
		}
		this.showToast('Matched sizes across ' + verts.length + ' shapes');
	};

	AnexWorkspaceController.prototype.mirrorSelection = function(axis) {
		var g = this.graph;
		var verts = (g.getSelectionCells() || []).filter(function(c) { return g.getModel().isVertex(c); });
		if (verts.length < 2) { this.showToast('Select 2+ shapes to mirror layout'); return; }
		var min = Infinity, max = -Infinity;
		verts.forEach(function(v) {
			var geo = g.getCellGeometry(v);
			if (!geo) return;
			var start = axis === 'h' ? geo.x : geo.y;
			var end = start + (axis === 'h' ? geo.width : geo.height);
			if (start < min) min = start;
			if (end > max) max = end;
		});
		if (!isFinite(min) || !isFinite(max)) return;
		var m = g.getModel();
		m.beginUpdate();
		try {
			verts.forEach(function(v) {
				var geo = g.getCellGeometry(v);
				if (!geo) return;
				var nextGeo = geo.clone();
				if (axis === 'h') nextGeo.x = min + max - geo.x - geo.width;
				else nextGeo.y = min + max - geo.y - geo.height;
				m.setGeometry(v, nextGeo);
			});
		} finally {
			m.endUpdate();
		}
		this.showToast(axis === 'h' ? 'Flipped horizontally' : 'Flipped vertically');
	};

	AnexWorkspaceController.prototype.syncLayoutPaneState = function() {
		if (!this.layoutBody) return;
		var g = this.graph;
		var q = function(sel) { return this.layoutBody.querySelector(sel); }.bind(this);
		if (q('#anex-opt-grid')) q('#anex-opt-grid').checked = Boolean(g.isGridEnabled());
		if (q('#anex-opt-page')) q('#anex-opt-page').checked = Boolean(g.pageVisible);
		if (q('#anex-opt-guides')) q('#anex-opt-guides').checked = Boolean(g.graphHandler && g.graphHandler.guidesEnabled);
		if (q('#anex-opt-arrows')) q('#anex-opt-arrows').checked = Boolean(g.connectionArrowsEnabled);
		this.layoutBody.querySelectorAll('[data-grid]').forEach(function(btn) {
			btn.classList.toggle('active', parseInt(btn.getAttribute('data-grid'), 10) === g.gridSize);
		});
		var self = this;
		this.layoutBody.querySelectorAll('[data-canvas-theme]').forEach(function(btn) {
			btn.classList.toggle('active', btn.getAttribute('data-canvas-theme') === self.canvasThemeId);
		});
	};

	AnexWorkspaceController.prototype.applyCanvasTheme = function(themeId, skipSave) {
		var theme = CANVAS_THEMES[0];
		for (var i = 0; i < CANVAS_THEMES.length; i++) {
			if (CANVAS_THEMES[i].id === themeId) { theme = CANVAS_THEMES[i]; break; }
		}
		this.canvasThemeId = theme.id;
		if (!skipSave) {
			try { localStorage.setItem(CANVAS_THEME_KEY, theme.id); } catch (e) {}
		}

		var cont = this.graph && this.graph.container;
		if (cont) {
			cont.dataset.anexBgColor = theme.bgColor;
			cont.style.setProperty('background-color', theme.bgColor, 'important');
			if (this.graph.isGridEnabled()) {
				cont.style.setProperty('background-image', theme.bgImage, 'important');
			} else {
				cont.style.setProperty('background-image', 'none', 'important');
			}
		}
		var lbl = this.layoutBody && this.layoutBody.querySelector('#anex-theme-active-name');
		if (lbl) lbl.textContent = theme.name;
		this.syncLayoutPaneState();
	};

	AnexWorkspaceController.prototype.runAutoLayout = function(mode) {
		var g = this.graph;
		var ui = this.ui;
		var parent = g.getSelectionCell();
		if (!parent || g.getModel().getChildCount(parent) === 0) parent = g.getDefaultParent();
		if (g.getModel().getChildCount(parent) === 0) {
			this.showToast('Add shapes or load a template first');
			return;
		}
		if (mode === 'fit-center') {
			g.fit(100, false, 0, true, false, false);
			g.view.setScale(Math.min(1.15, g.view.scale * 0.88));
			return;
		}

		var spMult = this.layoutSpacing === 'compact' ? 0.65 : (this.layoutSpacing === 'airy' ? 1.5 : 1);
		var layout = null;
		if (mode === 'flow-h' && global.mxHierarchicalLayout) {
			layout = new global.mxHierarchicalLayout(g, global.mxConstants.DIRECTION_WEST);
			layout.intraCellSpacing = Math.round(44 * spMult);
			layout.interRankCellSpacing = Math.round(68 * spMult);
		} else if (mode === 'tree-v' && global.mxHierarchicalLayout) {
			layout = new global.mxHierarchicalLayout(g, global.mxConstants.DIRECTION_NORTH);
			layout.intraCellSpacing = Math.round(44 * spMult);
			layout.interRankCellSpacing = Math.round(64 * spMult);
		} else if (mode === 'compact-tree' && global.mxCompactTreeLayout) {
			layout = new global.mxCompactTreeLayout(g, false);
			layout.levelDistance = Math.round(42 * spMult);
			layout.nodeDistance = Math.round(26 * spMult);
		} else if (mode === 'circle' && global.mxCircleLayout) {
			layout = new global.mxCircleLayout(g);
		} else if (mode === 'organic' && global.mxFastOrganicLayout) {
			layout = new global.mxFastOrganicLayout(g);
			layout.forceConstant = Math.round(110 * spMult);
		}

		if (!layout) { this.showToast('Layout engine unavailable'); return; }

		var exec = function() {
			layout.execute(parent);
			if (g.getModel().isVertex(parent)) g.updateGroupBounds([parent], g.gridSize * 2, true);
		};
		if (typeof ui.executeLayout === 'function') ui.executeLayout(exec, true);
		else {
			g.getModel().beginUpdate();
			try { exec(); } finally { g.getModel().endUpdate(); }
		}
		g.fit(90, false, 0, true, false, false);
		this.showToast('Applied layout cleanly');
	};

	// --- 5. Templates Pane (Quick Starters + Favorites + All Templates) ---
	AnexWorkspaceController.prototype.initTemplatesData = function() {
		var self = this;
		if (global.AnexTemplatesCatalog) {
			this.templateGroups = global.AnexTemplatesCatalog.getCuratedGroups().map(function(g) {
				return { id: g.id, title: g.title, department: g.department, expanded: Boolean(g.expanded), items: g.items.slice() };
			});
		}
		this.renderTemplatesList();

		fetch('templates/index.xml?t=' + Date.now(), { cache: 'no-store' })
			.then(function(r) { return r.ok ? r.text() : ''; })
			.then(function(xmlText) {
				if (!xmlText || !global.AnexTemplatesCatalog) return;
				var builtinGroups = global.AnexTemplatesCatalog.parseTemplatesIndexXml(xmlText);
				if (builtinGroups && builtinGroups.length) {
					self.templateGroups = self.templateGroups.concat(builtinGroups);
					self.renderTemplatesList();
				}
			})
			.catch(function() {});
	};

	AnexWorkspaceController.prototype.buildTemplatesPane = function() {
		var self = this;
		var pane = this.panes.templates;
		var body = document.createElement('div');
		body.className = 'anex-pane-scroll';

		body.innerHTML = [
			'<div class="anex-helper-tip">' + tabIco('<polygon points="12 2 15 8.5 22 9.3 17 14 18.5 21 12 17.5 5.5 21 7 14 2 9.3 9 8.5" fill="currentColor" fill-opacity="0.22"/>', 14) + '<span>Hover any item to preview, click to load, or star favorites.</span></div>',
			'<input type="text" class="anex-search-box" id="anex-tpl-search" placeholder="Search Network, Cloud, Flowchart...">',
			'<div class="anex-filter-row" id="anex-tpl-cats">',
			'  <button type="button" class="anex-filter-pill active" data-tcat="all">' + tabIco('<rect x="3" y="3" width="7" height="7" rx="1.5" fill="currentColor" fill-opacity="0.2"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>', 11) + '<span>All</span></button>',
			'  <button type="button" class="anex-filter-pill" data-tcat="starred">' + tabIco('<polygon points="12 2 15 8.5 22 9.3 17 14 18.5 21 12 17.5 5.5 21 7 14 2 9.3 9 8.5" fill="currentColor" fill-opacity="0.28"/>', 11) + '<span>Starred</span></button>',
			'  <button type="button" class="anex-filter-pill" data-tcat="prompt">' + tabIco('<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z" fill="currentColor" fill-opacity="0.25"/>', 11) + '<span>From Text</span></button>',
			'  <button type="button" class="anex-filter-pill" data-tcat="net">' + tabIco('<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 11l7-4M8.5 13l7 4"/>', 11) + '<span>Network</span></button>',
			'  <button type="button" class="anex-filter-pill" data-tcat="cloud">' + tabIco('<path d="M17.5 19H7a4.5 4.5 0 0 1-.8-8.9A5.5 5.5 0 0 1 17 9.5a4 4 0 0 1 .5 9.5z" fill="currentColor" fill-opacity="0.18"/>', 11) + '<span>Cloud</span></button>',
			'  <button type="button" class="anex-filter-pill" data-tcat="biz">' + tabIco('<rect x="3" y="7" width="18" height="13" rx="2" fill="currentColor" fill-opacity="0.16"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>', 11) + '<span>Business</span></button>',
			'</div>',
			'<div style="display:flex;align-items:center;justify-content:space-between;font-size:10.5px;color:#64748B;">',
			'  <span id="anex-tpl-count">Loading templates...</span>',
			'  <button type="button" class="anex-filter-pill" id="anex-tpl-expand-all">' + tabIco('<polyline points="7 8 12 3 17 8"/><polyline points="7 16 12 21 17 16"/>', 11) + '<span>Expand All</span></button>',
			'</div>',
			'<div id="anex-tpl-list" style="display:flex;flex-direction:column;gap:8px;"></div>'
		].join('');

		pane.appendChild(body);
		this.tplBody = body;

		body.querySelector('#anex-tpl-search').oninput = function(e) {
			self.templateQuery = e.target.value;
			self.renderTemplatesList();
		};
		body.querySelectorAll('[data-tcat]').forEach(function(btn) {
			btn.onclick = function() {
				self.templateCategory = btn.getAttribute('data-tcat');
				body.querySelectorAll('[data-tcat]').forEach(function(b) { b.classList.toggle('active', b === btn); });
				self.renderTemplatesList();
			};
		});
		body.querySelector('#anex-tpl-expand-all').onclick = function() {
			self.allExpandedTemplates = !self.allExpandedTemplates;
			self.templateGroups.forEach(function(g) { g.expanded = self.allExpandedTemplates; });
			body.querySelector('#anex-tpl-expand-all').textContent = self.allExpandedTemplates ? 'Collapse All' : 'Expand All';
			self.renderTemplatesList();
		};
	};

	AnexWorkspaceController.prototype.toggleFavoriteTemplate = function(key) {
		if (this.favTemplates.has(key)) this.favTemplates.delete(key);
		else this.favTemplates.add(key);
		try { localStorage.setItem(FAV_TEMPLATES_KEY, JSON.stringify(Array.from(this.favTemplates))); } catch (e) {}
		this.renderTemplatesList();
	};

	AnexWorkspaceController.prototype.renderTemplatesList = function() {
		if (!this.tplBody) return;
		var self = this;
		var listEl = this.tplBody.querySelector('#anex-tpl-list');
		var countEl = this.tplBody.querySelector('#anex-tpl-count');
		var q = String(this.templateQuery || '').trim().toLowerCase();
		var cat = this.templateCategory;

		listEl.innerHTML = '';
		var shown = 0;

		var matchesCat = function(grp) {
			if (cat === 'all' || cat === 'starred') return true;
			var t = (grp.title + ' ' + grp.id + ' ' + grp.department).toLowerCase();
			if (cat === 'prompt') return /from text|prompt/.test(t);
			if (cat === 'net') return /net|sec|soc|vlan|campus|cisco|topology/.test(t);
			if (cat === 'cloud') return /cloud|aws|azure|gcp|micro|dev|sys/.test(t);
			if (cat === 'biz') return /biz|business|org|dept|flow|chart|uml|er/.test(t);
			return true;
		};

		this.templateGroups.forEach(function(grp) {
			if (!matchesCat(grp)) return;
			var items = grp.items.filter(function(it) {
				var fKey = it.file || it.label;
				if (cat === 'starred' && !self.favTemplates.has(fKey)) return false;
				if (!q) return true;
				return (it.label + ' ' + it.tag + ' ' + grp.title).toLowerCase().indexOf(q) !== -1;
			});
			if (!items.length) return;
			shown += items.length;

			var box = document.createElement('div');
			box.className = 'anex-tpl-group';

			var isOpen = q.length > 0 || grp.expanded || cat !== 'all';
			var hdr = document.createElement('button');
			hdr.type = 'button';
			hdr.className = 'anex-tpl-grp-hdr';
			hdr.innerHTML = '<span>' + escapeHtml(grp.title) + '</span><span style="font-size:10px;color:#64748B;">' + items.length + ' ' + (isOpen ? '&#9662;' : '&#9656;') + '</span>';
			hdr.onclick = function() { grp.expanded = !grp.expanded; self.renderTemplatesList(); };
			box.appendChild(hdr);

			if (isOpen) {
				items.forEach(function(it) {
					var wrap = document.createElement('div');
					wrap.className = 'anex-tpl-row-wrap';
					var fKey = it.file || it.label;
					var isStarred = self.favTemplates.has(fKey);

					var row = document.createElement('button');
					row.type = 'button';
					row.className = 'anex-tpl-row';
					row.innerHTML = '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escapeHtml(it.label) + '</span><span class="anex-tpl-tag">' + escapeHtml(it.tag) + '</span>';
					row.onclick = function() { self.loadTemplateItem(it); };
					row.onmouseenter = function() {
						if (typeof self.hooks.showPreviewForItem === 'function') self.hooks.showPreviewForItem(it, wrap, grp.title);
					};

					var star = document.createElement('button');
					star.type = 'button';
					star.className = 'anex-tpl-star' + (isStarred ? ' starred' : '');
					star.innerHTML = isStarred ? '&#9733;' : '&#9734;';
					star.title = isStarred ? 'Remove favorite' : 'Favorite template';
					star.onclick = function(e) { e.stopPropagation(); self.toggleFavoriteTemplate(fKey); };

					wrap.appendChild(row);
					wrap.appendChild(star);
					box.appendChild(wrap);
				});
			}

			listEl.appendChild(box);
		});

		listEl.onmouseleave = function() {
			if (typeof self.hooks.hidePreviewCard === 'function') self.hooks.hidePreviewCard(false);
		};

		if (shown === 0) {
			listEl.innerHTML = '<div style="padding:18px 8px;text-align:center;font-size:11px;color:#64748B;">' + (cat === 'starred' ? 'No starred templates yet. Click ☆ next to any template.' : 'No matching templates found.') + '</div>';
		}
		if (countEl) countEl.textContent = shown + ' templates ready';
	};

	AnexWorkspaceController.prototype.loadTemplateItem = function(it) {
		var self = this;
		if (typeof this.hooks.hidePreviewCard === 'function') this.hooks.hidePreviewCard(true);
		if (typeof this.hooks.handleTemplateSelect === 'function') {
			this.hooks.handleTemplateSelect(it);
			if (this.ui.__anexStudioMounted && typeof this.ui.__anexStudioMounted.saveToRecentHistory === 'function' && it && it.kind !== 'action' && it.kind !== 'studio-topo') {
				setTimeout(function() {
					try {
						var xml = global.mxUtils.getXml(self.ui.editor.getGraphXml());
						self.ui.__anexStudioMounted.saveToRecentHistory(it.label || 'Template', xml);
					} catch (e) {}
				}, 450);
			}
			return;
		}
		if (!it || !it.file) return;
		fetch(it.file + '?t=' + Date.now(), { cache: 'no-store' })
			.then(function(r) { return r.text(); })
			.then(function(xml) { self.openXmlDiagram(xml, it.label); })
			.catch(function() { self.showToast('Failed to load template: ' + it.label); });
	};

	AnexWorkspaceController.prototype.openXmlDiagram = function(xml, label) {
		if (!xml) return;
		if (this.ui.__anexStudioMounted && typeof this.ui.__anexStudioMounted.loadXmlString === 'function') {
			this.ui.__anexStudioMounted.loadXmlString(xml);
		} else {
			var doc = global.mxUtils.parseXml(xml);
			this.ui.editor.setGraphXml(doc.documentElement);
		}
		if (label && this.ui.editor && typeof this.ui.editor.setFilename === 'function') {
			this.ui.editor.setFilename(label + '.anexdraw');
		}
		if (this.ui.__anexStudioMounted && typeof this.ui.__anexStudioMounted.saveToRecentHistory === 'function') {
			this.ui.__anexStudioMounted.saveToRecentHistory(label || 'AnexDRAW Diagram', xml);
		}
		this.showToast('Loaded ' + (label || 'diagram'));
	};

	// --- 6. Recent Pane (Custom Named Snapshot + Local History + Cloud Projects) ---
	AnexWorkspaceController.prototype.buildRecentPane = function() {
		var self = this;
		var pane = this.panes.recent;
		var body = document.createElement('div');
		body.className = 'anex-pane-scroll';

		body.innerHTML = [
			'<div class="anex-helper-tip">' + tabIco('<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" fill="currentColor" fill-opacity="0.18"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>', 14) + '<span>Save named snapshots locally or manage cloud-shared diagrams.</span></div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Save Current Snapshot</span></div>',
			'  <div style="display:flex;gap:5px;">',
			'    <input type="text" class="anex-search-box" id="anex-recent-snap-name" placeholder="Diagram name..." style="flex:1;">',
			'    <button type="button" class="anex-action-btn primary" id="anex-recent-save-now">' + tabIco('<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>', 11) + '<span>Save</span></button>',
			'  </div>',
			'</div>',
			'<div style="display:flex;gap:6px;align-items:center;">',
			'  <input type="text" class="anex-search-box" id="anex-recent-search" placeholder="Search recent or cloud..." style="flex:1;">',
			'</div>',
			'<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">',
			'  <div class="anex-filter-row" id="anex-recent-filters">',
			'    <button type="button" class="anex-filter-pill active" data-rfilt="all">' + tabIco('<circle cx="12" cy="12" r="8"/><polyline points="12 8 12 12 15 14"/>', 11) + '<span>All</span></button>',
			'    <button type="button" class="anex-filter-pill" data-rfilt="local">' + tabIco('<rect x="3" y="4" width="18" height="12" rx="2" fill="currentColor" fill-opacity="0.16"/><line x1="8" y1="20" x2="16" y2="20"/>', 11) + '<span>Local</span></button>',
			'    <button type="button" class="anex-filter-pill" data-rfilt="cloud">' + tabIco('<path d="M17.5 19H7a4.5 4.5 0 0 1-.8-8.9A5.5 5.5 0 0 1 17 9.5a4 4 0 0 1 .5 9.5z" fill="currentColor" fill-opacity="0.18"/>', 11) + '<span>Cloud</span></button>',
			'  </div>',
			'  <button type="button" class="anex-filter-pill" id="anex-recent-clear-local" title="Clear local recent history">' + tabIco('<polyline points="3 6 5 6 21 6"/><path d="M8 6V4h8v2M19 6l-1 14H6L5 6"/>', 11) + '<span>Clear</span></button>',
			'</div>',
			'<div id="anex-recent-list" style="display:flex;flex-direction:column;gap:8px;"></div>'
		].join('');

		pane.appendChild(body);
		this.recentBody = body;

		body.querySelector('#anex-recent-search').oninput = function(e) {
			self.recentSearch = e.target.value;
			self.refreshRecentList();
		};
		body.querySelectorAll('[data-rfilt]').forEach(function(btn) {
			btn.onclick = function() {
				self.recentFilter = btn.getAttribute('data-rfilt');
				body.querySelectorAll('[data-rfilt]').forEach(function(b) { b.classList.toggle('active', b === btn); });
				self.refreshRecentList();
			};
		});
		body.querySelector('#anex-recent-save-now').onclick = function() {
			var xml = global.mxUtils.getXml(self.ui.editor.getGraphXml());
			var nameInput = body.querySelector('#anex-recent-snap-name');
			var customTitle = nameInput && nameInput.value ? nameInput.value.trim() : '';
			var title = customTitle || (self.ui.getBaseFilename ? self.ui.getBaseFilename(false) : 'AnexDRAW Diagram') || 'AnexDRAW Diagram';
			if (self.ui.__anexStudioMounted) {
				self.ui.__anexStudioMounted.persistAutosaveNow();
				self.ui.__anexStudioMounted.saveToRecentHistory(title, xml);
			}
			if (nameInput) nameInput.value = '';
			self.refreshRecentList();
			self.showToast('Saved "' + title + '" to Recent');
		};
		body.querySelector('#anex-recent-clear-local').onclick = function() {
			try { localStorage.removeItem(RECENT_KEY); } catch (e) {}
			self.refreshRecentList();
			self.showToast('Cleared local history');
		};
	};

	AnexWorkspaceController.prototype.refreshRecentList = function() {
		if (!this.recentBody) return;
		var self = this;
		var listEl = this.recentBody.querySelector('#anex-recent-list');
		var q = String(this.recentSearch || '').trim().toLowerCase();
		var filt = this.recentFilter;

		var localCards = [];
		try {
			var autoRaw = localStorage.getItem(AUTOSAVE_KEY);
			if (autoRaw) {
				var autoObj = JSON.parse(autoRaw);
				if (autoObj && autoObj.xml) {
					localCards.push({ source: 'Autosave', title: autoObj.title || 'Autosave Recovery', sub: (autoObj.count || 0) + ' items • ' + formatTimeAgo(autoObj.updatedAt), xml: autoObj.xml });
				}
			}
			var recRaw = toSafeJsonList(RECENT_KEY);
			recRaw.forEach(function(r, idx) {
				if (r && r.xml) {
					localCards.push({ source: 'Local', idx: idx, title: r.title || 'Diagram', sub: formatTimeAgo(r.updatedAt), xml: r.xml });
				}
			});
		} catch (e) {}

		var renderAll = function(cloudItems) {
			listEl.innerHTML = '';
			var items = [];
			if (filt === 'all' || filt === 'local') items = items.concat(localCards);
			if (filt === 'all' || filt === 'cloud') {
				(cloudItems || []).forEach(function(c) {
					items.push({ source: 'Cloud', id: c.id, title: c.title || 'Cloud Diagram', sub: (c.author || 'Author') + ' • ' + (c.cellCount || 0) + ' cells', cloud: true });
				});
			}

			items = items.filter(function(it) {
				if (!q) return true;
				return (it.title + ' ' + it.sub + ' ' + it.source).toLowerCase().indexOf(q) !== -1;
			});

			if (!items.length) {
				listEl.innerHTML = '<div style="padding:18px 8px;text-align:center;font-size:11px;color:#64748B;">No saved or recent diagrams yet. Name your diagram above and click Save.</div>';
				return;
			}

			items.forEach(function(it) {
				var card = document.createElement('div');
				card.className = 'anex-recent-card';
				card.innerHTML = [
					'<div class="anex-recent-top">',
					'  <div class="anex-recent-title">' + escapeHtml(it.title) + '</div>',
					'  <span class="anex-recent-badge' + (it.cloud ? ' cloud' : '') + '">' + escapeHtml(it.source) + '</span>',
					'</div>',
					'<div class="anex-recent-sub">' + escapeHtml(it.sub) + '</div>'
				].join('');

				var acts = document.createElement('div');
				acts.className = 'anex-filter-row';

				var openBtn = document.createElement('button');
				openBtn.type = 'button';
				openBtn.className = 'anex-action-btn primary';
				openBtn.style.flex = '1';
				openBtn.textContent = 'Open';
				openBtn.onclick = function() {
					if (it.cloud) {
						fetch('/api/diagrams/' + encodeURIComponent(it.id))
							.then(function(r) { return r.json(); })
							.then(function(full) {
								if (full && full.xml) {
									if (self.ui.__anexStudioMounted) self.ui.__anexStudioMounted.currentShareId = full.id;
									window.history.replaceState(null, '', '/?diagram=' + encodeURIComponent(full.id));
									self.openXmlDiagram(full.xml, full.title);
								}
							})
							.catch(function() { self.showToast('Failed to open cloud diagram'); });
					} else {
						self.openXmlDiagram(it.xml, it.title);
					}
				};
				acts.appendChild(openBtn);

				if (!it.cloud && it.xml) {
					var dlBtn = document.createElement('button');
					dlBtn.type = 'button';
					dlBtn.className = 'anex-action-btn';
					dlBtn.textContent = 'Download';
					dlBtn.onclick = function() {
						var blob = new Blob([it.xml], { type: 'application/xml;charset=utf-8' });
						var u = URL.createObjectURL(blob);
						var a = document.createElement('a');
						a.href = u;
						a.download = (it.title || 'diagram').replace(/[^a-z0-9-_]+/gi, '_') + '.anexdraw';
						document.body.appendChild(a);
						a.click();
						document.body.removeChild(a);
						setTimeout(function() { URL.revokeObjectURL(u); }, 800);
					};
					acts.appendChild(dlBtn);
				}

				if (it.cloud) {
					var copyBtn = document.createElement('button');
					copyBtn.type = 'button';
					copyBtn.className = 'anex-action-btn';
					copyBtn.textContent = 'Copy Link';
					copyBtn.onclick = function() {
						var url = window.location.origin + '/?diagram=' + encodeURIComponent(it.id);
						if (navigator.clipboard && navigator.clipboard.writeText) {
							navigator.clipboard.writeText(url).then(function() { self.showToast('Copied share URL'); });
						}
					};
					acts.appendChild(copyBtn);

					var delBtn = document.createElement('button');
					delBtn.type = 'button';
					delBtn.className = 'anex-action-btn';
					delBtn.textContent = 'Del';
					delBtn.onclick = function() {
						fetch('/api/diagrams/' + encodeURIComponent(it.id), { method: 'DELETE' })
							.then(function() { self.refreshRecentList(); });
					};
					acts.appendChild(delBtn);
				}

				card.appendChild(acts);
				listEl.appendChild(card);
			});
		};

		if (filt === 'local') renderAll([]);
		else {
			fetch('/api/diagrams')
				.then(function(r) { return r.ok ? r.json() : { diagrams: [] }; })
				.then(function(data) { renderAll((data && data.diagrams) || []); })
				.catch(function() { renderAll([]); });
		}
	};

	// --- 7. Upload Pane (Dropzone + URL/SVG Import + Brand Badges + Gallery) ---
	AnexWorkspaceController.prototype.saveUploads = function() {
		try {
			localStorage.setItem(UPLOADS_KEY, JSON.stringify(this.uploads.slice(0, 12)));
		} catch (e) {
			for (var trim = Math.min(4, this.uploads.length); trim >= 1; trim--) {
				try {
					localStorage.setItem(UPLOADS_KEY, JSON.stringify(this.uploads.slice(0, trim)));
					return;
				} catch (err) {}
			}
		}
	};

	AnexWorkspaceController.prototype.buildUploadPane = function() {
		var self = this;
		var pane = this.panes.upload;
		var body = document.createElement('div');
		body.className = 'anex-pane-scroll';

		body.innerHTML = [
			'<div class="anex-upload-drop" id="anex-upload-drop">',
			'  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3" fill="#0EA5E9" fill-opacity="0.16"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
			'  <div style="font-size:12px;font-weight:700;">Drop images or diagram files</div>',
			'  <div style="font-size:10px;color:#64748B;">PNG, JPG, SVG, WebP or .anexdraw / .drawio</div>',
			'  <button type="button" class="anex-action-btn primary" id="anex-upload-choose">' + tabIco('<path d="M12 4v12M7 9l5-5 5 5"/>', 11) + '<span>Choose Files</span></button>',
			'  <input type="file" id="anex-upload-input" multiple accept="image/*,.svg,.anexdraw,.drawio,.xml" style="display:none;">',
			'</div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>AnexGATE Brand &amp; Network Icons</span><label style="font-size:9.5px;color:#475569;text-transform:none;font-weight:600;display:flex;align-items:center;gap:4px;"><input type="checkbox" id="anex-upload-framed">Framed</label></div>',
			'  <div class="anex-upload-grid" id="anex-brand-assets"></div>',
			'</div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Paste Image URL or &lt;svg&gt;</span></div>',
			'  <div style="display:flex;gap:5px;">',
			'    <input type="text" class="anex-search-box" id="anex-upload-url-in" placeholder="https://... or <svg>..." style="flex:1;">',
			'    <button type="button" class="anex-action-btn primary" id="anex-upload-url-add">Add</button>',
			'  </div>',
			'</div>',
			'<div class="anex-filter-row" id="anex-upload-filters">',
			'  <button type="button" class="anex-filter-pill active" data-ufilt="all">' + tabIco('<rect x="3" y="3" width="7" height="7" rx="1.5" fill="currentColor" fill-opacity="0.2"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>', 11) + '<span>All</span></button>',
			'  <button type="button" class="anex-filter-pill" data-ufilt="image">' + tabIco('<rect x="3" y="4" width="18" height="16" rx="2" fill="currentColor" fill-opacity="0.16"/><circle cx="8.5" cy="9.5" r="1.5" fill="currentColor"/><path d="M21 15l-5-5-11 10"/>', 11) + '<span>Images</span></button>',
			'  <button type="button" class="anex-filter-pill" data-ufilt="diagram">' + tabIco('<rect x="3" y="5" width="7" height="5" rx="1.2" fill="currentColor" fill-opacity="0.18"/><rect x="14" y="14" width="7" height="5" rx="1.2" fill="currentColor" fill-opacity="0.18"/><path d="M10 7.5h4v9h-4"/>', 11) + '<span>Diagrams</span></button>',
			'  <button type="button" class="anex-filter-pill" id="anex-upload-open-dlg" title="Open Draw.io Device picker">' + tabIco('<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="currentColor" fill-opacity="0.18"/>', 11) + '<span>Open File...</span></button>',
			'</div>',
			'<div id="anex-upload-list" class="anex-upload-grid"></div>'
		].join('');

		pane.appendChild(body);
		this.uploadBody = body;

		var brandBox = body.querySelector('#anex-brand-assets');
		BRAND_BADGES.forEach(function(b) {
			var card = document.createElement('div');
			card.className = 'anex-upload-thumb';
			var src = b.url || ('data:image/svg+xml,' + encodeURIComponent(b.svg));
			card.innerHTML = '<img src="' + src + '" alt="' + escapeHtml(b.name) + '" style="height:46px;"><div class="anex-upload-meta"><span class="anex-upload-name">' + escapeHtml(b.name) + '</span><span>Add</span></div>';
			card.onclick = function() {
				self.insertUploadedImage({
					kind: 'image',
					name: b.name,
					mime: b.svg ? 'image/svg+xml' : 'image/png',
					dataUrl: b.svg ? ('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(b.svg)) : src,
					width: b.w,
					height: b.h
				});
			};
			brandBox.appendChild(card);
		});

		body.querySelector('#anex-upload-framed').onchange = function(e) {
			self.uploadFramed = Boolean(e.target.checked);
		};

		body.querySelector('#anex-upload-url-add').onclick = function() {
			var inp = body.querySelector('#anex-upload-url-in');
			var val = (inp.value || '').trim();
			if (!val) return;
			if (/^<svg/i.test(val)) {
				var dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(val);
				var entry = { kind: 'image', name: 'Custom SVG', mime: 'image/svg+xml', dataUrl: dataUrl, width: 140, height: 140, addedAt: new Date().toISOString() };
				self.uploads.unshift(entry);
				self.saveUploads();
				self.renderUploadsGrid();
				self.insertUploadedImage(entry);
				inp.value = '';
			} else {
				var entryUrl = { kind: 'image', name: 'Web Image', mime: 'image/png', dataUrl: val, width: 180, height: 140, addedAt: new Date().toISOString() };
				self.insertUploadedImage(entryUrl);
				inp.value = '';
			}
		};

		var dropEl = body.querySelector('#anex-upload-drop');
		var fileIn = body.querySelector('#anex-upload-input');
		body.querySelector('#anex-upload-choose').onclick = function(e) { e.stopPropagation(); fileIn.click(); };
		dropEl.onclick = function() { fileIn.click(); };
		fileIn.onchange = function(e) {
			if (e.target.files && e.target.files.length) {
				self.handleUploadedFiles(e.target.files);
				fileIn.value = '';
			}
		};

		dropEl.ondragover = function(e) { e.preventDefault(); dropEl.classList.add('dragover'); };
		dropEl.ondragleave = function() { dropEl.classList.remove('dragover'); };
		dropEl.ondrop = function(e) {
			e.preventDefault();
			dropEl.classList.remove('dragover');
			if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
				self.handleUploadedFiles(e.dataTransfer.files);
			}
		};

		body.querySelectorAll('[data-ufilt]').forEach(function(btn) {
			btn.onclick = function() {
				self.uploadFilter = btn.getAttribute('data-ufilt');
				body.querySelectorAll('[data-ufilt]').forEach(function(b) { b.classList.toggle('active', b === btn); });
				self.renderUploadsGrid();
			};
		});

		body.querySelector('#anex-upload-open-dlg').onclick = function() {
			var openAct = self.ui.actions && self.ui.actions.get('open');
			if (openAct && typeof openAct.funct === 'function') openAct.funct();
		};

		this.renderUploadsGrid();
	};

	AnexWorkspaceController.prototype.handleUploadedFiles = function(fileList) {
		var self = this;
		Array.from(fileList).forEach(function(file) {
			var name = file.name || 'asset';
			var lower = name.toLowerCase();
			var isDiagram = /\.(anexdraw|drawio|xml)$/i.test(lower);
			var isImage = /^image\//i.test(file.type) || /\.(png|jpe?g|gif|webp|svg)$/i.test(lower);

			if (isDiagram) {
				var readerTxt = new FileReader();
				readerTxt.onload = function() {
					var xml = String(readerTxt.result || '');
					self.uploads.unshift({ kind: 'diagram', name: name, xml: xml, addedAt: new Date().toISOString() });
					self.saveUploads();
					self.renderUploadsGrid();
					self.openXmlDiagram(xml, name.replace(/\.(anexdraw|drawio|xml)$/i, ''));
				};
				readerTxt.readAsText(file);
			} else if (isImage) {
				var readerUrl = new FileReader();
				readerUrl.onload = function() {
					var dataUrl = String(readerUrl.result || '');
					var mime = file.type || (lower.endsWith('.svg') ? 'image/svg+xml' : 'image/png');
					var img = new Image();
					img.onload = function() {
						var w = img.naturalWidth || 200;
						var h = img.naturalHeight || 140;
						var maxDim = 220;
						if (w > maxDim || h > maxDim) {
							var ratio = maxDim / Math.max(w, h);
							w = Math.round(w * ratio);
							h = Math.round(h * ratio);
						}
						var entry = { kind: 'image', name: name, mime: mime, dataUrl: dataUrl, width: w, height: h, addedAt: new Date().toISOString() };
						self.uploads.unshift(entry);
						self.saveUploads();
						self.renderUploadsGrid();
						self.insertUploadedImage(entry);
					};
					img.src = dataUrl;
				};
				readerUrl.readAsDataURL(file);
			} else {
				self.showToast('Unsupported file: ' + name);
			}
		});
	};

	AnexWorkspaceController.prototype.insertUploadedImage = function(entry) {
		var g = this.graph;
		var pt = this.getViewportCenter(entry.width, entry.height);
		var src = entry.dataUrl;
		var semi = src.indexOf(';');
		if (semi > 0 && src.indexOf(',') > semi) {
			src = src.substring(0, semi) + src.substring(src.indexOf(',', semi + 1));
		}

		if (!this.uploadFramed && typeof this.ui.importFile === 'function' && /^data:/i.test(entry.dataUrl)) {
			var cells = this.ui.importFile(entry.dataUrl, entry.mime || 'image/png', pt.x, pt.y, entry.width, entry.height, entry.name, null, null, true);
			if (cells && cells.length) g.setSelectionCells(cells);
		} else {
			var frameExtra = this.uploadFramed ? 'fillColor=#FFFFFF;strokeColor=#0284C7;strokeWidth=2;rounded=1;shadow=1;' : '';
			var cell = g.insertVertex(g.getDefaultParent(), null, '', pt.x, pt.y, entry.width, entry.height, 'shape=image;verticalLabelPosition=bottom;labelBackgroundColor=default;verticalAlign=top;aspect=fixed;imageAspect=0;' + frameExtra + 'image=' + src + ';');
			if (cell) g.setSelectionCell(cell);
		}
		this.showToast('Inserted ' + entry.name);
	};

	AnexWorkspaceController.prototype.renderUploadsGrid = function() {
		if (!this.uploadBody) return;
		var self = this;
		var grid = this.uploadBody.querySelector('#anex-upload-list');
		var items = this.uploads
			.map(function(u, idx) { return { u: u, idx: idx }; })
			.filter(function(pair) { return self.uploadFilter === 'all' || pair.u.kind === self.uploadFilter; });

		grid.innerHTML = '';
		if (!items.length) {
			grid.innerHTML = '<div style="grid-column:span 2;padding:12px 8px;text-align:center;font-size:11px;color:#64748B;">Uploaded images &amp; .anexdraw files appear here for instant 1-click reuse.</div>';
			return;
		}

		items.forEach(function(pair) {
			var item = pair.u;
			var card = document.createElement('div');
			card.className = 'anex-upload-thumb';
			card.title = item.kind === 'image' ? ('Click to insert ' + item.name) : ('Click to open ' + item.name);
			if (item.kind === 'image') {
				card.innerHTML = '<img src="' + item.dataUrl + '" alt="' + escapeHtml(item.name) + '"><div class="anex-upload-meta"><span class="anex-upload-name">' + escapeHtml(item.name) + '</span><span>IMG</span></div>';
				card.onclick = function() { self.insertUploadedImage(item); };
			} else {
				card.innerHTML = '<div style="height:62px;display:flex;align-items:center;justify-content:center;border-radius:7px;background:linear-gradient(135deg,#EFF6FF,#EDE9FE);color:#2563EB;font-weight:700;font-size:11px;">.anexdraw</div><div class="anex-upload-meta"><span class="anex-upload-name">' + escapeHtml(item.name) + '</span><span>XML</span></div>';
				card.onclick = function() { self.openXmlDiagram(item.xml, item.name); };
			}
			var del = document.createElement('button');
			del.type = 'button';
			del.className = 'anex-thumb-del';
			del.innerHTML = '&times;';
			del.title = 'Remove';
			del.onclick = function(e) {
				e.stopPropagation();
				self.uploads.splice(pair.idx, 1);
				self.saveUploads();
				self.renderUploadsGrid();
			};
			card.appendChild(del);
			grid.appendChild(card);
		});
	};

	// --- 8. Lab Pane (Hosts Existing Studio Lab Tools + Print Shortcut) ---
	AnexWorkspaceController.prototype.buildLabPane = function() {
		var self = this;
		var pane = this.panes.lab;
		var body = document.createElement('div');
		body.className = 'anex-pane-scroll';
		body.innerHTML = [
			'<div class="anex-helper-tip">' + tabIco('<path d="M9 3h6M10 3v6l-4.5 7.5A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.7-3.5L14 9V3" fill="currentColor" fill-opacity="0.18"/>', 14) + '<span>Build topologies from text, calculate subnets, or print crisp light sheets.</span></div>',
			'<div class="anex-lab-subtabs" id="anex-lab-subtabs">',
			'  <button type="button" class="anex-filter-pill active" data-ltab="cidr">' + tabIco('<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.16"/><line x1="3.6" y1="9" x2="20.4" y2="9"/><line x1="3.6" y1="15" x2="20.4" y2="15"/>', 11) + '<span>CIDR &amp; Ports</span></button>',
			'  <button type="button" class="anex-filter-pill" data-ltab="topo">' + tabIco('<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" fill="currentColor" fill-opacity="0.22"/>', 11) + '<span>Auto Topology</span></button>',
			'  <button type="button" class="anex-filter-pill" data-ltab="export">' + tabIco('<circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity="0.24"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2"/>', 11) + '<span>Light Export</span></button>',
			'  <button type="button" class="anex-filter-pill" data-ltab="share">' + tabIco('<circle cx="18" cy="5" r="3" fill="currentColor" fill-opacity="0.22"/><circle cx="6" cy="12" r="3" fill="currentColor" fill-opacity="0.22"/><circle cx="18" cy="19" r="3" fill="currentColor" fill-opacity="0.22"/><line x1="8.6" y1="10.5" x2="15.4" y2="6.5"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/>', 11) + '<span>Save &amp; Share</span></button>',
			'</div>',
			'<div id="anex-lab-mount" style="display:flex;flex-direction:column;gap:8px;"></div>',
			'<div class="anex-glass-card">',
			'  <div class="anex-sec-title"><span>Quick Print &amp; Modes</span></div>',
			'  <div class="anex-filter-row">',
			'    <button type="button" class="anex-action-btn primary" style="flex:1" id="anex-lab-print-btn">' + tabIco('<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" fill="currentColor" fill-opacity="0.2"/>', 12) + '<span>Printer Setup</span></button>',
			'    <button type="button" class="anex-action-btn" style="flex:1" id="anex-lab-walk-btn">' + tabIco('<polygon points="6 4 20 12 6 20" fill="currentColor" fill-opacity="0.22"/>', 11) + '<span>Walkthrough</span></button>',
			'  </div>',
			'</div>'
		].join('');
		pane.appendChild(body);
		this.labBody = body;

		body.querySelectorAll('[data-ltab]').forEach(function(btn) {
			btn.onclick = function() {
				if (self.ui.__anexStudioMounted) self.ui.__anexStudioMounted.activeTab = btn.getAttribute('data-ltab');
				self.syncLabPaneContent();
			};
		});
		body.querySelector('#anex-lab-print-btn').onclick = function() {
			if (global.AnexPrint && typeof global.AnexPrint.open === 'function') global.AnexPrint.open();
		};
		body.querySelector('#anex-lab-walk-btn').onclick = function() {
			if (self.ui.__anexStudioMounted) self.ui.__anexStudioMounted.toggleWalkthrough();
		};
	};

	AnexWorkspaceController.prototype.syncLabPaneContent = function() {
		var studio = this.ui && this.ui.__anexStudioMounted;
		if (!studio || !this.labBody) return;
		var mount = this.labBody.querySelector('#anex-lab-mount');
		if (!mount) return;
		if (studio.panelEl) studio.panelEl.style.display = 'none';
		if (studio.panelBody) {
			studio.panelBody.style.padding = '0';
			studio.panelBody.style.overflow = 'visible';
			mount.appendChild(studio.panelBody);
		}
		this.labBody.querySelectorAll('[data-ltab]').forEach(function(btn) {
			btn.classList.toggle('active', btn.getAttribute('data-ltab') === studio.activeTab);
		});
		studio.renderTabContent();
	};

	// --- Empty-Canvas Friendly Quick Start Hero ---
	AnexWorkspaceController.prototype.buildEmptyHero = function() {
		var self = this;
		var hero = document.createElement('div');
		hero.id = 'anex-empty-hero';
		hero.innerHTML = [
			'<div class="anex-hero-hdr">',
			'  <span class="anex-hero-title">Start Designing in AnexDRAW Studio</span>',
			'  <button type="button" class="anex-icon-close" id="anex-hero-close" title="Hide quick start">&times;</button>',
			'</div>',
			'<div style="font-size:11.5px;color:#475569;text-align:center;">Drag shapes from <b>Elements</b>, drop images in <b>Upload</b>, or launch a 1-click starter below:</div>',
			'<div class="anex-hero-actions">',
			'  <button type="button" class="anex-action-btn primary" id="anex-hero-starter">+ Starter Architecture</button>',
			'  <button type="button" class="anex-action-btn" id="anex-hero-node">+ Add Box</button>',
			'  <button type="button" class="anex-action-btn" id="anex-hero-tpl">Browse Templates</button>',
			'  <button type="button" class="anex-action-btn" id="anex-hero-guide">? Quick Guide</button>',
			'</div>'
		].join('');
		document.body.appendChild(hero);
		this.emptyHeroEl = hero;

		hero.querySelector('#anex-hero-close').onclick = function() {
			self.heroDismissed = true;
			hero.style.display = 'none';
		};
		hero.querySelector('#anex-hero-starter').onclick = function() {
			if (self.ui.__anexStudioMounted) {
				self.ui.__anexStudioMounted.generateTopologyOnCanvas('Client -> Firewall -> App Server, App Server -> Database');
			}
		};
		hero.querySelector('#anex-hero-node').onclick = function() {
			self.insertStyledNode('Start Node', 150, 64, 'rounded=1;whiteSpace=wrap;html=1;fillColor=#FFFFFF;strokeColor=#0284C7;fontColor=#0F172A;fontSize=13;fontStyle=1;strokeWidth=2;shadow=1;');
		};
		hero.querySelector('#anex-hero-tpl').onclick = function() {
			self.setCollapsed(false);
			self.selectTab('templates');
		};
		hero.querySelector('#anex-hero-guide').onclick = function() {
			self.openGuideModal();
		};
	};

	AnexWorkspaceController.prototype.positionEmptyHero = function() {
		if (!this.emptyHeroEl || this.emptyHeroEl.style.display === 'none') return;
		var container = document.querySelector('.geDiagramContainer');
		if (!container) return;
		var r = container.getBoundingClientRect();
		if (r.width <= 0 || r.height <= 0) return;
		this.emptyHeroEl.style.left = Math.round(r.left + r.width / 2) + 'px';
		this.emptyHeroEl.style.top = Math.round(r.top + Math.min(92, Math.max(24, r.height * 0.14))) + 'px';
	};

	AnexWorkspaceController.prototype.syncEmptyHeroVisibility = function() {
		if (!this.emptyHeroEl) return;
		if (this.heroDismissed) {
			this.emptyHeroEl.style.display = 'none';
			return;
		}
		var cellsObj = this.graph.getModel().cells || {};
		var hasContent = Object.keys(cellsObj).some(function(id) { return id !== '0' && id !== '1'; });
		this.emptyHeroEl.style.display = hasContent ? 'none' : 'flex';
		if (!hasContent) this.positionEmptyHero();
	};

	// --- Quick Help & Shortcuts Modal ---
	AnexWorkspaceController.prototype.buildGuideModal = function() {
		var self = this;
		var backdrop = document.createElement('div');
		backdrop.id = 'anex-guide-backdrop';
		backdrop.innerHTML = [
			'<div id="anex-guide-modal">',
			'  <div class="anex-panel-hdr">',
			'    <div class="anex-panel-title">AnexDRAW Quick Start &amp; Keyboard Shortcuts</div>',
			'    <button type="button" class="anex-icon-close" id="anex-guide-close">&times;</button>',
			'  </div>',
			'  <div class="anex-pane-scroll" style="padding:14px;">',
			'    <div class="anex-guide-grid">',
			'      <div class="anex-glass-card"><div class="anex-sec-title"><span>1. Add Items</span></div><div style="font-size:11px;color:#475569;line-height:1.45;">Use <b>Elements</b> or <b>Text</b> on the left rail for 1-click shapes, headings, sticky notes, or badges.</div></div>',
			'      <div class="anex-glass-card"><div class="anex-sec-title"><span>2. Edit &amp; Style</span></div><div style="font-size:11px;color:#475569;line-height:1.45;">Click any shape and open <b>Edit</b> on the left for instant color chips, Format Painter, borders &amp; arrange.</div></div>',
			'      <div class="anex-glass-card"><div class="anex-sec-title"><span>3. Auto Layout</span></div><div style="font-size:11px;color:#475569;line-height:1.45;">Open <b>Layout</b> to auto-arrange flows, match box sizes, align cleanly, and switch glossy canvas themes.</div></div>',
			'      <div class="anex-glass-card"><div class="anex-sec-title"><span>4. Save &amp; Upload</span></div><div style="font-size:11px;color:#475569;line-height:1.45;">Drag logos/SVGs into <b>Upload</b>, bookmark projects in <b>Recent</b>, or simulate packet flow in <b>Lab</b>.</div></div>',
			'    </div>',
			'    <div class="anex-glass-card">',
			'      <div class="anex-sec-title"><span>Useful Shortcuts</span></div>',
			'      <div class="anex-shortcut-row"><span>Open Left Edit / Style Panel</span><span class="anex-kbd">Ctrl + Shift + P</span></div>',
			'      <div class="anex-shortcut-row"><span>Pan Around Canvas</span><span class="anex-kbd">Space + Drag</span></div>',
			'      <div class="anex-shortcut-row"><span>Zoom In / Out Smoothly</span><span class="anex-kbd">Ctrl + Wheel</span></div>',
			'      <div class="anex-shortcut-row"><span>Edit Label Inside Any Shape</span><span class="anex-kbd">Double-Click</span></div>',
			'      <div class="anex-shortcut-row"><span>Duplicate Selected Item</span><span class="anex-kbd">Ctrl + D</span></div>',
			'    </div>',
			'  </div>',
			'</div>'
		].join('');
		document.body.appendChild(backdrop);
		this.guideBackdrop = backdrop;
		backdrop.querySelector('#anex-guide-close').onclick = function() { backdrop.style.display = 'none'; };
		backdrop.onclick = function(e) { if (e.target === backdrop) backdrop.style.display = 'none'; };
	};

	AnexWorkspaceController.prototype.openGuideModal = function() {
		if (this.guideBackdrop) this.guideBackdrop.style.display = 'flex';
	};

	AnexWorkspaceController.prototype.bindEvents = function() {
		var self = this;
		var g = this.graph;

		g.getSelectionModel().addListener(global.mxEvent.CHANGE, function() {
			var hasSel = !g.isSelectionEmpty();
			if (self.railButtons.edit) self.railButtons.edit.classList.toggle('has-selection', hasSel);
			self.syncEditSelectionBanner();
		});

		g.getModel().addListener(global.mxEvent.CHANGE, function() {
			self.syncEmptyHeroVisibility();
		});

		window.addEventListener('keydown', function(e) {
			if (e.key === 'Escape' && self.guideBackdrop && self.guideBackdrop.style.display === 'flex') {
				self.guideBackdrop.style.display = 'none';
			}
		});

		window.addEventListener('resize', function() { self.syncDiagramOffsets(); });
	};

	global.AnexWorkspace = {
		mount: function(ui, hooks) {
			if (!ui || !ui.editor || !ui.editor.graph || ui.__anexWorkspaceMounted) return null;
			ui.__anexWorkspaceMounted = new AnexWorkspaceController(ui, hooks);
			return ui.__anexWorkspaceMounted;
		}
	};
})(window);
