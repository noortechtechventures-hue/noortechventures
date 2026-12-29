/* ============================================================
   NOORTECH TECHVENTURES — shared app.js
   Loaded on every page. Page-specific inline scripts call the
   render*() functions relevant to that page after this loads.
   ============================================================ */

const WA_NUMBER = '254780636387';

function toggleMenu(){
  const m = document.getElementById('menu');
  if(m) m.classList.toggle('active');
}

/* onerror fallback: replace a broken <img> with a styled text badge */
function imgFallback(el, label){
  const div = document.createElement('div');
  div.className = 'img-fallback';
  div.textContent = label;
  el.parentNode.replaceChild(div, el);
}

function openExternal(url){
  const a = document.createElement('a');
  a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
}

/* ============= CATEGORY / CATALOG DATA ============= */
const CATEGORIES = [
  {key:'fire', label:'Fire Safety', icon:'fa-fire-extinguisher'},
  {key:'cctv', label:'CCTV', icon:'fa-video'},
  {key:'network', label:'Networking', icon:'fa-network-wired'},
  {key:'access', label:'Access Control', icon:'fa-door-closed'},
  {key:'biometric', label:'Biometric', icon:'fa-fingerprint'},
  {key:'alarm', label:'Alarm', icon:'fa-bell'},
  {key:'fence', label:'Electric Fence', icon:'fa-bolt'},
  {key:'voip', label:'VoIP', icon:'fa-phone-volume'},
  {key:'starlink', label:'Starlink', icon:'fa-satellite-dish'},
  {key:'solar', label:'Solar', icon:'fa-solar-panel'},
  {key:'router', label:'Routers & Firewalls', icon:'fa-shield-halved'},
  {key:'gates', label:'Automatic Gates', icon:'fa-door-open'},
  {key:'intercom', label:'Video Intercom', icon:'fa-tablet-screen-button'},
  {key:'techservices', label:'Technical Services', icon:'fa-screwdriver-wrench'},
  {key:'ipphones', label:'IP Phones', icon:'fa-phone'},
  {key:'audio', label:'Headsets & Conferencing', icon:'fa-headset'},
  {key:'ups', label:'UPS & Batteries', icon:'fa-battery-full'},
  {key:'cabling', label:'Cables & Patch Cords', icon:'fa-ethernet'},
  {key:'av', label:'HDMI & AV Extenders', icon:'fa-tv'},
  {key:'tools', label:'Networking Tools', icon:'fa-toolbox'}
];
const CAT_LABEL = {};
CATEGORIES.forEach(c=>CAT_LABEL[c.key]=c.label);
const CAT_IMAGES = {"fire": "images/fire-alarm/sounder-install-branded.jpg", "cctv": "https://commons.wikimedia.org/wiki/Special:FilePath/Surveillance_camera_(22513635181).jpg", "network": "https://commons.wikimedia.org/wiki/Special:FilePath/Wikimedia_Foundation_Servers-8055_01.jpg", "access": "https://commons.wikimedia.org/wiki/Special:FilePath/Standard_Fingerprint_reader_controller.jpg", "biometric": "https://commons.wikimedia.org/wiki/Special:FilePath/Standard_Fingerprint_reader_controller.jpg", "alarm": "https://commons.wikimedia.org/wiki/Special:FilePath/Omniflex_Fire_Alarm_Annunciator_Panel.JPG", "fence": "https://commons.wikimedia.org/wiki/Special:FilePath/Security_Electric_Fence.JPG", "voip": "https://commons.wikimedia.org/wiki/Special:FilePath/Wikimedia_Foundation_Servers-8055_02.jpg", "starlink": "https://commons.wikimedia.org/wiki/Special:FilePath/Ipstar-Satellite-Dish.jpg", "solar": "https://commons.wikimedia.org/wiki/Special:FilePath/Installing_Solar_Panels_(7336033672).jpg", "router": "https://commons.wikimedia.org/wiki/Special:FilePath/Wikimedia_Foundation_Servers-8055_01.jpg", "gates": "https://commons.wikimedia.org/wiki/Special:FilePath/Security_Electric_Fence.JPG", "intercom": "https://commons.wikimedia.org/wiki/Special:FilePath/Standard_Fingerprint_reader_controller.jpg", "techservices": "https://commons.wikimedia.org/wiki/Special:FilePath/Wikimedia_Foundation_Servers-8055_02.jpg"};


const SERVICES = [
  {cat:'fire', icon:'fa-fire-extinguisher', title:'Fire Alarm Installation', desc:'Addressable and conventional fire detection panels, detectors, call points and sounders, designed to BOQ.', wa1:'I need Fire Alarm Installation Service', wa2:'Please send me a quotation for Fire Alarm Installation'},
  {cat:'cctv', img:'images/projects/residential-cctv-monitor.jpg', icon:'fa-video', title:'CCTV Installation', desc:'Professional installation and configuration of CCTV surveillance systems for homes, offices, schools, warehouses and businesses.', wa1:'I need CCTV Installation Service', wa2:'Please send me a quotation for CCTV Installation'},
  {cat:'network', img:'images/projects/cabinet-completed.jpg', icon:'fa-network-wired', title:'Network Installation', desc:'LAN, WAN and wireless networking solutions for offices, institutions and commercial buildings.', wa1:'I need Network Installation', wa2:'Please send a quotation for Network Installation'},
  {cat:'network', img:'images/projects/rack-room-work.jpg', icon:'fa-ethernet', title:'Structured Cabling', desc:'All-in-one structured cabling & network rack installation — CAT6/CAT6A cabling, patch panel & switch mounting, trunking and neat dressing, port labelling & documentation, and a final testing & certification report.', wa1:'I need Structured Cabling', wa2:'Please send quotation for Structured Cabling'},
  {cat:'access', icon:'fa-door-closed', title:'Access Control Installation', desc:'Door access systems, magnetic locks, RFID and smart entry solutions.', wa1:'I need Access Control Installation', wa2:'Please send quotation for Access Control'},
  {cat:'biometric', icon:'fa-fingerprint', title:'Biometric Attendance Systems', desc:'Employee attendance management and biometric authentication systems.', wa1:'I need Biometric Attendance System', wa2:'Please send quotation for Biometric System'},
  {cat:'voip', icon:'fa-phone-volume', title:'VoIP Systems', desc:'IP telephony systems for organizations seeking modern communication solutions.', wa1:'I need VoIP System', wa2:'Please send quotation for VoIP System'},
  {cat:'alarm', icon:'fa-bell', title:'Alarm Systems', desc:'Intruder alarm systems and monitoring solutions for property protection.', wa1:'I need Alarm System', wa2:'Please send quotation for Alarm System'},
  {cat:'fence', icon:'fa-bolt', title:'Electric Fence Installation', desc:'Complete perimeter security systems for homes, institutions and commercial premises.', wa1:'I need Electric Fence Installation', wa2:'Please send quotation for Electric Fence'},
  {cat:'starlink', icon:'fa-satellite-dish', title:'Starlink Installation', desc:'Professional Starlink installation and configuration services.', wa1:'I need Starlink Installation', wa2:'Please send quotation for Starlink Installation'},
  {cat:'solar', icon:'fa-solar-panel', title:'Solar Installation', desc:'Design, supply and installation of solar power systems.', wa1:'I need Solar Installation', wa2:'Please send quotation for Solar Installation'},
  {cat:'solar', icon:'fa-video', title:'Solar CCTV Solutions', desc:'Off-grid solar-powered CCTV systems for sites without reliable mains power.', wa1:'I need a Solar CCTV Solution', wa2:'Please send quotation for Solar CCTV'},
  {cat:'solar', icon:'fa-lightbulb', title:'Solar Street Lighting', desc:'Solar-powered street and compound lighting, supplied and installed.', wa1:'I need Solar Street Lighting', wa2:'Please send quotation for Solar Street Lighting'},
  {cat:'router', icon:'fa-shield-halved', title:'Router & Firewall Installation', desc:'Business-grade routers and firewalls, supplied, configured and secured.', wa1:'I need Router/Firewall Installation', wa2:'Please send quotation for Router/Firewall Installation'},
  {cat:'gates', icon:'fa-door-open', title:'Automatic Gate Installation', desc:'Swing and sliding automatic gate motors, supplied and installed.', wa1:'I need Automatic Gate Installation', wa2:'Please send quotation for Automatic Gate Installation'},
  {cat:'intercom', icon:'fa-tablet-screen-button', title:'Video Intercom Installation', desc:'Audio and video intercom systems for homes, offices and gated compounds.', wa1:'I need Video Intercom Installation', wa2:'Please send quotation for Video Intercom Installation'}
];

