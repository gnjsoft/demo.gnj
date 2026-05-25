/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HardwareProduct, BlogPost, ServiceDetail } from './types';

export const HARDWARE_PRODUCTS: HardwareProduct[] = [
  {
    id: 'prod-servers',
    title: 'Enterprise Rack & Blade Servers',
    category: 'Servers',
    description: 'High-performance computing nodes designed for mission-critical databases, virtualization clouds, and intensive business processing applications. Supported brands include Dell PowerEdge, HPE ProLiant, and Lenovo ThinkSystem.',
    specs: [
      'Intel Xeon Scalable or AMD EPYC processors',
      'Up to 12TB DDR5 high-density registered ECC memory',
      'PCIe Gen5 support with dual 100GbE network interfaces',
      'Hot-swappable redundancy for power and liquid cooling loops'
    ],
    features: [
      'Optimized thermal airflow engineering',
      'Embedded secure boot and hardware-level silicon root of trust',
      'Integrated remote side-management (iDRAC9 / iLO6)'
    ],
    image: 'bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950'
  },
  {
    id: 'prod-storage',
    title: 'High-Density Storage Arrays (NAS & SAN)',
    category: 'Storage Devices',
    description: 'Enterprise SAN (Storage Area Network) and NAS (Network Attached Storage) arrays optimized for massive IOPS, secure backup nodes, low-latency cold backup, and multi-tenant virtualization pools.',
    specs: [
      'Hybrid Flash & All-IP NVMe arrays',
      'Dual active-active hardware controller modules',
      'Fiber Channel (FC), iSCSI, and SAS physical connections',
      'Storage scale-up configurations to over 20 Petabytes'
    ],
    features: [
      'Inline compression and deduplication algorithms',
      'Hardware-based AES-256 self-encrypting drives',
      'Cloud-synchronized asynchronous snaps'
    ],
    image: 'bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900'
  },
  {
    id: 'prod-networking',
    title: 'Managed Layer-3 Switches & Core Routers',
    category: 'Networking Devices',
    description: 'High-density Ethernet switches, edge transceivers, and modular core routing devices providing low-latency packet switching for branch locations and primary enterprise data centers.',
    specs: [
      'Multi-rate ports: 10G/25G/40G/100G/400G configurations',
      'Advanced dynamic Layer 3 routing updates (BGP, OSPF, ISIS)',
      'High-bandwidth switching capacity up to 12.8 Terabits per second',
      'Power over Ethernet (PoE++) support up to 90W per port'
    ],
    features: [
      'Zero-touch remote deployment configuration',
      'Resilient MLAG and virtual stacking architectures',
      'Wire-speed hardware telemetry monitoring'
    ],
    image: 'bg-gradient-to-br from-purple-950 via-slate-900 to-indigo-950'
  },
  {
    id: 'prod-firewalls',
    title: 'Next-Generation Firewalls (NGFW)',
    category: 'Firewalls',
    description: 'Robust corporate gateway network security gateways that integrate stateful packet inspections with deep-packet inspection, active intrusion prevention (IPS), and AI threat shielding.',
    specs: [
      'Up to 120 Gbps firewall throughput capacity',
      'Deep SSL decryption capability with sub-millisecond latency',
      'Integrates multi-core security-focused custom ASIC architecture',
      'Dual hot-swappable external AC power supply units'
    ],
    features: [
      'Segmented network micro-zoning configurations',
      'Continuous dynamic security intelligence updates',
      'Integrated SD-WAN secure failover controls'
    ],
    image: 'bg-gradient-to-br from-rose-950 via-fuchsia-950 to-indigo-950'
  },
  {
    id: 'prod-laptops',
    title: 'Enterprise Workstations & Laptops',
    category: 'Laptops',
    description: 'Premium corporate computing equipment tailored for engineering workstations, daily administrative task structures, and remote staff terminals. Supported brands: Lenovo ThinkPad, Dell Latitude, HP EliteBook.',
    specs: [
      'Latest-gen Core-i7/i9 or Ryzen PRO processors',
      'Military-spec durability casing (MIL-STD 810H)',
      'Enterprise-grade TPM 2.0 and biometric fingerprint locks',
      'All-day fast-charge lithium batteries (up to 15 hours)'
    ],
    features: [
      'High-resolution anti-glare eyesafe displays',
      'Spill-resistant backlit physical keyboards',
      'Integrated docking station system support'
    ],
    image: 'bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900'
  },
  {
    id: 'prod-desktops',
    title: 'Business Desktops & Tiny-Factor Nodes',
    category: 'Desktops',
    description: 'Space-saving micro-desktops and commercial towers designed for constant corporate office environments, offering premium efficiency, simple modular component upgrades, and low noise thresholds.',
    specs: [
      'Ultra-compact Tiny/Micro physical chassis options',
      'Up to 128GB high-speed dual-channel DDR5 desktop RAM',
      'PCIe NVMe Solid State Drive local storage speeds',
      'Multi-monitor output support up to 3 separate displays'
    ],
    features: [
      'Highly efficient Power Gold level power supplies',
      'Tool-less tool casing locks for rapid hardware servicing',
      'Standardized corporate BIOS stability programs'
    ],
    image: 'bg-gradient-to-br from-indigo-900 via-slate-900 to-pink-900'
  },
  {
    id: 'prod-printers',
    title: 'Heavy-Duty Corporate Multifunction Printers',
    category: 'Printers',
    description: 'Enterprise network-attached printers and scanners with low total cost of operation, high printing PPM, advanced department billing features, and secure pull-printing mechanics.',
    specs: [
      'Printing speed up to 65 Pages Per Minute (PPM) mono/color',
      'Integrated fast dual-sided automatic document scanner',
      'Secure LDAP, Active Directory, and RFID badge log-ins',
      'Multiple high-capacity feed trays up to 3,200 sheets'
    ],
    features: [
      'PIN-secured document releasing for confidentiality',
      'Automatic cloud-synced toner monitoring',
      'Low environmental carbon emission certifications'
    ],
    image: 'bg-gradient-to-br from-purple-900 via-rose-900 to-indigo-950'
  },
  {
    id: 'prod-refurbished',
    title: 'Refurbished Certified Server & Networking Assets',
    category: 'Refurbished Hardware',
    description: 'Eco-friendly and thoroughly tested second-user server racks, controllers, memory expansion modules, and core switches, offering major cash savings without compromising reliability.',
    specs: [
      'GNJ certified 32-point hardware functional checklist',
      '100% genuine manufacturer service parts replacement',
      'Backed by an extensive GNJ custom 1-Year replacement warranty',
      'Available for immediate stock delivery in Mumbai regional hubs'
    ],
    features: [
      'Substantial cost reduction (up to 60% compared to new)',
      'Reduces enterprise scope 3 carbon emissions footprint',
      'Extensively burn-in tested for optimal reliability stability'
    ],
    image: 'bg-gradient-to-br from-emerald-950 via-slate-900 to-purple-950'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-lifecycle',
    title: 'What Is Hardware Lifecycle Management?',
    date: 'May 12, 2026',
    author: 'Rajiv Sharma',
    readTime: '6 min read',
    category: 'Hardware Strategy',
    summary: 'Learn how corporate business plans can optimize their total cost of ownership (TCO) by systematically tracking IT assets from procurement to eco-friendly decommission.',
    content: [
      'Hardware Lifecycle Management (HLM) is a strategic business practice that oversees an organization’s entire hardware fleet—covering servers, storage systems, user workstations, and core network elements—from initial procurement until secure, environmental disposal.',
      'By implementing a professional HLM framework, enterprises can avoid unexpected equipment failures, maintain software-hardware compatibility thresholds, and significantly lower their capital expenditures (CAPEX). Studies show modular upgrades extend server usability from 3 years to up to 7 years, significantly boosting overall return on investment.',
      'The stages of HLM include planning & design, direct hardware sourcing, configuration, ongoing patching, proactive hardware lifecycle maintenance, and strategic decommission. Partnering with a specialized team like GNJ Hardware Services ensures Mumbai businesses can seamlessly outsource these operations while focusing on their core business execution.'
    ],
    imageGradient: 'from-purple-500 to-indigo-600'
  },
  {
    id: 'blog-preventive',
    title: 'Benefits of Preventive Maintenance for Server Rooms',
    date: 'April 28, 2026',
    author: 'Ananya Mehta',
    readTime: '5 min read',
    category: 'Server Maintenance',
    summary: 'Discover why a scheduled technical cleaning, thermal repasting, and structural power check are vital to avoiding catastrophic enterprise network crashes.',
    content: [
      'Most IT managers only look at hardware when something breaks. However, reactive IT maintenance is up to five times more expensive than establishing a routine preventive program.',
      'Preventive Maintenance (PM) involves pre-scheduled physical cleaning of airborne dust inside chassis fans, replacing dry thermal pastes, monitoring electrolytic power capacitors, checking voltage outputs of UPS backups, and verifying redundancy failover paths on switches.',
      'Investing in a quarterly Preventive Maintenance program with certified engineers improves overall cooling efficiency, reduces thermal stress, mitigates electrical hazard threats, and keeps your server hardware humming smoothly. Preventative maintenance is the absolute core of business continuity plans.'
    ],
    imageGradient: 'from-pink-500 to-rose-600'
  },
  {
    id: 'blog-amc',
    title: 'How AMC Reduces Corporate Business Downtime',
    date: 'March 15, 2026',
    author: 'Rahul Verma',
    readTime: '8 min read',
    category: 'IT Strategy',
    summary: 'An Annual Maintenance Contract (AMC) behaves like responsive insurance for your physical hardware. Find out how customized SLAs protect your critical workflows.',
    content: [
      'When an enterprise core database server crashes, every single minute of downtime translates into catastrophic lost revenue, idle staff overheads, and tarnished public brand loyalty.',
      'An Annual Maintenance Contract (AMC) protects companies from these operational crises by defining SLA response contracts (such as 4-Hour On-Site Support in Mumbai). It secures proactive technical expertise and a guaranteed cache of critical spare parts without complex authorization loops.',
      'With an AMC, there are no unpredictable emergency billing spikes or delays due to sourcing rare components. Instead, GNJ Hardware Services stores hot-spare components directly in Mumbai hubs, ready to be dispatched with certified field engineers on a moment’s notice.'
    ],
    imageGradient: 'from-indigo-500 to-fuchsia-600'
  },
  {
    id: 'blog-checklist',
    title: 'The Ultimate Server Maintenance Checklist for 2026',
    date: 'February 10, 2026',
    author: 'Karan Malhotra',
    readTime: '7 min read',
    category: 'Server Tech',
    summary: 'A step-by-step technical guide for system administrators on inspecting RAID stability, cleaning system logs, and updating critical hypervisor microcode.',
    content: [
      'Consistent server upkeep ensures high network availability. This practical checklist details critical inspection points for team leaders managing local hardware.',
      'First, monitor RAID storage health arrays. Replace any drives flagging write retry warnings immediately before secondary drives fail. Second, review hardware log entries inside IPMI/iDRAC for transient voltage fluctuations. Third, schedule firmware microcode security updates for hypervisors and operating systems.',
      'Additionally, physically inspect the structural status of network cabling connections and server room humidity controls. Keeping ambient server room temperatures between 18°C and 22°C avoids thermal throttling.'
    ],
    imageGradient: 'from-fuchsia-500 to-purple-600'
  },
  {
    id: 'blog-troubleshooting',
    title: 'Network Troubleshooting Guide for Branch Offices',
    date: 'January 25, 2026',
    author: 'Sunita Rao',
    readTime: '6 min read',
    category: 'Network Maintenance',
    summary: 'How to diagnose local connectivity drops, physical media issues, and routing loop conflicts using structured CLI commands.',
    content: [
      'Branch office networks frequently experience sudden slowdowns or disconnects. Before triggering an emergency call-out, branch staff can run systematic tests to isolate the failure.',
      'Begin by isolating the layer of failure using the OSI model. Check physical connections (cables, ports) for amber warning indicators. Check local DHCP lease responses. Utilize CLI tools such as ping, tracert, and nslookup to isolate DNS resolution blockages from WAN provider dropouts.',
      'For complex environments, network setup and troubleshooting require modern packet sniffing setups. Our team provides active network troubleshooting services to keep branch networks humming with minimal interruption.'
    ],
    imageGradient: 'from-rose-500 to-indigo-600'
  },
  {
    id: 'blog-rental',
    title: 'Hardware Rental vs Purchase: Which is Right for You?',
    date: 'December 12, 2025',
    author: 'Devendra Joshi',
    readTime: '7 min read',
    category: 'Finance & IT',
    summary: 'An analytical financial comparison of OPEX leasing models versus upfront CAPEX machine acquisition for scaling enterprises.',
    content: [
      'In a rapid business climate, investing major corporate funds into high-cost server rigs or thousands of worker laptops can choke operational cash availability.',
      'Hardware leasing allows companies to shift these costs from heavy capital expenses (CAPEX) into recurring operating costs (OPEX). This offers substantial accounting benefits, simplifies device lifecycles, and maintains technological agility.',
      'Leasing is highly suited for temporary projects, short-term IT expansions, contract staff onboarding, or test-lab environments. Meanwhile, purchasing remains viable for persistent core storage systems. This guide details when to rent and when to buy.'
    ],
    imageGradient: 'from-purple-500 to-pink-600'
  }
];

