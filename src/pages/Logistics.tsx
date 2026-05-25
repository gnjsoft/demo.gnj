/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Truck, Package, ShieldCheck, MapPin, ClipboardList, CheckCircle2, ArrowRight } from 'lucide-react';

interface LogisticsProps {
  onOpenConsultationWithService: (serviceName: string) => void;
}

export default function Logistics({ onOpenConsultationWithService }: LogisticsProps) {
  
  const logisticsSteps = [
    {
      title: 'Structural Packing & Casing',
      desc: 'Our specialists utilize anti-static bubble wrap protective enclosures, heavy-duty physical flight cases, and double-walled boxes to secure core server blades and hard drive groups from mechanical vibro-shocks.',
      icon: Package
    },
    {
      title: 'Protected Relocation Logistics',
      desc: 'Transport sensitive computer racks, storage controllers, switches, and backup UPS nodes across different districts or into primary data storage facilities.',
      icon: Truck
    },
    {
      title: 'Full Lifecycle Tracking & Audits',
      desc: 'Every single asset is logged with barcodes, serial records, and real-time physical trackers. Real-time logging sheets keep you updated on the safety of your devices.',
      icon: ClipboardList
    },
    {
      title: 'Transit Risk Cover & SLA Sourcing',
      desc: 'Rest easy knowing that high-value database components and workstations are fully backed by transit policy indemnities during entire logistics transfers.',
      icon: ShieldCheck
    }
  ];

  return (
    <div className="space-y-16 py-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-purple bg-purple-50 px-3.5 py-1.5 rounded-full">
          LOGISTICS AS A SERVICE (LAAS)
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-none">
          Secure IT Asset & Server Relocation
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 font-sans leading-relaxed">
          Relocating a live server room or shifting thousands of corporate worker laptops across regional hubs? GNJ organizes secure, structured, and fully documented hardware logistics.
        </p>
        <div className="h-1.5 w-16 bg-gradient-gnj mx-auto rounded-full mt-4" />
      </div>

      {/* Detail grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {logisticsSteps.map((step, idx) => (
          <div 
            id={`logistics-card-${idx}`}
            key={step.title} 
            className="group bg-white rounded-3xl border border-slate-100 p-8 flex gap-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="rounded-2xl bg-purple-50 p-3.5 text-brand-purple shrink-0 h-14 w-14 flex items-center justify-center group-hover:bg-gradient-gnj group-hover:text-white transition-all duration-300">
              <step.icon className="h-6 w-6" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-display font-bold text-slate-900">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Showcase list section */}
      <section className="bg-slate-50 border border-slate-100 rounded-[2rem] p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-pink block">
                MINIMIZING TRANSIT RISK
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 leading-tight">
                Specialized White-Glove Physical Handling Guidelines
              </h2>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
              Unlike generic logistics providers, GNJ is run by experienced IT hardware engineers. This means we have deep expertise handling sensitive server rails, static damage vulnerabilities, and mechanical alignments.
            </p>

            <div className="space-y-3.5 text-xs text-slate-700 font-medium">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-brand-pink shrink-0" />
                <span>Anti-static bubble wrap protective enclosures</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-brand-purple shrink-0" />
                <span>Mirrored hard drive inventory checklists before transit</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-brand-pink shrink-0" />
                <span>On-site re-racking, cabling, and post-transit tests</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-brand-purple shrink-0" />
                <span>Decommission protocols and clean eco-disposals</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-gnj rounded-3xl p-8 text-white space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-white/5 blur-xl pointer-events-none" />
            <h3 className="text-xl font-display font-bold text-white">
              Plan Your IT Migration Safely
            </h3>
            <p className="text-xs text-purple-100 leading-relaxed font-sans">
              Contact GNJ Hardware Services, Mumbai today to speak with an infrastructure migration engineer. We will compile a detailed physical inventory list and schedule a secure relocation program.
            </p>

            <button
              id="btn-logistics-quote"
              onClick={() => onOpenConsultationWithService('IT Relocation Logistics Plan')}
              className="w-full rounded-xl bg-slate-900 px-6 py-3 font-semibold text-xs tracking-wider uppercase text-white hover:bg-slate-800 transition-colors cursor-pointer select-none"
            >
              Request Relocation Plan
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
