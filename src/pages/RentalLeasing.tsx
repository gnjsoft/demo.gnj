/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Laptop, Cpu, Network, Monitor, CalendarRange, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface RentalLeasingProps {
  onOpenConsultationWithService: (serviceName: string) => void;
}

export default function RentalLeasing({ onOpenConsultationWithService }: RentalLeasingProps) {
  
  const rentalOptions = [
    {
      title: 'Enterprise Staff Laptops',
      specs: 'Latest core-i5/i7 models, 16GB ECC memory, fast NVMe solid state drives, anti-glare eyesafe displays.',
      idealFor: 'Contract workforce expansions, corporate training programs, temporary project consultants.',
      icon: Laptop
    },
    {
      title: 'Heavy Workstation Desktops',
      specs: 'Tower or micro factor chassis configurations, dedicated graphics, multi-monitor display outputs.',
      idealFor: 'Specialist engineering projects, financial offices requiring heavy multi-screen charts.',
      icon: Monitor
    },
    {
      title: 'Rack Server Rigs',
      specs: 'Dell PowerEdge or HPE ProLiant nodes, dual multicore Xeon scalable paths, hot-swap storage bays.',
      idealFor: 'Simulating data lab configurations, busy seasonal database expansions, cold-migrations trial loops.',
      icon: Cpu
    },
    {
      title: 'Core Switch & Routing Gear',
      specs: 'Managed Cisco switches, high-speed routing gateways, dual AC redundant power units.',
      idealFor: 'Temporary office events, network configuration sandboxing, sudden internet line outages.',
      icon: Network
    }
  ];

  return (
    <div className="space-y-16 py-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#db2777] bg-pink-50 px-3.5 py-1.5 rounded-full">
          OPEX ASSET LEASING
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-none">
          Hardware Rental & Sparing Solutions
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 font-sans leading-relaxed">
          Shift heavy computing asset expenses from heavy CAPEX budgets into comfortable recurring OPEX allocations. Acquire temporary workstations, computing servers, and switches on demand.
        </p>
        <div className="h-1.5 w-16 bg-gradient-gnj mx-auto rounded-full mt-4" />
      </div>

      {/* Grid loop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {rentalOptions.map((opt, idx) => (
          <div 
            id={`rental-card-${idx}`}
            key={opt.title} 
            className="group bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="space-y-4">
              <div className="rounded-2xl bg-pink-50 p-3 text-brand-pink shrink-0 h-12 w-12 flex items-center justify-center group-hover:bg-gradient-gnj group-hover:text-white transition-all duration-300">
                <opt.icon className="h-5 w-5" />
              </div>
              
              <h3 className="text-lg font-display font-extrabold text-slate-900 leading-snug">
                {opt.title}
              </h3>
              
              <div className="space-y-2.5 pt-2 text-xs sm:text-sm font-sans">
                <p className="text-slate-600">
                  <strong className="text-slate-900 font-bold block text-[10px] uppercase font-mono tracking-wider text-brand-purple mb-0.5">TECHNICAL SPECIFICATIONS:</strong>
                  {opt.specs}
                </p>
                <p className="text-slate-500">
                  <strong className="text-slate-900 font-bold block text-[10px] uppercase font-mono tracking-wider text-brand-pink mb-0.5">IDEAL BUSINESS USE CASE:</strong>
                  {opt.idealFor}
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-50 flex items-center justify-between">
              <span className="text-xs font-mono text-emerald-500 font-bold">Includes GNJ Technical SLA Setup</span>
              
              <button
                id={`btn-rent-${opt.title.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => onOpenConsultationWithService(`Rent: ${opt.title}`)}
                className="rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest px-4 py-2.5 transition-colors cursor-pointer select-none"
              >
                Hire Equipment
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Corporate Plans and SLA benefits */}
      <section className="bg-slate-950 text-white rounded-[2rem] p-8 md:p-12 relative overflow-hidden border border-slate-900">
        <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-brand-pink/15 blur-2xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 border border-white/5">
              <Sparkles className="h-4.5 w-4.5 text-brand-pink" />
              <span className="text-[10px] font-mono tracking-wider uppercase">RENTAL CONTRACT ASSURANCES</span>
            </div>
            
            <h2 className="text-xl sm:text-3xl font-display font-extrabold text-white">
              Symmetric Corporate Rental & Long-Term Leasing
            </h2>
            
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              Unlike consumer device providers, GNJ Hardware Services builds fully customized commercial rental systems with integrated replacement hardware standby units. If a laptop experiences a motherboard error, we ship out a replacement terminal within Mumbai within <strong>4 office hours</strong>, completely pre-imaged with your user software profile!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-pink shrink-0" />
                <span>Flexible lease times (1 Month to 3 Years)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-purple shrink-0" />
                <span>Integrated backup imaging & disk diagnostics</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-pink shrink-0" />
                <span>Pre-loaded OS licenses and security programs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-purple shrink-0" />
                <span>End-of-lease certified secure sanitizations</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <button
              id="btn-rent-custom-corporate-quote"
              onClick={() => onOpenConsultationWithService('Custom Corporate Rental Contract')}
              className="w-full sm:w-auto text-center rounded-xl bg-gradient-gnj px-8 py-4 font-bold text-white text-xs uppercase tracking-wider shadow-lg shadow-brand-purple/20 hover:opacity-95 transition-all cursor-pointer select-none"
            >
              Request Sourcing Proposal
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
