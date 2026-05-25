/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Award, Phone } from 'lucide-react';
import { PageId, Route } from '../types';

interface HeaderProps {
  currentRoute: Route;
  onNavigate: (route: Route) => void;
  onOpenConsultation: () => void;
}

export default function Header({ currentRoute, onNavigate, onOpenConsultation }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<'maintenance' | 'professional' | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor screen scroll to add crisp borders or shadows
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changePage = (pageId: PageId, subPageId?: string) => {
    onNavigate({ pageId, subPageId });
    setIsMobileMenuOpen(false);
    setActiveMobileDropdown(null);
  };

  const isLinkActive = (pageId: PageId, subPageId?: string) => {
    if (currentRoute.pageId !== pageId) return false;
    if (subPageId && currentRoute.subPageId !== subPageId) return false;
    return true;
  };

  const maintenanceSubmenu = [
    { title: 'Network Maintenance', id: 'network-maintenance' },
    { title: 'Server Maintenance', id: 'server-maintenance' },
    { title: 'Corrective & Preventive Maintenance (PM)', id: 'preventive-maintenance' },
    { title: 'Hardware Maintenance', id: 'hardware-maintenance' },
    { title: 'AMC Services', id: 'amc-services' }
  ];

  const professionalSubmenu = [
    { title: 'IT, Network & Data Center Deployment', id: 'data-center-deployment' },
    { title: 'Server Setup & Configuration', id: 'server-setup' },
    { title: 'Network Setup & Troubleshooting', id: 'network-setup' },
    { title: 'Hardware Installation', id: 'hardware-installation' },
    { title: 'On-site Technical Support', id: 'onsite-support' },
    { title: 'IT Staff Augmentation', id: 'it-staff-augmentation' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 md:px-8 pt-4 transition-all duration-300">
      <div 
        id="navbar-container"
        className={`mx-auto max-w-7xl rounded-2xl bg-white/95 backdrop-blur-md px-4 py-3 border border-slate-100/80 shadow-md ${
          isScrolled ? 'shadow-lg bg-white border-slate-200/50' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => changePage('home')}
          >
            <img 
              id="gnj-logo-header"
              src="https://gnjsoft.com/images/logo.png" 
              alt="GNJ Logo" 
              className="h-10 w-auto object-contain transition-transform hover:rotate-3"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Fallback icon visual inline if image doesn't load
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="flex flex-col">
              <span className="text-md sm:text-lg font-display font-extrabold tracking-tight bg-gradient-gnj bg-clip-text text-transparent">
                GNJ Hardware Services
              </span>
              <span className="text-[10px] font-mono leading-none font-semibold tracking-widest text-slate-400">
                A DIVISION OF GNJ WORLDWIDE
              </span>
            </div>
          </div>

          {/* DESKTOP MAIN NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-1.5 xxl:gap-3">
            <button
              id="nav-link-home"
              onClick={() => changePage('home')}
              className={`px-2 py-1.5 text-xs xl:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                isLinkActive('home') 
                  ? 'text-brand-purple bg-purple-50/50' 
                  : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            <button
              id="nav-link-products"
              onClick={() => changePage('hardware-products')}
              className={`px-2 py-1.5 text-xs xl:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                isLinkActive('hardware-products') 
                  ? 'text-brand-purple bg-purple-50/50' 
                  : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
              }`}
            >
              Hardware Products
            </button>

            <button
              id="nav-link-security"
              onClick={() => changePage('cyber-security')}
              className={`px-2 py-1.5 text-xs xl:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                isLinkActive('cyber-security') 
                  ? 'text-brand-purple bg-purple-50/50' 
                  : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
              }`}
            >
              Cyber Security
            </button>

            {/* MAINTENANCE DROPDOWN (HOVER ON DESKTOP) */}
            <div className="relative group/main">
              <button
                id="nav-link-maintenance"
                onClick={() => changePage('maintenance')}
                className={`flex items-center gap-1 px-2.5 py-1.5 text-xs xl:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  currentRoute.pageId === 'maintenance' || (currentRoute.pageId === 'service-detail' && currentRoute.subPageId && maintenanceSubmenu.some(s => s.id === currentRoute.subPageId))
                    ? 'text-brand-purple bg-purple-50/50' 
                    : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
                }`}
              >
                Maintenance
                <ChevronDown className="h-3 w-3 text-slate-400 group-hover/main:text-brand-purple group-hover/main:rotate-180 transition-all duration-300" />
              </button>

              {/* Submenu container */}
              <div 
                id="maintenance-dropdown-menu"
                className="absolute top-full left-0 mt-1.5 w-72 rounded-xl bg-white border border-slate-100 shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover/main:opacity-100 group-hover/main:translate-y-0 group-hover/main:pointer-events-auto transition-all duration-300 z-50 p-2 space-y-0.5"
              >
                {maintenanceSubmenu.map((sub, idx) => (
                  <div key={sub.id}>
                    {idx > 0 && <div className="h-[1px] bg-slate-100/80 my-0.5" />}
                    <button
                      id={`dropdown-maintenance-${sub.id}`}
                      onClick={() => changePage('service-detail', sub.id)}
                      className={`w-full text-left px-3 py-2 text-xs xl:text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                        currentRoute.pageId === 'service-detail' && currentRoute.subPageId === sub.id
                          ? 'text-brand-purple bg-purple-50/80'
                          : 'text-slate-600 hover:text-brand-purple hover:bg-purple-50/50'
                      }`}
                    >
                      {sub.title}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* PROFESSIONAL SERVICES DROPDOWN (HOVER ON DESKTOP) */}
            <div className="relative group/prof">
              <button
                id="nav-link-professional-services"
                onClick={() => changePage('professional-services')}
                className={`flex items-center gap-1 px-2.5 py-1.5 text-xs xl:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  currentRoute.pageId === 'professional-services' || (currentRoute.pageId === 'service-detail' && currentRoute.subPageId && professionalSubmenu.some(s => s.id === currentRoute.subPageId))
                    ? 'text-brand-purple bg-purple-50/50' 
                    : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
                }`}
              >
                Professional Services
                <ChevronDown className="h-3 w-3 text-slate-400 group-hover/prof:text-brand-purple group-hover/prof:rotate-180 transition-all duration-300" />
              </button>

              {/* Submenu container */}
              <div 
                id="professional-dropdown-menu"
                className="absolute top-full left-0 mt-1.5 w-80 rounded-xl bg-white border border-slate-100 shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover/prof:opacity-100 group-hover/prof:translate-y-0 group-hover/prof:pointer-events-auto transition-all duration-300 z-50 p-2 space-y-0.5"
              >
                {professionalSubmenu.map((sub, idx) => (
                  <div key={sub.id}>
                    {idx > 0 && <div className="h-[1px] bg-slate-100/80 my-0.5" />}
                    <button
                      id={`dropdown-professional-${sub.id}`}
                      onClick={() => changePage('service-detail', sub.id)}
                      className={`w-full text-left px-3 py-2 text-xs xl:text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                        currentRoute.pageId === 'service-detail' && currentRoute.subPageId === sub.id
                          ? 'text-brand-purple bg-purple-50/80'
                          : 'text-slate-600 hover:text-brand-purple hover:bg-purple-50/50'
                      }`}
                    >
                      {sub.title}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              id="nav-link-logistics"
              onClick={() => changePage('logistics-as-a-service')}
              className={`px-2 py-1.5 text-xs xl:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                isLinkActive('logistics-as-a-service') 
                  ? 'text-brand-purple bg-purple-50/50' 
                  : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
              }`}
            >
              Logistics As A Service
            </button>

            <button
              id="nav-link-rental"
              onClick={() => changePage('hardware-rental-leasing')}
              className={`px-2 py-1.5 text-xs xl:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                isLinkActive('hardware-rental-leasing') 
                  ? 'text-brand-purple bg-purple-50/50' 
                  : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
              }`}
            >
              Rental & Leasing
            </button>

            <button
              id="nav-link-blogs"
              onClick={() => changePage('blogs')}
              className={`px-2 py-1.5 text-xs xl:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                isLinkActive('blogs') 
                  ? 'text-brand-purple bg-purple-50/50' 
                  : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
              }`}
            >
              Blogs
            </button>

            <button
              id="nav-link-about"
              onClick={() => changePage('about')}
              className={`px-2 py-1.5 text-xs xl:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                isLinkActive('about') 
                  ? 'text-brand-purple bg-purple-50/50' 
                  : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
              }`}
            >
              About Us
            </button>

            <button
              id="nav-link-contact"
              onClick={() => changePage('contact')}
              className={`px-2 py-1.5 text-xs xl:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                isLinkActive('contact') 
                  ? 'text-brand-purple bg-purple-50/50' 
                  : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* RIGHT ACTION BUTTON */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              id="header-contact-button"
              onClick={onOpenConsultation}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-gnj px-4 py-2 text-xs xl:text-sm font-bold text-white shadow-md shadow-brand-purple/20 hover:opacity-95 transition-all cursor-pointer select-none whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5" />
              Contact Now
            </button>
          </div>

          {/* MOBILE HAMBURGER BUTTON */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="header-mobile-contact-consultation"
              onClick={onOpenConsultation}
              className="rounded-xl bg-purple-50 p-2 text-brand-purple hover:bg-purple-100 transition-colors"
              title="Get Consultation"
            >
              <Phone className="h-4 w-4" />
            </button>
            <button
              id="hamburger-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-xl p-2 text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE EXPANDABLE OVERLAY */}
      {isMobileMenuOpen && (
        <div id="mobile-navigation-drawer" className="lg:hidden absolute top-auto left-4 right-4 mt-2 rounded-2xl bg-white border border-slate-100 shadow-2xl p-4 overflow-y-auto max-h-[80vh] flex flex-col gap-2 z-50 animate-slide-down">
          
          <button
            id="mobile-nav-home"
            onClick={() => changePage('home')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold ${
              currentRoute.pageId === 'home' ? 'text-brand-purple bg-purple-50' : 'text-slate-700'
            }`}
          >
            Home
          </button>

          <button
            id="mobile-nav-products"
            onClick={() => changePage('hardware-products')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold ${
              currentRoute.pageId === 'hardware-products' ? 'text-brand-purple bg-purple-50' : 'text-slate-700'
            }`}
          >
            Hardware Products
          </button>

          <button
            id="mobile-nav-security"
            onClick={() => changePage('cyber-security')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold ${
              currentRoute.pageId === 'cyber-security' ? 'text-brand-purple bg-purple-50' : 'text-slate-700'
            }`}
          >
            Cyber Security
          </button>

          {/* MAINTENANCE WITH ACCORDION */}
          <div>
            <button
              id="mobile-accordion-maintenance"
              onClick={() => setActiveMobileDropdown(activeMobileDropdown === 'maintenance' ? null : 'maintenance')}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                currentRoute.pageId === 'maintenance' || (currentRoute.pageId === 'service-detail' && currentRoute.subPageId && maintenanceSubmenu.some(s => s.id === currentRoute.subPageId))
                  ? 'text-brand-purple bg-purple-50' 
                  : 'text-slate-700'
              }`}
            >
              <span>Maintenance Services</span>
              <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${activeMobileDropdown === 'maintenance' ? 'rotate-180 text-brand-purple' : ''}`} />
            </button>

            {activeMobileDropdown === 'maintenance' && (
              <div id="mobile-sub-maintenance" className="mt-1 ml-4 border-l-2 border-slate-100 pl-3 py-1 space-y-1 bg-slate-50/50 rounded-r-xl">
                <button
                  id="mobile-nav-maintenance-all"
                  onClick={() => changePage('maintenance')}
                  className="w-full text-left px-3 py-2 text-xs font-bold text-slate-500 hover:text-brand-purple transition-colors"
                >
                  Overview & All Contracts
                </button>
                {maintenanceSubmenu.map(sub => (
                  <button
                    id={`mobile-nav-maintenance-${sub.id}`}
                    key={sub.id}
                    onClick={() => changePage('service-detail', sub.id)}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                      currentRoute.pageId === 'service-detail' && currentRoute.subPageId === sub.id
                        ? 'text-brand-purple font-semibold bg-purple-50'
                        : 'text-slate-600 hover:text-brand-purple'
                    }`}
                  >
                    {sub.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PROFESSIONAL WITH ACCORDION */}
          <div>
            <button
              id="mobile-accordion-professional"
              onClick={() => setActiveMobileDropdown(activeMobileDropdown === 'professional' ? null : 'professional')}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                currentRoute.pageId === 'professional-services' || (currentRoute.pageId === 'service-detail' && currentRoute.subPageId && professionalSubmenu.some(s => s.id === currentRoute.subPageId))
                  ? 'text-brand-purple bg-purple-50' 
                  : 'text-slate-700'
              }`}
            >
              <span>Professional Services</span>
              <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${activeMobileDropdown === 'professional' ? 'rotate-180 text-brand-purple' : ''}`} />
            </button>

            {activeMobileDropdown === 'professional' && (
              <div id="mobile-sub-professional" className="mt-1 ml-4 border-l-2 border-slate-100 pl-3 py-1 space-y-1 bg-slate-50/50 rounded-r-xl">
                <button
                  id="mobile-nav-prof-all"
                  onClick={() => changePage('professional-services')}
                  className="w-full text-left px-3 py-2 text-xs font-bold text-slate-500 hover:text-brand-purple transition-colors"
                >
                  Overview & Deployments
                </button>
                {professionalSubmenu.map(sub => (
                  <button
                    id={`mobile-nav-professional-${sub.id}`}
                    key={sub.id}
                    onClick={() => changePage('service-detail', sub.id)}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                      currentRoute.pageId === 'service-detail' && currentRoute.subPageId === sub.id
                        ? 'text-brand-purple font-semibold bg-purple-50'
                        : 'text-slate-600 hover:text-brand-purple'
                    }`}
                  >
                    {sub.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            id="mobile-nav-logistics"
            onClick={() => changePage('logistics-as-a-service')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold ${
              currentRoute.pageId === 'logistics-as-a-service' ? 'text-brand-purple bg-purple-50' : 'text-slate-700'
            }`}
          >
            Logistics As A Service
          </button>

          <button
            id="mobile-nav-rental"
            onClick={() => changePage('hardware-rental-leasing')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold ${
              currentRoute.pageId === 'hardware-rental-leasing' ? 'text-brand-purple bg-purple-50' : 'text-slate-700'
            }`}
          >
            Rental & Leasing
          </button>

          <button
            id="mobile-nav-blogs"
            onClick={() => changePage('blogs')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold ${
              currentRoute.pageId === 'blogs' ? 'text-brand-purple bg-purple-50' : 'text-slate-700'
            }`}
          >
            Blogs
          </button>

          <button
            id="mobile-nav-about"
            onClick={() => changePage('about')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold ${
              currentRoute.pageId === 'about' ? 'text-brand-purple bg-purple-50' : 'text-slate-700'
            }`}
          >
            About Us
          </button>

          <button
            id="mobile-nav-contact"
            onClick={() => changePage('contact')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold ${
              currentRoute.pageId === 'contact' ? 'text-brand-purple bg-purple-50' : 'text-slate-700'
            }`}
          >
            Contact Us
          </button>

          <div className="h-[1px] bg-slate-100 my-2" />
          
          <button
            id="mobile-nav-direct-consultation-btn"
            onClick={onOpenConsultation}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-gnj py-2.5 text-center text-sm font-bold text-white shadow"
          >
            <Phone className="h-4 w-4" />
            Request Consultation
          </button>

        </div>
      )}
    </header>
  );
}
