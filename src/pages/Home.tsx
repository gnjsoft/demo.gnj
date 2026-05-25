/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Shield, Cpu, Activity, Award, CheckCircle2, Server, HelpCircle, Network, Users, Calendar, Wrench } from 'lucide-react';
import { PageId, Route } from '../types';
import { BLOG_POSTS } from '../data';

interface HomeProps {
  onNavigate: (route: Route) => void;
  onOpenConsultation: () => void;
}

export default function Home({ onNavigate, onOpenConsultation }: HomeProps) {
  const changePage = (pageId: PageId, subPageId?: string) => {
    onNavigate({ pageId, subPageId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredBlogs = BLOG_POSTS.slice(0, 3);

  const problemCards = [
    {
      title: 'Preventing Costly Downtime',
      problem: 'A single hour of unexpected database server crash can cost thousands of USD, freeze staff operations, and damage client trust.',
      solution: 'GNJ prevents failures before they strike through automated continuous hardware telemetry log analysis and quarterly high-velocity preventive physical maintenance.',
      icon: Activity
    },
    {
      title: 'Managing Complex Hardware Lifecycles',
      problem: 'Sourcing matching replacement modules for end-of-sale servers or old legacy core switches can take weeks through normal retail suppliers.',
      solution: 'We maintain our own extensive component inventory directly in BKC, Mumbai hubs, guaranteeing 100% genuine replacement parts on custom SLAs.',
      icon: Cpu
    },
    {
      title: 'Finding Reliable Technical Support',
      problem: 'Many small-tier computer repair providers lack certified engineers, fail to honor agreed SLA timings, or raise hidden emergency call-out bills.',
      solution: 'Our server architects are full-time certified experts. GNJ offers completely predictable AMC packages backed by binding service contract parameters.',
      icon: Shield
    }
  ];

  const solutionBlocks = [
    {
      title: 'Proactive Server & Network Maintenance',
      id: 'server-maintenance',
      category: 'maintenance',
      desc: 'Quarterly onsite hardware inspections, hot-spare disk testing, cabling cleanup, and firmware optimization updates on customized schedules.',
      icon: Server
    },
    {
      title: 'Hardware Procurement & Lifecycle Sourcing',
      id: 'hardware-products',
      category: 'products',
      desc: 'Direct corporate access to top server units, enterprise NVMe storage arrays, high-density managed switches, and Next-Gen Firewalls.',
      icon: Cpu
    },
    {
      title: 'Comprehensive AMC Services',
      id: 'amc-services',
      category: 'maintenance',
      desc: 'Annual agreements with binding 4-Hour physical on-site response times, hot-swappable spares, and complete tech engineer dispatch coverage.',
      icon: Calendar
    },
    {
      title: 'On-site Technical Support',
      id: 'onsite-support',
      category: 'professional',
      desc: 'Local emergency dispatchers who quickly identify failure triggers and physically repair motherboard chips or configurations.',
      icon: Wrench
    },
    {
      title: 'IT Staff Augmentation',
      id: 'it-staff-augmentation',
      category: 'professional',
      desc: 'Fully vetted server administrators, help desk dispatchers, and hardware technicians integrated on flexible contracts to reduce overhead.',
      icon: Users
    },
    {
      title: 'Hardware Rental & Leasing',
      id: 'hardware-rental-leasing',
      category: 'rental',
      desc: 'Strategic shift from heavy CAPEX to comfortable OPEX. Instant leases on laptops, commercial desktops, and core switches.',
      icon: Network
    }
  ];

  return (
    <div className="space-y-24 animate-fade-in">
      
      {/* 1. HERO SECTION */}
      <section id="hero-section" className="relative overflow-hidden bg-slate-900 pt-32 pb-24 md:pt-40 md:pb-36 rounded-b-[2rem] text-white">
        {/* Subtle grid accent wallpaper overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
        
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 h-80 w-80 rounded-full bg-brand-purple/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-brand-pink/15 blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 border border-white/10 select-none animate-scale-up">
              <Award className="h-4 w-4 text-brand-pink" />
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-200">
                Mumbai's Premier SLA Hardware Partners
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-[1.1] sm:leading-tight">
              Your Trusted <span className="bg-gradient-gnj bg-clip-text text-transparent">Hardware, Network</span> & Server Maintenance Partner
            </h1>

            {/* Subheadline */}
            <p className="text-md sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-sans">
              We provide expert hardware maintenance, network support, customized AMC services, and professional IT infrastructure deployments tailored for high-growth enterprises.
            </p>

            {/* CTA row */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                id="btn-hero-consultation"
                onClick={onOpenConsultation}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-gnj px-8 py-4 font-bold text-white shadow-lg shadow-brand-purple/20 hover:opacity-95 transition-all text-sm select-none cursor-pointer"
              >
                Get Free Consultation
                <ArrowRight className="h-4 w-4" />
              </button>
              
              <button
                id="btn-hero-explore-services"
                onClick={() => changePage('service-detail', 'amc-services')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-white/10 border border-white/20 hover:bg-white/15 px-8 py-4 font-semibold text-white transition-all text-sm select-none cursor-pointer"
              >
                Explore AMC Services
              </button>
            </div>

            {/* Quick trust bullet points */}
            <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-slate-800/60 mt-8 text-xs text-slate-400">
              <div className="flex items-center justify-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-pink shrink-0" />
                <span>4-Hour Onsite SLA</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-purple shrink-0" />
                <span>Genuine OEM Spares</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-pink shrink-0" />
                <span>Certified Engineers</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-purple shrink-0" />
                <span>24/7 Monitoring Option</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. PROBLEM SECTION */}
      <section id="problem-challenges-section" className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-purple">
            SOLVING IT BOTTLENECKS
          </span>
          <h2 className="text-3xl font-display font-black text-slate-900 sm:text-4xl tracking-tight">
            Overcoming Your Hardware & IT Infrastructure Challenges
          </h2>
          <div className="h-1 w-20 bg-gradient-gnj mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problemCards.map((card, idx) => (
            <div 
              id={`problem-card-${idx}`}
              key={card.title} 
              className="group relative rounded-2xl bg-white border border-slate-100 p-8 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="mb-5 inline-flex rounded-xl bg-gradient-to-tr from-purple-50 to-pink-50 p-3 text-brand-purple group-hover:text-white group-hover:bg-gradient-gnj transition-all duration-300">
                <card.icon className="h-6 w-6" />
              </div>
              
              <h3 className="text-lg font-display font-semibold text-slate-900 group-hover:text-brand-purple transition-colors">
                {card.title}
              </h3>
              
              <div className="mt-4 space-y-4 text-sm leading-relaxed">
                <div>
                  <span className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-widest block mb-1">
                    THE BUSINESS PAIN
                  </span>
                  <p className="text-slate-500 font-medium">
                    {card.problem}
                  </p>
                </div>
                
                <div className="pt-3 border-t border-slate-50">
                  <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-widest block mb-1">
                    GNJ RESILIENT SOLUTION
                  </span>
                  <p className="text-slate-600 font-semibold">
                    {card.solution}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SOLUTIONS / SERVICE BLOCKS SECTION */}
      <section id="comprehensive-solutions" className="bg-slate-500/5 py-16 rounded-[2rem]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-pink">
              OUR SERVICE ECOSYSTEM
            </span>
            <h2 className="text-3xl font-display font-black text-slate-900 sm:text-4xl tracking-tight">
              Comprehensive Hardware Solutions Tailored to Your Needs
            </h2>
            <div className="h-1 w-20 bg-gradient-gnj mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutionBlocks.map((block) => (
              <div 
                id={`solution-block-${block.id}`}
                key={block.title} 
                className="flex flex-col justify-between bg-white rounded-2xl border border-slate-100 p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="inline-flex rounded-xl bg-slate-50 p-3 text-brand-purple mb-5">
                    <block.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-slate-900">
                    {block.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-500 leading-relaxed">
                    {block.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-50">
                  <button
                    id={`btn-solution-explore-${block.id}`}
                    onClick={() => {
                      if (block.category === 'maintenance' || block.category === 'professional') {
                        changePage('service-detail', block.id);
                      } else if (block.category === 'products') {
                        changePage('hardware-products');
                      } else {
                        changePage('hardware-rental-leasing');
                      }
                    }}
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-purple hover:text-brand-pink transition-colors cursor-pointer select-none"
                  >
                    Configure Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US & CORE STATISTIC TILES */}
      <section id="why-choose-us" className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left info column */}
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-purple">
                PROVEN BENCHMARKS
              </span>
              <h2 className="text-3xl font-display font-black text-slate-900 sm:text-4xl tracking-tight leading-tight">
                Your Trusted Hardware Services Partner
              </h2>
              <div className="h-1 w-16 bg-gradient-gnj rounded-full" />
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
              As a core division of GnJ Worldwide, we back up computer maintenance contracts with certified engineers and structured operations throughout Mumbai.
            </p>

            {/* List reasons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                { title: 'Local Mumbai Support', desc: 'Sourced directly from our key service offices inside BKC.' },
                { title: 'Certified Engineers', desc: 'Experts trained across top OEM hardware configurations.' },
                { title: 'Cost Efficiency', desc: 'Reduce infrastructure CAPEX by extending machine life.' },
                { title: 'Quality Assurance', desc: '100% genuine replacement components from manufacturer lines.' },
                { title: 'Fast Response Time', desc: 'SLA contracts guaranteeing 2-hour or 4-hour dispatches.' },
                { title: 'Business Continuity', desc: 'Continuous testing of backup power and RAID groups.' }
              ].map((item, idx) => (
                <div id={`why-us-item-${idx}`} key={item.title} className="flex gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-brand-pink shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Statistics Box Grid */}
          <div className="grid grid-cols-2 gap-6 bg-gradient-gnj p-8 rounded-3xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-white/5 blur-xl pointer-events-none" />
            
            <div id="stat-devices-supported" className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <span className="text-3xl sm:text-4xl font-display font-extrabold block">500+</span>
              <span className="text-xs font-mono tracking-wider font-semibold text-pink-200 mt-1 block uppercase">Devices Covered</span>
              <p className="text-[11px] text-slate-200 mt-2 leading-relaxed">Active business servers, SAN drives, and routing networks maintained quarterly.</p>
            </div>

            <div id="stat-business-clients" className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <span className="text-3xl sm:text-4xl font-display font-extrabold block">100+</span>
              <span className="text-xs font-mono tracking-wider font-semibold text-pink-200 mt-1 block uppercase">Corporate Clients</span>
              <p className="text-[11px] text-slate-200 mt-2 leading-relaxed">Mumbai banking branches, logistics corporations, and medical office networks.</p>
            </div>

            <div id="stat-support-uptime" className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <span className="text-3xl sm:text-4xl font-display font-extrabold block">24/7/365</span>
              <span className="text-xs font-mono tracking-wider font-semibold text-pink-200 mt-1 block uppercase">Help Desk Live</span>
              <p className="text-[11px] text-slate-200 mt-2 leading-relaxed">Continuous service tracking for databases requiring zero blackout tolerance.</p>
            </div>

            <div id="stat-years-experience" className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <span className="text-3xl sm:text-4xl font-display font-extrabold block">10+ Years</span>
              <span className="text-xs font-mono tracking-wider font-semibold text-pink-200 mt-1 block uppercase">Technical Depth</span>
              <p className="text-[11px] text-slate-200 mt-2 leading-relaxed">Deploying complex cabling layouts and maintaining high-speed routing nodes.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. BLOG PREVIEW SECTION */}
      <section id="blog-preview-home" className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-purple">
              GNJ INSIGHTS
            </span>
            <h2 className="text-3xl font-display font-black text-slate-900 tracking-tight">
              Latest Industry Sourcing & Maintenance Updates
            </h2>
            <div className="h-1 w-16 bg-gradient-gnj rounded-full" />
          </div>
          
          <button
            id="btn-home-view-all-blogs"
            onClick={() => changePage('blogs')}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-purple hover:text-brand-pink transition-colors cursor-pointer select-none shrink-0"
          >
            Read All 6 Blogs
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredBlogs.map((blog) => (
            <div 
              id={`featured-blog-card-${blog.id}`}
              key={blog.id} 
              className="flex flex-col bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
              onClick={() => changePage('blogs')}
            >
              {/* Wallpaper Cover Accent */}
              <div className={`h-3 bg-gradient-to-r ${blog.imageGradient}`} />
              
              <div className="p-6 flex flex-col justify-between flex-1">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                  </div>
                  
                  <h3 className="text-md sm:text-lg font-display font-bold text-slate-900 line-clamp-2 hover:text-brand-purple transition-colors">
                    {blog.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-slate-500 line-clamp-3 leading-relaxed">
                    {blog.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-brand-purple">
                  <span>Category: {blog.category}</span>
                  <span className="flex items-center gap-1">
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CONVERSIONS CALL TO ACTION */}
      <section id="footer-cta-home" className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="relative overflow-hidden bg-gradient-gnj text-white p-8 md:p-14 rounded-3xl shadow-xl text-center space-y-6">
          <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-white/5 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-black/10 blur-2xl pointer-events-none" />
          
          <h2 className="text-2xl sm:text-4xl font-display font-black leading-tight max-w-2xl mx-auto">
            Ready to Optimize Your Hardware & IT Infrastructure?
          </h2>
          
          <p className="text-xs sm:text-base text-purple-100 max-w-xl mx-auto font-sans leading-relaxed">
            Get in touch with GNJ Hardware Services, Mumbai today to draft a resilient computer maintenance program or acquire SLA parameters.
          </p>

          <button
            id="btn-home-footer-cta"
            onClick={onOpenConsultation}
            className="mx-auto mt-2 flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-brand-purple shadow hover:bg-purple-50 transition-all text-sm select-none cursor-pointer"
          >
            Contact GNJ Hardware Services
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

    </div>
  );
}
