(function(global) {
	'use strict';

	var CATEGORY_MAP = {
		basic: { id: 'builtin-basic', title: 'Basic Diagrams', department: 'Core & General', expanded: false },
		business: { id: 'builtin-business', title: 'Business Models & BPMN', department: 'Business & Management', expanded: false },
		charts: { id: 'builtin-charts', title: 'Charts & Org Structures', department: 'Analytics & Management', expanded: false },
		aws: { id: 'builtin-aws', title: 'Cloud: AWS Architecture', department: 'Cloud Computing', expanded: false },
		azure: { id: 'builtin-azure', title: 'Cloud: Azure Architecture', department: 'Cloud Computing', expanded: false },
		gcp: { id: 'builtin-gcp', title: 'Cloud: GCP Architecture', department: 'Cloud Computing', expanded: false },
		ibm: { id: 'builtin-ibm', title: 'Cloud: IBM Architecture', department: 'Cloud Computing', expanded: false },
		engineering: { id: 'builtin-engineering', title: 'Engineering & Electrical', department: 'ECE / EEE / Hardware', expanded: false },
		flowcharts: { id: 'builtin-flowcharts', title: 'Flowcharts & Process', department: 'Core & Process', expanded: false },
		layout: { id: 'builtin-layout', title: 'Layouts & Page Grids', department: 'Design & UI/UX', expanded: false },
		maps: { id: 'builtin-maps', title: 'Mind Maps & Concept Maps', department: 'Academic & Study', expanded: false },
		network: { id: 'builtin-network', title: 'Network Topologies (Classic)', department: 'Networking & Telecom', expanded: false },
		software: { id: 'builtin-software', title: 'Software, DB & Git Flows', department: 'CSE / IT Software', expanded: false },
		tables: { id: 'builtin-tables', title: 'Tables & Gantt Schedules', department: 'Project Management', expanded: false },
		uml: { id: 'builtin-uml', title: 'UML & SysML Diagrams', department: 'CSE / Software Eng', expanded: false },
		venn: { id: 'builtin-venn', title: 'Venn & Spider Diagrams', department: 'Math & Analysis', expanded: false },
		wireframes: { id: 'builtin-wireframes', title: 'UI / Web Wireframes', department: 'Design & UI/UX', expanded: false },
		other: { id: 'builtin-other', title: 'Other & Educational Diagrams', department: 'Science & General', expanded: false }
	};

	var CURATED_GROUPS = [
		{
			id: 'quick-from-text',
			title: 'From Text & Smart Builders',
			department: 'Create & Generate',
			expanded: true,
			items: [
				{ label: 'Blank Diagram (Dark Cyber Canvas)', tag: 'Blank', kind: 'blank', file: '' },
				{ label: 'Draw From Text (List / Diagram)', tag: 'From Text', kind: 'action', action: 'fromText' },
				{ label: 'Mermaid Diagram Generator', tag: 'Mermaid', kind: 'action', action: 'mermaid' },
				{ label: 'PlantUML Diagram Generator', tag: 'PlantUML', kind: 'action', action: 'plantUml' },
				{ label: 'CSV Table / Org Chart Import', tag: 'CSV', kind: 'action', action: 'csv' },
				{ label: 'SQL Schema to ER Diagram', tag: 'SQL', kind: 'action', action: 'formatSql' },
				{ label: 'Auto Topology Builder (Client -> DB)', tag: 'Topology', kind: 'studio-topo', action: '' }
			]
		},
		{
			id: 'dept-engineering-tech',
			title: 'AI/ML, Cyber SOC, IoT & ECE / VLSI',
			department: 'Specialized Tech Departments',
			expanded: true,
			items: [
				{ label: 'AI / ML & LLM Production Pipeline', tag: 'AI/ML', kind: 'sample', file: 'samples/ai-ml-training-pipeline.anexdraw' },
				{ label: 'Cybersecurity SOC & Incident Response', tag: 'CyberSec', kind: 'sample', file: 'samples/cybersecurity-soc-ir-flow.anexdraw' },
				{ label: 'IoT & Embedded MQTT Telemetry Flow', tag: 'IoT/ECE', kind: 'sample', file: 'samples/iot-embedded-mqtt-architecture.anexdraw' },
				{ label: 'VLSI RTL-to-GDSII Chip Design Flow', tag: 'VLSI', kind: 'sample', file: 'samples/vlsi-rtl-to-gdsii-flow.anexdraw' }
			]
		},
		{
			id: 'dept-robotics-industry',
			title: 'Robotics, Web3, EV & Healthcare',
			department: 'Robotics, EEE & Biotech Depts',
			expanded: true,
			items: [
				{ label: 'Robotics ROS2 Navigation Control Loop', tag: 'Robotics', kind: 'sample', file: 'samples/robotics-ros2-control-loop.anexdraw' },
				{ label: 'Blockchain & Web3 Smart Contract DApp', tag: 'Web3', kind: 'sample', file: 'samples/blockchain-web3-dapp-flow.anexdraw' },
				{ label: 'EV Battery BMS & Traction Powertrain', tag: 'EV / EEE', kind: 'sample', file: 'samples/ev-bms-powertrain-architecture.anexdraw' },
				{ label: 'Healthcare Telemedicine & HL7/FHIR', tag: 'Medical', kind: 'sample', file: 'samples/healthcare-his-fhir-flow.anexdraw' }
			]
		},
		{
			id: 'dept-campus-enterprise',
			title: 'College ERP, FinTech, Supply Chain & HR',
			department: 'Campus, Finance & Operations Depts',
			expanded: true,
			items: [
				{ label: 'College LMS, Exam Proctoring & ERP', tag: 'Campus', kind: 'sample', file: 'samples/college-lms-exam-workflow.anexdraw' },
				{ label: 'FinTech UPI Real-Time Settlement Flow', tag: 'FinTech', kind: 'sample', file: 'samples/fintech-upi-payment-flow.anexdraw' },
				{ label: 'Supply Chain & Smart Warehouse (WMS)', tag: 'Logistics', kind: 'sample', file: 'samples/supply-chain-logistics-flow.anexdraw' },
				{ label: 'HR Talent ATS & Onboarding Pipeline', tag: 'HR Dept', kind: 'sample', file: 'samples/hr-recruitment-onboarding-flow.anexdraw' }
			]
		},
		{
			id: 'net-security-labs',
			title: 'Network & Security Labs (Animated)',
			department: 'Computer Networks & Cyber Labs',
			expanded: true,
			items: [
				{ label: 'OSI 7-Layer Network Model', tag: 'Core', kind: 'sample', file: 'samples/osi-7-layer-model.anexdraw' },
				{ label: 'TCP/IP 3-Way Handshake & TLS 1.3', tag: 'Protocol', kind: 'sample', file: 'samples/tcp-ip-handshake-flow.anexdraw' },
				{ label: 'DNS Resolution Workflow', tag: 'DNS', kind: 'sample', file: 'samples/dns-resolution-workflow.anexdraw' },
				{ label: 'DHCP DORA & ARP Packet Flow', tag: 'LAN', kind: 'sample', file: 'samples/dhcp-arp-packet-flow.anexdraw' },
				{ label: 'Campus Star LAN & VLAN Topology', tag: 'Campus', kind: 'sample', file: 'samples/campus-lan-vlan-topology.anexdraw' },
				{ label: 'Zero-Trust Firewall, DMZ & IDS/IPS', tag: 'Security', kind: 'sample', file: 'samples/zero-trust-firewall-ids.anexdraw' },
				{ label: 'Site-to-Site IPSec / WireGuard VPN', tag: 'VPN', kind: 'sample', file: 'samples/vpn-ipsec-tunnel.anexdraw' },
				{ label: 'HTTP/3 Load Balancer & CDN Flow', tag: 'Web', kind: 'sample', file: 'samples/http-load-balancer-cdn.anexdraw' },
				{ label: 'BGP & OSPF Autonomous Routing', tag: 'Routing', kind: 'sample', file: 'samples/bgp-ospf-routing.anexdraw' },
				{ label: 'DDoS Mitigation & Anycast Scrubbing', tag: 'Defense', kind: 'sample', file: 'samples/ddos-mitigation-pipeline.anexdraw' },
				{ label: 'Enterprise Network & Fiber Topology', tag: 'Fiber', kind: 'sample', file: 'samples/enterprise-network-topology.anexdraw' },
				{ label: 'Server Network Diagram', tag: 'Switches', kind: 'sample', file: 'samples/server-network-diagram.anexdraw' },
				{ label: 'Cloud VPC Multi-AZ Network', tag: 'VPC', kind: 'sample', file: 'samples/cloud-vpc.anexdraw' }
			]
		},
		{
			id: 'cloud-devops-db',
			title: 'Cloud, DevOps & Databases (Animated)',
			department: 'Cloud & Software Engineering',
			expanded: false,
			items: [
				{ label: 'AWS Production Architecture (Full)', tag: 'AWS', kind: 'sample', file: 'samples/aws-production-architecture.anexdraw' },
				{ label: 'Microservices & Kafka Mesh', tag: 'K8s', kind: 'sample', file: 'samples/microservices.anexdraw' },
				{ label: 'CI/CD GitOps & Trivy Pipeline', tag: 'DevOps', kind: 'sample', file: 'samples/cicd-pipeline.anexdraw' },
				{ label: 'Multi-Tenant SaaS Database ER', tag: 'SQL', kind: 'sample', file: 'samples/database-er.anexdraw' },
				{ label: 'Full Stack Development Roadmap', tag: 'Study', kind: 'sample', file: 'samples/fullstack-roadmap.anexdraw' }
			]
		},
		{
			id: 'business-process',
			title: 'Business, Sales & Operations (Animated)',
			department: 'Commerce & Enterprise Ops',
			expanded: false,
			items: [
				{ label: 'E-Commerce Order & Payment Flow', tag: 'Flow', kind: 'sample', file: 'samples/ecommerce-order-flow.anexdraw' },
				{ label: 'Sales Decision Flowchart', tag: 'Sales', kind: 'sample', file: 'samples/sales-flowchart.anexdraw' },
				{ label: 'Sales Process Swimlane Roadmap', tag: 'CRM', kind: 'sample', file: 'samples/sales-process-roadmap.anexdraw' },
				{ label: 'Manufacturing Production Flow', tag: 'Ops', kind: 'sample', file: 'samples/manufacturing-process-flow.anexdraw' },
				{ label: 'Marketing Plan Process', tag: 'Plan', kind: 'sample', file: 'samples/marketing-plan-process.anexdraw' }
			]
		}
	];

	function formatTemplateLabel(rawName, url) {
		var label = (rawName || '').trim();
		if (!label && url) {
			label = url.split('/').pop().replace(/\.xml$/i, '').replace(/[_-]+/g, ' ');
		}
		var friendlyTitles = {
			classDiagram: 'Class Diagram',
			flowchart: 'Basic Flowchart',
			orgChart: 'Organization Chart',
			swimlaneDiagram: 'Swimlane Diagram',
			entityRelationshipDiagram: 'Entity Relationship (ERD)',
			placeholders: 'Network Subnet Placeholders',
			mindmaps: 'Mind Map Tree'
		};
		if (friendlyTitles[label]) return friendlyTitles[label];
		return label.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/\b\w/g, function(ch) { return ch.toUpperCase(); });
	}

	function resolveCategoryKey(url) {
		var parts = String(url || '').split('/');
		if (parts[0] === 'cloud' && parts.length > 2) return parts[1];
		return parts[0] || 'other';
	}

	function parseTemplatesIndexXml(xmlText) {
		var groupsById = Object.create(null);
		var order = [];
		var regex = /<template\b([^>]+)\/?>/gi;
		var match;
		while ((match = regex.exec(xmlText)) !== null) {
			var attrs = match[1];
			var getAttr = function(name) {
				var am = attrs.match(new RegExp('\\b' + name + '="([^"]*)"', 'i'));
				return am ? am[1] : '';
			};
			var url = getAttr('url');
			if (!url) continue;
			var catKey = resolveCategoryKey(url);
			var meta = CATEGORY_MAP[catKey] || {
				id: 'builtin-' + catKey,
				title: catKey.toUpperCase(),
				department: 'Built-in Templates',
				expanded: false
			};
			if (!groupsById[meta.id]) {
				groupsById[meta.id] = {
					id: meta.id,
					title: meta.title,
					department: meta.department,
					expanded: Boolean(meta.expanded),
					items: []
				};
				order.push(meta.id);
			}
			var rawTitle = getAttr('name') || getAttr('title');
			var tags = getAttr('tags').replace(/;/g, ' ').trim();
			var tagBadge = catKey.toUpperCase().slice(0, 8);
			groupsById[meta.id].items.push({
				label: formatTemplateLabel(rawTitle, url),
				tag: tagBadge,
				keywords: (rawTitle + ' ' + tags + ' ' + meta.title + ' ' + meta.department).toLowerCase(),
				kind: 'builtin',
				file: 'templates/' + url
			});
		}
		return order.map(function(id) { return groupsById[id]; });
	}

	function isDarkOrDefaultColor(val) {
		if (!val) return true;
		var low = String(val).trim().toLowerCase();
		return low === 'default' || low === '#000000' || low === '#000' || low === '#111111' || low === '#222222' || low === '#333333' || low === 'black';
	}

	function adaptBuiltInTemplateForDark(graph) {
		if (!graph || !graph.getModel) return;
		var model = graph.getModel();
		var cellsObj = model.cells || {};
		var darkEdges = [];
		var allEdges = [];
		var plainDarkTexts = [];

		Object.keys(cellsObj).forEach(function(id) {
			if (id === '0' || id === '1') return;
			var c = cellsObj[id];
			if (!c) return;
			var st = graph.getCellStyle(c) || {};
			if (model.isEdge(c)) {
				allEdges.push(c);
				if (isDarkOrDefaultColor(st.strokeColor) || isDarkOrDefaultColor(st.fontColor)) {
					darkEdges.push(c);
				}
			} else if (model.isVertex(c)) {
				var fill = String(st.fillColor || '').trim().toLowerCase();
				var noFill = !fill || fill === 'none' || fill === 'transparent';
				if (noFill && isDarkOrDefaultColor(st.fontColor)) {
					plainDarkTexts.push(c);
				}
			}
		});

		model.beginUpdate();
		try {
			if (darkEdges.length) {
				graph.setCellStyles('strokeColor', '#38BDF8', darkEdges);
				graph.setCellStyles('fontColor', '#E2E8F0', darkEdges);
			}
			if (allEdges.length) {
				graph.setCellStyles('flowAnimation', '1', allEdges);
				graph.setCellStyles('defaultLabelBackgroundColor', 'page', allEdges);
				graph.setCellStyles('labelBackgroundColor', 'default', allEdges);
				graph.setCellStyles('labelPadding', '2 6', allEdges);
			}
			if (plainDarkTexts.length) {
				graph.setCellStyles('fontColor', '#E2E8F0', plainDarkTexts);
				graph.setCellStyles('strokeColor', '#38BDF8', plainDarkTexts);
			}
		} finally {
			model.endUpdate();
		}
	}

	global.AnexTemplatesCatalog = {
		getCuratedGroups: function() {
			return CURATED_GROUPS;
		},
		parseTemplatesIndexXml: parseTemplatesIndexXml,
		adaptBuiltInTemplateForDark: adaptBuiltInTemplateForDark
	};
})(window);
