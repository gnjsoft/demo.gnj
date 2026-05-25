/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldAlert, Key, ClipboardCheck, Lock, Eye, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

interface CyberSecurityProps {
  onOpenConsultationWithService: (serviceName: string) => void;
}

export default function CyberSecurity({ onOpenConsultationWithService }: CyberSecurityProps) {
  
  const securityPillars = [
    {
      title: 'Managed Next-Gen Firewalls',
      desc: 'Deployment and regular configuration audits of Cisco ASA, Fortinet FortiGate, and Palo Alto security systems. Restrict unapproved WAN entrances seamlessly.',
      icon: ShieldAlert,
      details: ['Dynamic inspection rules', 'Intrusion Protection (IPS)', 'Application micro-control rules']
    },
    {
      title: 'Endpoint Security & Policy Audits',
      desc: 'Shield desktop nodes, staff laptops, and mobile terminals from network intrusions by patching OS kernels, BIOS, and deploying dynamic protection utilities.',
      icon: Key,
      details: ['Automated patch pushes', 'USB visual-port restrictions', 'Ransomware behavioral locks']
    },
    {
      title: 'Vulnerability & Network Auditing',
      desc: 'Active system scanning to identify weak configuration settings, open ports, default vendor login keys, and missing hypervisor upgrades.',
      icon: ClipboardCheck,
      details: ['Penetration reports', 'Network traffic maps', 'Security level classifications']
    },
    {
      title: 'Failsafe Data Encryptions',
      desc: 'Implement hardware AES-256 Bit storage volume encryptions on databases, SAN backups, and mobile workstations to secure confidential data.',
      icon: Lock,
      details: ['BitLocker automated keys', 'Secure self-encrypting SSD arrays', 'Offline key recovery structures']
    },
    {
      title: 'Continuous Log Audits',
      desc: 'Centralize routing logs to detect abnormal packet sequences, scanning behavior, or odd administrative sign-ins during off-hours.',
      icon: Eye,
      details: ['Continuous telemetry review', 'Emergency alerts', 'Automated containment options']
    }
  ];

  return (
    <div className="space-y-16 py-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      
      {/* Header Block */}
      <div className="text-center space-y-4 max-w-4xl mx-auto">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#db2777] bg-pink-50 px-3.5 py-1.5 rounded-full">
          INTEGRATED CYBER DEFENSE SYSTEMS
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-none">
          Network Defense & Security Hardening
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 font-sans leading-relaxed">
          While keeping hardware reliable is our core focus, physical assets are only as robust as the software shields surrounding them. GNJ couples hardware maintenance with cybersecurity safeguards.
        </p>
        <div className="h-1.5 w-16 bg-gradient-gnj mx-auto rounded-full mt-4" />
      </div>

      {/* Main Grid pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Intro Card */}
        <div className="rounded-3xl bg-slate-950 p-6 sm:p-8 text-white flex flex-col justify-between border border-slate-900 relative overflow-hidden md:col-span-2 lg:col-span-1">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-brand-pink/10 blur-2xl pointer-events-none" />
          <div className="space-y-5">
            <div className="rounded-2xl bg-white/10 p-3 text-brand-pink inline-flex">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-black tracking-tight leading-snug text-white">
              Why Hardware Requires Defensive Auditing
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              Cyberattacks frequently target hardware vulnerabilities, such as unpatched BIOS, open routing ports, or outdated switch firmware, bypassing traditional software firewalls.
            </p>
            <div className="space-y-2 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-pink shrink-0" />
                <span>Firmware microcode protection audits</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-purple shrink-0" />
                <span>Micro-segmented network zoning configurations</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-pink shrink-0" />
                <span>Physical switch port protection structures</span>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <button
              id="btn-cyber-disclaimer"
              onClick={() => onOpenConsultationWithService('Cyber Security Network Audit')}
              className="w-full rounded-xl bg-gradient-gnj py-3 font-bold text-xs uppercase tracking-wider text-white shadow hover:opacity-95 transition-all cursor-pointer select-none"
            >
              Request Vulnerability Audit
            </button>
          </div>
        </div>

        {/* Pillars Loop */}
        {securityPillars.map((pillar) => (
          <div 
            id={`security-pillar-${pillar.title.replace(/\s+/g, '-').toLowerCase()}`}
            key={pillar.title} 
            className="rounded-3xl bg-white border border-slate-100 p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="space-y-5">
              <div className="rounded-2xl bg-purple-50 p-2.5 text-brand-purple inline-flex">
                <pillar.icon className="h-5 w-5" />
              </div>
              
              <h3 className="text-lg font-display font-bold text-slate-900">
                {pillar.title}
              </h3>
              
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-sans">
                {pillar.desc}
              </p>

              <div className="space-y-2 pt-2 border-t border-slate-50">
                <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase font-bold block">
                  KEY PROTECTION INCLUDED:
                </span>
                {pillar.details.map((detail, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-purple shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100">
              <button
                id={`btn-cyber-configure-${pillar.title.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => onOpenConsultationWithService(`Cyber Security: ${pillar.title}`)}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-purple hover:text-brand-pink transition-colors cursor-pointer select-none"
              >
                Configure Defense Settings
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}
