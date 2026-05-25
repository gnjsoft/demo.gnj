/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HARDWARE_PRODUCTS } from '../data';
import { Cpu, HardDrive, Network, ShieldCheck, Printer, CheckCircle2, ShoppingBag } from 'lucide-react';

interface HardwareProductsProps {
  onOpenConsultationWithService: (serviceName: string) => void;
}

export default function HardwareProducts({ onOpenConsultationWithService }: HardwareProductsProps) {
  const [selectedTab, setSelectedTab] = useState<string>('All');

  const categories = ['All', 'Servers', 'Storage Devices', 'Networking Devices', 'Firewalls', 'Laptops', 'Desktops', 'Printers', 'Refurbished Hardware'];

  const filteredProducts = selectedTab === 'All' 
    ? HARDWARE_PRODUCTS 
    : HARDWARE_PRODUCTS.filter(p => p.category === selectedTab);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Servers': return Cpu;
      case 'Storage Devices': return HardDrive;
      case 'Networking Devices': return Network;
      case 'Firewalls': return ShieldCheck;
      case 'Printers': return Printer;
      default: return Cpu;
    }
  };

  return (
    <div className="space-y-16 py-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-purple bg-purple-50 px-3.5 py-1.5 rounded-full">
          HARDWARE PROCUREMENT CATALOG
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-none">
          Enterprise Sourcing & Sparing Systems
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 font-sans leading-relaxed">
          Acquire scalable computational server rigs, reliable hybrid SAN database arrays, and core switches backed by standard replacement guarantees directly in Mumbai.
        </p>
        <div className="h-1.5 w-16 bg-gradient-gnj mx-auto rounded-full mt-4" />
      </div>

      {/* Categories Horizontal Tabs */}
      <div className="overflow-x-auto pb-4 pt-2 -mx-4 px-4 scrollbar-thin">
        <div className="flex sm:flex-wrap items-center justify-start sm:justify-center gap-2 min-w-max sm:min-w-0">
          {categories.map(cat => (
            <button
              id={`tab-procurement-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              key={cat}
              onClick={() => setSelectedTab(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer select-none ${
                selectedTab === cat
                  ? 'bg-gradient-gnj text-white shadow shadow-brand-purple/20'
                  : 'bg-white text-slate-600 border border-slate-100 hover:border-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredProducts.map(product => {
          const IconComp = getCategoryIcon(product.category);
          
          return (
            <div 
              id={`product-card-${product.id}`}
              key={product.id} 
              className="group bg-white rounded-3xl border border-slate-100/80 shadow-sm hover:shadow-xl transition-all p-6 sm:p-8 flex flex-col justify-between"
            >
              <div className="space-y-6">
                
                {/* Header Row */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-purple-50 p-2.5 text-brand-purple">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-brand-pink block">
                        {product.category}
                      </span>
                      <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 leading-snug group-hover:text-brand-purple transition-colors">
                        {product.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm font-sans text-slate-500 leading-relaxed">
                  {product.description}
                </p>

                {/* Specs list block (Grid style) */}
                <div className="bg-slate-50/75 rounded-2xl p-5 border border-slate-100/50 space-y-3">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase block">
                    HARDWARE SPECIFICATIONS:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                    {product.specs.map((spec, i) => (
                      <div key={i} className="flex items-start gap-1.5 leading-snug">
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand-purple shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features block */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase block">
                    GNJ ASSURANCE HIGHLIGHTS:
                  </span>
                  <div className="flex flex-col gap-2">
                    {product.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-pink shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action and Pricing prompt */}
              <div className="pt-6 mt-8 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-xs font-semibold text-slate-400 font-sans block">SLA MAINTENANCE COMPATIBLE</span>
                  <span className="text-xs font-mono font-bold text-brand-purple">Immediate Stock Available (Mumbai BKC)</span>
                </div>
                
                <button
                  id={`btn-quote-${product.id}`}
                  onClick={() => onOpenConsultationWithService(`Procure: ${product.title}`)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 transition-colors cursor-pointer select-none"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Request Hardware Quote
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Sparing / Refurbished guarantee disclaimer */}
      <section id="sourcing-disclaimer" className="bg-gradient-gnj rounded-[1.8rem] p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-white/5 blur-xl" />
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
            Custom Hardware Sparing & Buffer Caching Programs
          </h2>
          <p className="text-xs sm:text-sm text-purple-100 leading-relaxed font-sans">
            Need GNJ to cache dedicated standby spare processors, hard drives, or entire backup switches exclusively for your AMC locations? 
            We offer specialized <strong>Off-site Sparing Vaults</strong> in BKC to guarantee immediate same-day delivery during downtime emergencies.
          </p>
          <button
            id="btn-procure-consultation"
            onClick={() => onOpenConsultationWithService('Custom Sparing Program Sourcing')}
            className="rounded-xl bg-white text-brand-purple font-bold text-xs uppercase tracking-wider px-6 py-3 hover:bg-purple-50 transition-colors select-none cursor-pointer inline-flex items-center"
          >
            Consult with a Procurement Expert
          </button>
        </div>
      </section>

    </div>
  );
}
