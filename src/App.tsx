/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Route, PageId } from './types';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import OfferPopup from './components/OfferPopup';
import WhatsAppButton from './components/WhatsAppButton';
import LeadModal from './components/LeadModal';

// Pages
import Home from './pages/Home';
import HardwareProducts from './pages/HardwareProducts';
import CyberSecurity from './pages/CyberSecurity';
import Maintenance from './pages/Maintenance';
import ProfessionalServices from './pages/ProfessionalServices';
import Logistics from './pages/Logistics';
import RentalLeasing from './pages/RentalLeasing';
import Blogs from './pages/Blogs';
import About from './pages/About';
import Contact from './pages/Contact';
import ServicePage from './pages/ServicePage';

function parseHash(hash: string): Route {
  const cleanHash = hash.replace(/^#\/?/, '');
  if (!cleanHash || cleanHash === 'home') {
    return { pageId: 'home' };
  }

  if (cleanHash.startsWith('maintenance/')) {
    const sub = cleanHash.substring('maintenance/'.length);
    return { pageId: 'service-detail', subPageId: sub };
  }

  if (cleanHash.startsWith('professional-services/')) {
    const sub = cleanHash.substring('professional-services/'.length);
    return { pageId: 'service-detail', subPageId: sub };
  }

  const validPages: PageId[] = [
    'hardware-products',
    'cyber-security',
    'maintenance',
    'professional-services',
    'logistics-as-a-service',
    'hardware-rental-leasing',
    'blogs',
    'about',
    'contact'
  ];

  if (validPages.includes(cleanHash as PageId)) {
    return { pageId: cleanHash as PageId };
  }

  return { pageId: 'home' };
}

function updateHash(route: Route) {
  if (route.pageId === 'home') {
    window.location.hash = '#/home';
  } else if (route.pageId === 'service-detail' && route.subPageId) {
    const isMaintenance = [
      'network-maintenance',
      'server-maintenance',
      'preventive-maintenance',
      'hardware-maintenance',
      'amc-services'
    ].includes(route.subPageId);

    if (isMaintenance) {
      window.location.hash = `#/maintenance/${route.subPageId}`;
    } else {
      window.location.hash = `#/professional-services/${route.subPageId}`;
    }
  } else {
    window.location.hash = `#/${route.pageId}`;
  }
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<Route>({ pageId: 'home' });
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationService, setConsultationService] = useState('');

  // Settle Routing state with browser hashes on load & change
  useEffect(() => {
    const initRoute = parseHash(window.location.hash);
    setCurrentRoute(initRoute);

    const handleHashChange = () => {
      const updated = parseHash(window.location.hash);
      setCurrentRoute(updated);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (route: Route) => {
    setCurrentRoute(route);
    updateHash(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConsultation = (serviceName: string = '') => {
    setConsultationService(serviceName);
    setIsConsultationOpen(true);
  };

  const renderActivePage = () => {
    switch (currentRoute.pageId) {
      case 'home':
        return (
          <Home 
            onNavigate={handleNavigate} 
            onOpenConsultation={handleOpenConsultation} 
          />
        );
      case 'hardware-products':
        return (
          <HardwareProducts 
            onOpenConsultationWithService={handleOpenConsultation} 
          />
        );
      case 'cyber-security':
        return (
          <CyberSecurity 
            onOpenConsultationWithService={handleOpenConsultation} 
          />
        );
      case 'maintenance':
        return (
          <Maintenance 
            onNavigate={handleNavigate} 
            onOpenConsultationWithService={handleOpenConsultation} 
          />
        );
      case 'professional-services':
        return (
          <ProfessionalServices 
            onNavigate={handleNavigate} 
            onOpenConsultationWithService={handleOpenConsultation} 
          />
        );
      case 'logistics-as-a-service':
        return (
          <Logistics 
            onOpenConsultationWithService={handleOpenConsultation} 
          />
        );
      case 'hardware-rental-leasing':
        return (
          <RentalLeasing 
            onOpenConsultationWithService={handleOpenConsultation} 
          />
        );
      case 'blogs':
        return <Blogs />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact initialService={consultationService} />;
      case 'service-detail':
        return (
          <ServicePage 
            subPageId={currentRoute.subPageId || ''} 
            onBack={() => {
              // Intelligently route back to respective overview page
              const isMaintenance = [
                'network-maintenance',
                'server-maintenance',
                'preventive-maintenance',
                'hardware-maintenance',
                'amc-services'
              ].includes(currentRoute.subPageId || '');
              
              handleNavigate({ pageId: isMaintenance ? 'maintenance' : 'professional-services' });
            }} 
            onOpenConsultationWithService={handleOpenConsultation} 
          />
        );
      default:
        return (
          <Home 
            onNavigate={handleNavigate} 
            onOpenConsultation={handleOpenConsultation} 
          />
        );
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-slate-50 selection:bg-brand-purple/20 selection:text-brand-purple overflow-x-hidden">
      
      {/* Dynamic Header */}
      <Header 
        currentRoute={currentRoute} 
        onNavigate={handleNavigate} 
        onOpenConsultation={() => handleOpenConsultation('General IT Consultation')} 
      />

      {/* Primary Content View with smooth offset margin for sticky header */}
      <main id="primary-view-container" className="flex-grow pt-16">
        {renderActivePage()}
      </main>

      {/* Dynamic Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Elements & Lead Conversion Capture */}
      <WhatsAppButton />
      <OfferPopup />
      
      {/* Consultation Request Form MODAL */}
      <LeadModal 
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        defaultService={consultationService}
        sourceText="Request Consultation Callback"
      />

    </div>
  );
}
