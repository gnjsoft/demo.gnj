/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Github } from 'lucide-react';
import { PageId, Route } from '../types';

interface FooterProps {
  onNavigate: (route: Route) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const changePage = (pageId: PageId, subPageId?: string) => {
    onNavigate({ pageId, subPageId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = 2026;

  return (
    <footer id="global-corporate-footer" className="bg-slate-900 text-slate-400 mt-20 border-t border-slate-800">
      
      {/* Upper Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          
          {/* Column 1: GNJ Bio & Branding */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 select-none cursor-pointer" onClick={() => changePage('home')}>
              <img 
                src="https://gnjsoft.com/images/logo.png" 
                alt="GNJ Logo" 
                className="h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="text-md font-display font-extrabold tracking-tight text-white">
                  GNJ Hardware Services
                </span>
                <span className="text-[10px] font-mono leading-none font-bold tracking-widest text-slate-500">
                  GNJ WORLDWIDE MEMBER
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Mumbai’s chosen partner for enterprise-grade server maintenance, AMC services, structured network configurations, and rapid IT infrastructure setups.
            </p>
            <div className="flex items-center gap-3.5 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="rounded-lg bg-slate-800 p-2 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="rounded-lg bg-slate-800 p-2 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="rounded-lg bg-slate-800 p-2 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="rounded-lg bg-slate-800 p-2 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Corporate Navigation */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider uppercase text-white font-display">
              Corporate Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => changePage('home')} className="hover:text-white transition-colors text-left font-medium">
                  Welcome Home
                </button>
              </li>
              <li>
                <button onClick={() => changePage('hardware-products')} className="hover:text-white transition-colors text-left font-medium">
                  Hardware Sourcing Catalog
                </button>
              </li>
              <li>
                <button onClick={() => changePage('cyber-security')} className="hover:text-white transition-colors text-left font-medium">
                  Security Gateway & Audit
                </button>
              </li>
              <li>
                <button onClick={() => changePage('logistics-as-a-service')} className="hover:text-white transition-colors text-left font-medium">
                  Logistics As A Service (LAAS)
                </button>
              </li>
              <li>
                <button onClick={() => changePage('hardware-rental-leasing')} className="hover:text-white transition-colors text-left font-medium">
                  Device Rental & Leasing
                </button>
              </li>
              <li>
                <button onClick={() => changePage('blogs')} className="hover:text-white transition-colors text-left font-medium">
                  Industry Technology Blogs
                </button>
              </li>
              <li>
                <button onClick={() => changePage('about')} className="hover:text-white transition-colors text-left font-medium">
                  Who We Are (About Us)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Specialized Support Sub-Pages */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider uppercase text-white font-display">
              Elite SLA Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => changePage('service-detail', 'amc-services')} className="hover:text-white transition-colors text-left text-xs text-slate-400 py-0.5">
                  • Annual Maintenance Contracts (AMC)
                </button>
              </li>
              <li>
                <button onClick={() => changePage('service-detail', 'server-maintenance')} className="hover:text-white transition-colors text-left text-xs text-slate-400 py-0.5">
                  • Server Hardware Health Care
                </button>
              </li>
              <li>
                <button onClick={() => changePage('service-detail', 'network-maintenance')} className="hover:text-white transition-colors text-left text-xs text-slate-400 py-0.5">
                  • Managed Router & Switch Upkeep
                </button>
              </li>
              <li>
                <button onClick={() => changePage('service-detail', 'preventive-maintenance')} className="hover:text-white transition-colors text-left text-xs text-slate-400 py-0.5">
                  • Preventive Dust & Thermal Cleansing
                </button>
              </li>
              <li>
                <button onClick={() => changePage('service-detail', 'data-center-deployment')} className="hover:text-white transition-colors text-left text-xs text-slate-400 py-0.5">
                  • Server Room Cable Deployments
                </button>
              </li>
              <li>
                <button onClick={() => changePage('service-detail', 'it-staff-augmentation')} className="hover:text-white transition-colors text-left text-xs text-slate-400 py-0.5">
                  • Temporary IT Tech Staffing
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Location & Direct Contact Channels */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider uppercase text-white font-display">
              Mumbai Headquarters
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-brand-pink shrink-0" />
                <span className="leading-snug">
                  GNJ Service House, Bandra Kurla Complex (BKC), Mumbai, Maharashtra 400051, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brand-purple shrink-0" />
                <a href="tel:+912287654321" className="hover:text-white transition-colors">
                  +91 (22) 8765 4321
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-pink shrink-0" />
                <a href="mailto:support@gnjsoft.com" className="hover:text-white transition-colors">
                  support@gnjsoft.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator */}
        <div className="h-[1px] bg-slate-800 my-12" />

        {/* Footer Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} GNJ Hardware Services. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="select-none">Parent Brand: <strong className="text-slate-400 font-semibold text-xs">GnJ Worldwide</strong></span>
            <a href="#/about" onClick={(e) => { e.preventDefault(); changePage('about'); }} className="hover:text-slate-400 transition-colors">Privacy Charter</a>
            <a href="#/contact" onClick={(e) => { e.preventDefault(); changePage('contact'); }} className="hover:text-slate-400 transition-colors">SLA Guidelines</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
