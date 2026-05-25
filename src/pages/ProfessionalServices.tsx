/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Server, Wrench, Radio, Monitor, Users, UserPlus, CheckCircle2 } from 'lucide-react';
import { Route, PageId } from '../types';

interface ProfessionalServicesProps {
  onNavigate: (route: Route) => void;
  onOpenConsultationWithService: (serviceName: string) => void;
}

export default function ProfessionalServices({ onNavigate, onOpenConsultationWithService }: ProfessionalServicesProps) {
  const changePage = (pageId: PageId, subPageId?: string) => {
    onNavigate({ pageId, subPageId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const proServices = [
    {
      title: 'IT, Network & Data Center Deployment',
      id: 'data-center-deployment',
      desc: 'Building high-density layouts, structured Cat6A cabled patch layouts, clean heat map air containment, and redundant intelligent rack PDU integrations.',
      icon: Server
    },
    {
      title: 'Server Setup & Configuration',
      id: 'server-setup',
      desc: 'Setting up clean VMware ESXi or Microsoft Hyper-V platforms, creating domain directories with proper user GPO layouts, and configuring arrays.',
      icon: Wrench
    },
    {
      title: 'Network Setup & Troubleshooting',
      id: 'network-setup',
      desc: 'Configuring secure multi-branch router IPsec tunnels, identifying local loop dropouts, resolving packet latency, and routing failures.',
      icon: Radio
    },
    {
      title: 'Hardware Installation',
      id: 'hardware-installation',
      desc: 'Symmetric workstation deployments, mount bracket alignments, firewall configurations, and corporate multifunction network printer setups.',
      icon: Monitor
    },
    {
      title: 'On-site Technical Support',
      id: 'onsite-support',
      desc: 'Experienced field engineers based locally across Mumbai BKC nodes to physically fix components and restore device connections.',
      icon: Users
    },
    {
      title: 'IT Staff Augmentation',
      id: 'it-staff-augmentation',
      desc: 'Vetted computing administrators, system operators, and help desk assistants deployed under flexible short or long-term operational contracts.',
      icon: UserPlus
    }
  ];

  return (
    <div className="space-y-16 py-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      
      {/* 1. Header Column */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#db2777] bg-pink-50 px-3.5 py-1.5 rounded-full">
          INTELLIGENT INTEGRATION
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-none animate-slide-down">
          Professional Infrastructure Engineering
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 font-sans leading-relaxed">
          Need assistance setting up server clusters, migrating core user directories, routing WAN links, or deploying thousands of worker PCs? GNJ’s senior engineers handle your projects smoothly.
        </p>
        <div className="h-1.5 w-16 bg-gradient-gnj mx-auto rounded-full mt-4" />
      </div>

      {/* 2. Grid loop list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {proServices.map((srv) => (
          <div 
            id={`pro-service-card-${srv.id}`}
            key={srv.id} 
            className="group bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="space-y-4">
              <div className="inline-flex rounded-xl bg-pink-50 p-2.5 text-brand-pink group-hover:bg-gradient-gnj group-hover:text-white transition-all duration-300">
                <srv.icon className="h-5 w-5" />
              </div>
              <h3 className="text-md sm:text-lg font-display font-bold text-slate-900 group-hover:text-brand-purple transition-colors">
                {srv.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                {srv.desc}
              </p>
            </div>

            <button
              id={`btn-pro-explore-${srv.id}`}
              onClick={() => changePage('service-detail', srv.id)}
              className="mt-6 pt-4 border-t border-slate-50 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-purple hover:text-brand-pink transition-colors cursor-pointer select-none"
            >
              Analyze Project Details
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* 3. Value Banner - BKC Expertise */}
      <section className="bg-slate-950 text-white rounded-[2rem] p-8 md:p-12 relative overflow-hidden border border-slate-900">
        <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-brand-purple/10 blur-2xl pointer-events-none" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl sm:text-3xl font-display font-extrabold text-white">
              Symmetric Project Deliverables, Managed Remotely & On-Site
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              Our engineering team adheres to strict international implementation guidelines (like ITIL service management). We ensure complete documentation, comprehensive network diagrams, port-mapping registries, and clear user configuration logs are handed over with every completed project.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-pink shrink-0" />
                <span>Standard SLA delivery metrics</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-purple shrink-0" />
                <span>Experienced, certified tech lead assignments</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <button
              id="btn-pro-project-consult"
              onClick={() => onOpenConsultationWithService('Custom Engineering Project Sizing')}
              className="w-full sm:w-auto text-center rounded-xl bg-gradient-gnj px-8 py-4 font-bold text-white text-xs uppercase tracking-wider shadow-lg shadow-brand-purple/20 hover:opacity-95 transition-all cursor-pointer select-none"
            >
              Consult On An Upcoming Rollout
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
