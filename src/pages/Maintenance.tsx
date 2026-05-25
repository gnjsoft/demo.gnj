/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, ArrowRight, ShieldCheck, Cpu, Network, Calendar, HelpCircle } from 'lucide-react';
import { Route, PageId } from '../types';

interface MaintenanceProps {
  onNavigate: (route: Route) => void;
  onOpenConsultationWithService: (serviceName: string) => void;
}

export default function Maintenance({ onNavigate, onOpenConsultationWithService }: MaintenanceProps) {
  const changePage = (pageId: PageId, subPageId?: string) => {
    onNavigate({ pageId, subPageId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const slaTiers = [
    {
      name: 'Bronze Tech Core',
      response: 'Next Business Day',
      visits: 'Bi-annual PM visits',
      hours: 'Standard Office Hour dispatching',
      spares: 'Sourced post-identification (2-3 days)',
      cost: 'Popular for startup offices and secondary test labs',
      gradient: 'from-slate-400 to-slate-500'
    },
    {
      name: 'Silver Active SLA',
      response: '8-Hour Physical Onsite',
      visits: 'Tri-annual PM visits',
      hours: '9:00 AM - 6:00 PM (Monday - Saturday)',
      spares: 'Shared component stock in BKC regional hub',
      cost: 'Engineered for standard branch networks & workstations',
      gradient: 'from-indigo-400 to-indigo-500'
    },
    {
      name: 'Gold Enterprise SLA',
      response: '4-Hour Physical Onsite',
      visits: 'Quarterly Dedicated PM visits',
      hours: '24/7/365 On-Call Support Line Access',
      spares: 'Dedicated physical spares stored exclusively at GNJ Mumbai',
      cost: 'Highly recommended for core servers & high-density SAN cabinets',
      gradient: 'from-purple-500 to-pink-600',
      isPopular: true
    },
    {
      name: 'Platinum Infinite SLA',
      response: '2-Hour Immediate Physical Onsite',
      visits: 'Monthly Active Physical Audits',
      hours: '24/7/365 On-Call Line + Dedicated Engineer Group',
      spares: 'Onsite identical sparing locks (mirrored switches & RAM in BKC)',
      cost: 'Designed for trading platforms, major banks & hospital grids',
      gradient: 'from-slate-900 to-slate-850'
    }
  ];

  const maintenanceOfferings = [
    {
      title: 'Network Maintenance',
      id: 'network-maintenance',
      desc: 'Port monitoring, VLANS structuring, ACL updates, and physical switch port redundancy testing.',
      icon: Network
    },
    {
      title: 'Server Maintenance',
      id: 'server-maintenance',
      desc: 'Disk cluster audits, CPU temperature tracking, hypervisor security patch loading, and continuous log validation.',
      icon: Cpu
    },
    {
      title: 'Corrective & Preventive Maintenance (PM)',
      id: 'preventive-maintenance',
      desc: 'Physical dust extraction using static-safe vacuum filters, CPU thermal paste swaps, and UPS batteries capacity testing.',
      icon: ShieldCheck
    },
    {
      title: 'Hardware Maintenance',
      id: 'hardware-maintenance',
      desc: 'Motherboard soldering repair, server room RAM swapping, and legacy parts tracking.',
      icon: Cpu
    },
    {
      title: 'AMC Services',
      id: 'amc-services',
      desc: 'Comprehensive annual outsourcing agreements mapping all your branch routers, PCs, and server structures to custom binding SLAs.',
      icon: Calendar
    }
  ];

  return (
    <div className="space-y-20 py-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      
      {/* 1. Page Title Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-purple bg-purple-50 px-3.5 py-1.5 rounded-full">
          SLA-DRIVEN CONTRACTS
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-none">
          Enterprise Systems & Fleet Maintenance
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 font-sans leading-relaxed">
          Ensure business continuity and protect physical assets from failure. GNJ manages your server components, core network configurations, and workspace PCs under customizable contracts.
        </p>
        <div className="h-1.5 w-16 bg-gradient-gnj mx-auto rounded-full mt-4" />
      </div>

      {/* 2. Core Service Blocks Grid */}
      <section className="space-y-10">
        <div className="text-center">
          <h2 className="text-2xl font-display font-semibold text-slate-900">
            Select Your Maintenance Pillar
          </h2>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">
            Outsource technical operations to certified GNJ field engineers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {maintenanceOfferings.map((item) => (
            <div 
              id={`maint-service-card-${item.id}`}
              key={item.id} 
              className="group bg-white rounded-3xl border border-slate-100 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="space-y-4">
                <div className="inline-flex rounded-xl bg-purple-50 p-2.5 text-brand-purple group-hover:bg-gradient-gnj group-hover:text-white transition-all duration-300">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-md sm:text-lg font-display font-extrabold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <button
                id={`btn-maint-service-explore-${item.id}`}
                onClick={() => changePage('service-detail', item.id)}
                className="mt-6 pt-4 border-t border-slate-50 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-purple hover:text-brand-pink transition-colors cursor-pointer select-none"
              >
                Access Service Deep-Dive
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SLA Matrix Interactive Tables */}
      <section className="space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#db2777]">
            COMPREHENSIVE SLA SELECTION
          </span>
          <h2 className="text-3xl font-display font-black tracking-tight text-slate-900 leading-none">
            GNJ Binding Service Tier Framework
          </h2>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto font-sans leading-relaxed">
            Select the exact response timing that your database centers, multi-location logistics units, or branches demand to run safely.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {slaTiers.map((tier) => (
            <div 
              id={`sla-card-${tier.name.replace(/\s+/g, '-').toLowerCase()}`}
              key={tier.name} 
              className={`relative flex flex-col justify-between rounded-3xl bg-white border p-6 shadow-sm transition-all hover:shadow-xl ${
                tier.isPopular ? 'border-brand-purple ring-2 ring-brand-purple/10' : 'border-slate-100'
              }`}
            >
              {/* Popular pill */}
              {tier.isPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-gnj px-3.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-sm">
                  MOST POPULAR TIER
                </span>
              )}

              <div className="space-y-6">
                
                {/* Header */}
                <div className="space-y-1.5 text-center">
                  <h3 className="text-md sm:text-lg font-display font-black text-slate-900">
                    {tier.name}
                  </h3>
                  <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${tier.gradient} mx-auto`} />
                </div>

                {/* Characteristics */}
                <ul className="space-y-4 text-xs font-sans text-slate-600 leading-relaxed">
                  <li className="flex gap-2 border-b border-slate-50 pb-2">
                    <Check className="h-4 w-4 text-brand-pink shrink-0" />
                    <div>
                      <strong className="text-slate-900 font-semibold block uppercase text-[10px] tracking-wide text-brand-purple mb-0.5">Physical Response:</strong>
                      <span>{tier.response}</span>
                    </div>
                  </li>
                  <li className="flex gap-2 border-b border-slate-50 pb-2">
                    <Check className="h-4 w-4 text-brand-pink shrink-0" />
                    <div>
                      <strong className="text-slate-900 font-semibold block uppercase text-[10px] tracking-wide text-brand-purple mb-0.5">PM Cleansing Audits:</strong>
                      <span>{tier.visits}</span>
                    </div>
                  </li>
                  <li className="flex gap-2 border-b border-slate-50 pb-2">
                    <Check className="h-4 w-4 text-brand-pink shrink-0" />
                    <div>
                      <strong className="text-slate-900 font-semibold block uppercase text-[10px] tracking-wide text-brand-purple mb-0.5">Dispatch Hours:</strong>
                      <span>{tier.hours}</span>
                    </div>
                  </li>
                  <li className="flex gap-2 pb-1">
                    <Check className="h-4 w-4 text-brand-pink shrink-0" />
                    <div>
                      <strong className="text-slate-900 font-semibold block uppercase text-[10px] tracking-wide text-brand-purple mb-0.5">Hot-Spare Sparing:</strong>
                      <span>{tier.spares}</span>
                    </div>
                  </li>
                </ul>

              </div>

              {/* Cost indicator and CTA */}
              <div className="pt-6 mt-6 border-t border-slate-50 space-y-4">
                <p className="text-[11px] text-center text-slate-400 italic font-medium leading-relaxed">
                  {tier.cost}
                </p>
                
                <button
                  id={`btn-sla-subscribe-${tier.name.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => onOpenConsultationWithService(`SLA SLA Inquiry: ${tier.name}`)}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-center transition-all cursor-pointer select-none ${
                    tier.isPopular 
                      ? 'bg-gradient-gnj text-white shadow shadow-brand-purple/20 hover:opacity-95' 
                      : 'bg-slate-950 text-white hover:bg-slate-800'
                  }`}
                >
                  Contact SLA Architect
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