export const MAINTENANCE_SERVICES: ServiceDetail[] = [
  {
    id: 'network-maintenance',
    category: 'maintenance',
    title: 'Network Maintenance',
    shortDesc: 'Ensure multi-branch network availability through active router monitoring, switch configuration audits, and wire-speed packet analysis.',
    longDesc: 'Our Network Maintenance service covers the continuous management, predictive health analysis, and optimization of critical business routing, switching, and wireless architectures. We ensure your corporate network operates at maximum speed, minimizing delay and preventing sudden dropouts.',
    icon: 'Network',
    features: [
      'Active SNMP router & core switch port monitoring',
      'Continuous VLAN, ACL, and routing protocol audits',
      'Wireless access point signal mapping & load balancing',
      'Network security configuration patches & firmware updates'
    ],
    benefits: [
      'Prevents high-latency drops and localized packet starvation',
      'Enhances data security via strict segmentation controls',
      'Zero interruption during routine scheduling modifications'
    ],
    challengesSolved: [
      'Slow corporate file share access and dropped videoconferences',
      'Undocumented routing loops crashing structural switch segments',
      'Unpatched security vulnerabilities in core network equipment'
    ],
    ctaText: 'Secure Your Network Integrity'
  },
  {
    id: 'server-maintenance',
    category: 'maintenance',
    title: 'Server Maintenance',
    shortDesc: 'Full hardware administration, OS patching, RAID controller monitoring, and physical virtualization host updates.',
    longDesc: 'From single database servers to massive hyper-converged virtualization clusters, our server engineering team handles continuous monitoring, physical hardware validation, driver patching, and rapid recovery operations.',
    icon: 'Database',
    features: [
      'RAID storage health monitoring & disk array hot-replacements',
      'Hypervisor & Operating System microcode upgrades',
      'CPU, Memory, and Storage usage utilization metrics tracking',
      'Redundant Power Supply Unit (PSU) and cooling fan testing'
    ],
    benefits: [
      'Guarantees constant database reliability and file uptime',
      'Avoids catastrophic local data loss through early warnings',
      'Maximizes server computational lifespan for better financial returns'
    ],
    challengesSolved: [
      'Database stalls and random physical server reboots',
      'Silent RAID disk failure leading to complete stack failure',
      'Server overheating caused by dry thermal paste or fan failure'
    ],
    ctaText: 'Maximize Server Reliability'
  },
  {
    id: 'preventive-maintenance',
    category: 'maintenance',
    title: 'Corrective & Preventive Maintenance (PM)',
    shortDesc: 'Pre-scheduled site visits, physical dust cleaning, thermal compound applications, and electrical load testing.',
    longDesc: 'Routine physical care prevents major hardware crashes. Our Preventive Maintenance (PM) program executes structured, hardware-level physical cleanings, thermal integrity validations, and early electrical hazard audits.',
    icon: 'ShieldCheck',
    features: [
      'Compressed air micro-dust extraction inside server hardware',
      'Premium thermal compound replacement for CPU and GPU chips',
      'UPS electrical load-testing, battery integrity checks',
      'Internal hardware log scrubbing for minor voltage ripples'
    ],
    benefits: [
      'Reduces hardware-level failure rates by up to 60%',
      'Saves overhead electrical and cooling costs in the server room',
      'Detects aging capacitors before they blow'
    ],
    challengesSolved: [
      'Unexpected component burn-out due to regional dust build-up',
      'Sudden UPS backup shutdowns during power drops',
      'Thermal throttling reducing server execution performance'
    ],
    ctaText: 'Schedule PM Inspection Now'
  },
  {
    id: 'hardware-maintenance',
    category: 'maintenance',
    title: 'Hardware Maintenance',
    shortDesc: 'Component diagnostics, fast module replacements, motherboard swaps, and legacy system parts sourcing.',
    longDesc: 'Whether you use legacy servers or the newest high-performance network nodes, we handle complete hardware diagnostic procedures, physical replacement of faulty RAM modules, motherboard repairs, and sourcing rare parts.',
    icon: 'Cpu',
    features: [
      'High-level circuit component diagnostics',
      'Motherboard, NIC, and storage controller swaps',
      'Sourcing hard-to-find legacy product components',
      'Diagnostic burn-in checks for all replacement modules'
    ],
    benefits: [
      'Breathes active life into older, reliable legacy devices',
      'Drastically cheaper than replacing complete systems',
      'Fast component sourcing via organized Mumbai network'
    ],
    challengesSolved: [
      'Broken corporate equipment without active manufacturer support',
      'Extended downtime searching for obsolete parts',
      'Unresolved peripheral connection issues'
    ],
    ctaText: 'Get Hardware Diagnostics'
  },
  {
    id: 'amc-services',
    category: 'maintenance',
    title: 'AMC Services',
    shortDesc: 'Comprehensive Annual Maintenance Contracts customized with strict SLAs, including 4-Hour Response and on-site spares.',
    longDesc: 'GNJ’s Annual Maintenance Contracts (AMC) provide multi-site businesses with complete peace of mind. Under a single, cost-effective annual contract, we manage every single piece of IT equipment with guaranteed rapid SLA responses.',
    icon: 'CalendarDays',
    features: [
      'Fully customizable SLA responses (e.g., 4-Hour On-site Mumbai)',
      'Guaranteed spare parts inventory stores at regional centers',
      'Unlimited on-call remote troubleshooting and engineer help desking',
      'Includes mandatory quarterly preventive maintenance visits'
    ],
    benefits: [
      'Turns unpredictable IT emergency expenses into predictable OPEX',
      'Drastically reduces downtime with dedicated parts caches',
      'Single-vendor simplicity for all your switches, servers, and computers'
    ],
    challengesSolved: [
      'Financial overhead from multiple unexpected technical call-outs',
      'Lengthy hardware repair bottlenecks during operations',
      'Uncoordinated maintenance across multiple regional locations'
    ],
    ctaText: 'Request Custom AMC Quote'
  }
];