const PROJECTS = [
  {slug:'fire-alarm-addressable', title:'Addressable Fire Alarm System Installation', cat:'fire', status:'Completed', desc:'Completed — smoke detectors, sounders and call points installed and commissioned on an addressable loop.',
   longDesc:'Full supply and installation of an addressable fire detection system, including ceiling-mounted smoke detectors, wall-mounted sounders, and manual call points, wired back to an addressable loop and commissioned on site.',
   img:'images/fire-alarm/ceiling-detector-completed.jpg', video:null,
   photos:['images/fire-alarm/ceiling-detector-completed.jpg','images/fire-alarm/sounder-install-branded.jpg']},
  {slug:'residential-cctv-16-camera', title:'Residential CCTV Installation — 16-Camera System', cat:'cctv', status:'Completed', desc:'16-camera CCTV system covering living areas, garden, parking and roof, monitored live on a wall-mounted display.',
   longDesc:'Supply and installation of a 16-camera CCTV system for a residence, with cameras covering indoor living areas, the kitchen and staircase, the garden and courtyard, parking and the roof. External cabling was run and secured at height, and all 16 channels are monitored live on a wall-mounted display.',
   img:'images/projects/residential-cctv-monitor.jpg', video:null,
   photos:['images/projects/residential-cctv-monitor.jpg','images/projects/residential-cctv-install.jpg']},
  {slug:'cctv-network-rack-installation', title:'CCTV, Network Rack & Cabling Installation', cat:'cctv', status:'Completed', desc:'Wall-mount network rack with UPS backup, a ceiling dome camera and a multi-camera monitoring display, with cabling routed through trunking.',
   longDesc:'Installation of a wall-mount network rack with patch panels, network switching and UPS backup, cabling routed neatly through ceiling trunking to a dome camera, and a wall-mounted display showing a multi-camera live monitoring view.',
   img:'images/projects/cctv-nvr-monitor-wall.jpg', video:null,
   photos:['images/projects/cctv-nvr-monitor-wall.jpg','images/projects/cctv-rack-yellow-cords-monitor.jpg','images/projects/rack-completed.jpg','images/projects/rack-install-progress.jpg']},
  {slug:'access-control-glass-doors', title:'Access Control — Glass Door Entry Systems', cat:'access', status:'Completed', desc:'Fingerprint and keypad terminals, electromagnetic locks, smart glass-door locks and exit buttons installed on frameless glass doors.',
   longDesc:'Access control installed across frameless glass doors: a biometric terminal with card and keypad entry, electromagnetic locks fitted above the doors, a smart fingerprint and keypad lock on a glass door, and exit buttons positioned beside the doors.',
   img:'images/projects/zkteco-terminal.jpg', video:null,
   photos:['images/projects/zkteco-terminal.jpg','images/projects/zkteco-f18-door.jpg','images/projects/em-lock-1.jpg','images/projects/smart-lock-glass-door.jpg','images/projects/zkteco-f18-glass-partition.jpg','images/projects/exit-button-callpoint.jpg','images/projects/em-lock-2.jpg']},
  {slug:'intruder-alarm-systems', title:'Intruder Alarm Systems — Keypads, Panels & Door Contacts', cat:'alarm', status:'Completed', desc:'LCD keypads, panic buttons, control panels and magnetic contacts installed on doors and windows.',
   longDesc:'Intruder alarm installations with LCD keypads and key-reset panic buttons, wall-mounted alarm control panels, and magnetic door and window contacts wired into the system — protecting entry points alongside an electric-fenced perimeter.',
   img:'images/projects/alarm-ids-keypad-panic.jpg', video:null,
   photos:['images/projects/alarm-ids-keypad-panic.jpg','images/projects/alarm-door-contact.jpg','images/projects/alarm-window-contact.jpg','images/projects/alarm-control-panel.jpg']},
  {slug:'video-intercom-monitors', title:'Video Intercom — Indoor Monitors', cat:'intercom', status:'Completed', desc:'Hikvision indoor video intercom monitors mounted neatly beside wall switches.',
   longDesc:'Indoor video intercom monitors installed beside the wall switches in each unit, with call, door-release and camera buttons within easy reach.',
   img:'images/projects/intercom-hikvision-silver.jpg', video:null,
   photos:['images/projects/intercom-hikvision-silver.jpg','images/projects/intercom-hikvision-black-wall.jpg','images/projects/intercom-hikvision-black-angle.jpg']},
  {slug:'access-control-exit-power', title:'Access Control — Exit Buttons & Power Supply', cat:'access', status:'Completed', desc:'No-touch exit sensors and a dedicated access-control power supply control unit.',
   longDesc:'Supporting access-control hardware installed with the door system: a no-touch exit sensor beside the exit door, and a power supply control unit that feeds the locks and readers.',
   img:'images/projects/exit-button-no-touch.jpg', video:null,
   photos:['images/projects/exit-button-no-touch.jpg','images/projects/access-power-supply.jpg']},
  {slug:'fire-alarm-office-fitout', title:'Fire Alarm Installation — Office Fit-Out', cat:'fire', status:'On-site work', desc:'Ceiling- and wall-mounted fire alarm devices installed and wired during an office fit-out.',
   longDesc:'Fire alarm devices and cabling installed during an office fit-out: devices fixed to the ceiling grid with wiring run above the ceiling, and wall-mounted sounders installed by our technicians.',
   img:'images/projects/fire-sounder-install.jpg', video:null,
   photos:['images/projects/fire-sounder-install.jpg','images/projects/fire-ceiling-sounder.jpg','images/projects/fire-ceiling-wide.jpg','images/projects/fire-ladder-vest.jpg']},
  {slug:'voip-ip-telephony', title:'VoIP & IP Telephony Setup', cat:'voip', status:'Completed', desc:'Fanvil IP desk and hotel-style phones configured with SIP lines, alongside Yeastar PBX and gateway equipment.',
   longDesc:'IP telephony set up and tested: Fanvil IP desk phones and hotel-style handsets configured with their SIP lines, working alongside Yeastar PBX and gateway equipment.',
   img:'images/projects/voip-fanvil-yeastar.jpg', video:null,
   photos:['images/projects/voip-fanvil-yeastar.jpg','images/projects/voip-fanvil-sip.jpg','images/projects/voip-hotel-phone.jpg']},
  {slug:'compound-cctv-installation', title:'Large Compound CCTV Installation', cat:'cctv', status:'Completed', desc:'Multi-camera CCTV for a large compound — gate-pillar cameras, interior and perimeter views, trenched cabling and a 32-channel recorder display.',
   longDesc:'CCTV installation across a large compound: bullet cameras on the gate pillars, interior and perimeter cameras, cabling run through trenches and conduits, installation at height from a folding ladder, and a wall-mounted display showing the 32-channel recorder\'s live multi-camera view alongside a patched network rack.',
   img:'images/projects/compound-gate-cameras.jpg', video:null,
   photos:['images/projects/compound-gate-cameras.jpg','images/projects/compound-monitor-wall.jpg','images/projects/compound-rack-monitor.jpg','images/projects/compound-gate-pillar.jpg','images/projects/compound-ladder-height.jpg','images/projects/compound-trench.jpg']},
  {slug:'cabling-data-points-testing', title:'Structured Cabling — Data Points & Cable Testing', cat:'network', status:'On-site work', desc:'Labelled data cables pulled to wall outlets and tested with a cable tester during an office fit-out.',
   longDesc:'Structured cabling during an office fit-out: data cables pulled to wall outlet boxes, each cable labelled for identification, and every run checked with a cable tester before termination.',
   img:'images/projects/tech-cable-testing.jpg', video:null,
   photos:['images/projects/tech-cable-testing.jpg','images/projects/cabling-data-points.jpg','images/projects/tech-wall-terminating.jpg','images/projects/cabling-outlet-cable.jpg','images/projects/cable-tester-closeup.jpg']},
  {slug:'cctv-rack-power-dome-cameras', title:'CCTV Rack, Power Distribution & Dome Cameras', cat:'cctv', status:'On-site work', desc:'Wall-mount rack with patch panels, switching and recorder, a multi-channel CCTV power box, and dome cameras fitted during a building fit-out.',
   longDesc:'A wall-mount rack fitted with patch panels, network switching and a recorder, a multi-channel CCTV power distribution box feeding the cameras, and dome cameras installed in ceiling corners during a building fit-out.',
   img:'images/projects/rack-power-distribution.jpg', video:null,
   photos:['images/projects/rack-power-distribution.jpg','images/projects/cctv-power-supply.jpg','images/projects/dome-fitout-glass.jpg','images/projects/dome-fitout-corner.jpg']},
  {slug:'chandaria-health-centre', title:'Chandaria Health Centre — ICT Maintenance & System Upgrades', cat:'network', status:'Completed', desc:'ICT maintenance and system upgrades: computer cleaning, SSD performance upgrade, OS installation & configuration and IT troubleshooting.',
   longDesc:'The Noortech Techventures team delivered ICT maintenance and system upgrades at Chandaria Health Centre: computer cleaning, SSD performance upgrade, OS installation & configuration, and IT troubleshooting. Thank you to Chandaria Health Centre for trusting Noortech Techventures.',
   img:'images/projects/health-centre-it-support.jpg', video:null,
   photos:['images/chandaria/sign-roadside.jpg','images/chandaria/sign-building.jpg','images/projects/pc-hardware-service.jpg','images/projects/health-centre-it-support.jpg','images/chandaria/pc-servicing.jpg']},
  {slug:'network-cabinet-install', title:'Network Cabinet Installation', cat:'network', status:'Completed', desc:'A neat network cabinet installation — fully organized, secure, and scalable for future growth.',
   longDesc:'A neat network cabinet installation, fully organized, secure and scalable for future growth — with patch panels and a switch mounted, and patch cords dressed and connected.',
   img:'images/projects/cabinet-completed.jpg', video:null,
   photos:['images/projects/cabinet-completed.jpg','images/projects/shk-cabinet-blue-patch.jpg','images/projects/network-cabinet-install.jpg']},
  {slug:'network-rack-patch-panel', title:'Structured Cabling & Network Rack Installation', cat:'network', status:'Completed', desc:'Every cable, port and device installed, neatly dressed and fully tested.',
   longDesc:'Structured cabling and network rack installation delivered by skilled technicians — every cable, port and device installed, neatly dressed and fully tested.',
   img:'images/projects/rack-room-work.jpg', video:null,
   photos:['images/projects/rack-room-work.jpg','images/projects/rack-room-logo.jpg']},
  {slug:'cabling-cctv-works', title:'Cabling & CCTV Installation Works', cat:'network', status:'On-site work', desc:'Cable pulling and dressing, cable tray work and CCTV camera installation by the Noortech team.',
   longDesc:'Our technicians on site pulling and dressing cabling into the network cabinet, working on cable tray runs, and installing a CCTV dome camera — clean, professional cable dressing from start to finish.',
   img:'images/projects/cctv-dome-cable-tray.jpg', video:null,
   photos:['images/projects/cctv-dome-cable-tray.jpg','images/projects/cabling-cable-pulling.jpg','images/projects/cabling-cable-tray-work.jpg','images/projects/cabling-cabinet-ladder.jpg','images/projects/cabling-cctv-dome.jpg']},
  {slug:'structured-cabling-patch-panel', title:'Structured Cabling & Patch Panel Termination', cat:'network', status:'Completed', desc:'On-site termination and dressing of a Cat6 patch panel as part of a network installation.',
   longDesc:'Structured cabling installation including Cat6 patch panel termination, cable dressing, and rack organization to support a client\'s office networking infrastructure.',
   img:'images/projects/patch-panel-termination.jpg', video:null,
   photos:['images/projects/patch-panel-termination.jpg']},
  {slug:'cable-tray-containment', title:'Cable Tray & Containment Installation', cat:'network', status:'Completed', desc:'Perforated cable tray hung on threaded-rod supports ahead of cabling and ELV works.',
   longDesc:'Installation of perforated cable tray on threaded-rod hangers to carry ELV and structured cabling routes through a building under construction.',
   img:'images/projects/cable-tray-containment.jpg', video:null,
   photos:['images/projects/cable-tray-containment.jpg']},
  {slug:'structured-cabling-rough-in', title:'Structured Cabling Rough-In', cat:'network', status:'Completed', desc:'Cable containment and rough-in work ahead of finishing and termination.',
   longDesc:'Cable containment and rough-in work carried out ahead of finishing, ensuring clean, organized cable runs before final termination and handover.',
   img:'images/projects/structured-cabling-rough-in.jpg', video:null,
   photos:['images/projects/structured-cabling-rough-in.jpg']},
  {slug:'network-rack-assembly', title:'Network Rack Assembly', cat:'network', status:'Completed', desc:'Assembly and mounting of a networking rack enclosure during a site fit-out.',
   longDesc:'On-site assembly and mounting of a networking rack enclosure as part of a broader office fit-out, preparing the site for switch and patch panel installation.',
   img:'images/projects/rack-assembly-1.jpg', video:null,
   photos:['images/projects/rack-assembly-1.jpg']},
  {slug:'electric-fence-prep', title:'Electric Fence Preparation', cat:'fence', status:'Completed', desc:'Protect what matters most — premium electric fencing solutions, with posts, insulators and fence wire prepared for installation.',
   longDesc:'Protect what matters most with Noortech Techventures\' premium electric fencing solutions. Fence posts fitted with insulators, coils of fence wire and installation tools prepared ahead of on-site perimeter installation.',
   img:'images/projects/electric-fence-materials.jpg', video:null,
   photos:['images/projects/electric-fence-materials.jpg','images/projects/electric-fence-posts.jpg']},
  {slug:'team-onsite', title:'Our Team On-Site', cat:'network', status:'Ongoing', desc:'Noortech Techventures technicians on a client site, ready for installation work.',
   longDesc:'Our technicians on a client site ahead of an installation job — every project starts with the right team and the right preparation.',
   img:'images/projects/team-onsite.jpg', video:null,
   photos:['images/projects/team-onsite.jpg']}
];

