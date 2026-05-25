/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, Compass, Heart, Users, CheckCircle2, MapPin, Building, ShieldCheck } from 'lucide-react';

export default function About() {
  
  const coreValues = [
    {
      title: 'Structural Honesty & Integrity',
      id: 'val-honesty',
      desc: 'We never suggest or bill for redundancy parts that your systems don’t actually require. Complete diagnostic transparency is guaranteed.',
      icon: ShieldCheck
    },
    {
      title: 'Obsessive Client Focus',
      id: 'val-client',
      desc: 'We map customized agreements to your precise business frameworks. Every client is backed by active engineering leads.',
      icon: Heart
    },
    {
      title: 'Precision Sourcing & Quality',
      id: 'val-quality',
      desc: 'All spare hardware parts inside our BKC hubs are 100% genuine and sourced directly from manufacturers, with functional checks.',
      icon: Award
    },
    {
      title: 'Continuous Technical Evolution',
      id: 'val-evolution',
      desc: 'Our staff are continuously trained on the newest hyper-converged architectures and Next-Gen Firewalls to keep your networks safe.',
      icon: Compass
    }
  ];

  return (
    <div className="space-y-16 py-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      
      {/* 1. Header Hero Panel */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#db2777] bg-pink-50 px-3.5 py-1.5 rounded-full">
          ABOUT GNJ HARDWARE SERVICES
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-none leading-[1.15]">
          A Division of GnJ Worldwide
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 font-sans leading-relaxed">
          From our headquarters inside Bandra Kurla Complex, Mumbai, we coordinate elite hardware care, preventive programs, and secure hardware logistics.
        </p>
        <div className="h-1.5 w-16 bg-gradient-gnj mx-auto rounded-full mt-4" />
      </section>

      {/* 2. Story Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold font-mono tracking-widest uppercase text-brand-purple">
              OUR HISTORICAL TIMELINES
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 tracking-tight leading-tight">
              A Ten-Year Legacy of Enterprise Infrastructure Success
            </h2>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed font-sans">
            Founded with a vision to provide specialized, reliable, and SLA-backed hardware support networks, GNJ Hardware Services has grown to become Mumbai’s preferred Annual Maintenance Contract (AMC) vendor.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed font-sans">
            Whether sustaining high-frequency trading platforms, multi-city delivery networks, or major local office laptops, we combine technical capabilities with strategic procurement logistics to protect our client’s critical workflows.
          </p>

          <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-6">
            <div id="about-milestone-clients">
              <span className="text-3xl font-display font-black text-brand-purple">100+</span>
              <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase font-mono block mt-1">
                Corporate Organizations
              </span>
            </div>
            <div id="about-milestone-experience">
              <span className="text-3xl font-display font-black text-brand-pink">10+ Years</span>
              <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase font-mono block mt-1">
                Active Industry Depth
              </span>
            </div>
          </div>
        </div>

        {/* Right Design Frame */}
        <div className="bg-gradient-gnj rounded-[2.2rem] p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-white/5 blur-xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-black/5 blur-xl pointer-events-none" />
          
          <div className="space-y-8 relative z-10">
            {/* Vision card */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono tracking-wider text-pink-200 uppercase font-bold">
                OUR CORE VISION:
              </span>
              <h3 className="text-xl font-display font-bold leading-none select-none">
                Continuous Digital Continuity
              </h3>
              <p className="text-xs leading-relaxed text-purple-100 font-sans">
                To build a resilient service ecosystem in India where companies never have to halt daily operations due to rare replacement modules or technical failures.
              </p>
            </div>

            {/* Mission card */}
            <div className="space-y-2.5 pt-6 border-t border-white/10">
              <span className="text-[10px] font-mono tracking-wider text-pink-200 uppercase font-bold">
                OUR CORE MISSION:
              </span>
              <h3 className="text-xl font-display font-bold leading-none select-none">
                Uncompromising Support Speed
              </h3>
              <p className="text-xs leading-relaxed text-purple-100 font-sans">
                To back critical IT infrastructures with certified local architects, reliable sparing parameters, and strict SLA bindings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values Grid */}
      <section className="space-y-10">
        <div className="text-center">
          <h2 className="text-2xl font-display font-extrabold text-slate-900 sm:text-3xl">
            Our Key Operational Values
          </h2>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-mono">
            How GNJ Hardware Services operates internally
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coreValues.map((val) => (
            <div 
              id={`about-value-card-${val.id}`}
              key={val.title} 
              className="bg-white rounded-3xl border border-slate-100/80 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="space-y-4">
                <div className="rounded-xl bg-purple-50 p-2.5 text-brand-purple inline-flex h-10 w-10 items-center justify-center">
                  <val.icon className="h-5 w-5" />
                </div>
                
                <h3 className="text-sm sm:text-base font-display font-extrabold text-slate-900 leading-snug">
                  {val.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
                  {val.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