export const PROFESSIONAL_SERVICES: ServiceDetail[] = [
  {
    id: 'data-center-deployment',
    category: 'professional',
    title: 'IT, Network & Data Center Deployment',
    shortDesc: 'Structured cable architecture, server rack setups, environmental layouts, and cold-aisle containment systems.',
    longDesc: 'Building or redesigning a corporate data center requires mechanical, thermal, and network precision. We deploy racks, map optimal airflow, clean cabling distribution, and configure initial power distribution paths.',
    icon: 'Server',
    features: [
      'High-density server rack mounting and anchoring setups',
      'Structured Cat6A and Fiber-optic physical patch mapping',
      'Airflow management and hot/cold aisle physical containment setups',
      'Redundant Power Distribution Unit (PDU) integration'
    ],
    benefits: [
      'Improves server room cooling efficiency, saving on utility bills',
      'Simplifies cable tracing with structured, labeled designs',
      'Easily scales to accommodate future corporate expansions'
    ],
    challengesSolved: [
      'Server failures caused by restricted hot-air exhaust traps',
      'Messy overhead wiring loops causing physical safety risks',
      'Inadequate power management leading to tripped circuit lines'
    ],
    ctaText: 'Deploy Your Data Center'
  },
  {
    id: 'server-setup',
    category: 'professional',
    title: 'Server Setup & Configuration',
    shortDesc: 'Active Directory deployment, VM hypervisor configs, RAID array creation, and secure data migrations.',
    longDesc: 'Get your servers operational and fully optimized from the start. We handle OS installs, secure virtualization environments, create robust network directories, and manage risk-free database migrations.',
    icon: 'Wrench',
    features: [
      'Hypervisor platform setups (VMware ESXi, MS Hyper-V, Proxmox)',
      'Windows Active Directory domain & GPO rule setups',
      'RAID array definitions for maximum safety performance',
      'Risk-free secure user data migration support'
    ],
    benefits: [
      'Ensures your virtualization setup operates with maximum power',
      'Secures directory user permissions and access logs',
      'Smooth, zero-data-loss transition to new server platforms'
    ],
    challengesSolved: [
      'Misconfigured OS builds creating immediate security doors',
      'Suboptimal storage configurations limiting write speeds',
      'Fragmented user permissions and complex login policies'
    ],
    ctaText: 'Set Up Your Servers'
  },
  {
    id: 'network-setup',
    category: 'professional',
    title: 'Network Setup & Troubleshooting',
    shortDesc: 'WAN link configurations, IP allocation, VPN setups, dynamic routing, and switch configurations.',
    longDesc: 'We install, configure, and secure robust network infrastructures. We also quickly diagnose complex connectivity blocks, routing conflicts, and throughput problems.',
    icon: 'RadioUnit', // custom mapping
    features: [
      'WAN connectivity failovers (Leased line + backup LTE configurations)',
      'Safe branch-to-branch secure IPsec VPN tunnels',
      'Internal VLAN structuring and segment setups',
      'Network performance traffic analysis and diagnosis'
    ],
    benefits: [
      'Guarantees your business offices stay connected with fallback systems',
      'Secures confidential office-to-office communication',
      'Fast resolution of complex network performance blocks'
    ],
    challengesSolved: [
      'Total internet failure freezing branch office work flow',
      'Exposed data traffic across standard public routes',
      'Unresolved network slowdowns during heavy hours'
    ],
    ctaText: 'Configure Network Infrastructure'
  },
  {
    id: 'hardware-installation',
    category: 'professional',
    title: 'Hardware Installation',
    shortDesc: 'Physical setup of workstations, heavy network racks, firewall appliances, and corporate printers.',
    longDesc: 'Moving or expanding office environments? Our team securely deploys, boots up, and configures all your company’s workstations, massive network arrays, printers, and firewalls with minimal disruptions.',
    icon: 'Monitor',
    features: [
      'System workstation assembly & image loading support',
      'Firewall appliance mounting & WAN connectivity cabling',
      'Network printer address IP configurations',
      'Hardware cable management and physical path routing'
    ],
    benefits: [
      'Saves local staff time with turn-key hardware deployment',
      'Ensures correct initial hardware-to-power grounding safety',
      'Immediate validation of device network connections'
    ],
    challengesSolved: [
      'Weeks of delays deploying hundreds of office laptops',
      'Incorrect system setup causing power or short-circuit issues',
      'Printers not reaching local network workstations'
    ],
    ctaText: 'Book Hardware Installation'
  },
  {
    id: 'onsite-support',
    category: 'professional',
    title: 'On-site Technical Support',
    shortDesc: 'Local engineering dispatches across Mumbai hubs to quickly troubleshoot hardware errors.',
    longDesc: 'When virtual help isn’t enough, our field engineers arrive directly at your location in Mumbai. We perform diagnostic procedures, patch firmware, swap faulty components, and restore services fast.',
    icon: 'Users',
    features: [
      'Highly trained local field engineers based in Mumbai',
      'Rapid dispatch times for critical business outages',
      'Equipped with advanced diagnostic and testing gear',
      'Direct, friendly collaboration with your internal IT team'
    ],
    benefits: [
      'Resolves complex hardware problems that remote support can’t fix',
      'Reduces downtime with expert technicians physically on-site',
      'Flexible options for on-demand or pre-scheduled support visits'
    ],
    challengesSolved: [
      'Inability to resolve complex hardware errors from a distance',
      'Extended downtime wait times for general service providers',
      'Internal IT teams overwhelmed by complex physical issues'
    ],
    ctaText: 'Request Technical Support'
  },
  {
    id: 'it-staff-augmentation',
    category: 'professional',
    title: 'IT Staff Augmentation',
    shortDesc: 'Skilled on-premise hardware techs, server administrators, and help desk specialists for short/long contracts.',
    longDesc: 'Eliminate recruiting delays and high costs. GNJ provides highly trained hardware support specialists, systems engineers, and help desk professionals to temporarily augment your internal team.',
    icon: 'UserPlus',
    features: [
      'Fully vetted, highly skilled on-site IT professionals',
      'Flexible resource contracts to match shifting project needs',
      'Continuous skills training provided by senior GNJ engineers',
      'Rapid personnel coverage for medical leaves or peak periods'
    ],
    benefits: [
      'Launches important projects faster without recruitment delays',
      'Dramatically reduces overhead from permanent full-time hires',
      'Ensures your workforce is immediately trained in enterprise hardware standards'
    ],
    challengesSolved: [
      'Critical project delays caused by technical workforce shortages',
      'High onboarding costs for short-term IT expansion work',
      'Vulnerable operational gaps during employee transitions'
    ],
    ctaText: 'Request Staff Augmentation'
  }
];