const CASE_STUDIES = [
  {title:'Judiciary Fire Alarm Project', desc:'Supply and installation of an addressable fire detection system for a government facility, scoped to BOQ.'},
  {title:'Commercial CCTV Project', desc:'Supply, installation and commissioning of surveillance systems for commercial premises.'},
  {title:'Corporate Network Upgrade', desc:'Structured cabling, switching and wireless networking deployment.'},
  {title:'Solar Energy System', desc:'Complete solar backup and energy management installation.'}
];

/* Full pricing catalog for the Quote Builder — updated from master price list */
const CATALOG = {
  fire: [
    {name:'Addressable Fire Alarm Panel (2-Loop)', spec:'e.g. Menvier D60001 or equivalent', price:85000},
    {name:'Fire Alarm Panel (Conventional)', spec:'Non-addressable, standard zone panel', price:30000},
    {name:'Addressable Smoke Detector', spec:'Optical, analogue addressable', price:3200},
    {name:'Smoke Detector (Conventional)', spec:'Optical, conventional zone', price:4200},
    {name:'Addressable Heat Detector', spec:'Rate-of-rise, analogue addressable', price:3000},
    {name:'Addressable Manual Call Point', spec:'Break-glass type', price:2800},
    {name:'Sounder / Beacon Unit', spec:'Combined sounder-VAD, wall mount', price:4200},
    {name:'Fire Alarm Cable', spec:'2-core fire-rated, per 100m', price:6500},
    {name:'Panel Battery Backup', spec:'24V, 7Ah x2, for panel', price:5800},
    {name:'Fire Extinguisher (DCP 6kg)', spec:'Dry chemical powder, wall bracket incl.', price:4800}
  ],
  cctv: [
    {name:'2MP Dome/Bullet Camera', spec:'Entry-level, IR night vision', price:1800},
    {name:'2MP Hikvision Dome Camera', spec:'Indoor, IR night vision', price:4500},
    {name:'4MP IP Dome Camera', spec:'Indoor, IR night vision', price:6500},
    {name:'4MP IP Bullet Camera', spec:'Outdoor, IR night vision', price:7500},
    {name:'4MP Dome Camera', spec:'Standard 4MP dome', price:4800},
    {name:'4MP Bullet Camera', spec:'Standard 4MP bullet', price:5500},
    {name:'High-Temperature/Steam-Rated Camera', spec:'For kitchens, steam rooms, industrial heat areas', price:12500},
    {name:'Hikvision 4-Camera Kit', spec:'Complete 4-camera kit with recorder bundle', price:36000},
    {name:'Dahua 4-Camera Kit', spec:'Complete 4-camera kit with recorder bundle', price:30000},
    {name:'8 Channel DVR', spec:'Reliable video recording for CCTV', price:12500},
    {name:'16-Channel NVR', spec:'Supports up to 16 IP cameras', price:24000},
    {name:'64-Channel Dahua NVR', spec:'Large-scale enterprise recording', price:65000},
    {name:'1TB Surveillance HDD', spec:'For continuous recording', price:5500},
    {name:'2TB Surveillance HDD', spec:'For continuous recording', price:9500},
    {name:'4TB WD Purple HDD', spec:'Surveillance-rated storage', price:15500},
    {name:'10TB Surveillance HDD', spec:'For large multi-camera systems', price:28000},
    {name:'24-Port PoE Switch', spec:'Powers and connects IP cameras', price:32000},
    {name:'8-Port Desktop Network Switch', spec:'Compact desktop switch', price:6500},
    {name:'PoE Switch 8-Port', spec:'For IP camera power + data', price:6800},
    {name:'CCTV Installation Cable', spec:'Cat6 + power, per 100m', price:5200},
    {name:'CCTV Installation', spec:'KES 1,500–2,500 per camera/point depending on project scope', price:1500}
  ],
  network: [
    {name:'24 Port Gigabit Switch', spec:'Managed, ideal for office networking', price:16000},
    {name:'TP-Link 24-Port Switch', spec:'Unmanaged, office networking', price:15500},
    {name:'D-Link 8-Port Switch', spec:'Compact desktop switch', price:9500},
    {name:'Tenda 16-Port Switch', spec:'Unmanaged network switch', price:3500},
    {name:'Cisco Catalyst 9200', spec:'Enterprise-grade managed switch', price:420000},
    {name:'Cisco C9300', spec:'Enterprise-grade managed switch', price:460000},
    {name:'UniFi 48-Port PoE Switch', spec:'Managed PoE switch', price:175000},
    {name:'UniFi USW-24-PoE', spec:'Managed 24-port PoE switch', price:82000},
    {name:'Cat6 Network Cable', spec:'305m box, structured cabling', price:18500},
    {name:'Dahua CAT6 Cable 305m', spec:'305m box, structured cabling', price:16500},
    {name:'Hikvision CAT6 Cable 305m', spec:'305m box, structured cabling', price:17500},
    {name:'D-Link CAT6 Cable 305m', spec:'305m box, structured cabling', price:16500},
    {name:'Outdoor CAT6 Cable', spec:'UV-rated, outdoor runs', price:7000},
    {name:'CAT6 Patch Cord 3m', spec:'Factory-terminated patch lead', price:650},
    {name:'RJ45 Connectors', spec:'Pack, for field termination', price:1800},
    {name:'24-Port Patch Panel', spec:'Cat6, rack mount', price:10000},
    {name:'CAT6 Keystone Jack', spec:'Wall-plate termination', price:650},
    {name:'6U Wall-Mount Rack', spec:'Compact wall-mount enclosure', price:7200},
    {name:'9U Network Cabinet', spec:'Wall mount, with accessories', price:10500},
    {name:'Network Rack 12U', spec:'Wall mount, with accessories', price:18500},
    {name:'42U Server Rack', spec:'Floor-standing server enclosure', price:60000},
    {name:'Wireless Access Point', spec:'Dual-band, ceiling mount', price:8000},
    {name:'TP-Link RE305 Wi-Fi Extender', spec:'Dual-band range extender', price:4800},
    {name:'D-Link DAP-1610', spec:'Wi-Fi range extender', price:4200},
    {name:'Data Point / Socket Installation', spec:'Per point, structured cabling', price:1500},
    {name:'Telephone Point', spec:'Per point installation', price:2000},
    {name:'Structured Cabling Labour', spec:'Per drop point, terminated', price:2500},
    {name:'Ubiquiti U6+', spec:'Ubiquiti wireless access point', price:18500},
    {name:'Ubiquiti NanoStation M2', spec:'Ubiquiti outdoor wireless unit', price:13000},
    {name:'Ubiquiti NanoStation Loco M2', spec:'Ubiquiti outdoor wireless unit', price:7600},
    {name:'Ubiquiti U6 Mesh Pro', spec:'Ubiquiti wireless access point', price:32500},
    {name:'Ubiquiti PowerBeam M5-400', spec:'Ubiquiti outdoor wireless bridge', price:13500},
    {name:'Grandstream GWN7660ELR', spec:'Grandstream wireless access point', price:15000},
    {name:'Grandstream GWN7605LR', spec:'Grandstream wireless access point', price:12000},
    {name:'D-Link DGS-1024C', spec:'D-Link network switch', price:11000},
    {name:'D-Link DES-F1010P-E', spec:'D-Link network switch', price:8100},
    {name:'D-Link DGS-F1016P-E', spec:'D-Link network switch', price:20500},
    {name:'D-Link DGS-F1210-26P-E', spec:'D-Link network switch', price:38000},
    {name:'D-Link DGS-1210-52MP 48-Port Smart Managed PoE Switch', spec:'48-port smart managed PoE switch', price:75500},
    {name:'D-Link 48-Port CAT6 Patch Panel', spec:'48-port CAT6 patch panel', price:8600},
    {name:'Giganet 48-Port Patch Panel', spec:'48-port patch panel', price:11000},
    {name:'APKR 48-Port Patch Panel', spec:'48-port patch panel', price:5400},
    {name:'Indoor CAT6 Cable', spec:'Lightwave indoor CAT6 cable', price:5900}
  ],
  access: [
    {name:'RFID Access Control Kit', spec:'Single door, card reader + strike', price:21500},
    {name:'Video Door Phone', spec:'Monitor and communicate with visitors remotely', price:22000},
    {name:'Card Access Reader', spec:'RFID proximity, single door', price:8500},
    {name:'RFID Card', spec:'Per card', price:200},
    {name:'Magnetic Lock', spec:'Electromagnetic door lock', price:5500},
    {name:'Electric Door Strike', spec:'Fail-safe, standard door', price:4200},
    {name:'Exit Push Button', spec:'Request-to-exit, wall mount', price:1500},
    {name:'Access Control Software License', spec:'Single-site, per install', price:12000},
    {name:'Access Control Installation', spec:'Per door, standard install', price:8000}
  ],
  biometric: [
    {name:'ZKTeco Biometric Terminal', spec:'Fingerprint attendance and access management', price:18000},
    {name:'ZKTeco F18', spec:'Fingerprint terminal, access + attendance', price:22000},
    {name:'Time & Attendance Biometric', spec:'Fingerprint, up to 3000 users', price:19500},
    {name:'Biometric Software License', spec:'Single-site, per install', price:10000}
  ],
  alarm: [
    {name:'Wireless Alarm System', spec:'Intrusion protection, home or business', price:15500},
    {name:'Burglar Alarm Panel', spec:'Intruder alarm control panel', price:15000},
    {name:'PIR Motion Detector', spec:'Wireless, pet-immune', price:3200},
    {name:'Outdoor Siren', spec:'Weatherproof alarm siren', price:7800},
    {name:'Door/Window Contact Sensor', spec:'Wireless magnetic contact', price:1500},
    {name:'Alarm Monitoring Setup', spec:'Configuration and testing', price:5000}
  ],
  fence: [
    {name:'Electric Fence Energizer', spec:'Powerful perimeter security solution', price:24500},
    {name:'Stafix Energizer', spec:'Perimeter electric fence energizer', price:21000},
    {name:'Gallagher Energizer', spec:'Perimeter electric fence energizer', price:40000},
    {name:'Electric Fence Wire', spec:'2.5mm galvanized, 500m roll', price:8500},
    {name:'Fence Post (Bracket Type)', spec:'Powder-coated steel', price:950},
    {name:'Fence Alarm Monitor Zone', spec:'Integration with control panel', price:11000},
    {name:'Warning Signage Set', spec:'Regulatory compliance signs, per 10', price:3500},
    {name:'Electric Fence Installation', spec:'Per metre', price:600}
  ],
  voip: [
    {name:'IP PBX System', spec:'Up to 20 extensions', price:45000},
    {name:'Grandstream UCM6302', spec:'IP PBX appliance', price:52000},
    {name:'Grandstream TG200', spec:'Analog telephone gateway', price:35000},
    {name:'Grandstream TG400', spec:'Analog telephone gateway', price:72000},
    {name:'Grandstream TG800', spec:'Analog telephone gateway', price:109000},
    {name:'Grandstream GXW4104', spec:'FXO analog gateway', price:28500},
    {name:'Grandstream P560', spec:'Video conferencing phone', price:120000},
    {name:'Grandstream S50', spec:'IP conference phone', price:65000},
    {name:'NEC SI2100', spec:'Business telephone system', price:50000},
    {name:'SIP Trunk Setup', spec:'Configuration & testing, per line', price:3500},
    {name:'VoIP Gateway', spec:'4-port FXO/FXS', price:18500},
    {name:'Yeastar S20 VoIP PBX', spec:'Yeastar IP PBX', price:26000},
    {name:'Yeastar P520 Business PBX', spec:'Yeastar IP PBX', price:32500},
    {name:'Yeastar P550 IP PBX', spec:'Yeastar IP PBX', price:60500},
    {name:'Yeastar P560 Unified Communications PBX', spec:'Yeastar IP PBX', price:96000},
    {name:'Yeastar P570 Enterprise PBX', spec:'Yeastar IP PBX', price:185000},
    {name:'Yeastar TG200L 2-Port GSM Gateway', spec:'GSM VoIP gateway', price:42000},
    {name:'Yeastar TG400L 4-Port LTE Gateway', spec:'LTE VoIP gateway', price:56000},
    {name:'Yeastar TG800L 8-Port GSM Gateway', spec:'GSM VoIP gateway', price:102500},
    {name:'Yeastar TG1600 16-Port GSM Gateway', spec:'GSM VoIP gateway', price:205000},
    {name:'Yeastar TA800', spec:'Analogue VoIP gateway', price:25000},
    {name:'Yeastar TA1600', spec:'Analogue VoIP gateway', price:57500},
    {name:'Yeastar O2 Module 2 FXO Ports', spec:'Yeastar PBX expansion module', price:8100},
    {name:'Yeastar D30 DSP Expansion Module', spec:'Yeastar PBX expansion module', price:21500},
    {name:'Yeastar EX30 E1/T1 Expansion Module', spec:'Yeastar PBX expansion module', price:56000},
    {name:'Yeastar EX08 Expansion Module', spec:'Yeastar PBX expansion module', price:8100},
    {name:'Grandstream UCM6301', spec:'IP PBX appliance', price:35500},
    {name:'Grandstream UCM6304', spec:'IP PBX appliance', price:105500},
    {name:'Grandstream UCM6308', spec:'IP PBX appliance', price:142500}
  ],
  starlink: [
    {name:'Starlink Internet Kit', spec:'High-speed satellite internet solution', price:65000},
    {name:'Starlink Roam Kit', spec:'Portable, for mobile sites', price:58000},
    {name:'Mast Mounting Kit', spec:'For elevated installation', price:8500},
    {name:'Failover Router Configuration', spec:'Starlink + existing ISP failover', price:9500}
  ],
  solar: [
    {name:'550W Solar Panel', spec:'High-efficiency solar energy generation', price:8500},
    {name:'Hybrid Solar Inverter', spec:'Efficient inverter for homes and businesses', price:45000},
    {name:'Lithium Battery 100Ah', spec:'12V, deep cycle', price:38000},
    {name:'Mounting Rail Kit', spec:'Roof mount, per 4 panels', price:9500},
    {name:'Solar Installation Labour', spec:'Per kW system', price:12000}
  ],
  router: [
    {name:'TP-Link AX10', spec:'Wi-Fi 6 home/office router', price:8500},
    {name:'MikroTik RB4011', spec:'Enterprise router', price:32000},
    {name:'D-Link DIR-812M', spec:'Dual-band wireless router', price:7500},
    {name:'Mercusys MW306R', spec:'Wireless N router', price:5800},
    {name:'Cisco Meraki MX64', spec:'Cloud-managed security appliance', price:36000},
    {name:'Ruijie Firewall', spec:'Enterprise network firewall', price:105000},
    {name:'Firewall Installation', spec:'Configuration and commissioning', price:90000},
    {name:'MikroTik L009UiGS-RM', spec:'MikroTik router', price:18500},
    {name:'MikroTik L009UiGS-2HaxD-IN', spec:'MikroTik router', price:19500},
    {name:'MikroTik RB5009UG+S+IN', spec:'MikroTik router', price:33500},
    {name:'MikroTik RB941-2nD-TC', spec:'MikroTik router', price:4900},
    {name:'MikroTik RB951Ui-2HnD', spec:'MikroTik router', price:9700}
  ],
  gates: [
    {name:'Centurion D5 EVO', spec:'Sliding gate motor', price:72000},
    {name:'Centurion D6 Smart', spec:'Sliding gate motor, smart-enabled', price:78000},
    {name:'Swing Gate Motor', spec:'Automatic swing gate operator', price:120000},
    {name:'Gate Installation', spec:'Standard installation and commissioning', price:25000}
  ],
  intercom: [
    {name:'Audio Intercom Kit', spec:'Door-to-house audio intercom', price:10000},
    {name:'Video Intercom Kit', spec:'Door-to-house video intercom', price:22000},
    {name:'Fanvil i505W Android SIP Indoor Station', spec:'Android SIP indoor station', price:12000},
    {name:'Fanvil i66 Face Recognition Door Phone', spec:'Face recognition door phone', price:39000},
    {name:'Fanvil i68 Face Recognition Door Phone', spec:'Face recognition door phone', price:48500},
    {name:'VIK-01 Video Intercom Kit', spec:'Video intercom kit', price:14500},
    {name:'Fanvil i60 Video Door Phone', spec:'Video door phone', price:8100},
    {name:'Fanvil A10W SIP Mini Intercom', spec:'SIP mini intercom', price:5400},
    {name:'Fanvil A12 IP Audio Intercom', spec:'IP audio intercom', price:26000}
  ],
  techservices: [
    {name:'Site Survey', spec:'Pre-installation assessment', price:3000},
    {name:'Network Configuration', spec:'Setup and configuration', price:25000},
    {name:'Testing & Commissioning', spec:'System testing and handover checks', price:15000},
    {name:'Training & Handover', spec:'User training and documentation', price:10000},
    {name:'Maintenance', spec:'Scheduled system maintenance visit', price:5000}
  ],
  ipphones: [
    {name:'Cisco CP-7841', spec:'IP desk phone', price:22000},
    {name:'Fanvil X3SP', spec:'IP desk phone', price:6500},
    {name:'Yealink T31P', spec:'IP desk phone', price:5000},
    {name:'IP Desk Phone', spec:'2-line, PoE supported', price:6500},
    {name:'Fanvil X301P', spec:'Fanvil IP desk phone', price:4500},
    {name:'Fanvil X301W WiFi', spec:'Fanvil IP desk phone — Wi-Fi', price:5100},
    {name:'Fanvil X303W WiFi', spec:'Fanvil IP desk phone — Wi-Fi', price:6300},
    {name:'Fanvil X303P', spec:'Fanvil IP desk phone', price:5200},
    {name:'Fanvil V60P', spec:'Fanvil IP desk phone', price:5100},
    {name:'Fanvil V60W WiFi', spec:'Fanvil IP desk phone — Wi-Fi', price:6200},
    {name:'Fanvil V62W', spec:'Fanvil IP desk phone', price:7600},
    {name:'Fanvil V63', spec:'Fanvil IP desk phone', price:9200},
    {name:'Fanvil H4 Hotel IP Phone', spec:'Fanvil hotel IP phone', price:4900},
    {name:'Fanvil H5 Hotel IP Phone', spec:'Fanvil hotel IP phone', price:8100},
    {name:'Fanvil H5W Hotel WiFi', spec:'Fanvil hotel IP phone — Wi-Fi', price:8600},
    {name:'Fanvil X5U', spec:'Fanvil IP desk phone', price:12500},
    {name:'Fanvil V62 Pro Bluetooth', spec:'Fanvil IP desk phone — Bluetooth', price:9200},
    {name:'Fanvil W620W Portable WiFi', spec:'Fanvil portable IP phone — Wi-Fi', price:10300},
    {name:'Fanvil X6U Gigabit', spec:'Fanvil IP desk phone — Gigabit', price:15000},
    {name:'Fanvil X7C', spec:'Fanvil IP desk phone', price:16000},
    {name:'Fanvil V65', spec:'Fanvil IP desk phone', price:18500},
    {name:'Fanvil X7 Touch Screen', spec:'Fanvil IP desk phone — touch screen', price:20500},
    {name:'Fanvil X210', spec:'Fanvil IP desk phone', price:21500},
    {name:'Fanvil X7A Android', spec:'Fanvil IP desk phone — Android', price:25000},
    {name:'Fanvil Y501W WiFi IP Phone', spec:'Fanvil Wi-Fi IP phone', price:8600},
    {name:'Fanvil W710D DECT Base Station', spec:'DECT base station', price:9200},
    {name:'Fanvil W710P DECT Phone System', spec:'DECT phone system', price:15000},
    {name:'Yealink T31W Wireless', spec:'Yealink IP desk phone — Wi-Fi', price:6500},
    {name:'Yealink T33G Gigabit', spec:'Yealink IP desk phone — Gigabit', price:7000},
    {name:'Yealink T73U', spec:'Yealink IP desk phone', price:12000},
    {name:'Grandstream GXP1615', spec:'Grandstream IP phone', price:5200},
    {name:'Grandstream GHP620', spec:'Grandstream IP phone', price:7600},
    {name:'Grandstream GHP610', spec:'Grandstream IP phone', price:7000},
    {name:'Grandstream GRP2602G', spec:'Grandstream IP phone', price:8600},
    {name:'Grandstream GRP2602P', spec:'Grandstream IP phone', price:7600},
    {name:'Grandstream GRP2602W Wireless', spec:'Grandstream IP phone — Wi-Fi', price:9700},
    {name:'Grandstream GRP2601', spec:'Grandstream IP phone', price:6500},
    {name:'Grandstream GRP2601P', spec:'Grandstream IP phone', price:7000},
    {name:'Grandstream GRP2614', spec:'Grandstream IP phone', price:16000},
    {name:'Grandstream GRP2624', spec:'Grandstream IP phone', price:15000},
    {name:'Grandstream GRP2670', spec:'Grandstream IP phone', price:21000},
    {name:'Grandstream GRP2650', spec:'Grandstream IP phone', price:20000},
    {name:'Grandstream GBX20 Expansion Module', spec:'Phone expansion module', price:16000},
    {name:'Grandstream GRP2615', spec:'Grandstream IP phone', price:17500},
    {name:'Grandstream GXP2200EXT Expansion Module', spec:'Phone expansion module', price:14500}
  ],
  audio: [
    {name:'Fanvil HT301 RJ9', spec:'Fanvil headset — RJ9', price:2700},
    {name:'Fanvil HT302 QD to RJ9', spec:'Fanvil headset — QD to RJ9', price:3200},
    {name:'Fanvil HT301-U USB', spec:'Fanvil headset — USB', price:2700},
    {name:'Fanvil HT302-U USB', spec:'Fanvil headset — USB', price:3200},
    {name:'Fanvil DH401B-OWS Bluetooth', spec:'Fanvil headset — Bluetooth', price:5400},
    {name:'Fanvil CA400 Wireless Video Conference', spec:'Wireless video conferencing system', price:43000},
    {name:'Fanvil A212 Wall-Mounted Speaker', spec:'IP wall-mounted speaker', price:16000},
    {name:'Fanvil A233 IP Horn Speaker', spec:'IP horn speaker', price:22500},
    {name:'Fanvil A308i Android Video Console Phone', spec:'Android video console phone', price:38000},
    {name:'Fanvil CM60 Portable HD USB Camera', spec:'Portable HD USB camera', price:7000}
  ],
  ups: [
    {name:'Lightwave UPS 650VA', spec:'Uninterruptible power supply', price:4900},
    {name:'Lightwave UPS 850VA', spec:'Uninterruptible power supply', price:6000},
    {name:'Lightwave UPS 1000VA', spec:'Uninterruptible power supply', price:7600},
    {name:'Lightwave UPS 1200VA', spec:'Uninterruptible power supply', price:10300},
    {name:'Lightwave UPS 1500VA', spec:'Uninterruptible power supply', price:13000},
    {name:'Lightwave UPS 2000VA', spec:'Uninterruptible power supply', price:15500},
    {name:'Lightwave UPS 3000VA', spec:'Uninterruptible power supply', price:26000},
    {name:'Lightwave Battery 12V 7.5Ah', spec:'UPS battery', price:1900},
    {name:'Lightwave Battery 12V 9Ah', spec:'UPS battery', price:2500},
    {name:'Lightwave Battery 12V 12Ah', spec:'UPS battery', price:3200},
    {name:'Lightwave Battery 12V 18Ah', spec:'UPS battery', price:4300}
  ],
  cabling: [
    {name:'Lightwave CAT6 Patch Cord 1M', spec:'Model LW-CAT6-1M', price:160},
    {name:'Lightwave CAT6 Patch Cord 3M', spec:'Model LW-CAT6-3M', price:220},
    {name:'Lightwave CAT6 Patch Cord 5M', spec:'Model LW-CAT6-5M', price:320},
    {name:'Lightwave CAT6 Patch Cord 10M', spec:'Model LW-CAT6-10M', price:540},
    {name:'Lightwave CAT6 Patch Cord 15M', spec:'Model LW-CAT6-15M', price:810},
    {name:'Lightwave CAT6 Patch Cord 20M', spec:'Model LW-CAT6-20M', price:920},
    {name:'Lightwave Slim CAT6 Pure Copper Patch Cord 0.5M', spec:'Model LW-COP-CAT6-0.5M', price:220},
    {name:'Lightwave Slim CAT6 Pure Copper Patch Cord 1M', spec:'Model LW-COP-CAT6-1M', price:270},
    {name:'Lightwave Slim CAT6 Pure Copper Patch Cord 3M', spec:'Model LW-COP-CAT6-3M', price:380},
    {name:'Lightwave Slim CAT6 Pure Copper Patch Cord 5M', spec:'Model LW-COP-CAT6-5M', price:490},
    {name:'Lightwave Slim CAT6 Pure Copper Patch Cord 10M', spec:'Model LW-COP-CAT6-10M', price:860},
    {name:'Lightwave Slim CAT6 Pure Copper Patch Cord 15M', spec:'Model LW-COP-CAT6-15M', price:1300},
    {name:'Giganet 3M Patch Cord', spec:'CAT6 patch cord, 3 m', price:380},
    {name:'HST Patch Cord 3M', spec:'Patch cord, 3 m', price:140},
    {name:'Power Cable', spec:'Standard power cable', price:110}
  ],
  av: [
    {name:'HDMI 4K Cable 1.5M', spec:'HDMI 4K cable', price:270},
    {name:'HDMI 4K Cable 3M', spec:'HDMI 4K cable', price:430},
    {name:'HDMI 4K Cable 5M', spec:'HDMI 4K cable', price:650},
    {name:'HDMI 4K Cable 10M', spec:'HDMI 4K cable', price:1100},
    {name:'HDMI 4K Cable 15M', spec:'HDMI 4K cable', price:1400},
    {name:'HDMI 4K Cable 20M', spec:'HDMI 4K cable', price:2200},
    {name:'HDMI 4K Cable 30M', spec:'HDMI 4K cable', price:3200},
    {name:'HDMI Extender 200M KVM', spec:'HDMI extender with KVM, up to 200 m', price:8100},
    {name:'HDMI Extender 120M KVM', spec:'HDMI extender with KVM, up to 120 m', price:5900},
    {name:'HDMI Extender 60M KVM', spec:'HDMI extender with KVM, up to 60 m', price:3800},
    {name:'HDMI Extender 30M', spec:'HDMI extender, up to 30 m', price:860}
  ],
  tools: [
    {name:'Crimping Tool', spec:'RJ45 / RJ11 crimping tool', price:380},
    {name:'RJ45 Coupler', spec:'In-line RJ45 coupler', price:50},
    {name:'RJ45 CAT6 Connector', spec:'Per connector', price:10},
    {name:'USB Hub 5-in-1 Type-C', spec:'USB Type-C hub', price:1100},
    {name:'USB Hub 8-in-1 Type-C', spec:'USB Type-C hub', price:1300},
    {name:'Mouse X500', spec:'USB mouse', price:220},
    {name:'Wire Tracker', spec:'Cable and wire tracer', price:2700},
    {name:'Krone Tool', spec:'Krone punch-down tool', price:430},
    {name:'Punchdown Tool', spec:'Punch-down tool', price:540},
    {name:'Networking Toolkit', spec:'Network installation toolkit', price:2700},
    {name:'Brother Label Printer', spec:'Cable and port label printer', price:9200},
    {name:'Brother 9mm Cartridge', spec:'Label cartridge, 9 mm', price:1100},
    {name:'Brother 12mm Cartridge', spec:'Label cartridge, 12 mm', price:1100},
    {name:'Dymo Label Printer', spec:'Cable and port label printer', price:9200},
    {name:'Dymo Cartridge', spec:'Label cartridge', price:860},
    {name:'Remote Cable Tester', spec:'Remote network cable tester', price:1300},
    {name:'RJ11/RJ45 Cable Tester', spec:'Network and phone cable tester', price:430},
    {name:'Cable Manager 1U', spec:'1U rack cable manager', price:760},
    {name:'Cable Manager 2U', spec:'2U rack cable manager', price:1100},
    {name:'NF-308 Fault Locator', spec:'Cable fault locator', price:7000}
  ]
};

