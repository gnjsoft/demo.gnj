/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Network, Database, ShieldCheck, Cpu, Calendar, Server, Wrench, Monitor, Users, UserPlus, CheckCircle2, ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';
import { ServiceDetail } from '../types';
import { MAINTENANCE_SERVICES, PROFESSIONAL_SERVICES } from '../data';

interface ServicePageProps {
  subPageId: string;
  onBack: () => void;
  onOpenConsultationWithService: (serviceName: string) => void;
}

export default function ServicePage({ subPageId, onBack, onOpenConsultationWithService }: ServicePageProps) {
  
  // Find matching service detail list item
  const allServices: ServiceDetail[] = [...MAINTENANCE_SERVICES, ...PROFESSIONAL_SERVICES];
  const service = allServices.find(s => s.id === subPageId);

  if (!service) {
    return (
      <div className="py-24 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Operational Section Not Found</h2>
        <p className="text-sm text-slate-500">The referenced service configuration details are unindexed.</p>
        <button onClick={onBack} className="text-brand-purple font-bold">Return Home</button>
      </div>
    );
  }

  // Map icon strings to correct Lucide components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Network': return Network;
      case 'Database': return Database;
      case 'ShieldCheck': return ShieldCheck;
      case 'Cpu': return Cpu;
      case 'CalendarDays': return Calendar;
      case 'Server': return Server;
      case 'Wrench': return Wrench;
      case 'Monitor': return Monitor;
      case 'Users': return Users;
      case 'UserPlus': return UserPlus;
      default: return Wrench;
    }
  };

  const IconComponent = getIcon(service.icon);

  return (
    <div className="py-24 px-6 md:px-8 max-w-7xl mx-auto space-y-16 animate-fade-in">
      
      {/* 1. Header with custom Back actions */}
      <div className="space-y-6">
        <button
          id="btn-service-back"
          onClick={onBack}
          className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/50 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-brand-purple hover:border-brand-purple transition-all cursor-pointer select-none"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Overview
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] font-mono tracking-widest font-extrabold uppercase text-[#db2777] bg-pink-50 px-3 py-1 rounded-md block w-fit">
              {service.category === 'maintenance' ? 'ACTIVE MAINTENANCE' : 'PROFESSIONAL SETUP'}
            </span>
            
            <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-none leading-[1.12]">
              {service.title}
            </h1>
            
            <p className="text-sm sm:text-lg text-slate-500 font-sans leading-relaxed">
              {service.longDesc}
            </p>
          </div>

          {/* Right Floating Badge Frame */}
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="rounded-3xl bg-gradient-gnj p-6 text-white text-center w-full max-w-xs relative overflow-hidden shadow-lg shadow-brand-purple/25 select-none animate-scale-up">
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-white/5 blur-xl pointer-events-none" />
              <div className="rounded-2xl bg-white/20 p-4 inline-flex text-white mb-4 animate-pulse">
                <IconComponent className="h-8 w-8" />
              </div>
              <p className="text-xs font-semibold text-purple-100">GUARANTEED SERVICE UPTIME</p>
              <h3 className="text-lg font-display font-extrabold mt-1">SLA-Contract Enabled</h3>
              <p className="text-[10px] text-purple-200 mt-2">Compatible across Bronze, Silver, Gold, and Platinum dispatch levels inside Mumbai.</p>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Features and Core details list */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8 border-t border-slate-100">
        
        {/* Included parameters list */}
        <div className="space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase text-brand-purple tracking-wider">
              INCLUDED SPECIFICATIONS:
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 leading-snug">
              Key Features & Sparing Elements
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.features.map((feat, index) => (
              <div 
                id={`service-feature-${index}`}
                key={index} 
                className="bg-white rounded-2xl border border-slate-50 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-pink shrink-0" />
                  <span className="text-xs font-mono tracking-wide text-slate-400 font-bold uppercase">POINT #{index + 1}</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                  {feat}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits lists */}
        <div className="space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase text-brand-pink tracking-wider">
              OPERATIONAL ADVANTAGES:
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 leading-snug">
              Business Uptime Outcomes
            </h2>
          </div>

          <div className="bg-slate-950 text-white rounded-[2rem] p-6 sm:p-8 space-y-4 border border-slate-900 shadow">
            {service.benefits.map((benefit, index) => (
              <div id={`service-benefit-${index}`} key={index} className="flex gap-3 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                <CheckCircle2 className="h-5 w-5 text-brand-pink shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Problems solved block as required */}
      <section className="bg-slate-50 border border-slate-100 rounded-[2rem] p-8 md:p-12 space-y-8">
        <div className="text-center space-y-1 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold uppercase text-brand-purple shrink-0 tracking-wider">
            RESOLVING SYSTEM FAILURES
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 leading-tight">
            Common Incidents Avoided with {service.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans">
            We target and neutralize these critical infrastructure failure vectors:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.challengesSolved.map((challenge, index) => (
            <div 
              id={`challenge-box-${index}`}
              key={index} 
              className="flex gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm"
            >
              <div className="rounded-xl bg-purple-50 p-2.5 text-brand-purple shrink-0 h-10 w-10 flex items-center justify-center">
                <HelpCircle className="h-5 w-5" />
              </div>
              <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed font-sans">
                {challenge}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Conversion CTA row */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-8 border-t border-slate-100">
        <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight leading-snug">
          Activate SLA Protection on Your Hardware Stack
        </h2>
        <p className="text-sm text-slate-500 max-w-xl mx-auto font-sans leading-relaxed">
          Contact our specialist engineers to customize this service under a binding SLA, including dedicated spare warehousing in Mumbai BKC.
        </p>
        <button
          id="btn-service-sourcing-cta"
          onClick={() => onOpenConsultationWithService(service.title)}
          className="flex mx-auto items-center justify-center gap-2 rounded-xl bg-gradient-gnj px-8 py-4 font-bold text-white text-sm shadow hover:opacity-95 transition-all cursor-pointer select-none"
        >
          {service.ctaText}
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>

    </div>
  );
}