/* Featured product cards for the visual Products grid */
const FEATURED = [
  {cat:'fire', name:'Addressable Fire Alarm Panel', price:85000, desc:'2-loop addressable panel, ready for BOQ-based zone configuration.', img:CAT_IMAGES['fire']},
  {cat:'cctv', name:'2MP Hikvision Dome Camera', price:4500, desc:'High definition indoor surveillance camera with night vision.', img:CAT_IMAGES['cctv']},
  {cat:'cctv', name:'8 Channel DVR', price:12500, desc:'Reliable video recording system for CCTV surveillance.', img:CAT_IMAGES['cctv']},
  {cat:'network', name:'24 Port Gigabit Switch', price:16000, desc:'Managed switch ideal for office networking infrastructure.', img:CAT_IMAGES['network']},
  {cat:'network', name:'Cat6 Network Cable', price:18500, desc:'305 Meter box suitable for structured cabling installations.', img:CAT_IMAGES['network']},
  {cat:'access', name:'RFID Access Control Kit', price:21500, desc:'Secure door access solution with RFID card authentication.', img:CAT_IMAGES['access']},
  {cat:'biometric', name:'ZKTeco Biometric Terminal', price:18000, desc:'Fingerprint attendance and access management solution.', img:CAT_IMAGES['biometric']},
  {cat:'alarm', name:'Wireless Alarm System', price:15500, desc:'Protect your home or business from intrusion threats.', img:CAT_IMAGES['alarm']},
  {cat:'fence', name:'Electric Fence Energizer', price:24500, desc:'Powerful perimeter security solution.', img:CAT_IMAGES['fence']},
  {cat:'starlink', name:'Starlink Internet Kit', price:null, desc:'High-speed satellite internet solution.', img:CAT_IMAGES['starlink']},
  {cat:'solar', name:'550W Solar Panel', price:8500, desc:'High-efficiency solar energy generation panel.', img:CAT_IMAGES['solar']},
  {cat:'solar', name:'Hybrid Solar Inverter', price:45000, desc:'Efficient inverter suitable for homes and businesses.', img:CAT_IMAGES['solar']},
  {cat:'access', name:'Video Door Phone', price:22000, desc:'Monitor and communicate with visitors remotely.', img:CAT_IMAGES['access']},
  {cat:'router', name:'MikroTik RB4011', price:32000, desc:'Enterprise-grade router for demanding networks.', img:CAT_IMAGES['router']},
  {cat:'router', name:'Cisco Meraki MX64', price:36000, desc:'Cloud-managed security appliance and firewall.', img:CAT_IMAGES['router']},
  {cat:'gates', name:'Centurion D5 EVO', price:72000, desc:'Reliable sliding gate motor for homes and estates.', img:CAT_IMAGES['gates']},
  {cat:'intercom', name:'Video Intercom Kit', price:22000, desc:'Door-to-house video intercom for homes and offices.', img:CAT_IMAGES['intercom']}
];

/* ============= WHATSAPP HELPERS ============= */
function fmtPrice(p){ return p === null ? 'Contact For Pricing' : 'KES ' + p.toLocaleString(); }
function waLink(name, price){
  const msg = price === null ? `Hi Noortech, I need pricing for: ${name}` : `Hi Noortech, I want to buy: ${name} (KES ${price.toLocaleString()})`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}
function waInquiry(name){
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Tell me more about: ' + name)}`;
}

/* ============= PRODUCTS PAGE ============= */
function renderProductGrid(filter){
  const grid = document.getElementById('productGrid');
  if(!grid) return;
  const items = filter && filter !== 'all' ? FEATURED.filter(p=>p.cat===filter) : FEATURED;
  grid.innerHTML = items.map(p=>`
    <div class="card product-card" data-cat="${p.cat}">
      <img src="${p.img}" alt="${p.name}" onerror="imgFallback(this,'${CAT_LABEL[p.cat]}')">
      <div class="card-content">
        <span class="cat-label">${CAT_LABEL[p.cat]}</span>
        <h3>${p.name}</h3>
        <div class="price">${fmtPrice(p.price)}</div>
        <p>${p.desc}</p><br>
        <div class="card-buttons">
          <a class="small-btn" href="${waLink(p.name,p.price)}" target="_blank" rel="noopener">Buy Now</a>
          <a class="small-btn" href="${waInquiry(p.name)}" target="_blank" rel="noopener">WhatsApp Inquiry</a>
          <button class="small-btn quote-add" onclick="quickAdd('${p.name.replace(/'/g,"\\'")}', ${p.price===null?0:p.price}, '${p.cat}')">+ Add to Quote</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterProducts(cat, btn){
  const bar = document.getElementById('filterBar');
  if(bar){
    bar.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    if(btn) btn.classList.add('active');
    else {
      const match = bar.querySelector(`button[data-filter="${cat}"]`);
      if(match) match.classList.add('active');
    }
  }
  renderProductGrid(cat);
}

/* ============= SERVICES PAGE ============= */
function renderServices(){
  const grid = document.getElementById('servicesGrid');
  if(!grid) return;
  grid.innerHTML = SERVICES.map(s=>`
    <div class="card service-card">
      <img src="${s.img || CAT_IMAGES[s.cat]}" alt="${s.title}" onerror="imgFallback(this,'${s.title}')">
      <div class="service-card-body">
      <i class="fas ${s.icon}"></i>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <div class="card-buttons">
        <a class="small-btn" href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(s.wa1)}" target="_blank" rel="noopener">Request Service</a>
        <a class="small-btn" href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(s.wa2)}" target="_blank" rel="noopener">Get Quote</a>
      </div>
      </div>
    </div>
  `).join('');
}

/* ============= HOME PAGE: PROJECTS ============= */
/* ============= PROJECT DETAIL PAGE ============= */
function renderProjectDetail(){
  const wrap = document.getElementById('projectDetail');
  if(!wrap) return;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('id');
  const p = PROJECTS.find(x => x.slug === slug);

  if(!p){
    wrap.innerHTML = `
      <div class="pd-notfound">
        <h2>Project not found</h2>
        <p>This project may have moved. Browse the full showcase instead.</p>
        <a href="index.html#projects" class="btn">Back to Project Showcase</a>
      </div>`;
    document.title = 'Project Not Found | Noortech Techventures';
    return;
  }

  document.title = p.title + ' | Noortech Techventures';

  const photosHtml = p.photos.map((src,i)=>`
    <div class="pd-photo"><img src="${src}" alt="${p.title} photo ${i+1}" onerror="imgFallback(this,'${p.title}')"></div>
  `).join('');

  const videoHtml = p.video ? `
    <div class="pd-video">
      <video controls poster="${p.img}" preload="metadata">
        <source src="${p.video}" type="video/mp4">
        Your browser does not support embedded video.
      </video>
    </div>` : '';

  wrap.innerHTML = `
    <span class="pd-status">${p.status}</span>
    <h1>${p.title}</h1>
    <p class="pd-lead">${p.longDesc || p.desc}</p>
    ${videoHtml}
    <div class="pd-gallery">${photosHtml}</div>
    <div class="pd-actions">
      <a href="quote.html" class="btn">Get a Similar Quote</a>
      <a href="https://wa.me/254780636387?text=${encodeURIComponent('Hi Noortech, I saw your '+p.title+' project and would like to discuss something similar.')}" target="_blank" rel="noopener" class="btn btn-ghost">Ask About This Project</a>
      <a href="index.html#projects" class="btn btn-ghost">← Back to Showcase</a>
    </div>
  `;
}

function renderProjects(){
  const track = document.getElementById('projectTrack');
  if(track){
    const cardsHtml = PROJECTS.map(p=>`
      <a class="project" href="project.html?id=${p.slug}">
        <img src="${p.img}" alt="${p.title}" onerror="imgFallback(this,'${p.title}')">
        <div class="proj-body"><span class="proj-status">${p.status}</span><h4>${p.title}</h4><p>${p.desc}</p></div>
      </a>
    `).join('');
    track.innerHTML = cardsHtml + cardsHtml;
  }
  const caseGrid = document.getElementById('caseGrid');
  if(caseGrid){
    caseGrid.innerHTML = CASE_STUDIES.map(c=>`
      <div class="case-card"><h4>${c.title}</h4><p>${c.desc}</p></div>
    `).join('');
  }
}

/* ============= QUOTE CART (shared across pages via localStorage) ============= */
let quoteState = {};
let activeQbCat = CATEGORIES[0].key;

function saveQuote(){ try{ localStorage.setItem('noortech_quote_v3', JSON.stringify(quoteState)); }catch(e){} }
function loadQuote(){ try{ const s = localStorage.getItem('noortech_quote_v3'); if(s) quoteState = JSON.parse(s); }catch(e){ quoteState = {}; } }

function cartCount(){
  return Object.keys(quoteState).reduce((a,k)=>a+quoteState[k].qty,0);
}

/* Updates the floating quote button badge on ANY page */
function initFloatBadge(){
  loadQuote();
  const badge = document.getElementById('floatBadge');
  if(!badge) return;
  const count = cartCount();
  if(count > 0){ badge.style.display = 'flex'; badge.textContent = count; }
  else { badge.style.display = 'none'; }
}

function addToQuote(cat, name, price){
  loadQuote();
  const key = cat + '|||' + name;
  if(quoteState[key]) quoteState[key].qty += 1;
  else quoteState[key] = {name, cat, price, qty:1};
  saveQuote();
  initFloatBadge();
  if(typeof renderSummary === 'function') renderSummary();
}

function quickAdd(name, price, cat){
  if(!price){ openExternal(waLink(name, null)); return; }
  addToQuote(cat, name, price);
  const toast = document.getElementById('addToast');
  if(toast){
    toast.textContent = `Added "${name}" to your quote`;
    toast.style.opacity = '1';
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(()=>{ toast.style.opacity = '0'; }, 2200);
  }
}

/* ============= QUOTE BUILDER PAGE ============= */
function renderQbCatTabs(){
  const el = document.getElementById('qbCatTabs');
  if(!el) return;
  el.innerHTML = CATEGORIES.map(c=>
    `<button class="cat-tab ${c.key===activeQbCat?'active':''}" onclick="selectQbCat('${c.key}')"><i class="fas ${c.icon}"></i> ${c.label}</button>`
  ).join('');
}
function selectQbCat(key){ activeQbCat = key; renderQbCatTabs(); renderItemList(); }

function renderItemList(){
  const searchEl = document.getElementById('itemSearch');
  const list = document.getElementById('itemList');
  if(!list) return;
  const search = (searchEl && searchEl.value || '').toLowerCase();
  const items = CATALOG[activeQbCat].filter(it => it.name.toLowerCase().includes(search) || it.spec.toLowerCase().includes(search));
  if(items.length === 0){ list.innerHTML = '<div class="qb-empty">No items match your search.</div>'; return; }
  list.innerHTML = items.map(it=>`
    <div class="item-row">
      <div class="item-info"><div class="iname">${it.name}</div><div class="idesc">${it.spec}</div></div>
      <div class="item-price">KES ${it.price.toLocaleString()}</div>
      <button class="add-btn" onclick="addToQuote('${activeQbCat}', '${it.name.replace(/'/g,"\\'")}', ${it.price})">+</button>
    </div>
  `).join('');
}

function changeQty(key, delta){
  if(!quoteState[key]) return;
  quoteState[key].qty += delta;
  if(quoteState[key].qty <= 0) delete quoteState[key];
  renderSummary(); saveQuote(); initFloatBadge();
}
function setQty(key, val){
  const qty = parseInt(val) || 0;
  if(qty <= 0){ delete quoteState[key]; } else if(quoteState[key]){ quoteState[key].qty = qty; }
  renderSummary(); saveQuote(); initFloatBadge();
}
function removeItem(key){ delete quoteState[key]; renderSummary(); saveQuote(); initFloatBadge(); }
function clearQuote(){
  if(Object.keys(quoteState).length && !confirm('Clear all items from your quote?')) return;
  quoteState = {}; renderSummary(); saveQuote(); initFloatBadge();
}

function calcTotals(){
  const keys = Object.keys(quoteState);
  let subtotal = 0;
  keys.forEach(k=>{ subtotal += quoteState[k].price * quoteState[k].qty; });
  const discountEl = document.getElementById('discountPct');
  const discountPct = discountEl ? Math.min(100, Math.max(0, parseFloat(discountEl.value) || 0)) : 0;
  const discountAmt = subtotal * (discountPct/100);
  const grandTotal = subtotal - discountAmt;
  return {subtotal, discountPct, discountAmt, grandTotal, count: keys.reduce((a,k)=>a+quoteState[k].qty,0)};
}

function renderSummary(){
  const wrap = document.getElementById('quoteItemsWrap');
  if(!wrap) return;
  const keys = Object.keys(quoteState);
  if(keys.length === 0){
    wrap.innerHTML = '<div class="qb-empty">No items added yet. Browse categories and tap + to add.</div>';
    const totalsEl = document.getElementById('qbTotals');
    if(totalsEl) totalsEl.innerHTML = '';
    initFloatBadge();
    return;
  }
  wrap.innerHTML = keys.map(k=>{
    const it = quoteState[k];
    const lineTotal = it.price * it.qty;
    return `
      <div class="qi-row">
        <div class="qi-name">${it.name}<span class="cat">${CAT_LABEL[it.cat]}</span></div>
        <div class="qi-qty">
          <button onclick="changeQty('${k}', -1)">−</button>
          <input type="number" value="${it.qty}" min="1" onchange="setQty('${k}', this.value)">
          <button onclick="changeQty('${k}', 1)">+</button>
        </div>
        <div class="qi-line-total">KES ${lineTotal.toLocaleString()}</div>
        <button class="qi-remove" onclick="removeItem('${k}')"><i class="fas fa-times"></i></button>
      </div>`;
  }).join('');
  const t = calcTotals();
  let totalsHtml = `<div class="qb-totals-row"><span>Subtotal</span><span>KES ${t.subtotal.toLocaleString()}</span></div>`;
  if(t.discountPct > 0) totalsHtml += `<div class="qb-totals-row"><span>Discount (${t.discountPct}%)</span><span>− KES ${t.discountAmt.toLocaleString()}</span></div>`;
  totalsHtml += `<div class="qb-totals-row grand"><span>Estimated Total</span><span class="val">KES ${t.grandTotal.toLocaleString()}</span></div>`;
  const totalsEl = document.getElementById('qbTotals');
  if(totalsEl) totalsEl.innerHTML = totalsHtml;
  initFloatBadge();
}

function sendWhatsApp(){
  const keys = Object.keys(quoteState);
  if(keys.length === 0){ alert('Add at least one item to your quote first.'); return; }
  const name = document.getElementById('cName').value.trim();
  const phone = document.getElementById('cPhone').value.trim();
  const location = document.getElementById('cLocation').value.trim();
  const notes = document.getElementById('cNotes').value.trim();
  if(!name || !phone){ alert('Please enter your name and phone number.'); return; }
  const t = calcTotals();
  let msg = `Quote Request — Noortech Techventures\nName: ${name}\nPhone: ${phone}\nLocation: ${location || 'Not specified'}\n\nItems:\n`;
  keys.forEach(k=>{ const it = quoteState[k]; msg += `- ${it.name} × ${it.qty} = KES ${(it.price*it.qty).toLocaleString()}\n`; });
  msg += `\nSubtotal: KES ${t.subtotal.toLocaleString()}`;
  if(t.discountPct>0) msg += `\nDiscount (${t.discountPct}%): − KES ${t.discountAmt.toLocaleString()}`;
  msg += `\nEstimated Total: KES ${t.grandTotal.toLocaleString()}`;
  if(notes) msg += `\n\nNotes: ${notes}`;
  openExternal(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`);
}

function downloadQuote(){
  const keys = Object.keys(quoteState);
  if(keys.length === 0){ alert('Add at least one item to your quote first.'); return; }
  const name = document.getElementById('cName').value.trim() || 'Client';
  const phone = document.getElementById('cPhone').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const location = document.getElementById('cLocation').value.trim();
  const notes = document.getElementById('cNotes').value.trim();
  const t = calcTotals();
  const quoteNo = 'NTV-Q-' + Math.floor(100000 + Math.random()*900000);
  const today = new Date().toLocaleDateString('en-GB', {day:'2-digit', month:'short', year:'numeric'});
  document.getElementById('pQuoteNo').textContent = quoteNo;
  document.getElementById('pDate').textContent = today;
  document.getElementById('pClientBlock').innerHTML = `${name}<br>${phone}${email ? '<br>'+email : ''}`;
  document.getElementById('pLocationBlock').innerHTML = location || 'Not specified';
  document.getElementById('pItemsBody').innerHTML = keys.map(k=>{
    const it = quoteState[k];
    return `<tr><td>${it.name}<div class="p-cat">${CAT_LABEL[it.cat]}</div></td><td class="num">${it.qty}</td><td class="num">KES ${it.price.toLocaleString()}</td><td class="num">KES ${(it.price*it.qty).toLocaleString()}</td></tr>`;
  }).join('');
  let totalsHtml = `<div><span>Subtotal</span><span>KES ${t.subtotal.toLocaleString()}</span></div>`;
  if(t.discountPct>0) totalsHtml += `<div><span>Discount (${t.discountPct}%)</span><span>− KES ${t.discountAmt.toLocaleString()}</span></div>`;
  totalsHtml += `<div class="grand"><span>Total</span><span>KES ${t.grandTotal.toLocaleString()}</span></div>`;
  document.getElementById('pTotals').innerHTML = totalsHtml;
  document.getElementById('pNotesBlock').innerHTML = notes ? `<strong>Notes:</strong> ${notes}` : '';
  window.print();
}

/* ============= PAYMENT TABS (used on quote page) ============= */
const PAY_CONTENT = {
  mpesa: `<strong>M-Pesa Paybill</strong><br>Paybill No: 522533<br>Account No: 8881944`,
  bank: `<strong>KCB Bank</strong><br>Account details provided on invoice confirmation.<br>Contact us to receive bank details securely.`,
  paypal: `<strong>PayPal</strong><br>briannnoor@gmail.com`
};
function showPay(key, btn){
  document.querySelectorAll('.pay-tab').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  const box = document.getElementById('payBox');
  if(box) box.innerHTML = PAY_CONTENT[key];
}

/* ============= CONTACT FORM ============= */
function sendContactForm(e){
  e.preventDefault();
  const name = document.getElementById('ctName').value.trim();
  const phone = document.getElementById('ctPhone').value.trim();
  const message = document.getElementById('ctMessage').value.trim();
  const msg = `Contact Form — Noortech Techventures\nName: ${name}\nPhone: ${phone}\n\nMessage:\n${message}`;
  openExternal(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`);
  return false;
}

/* Run on every page load */
document.addEventListener('DOMContentLoaded', initFloatBadge);
