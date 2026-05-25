/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { X, Gift, CheckCircle2 } from 'lucide-react';

export default function OfferPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    companyName: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    // Check if user already saw or submitted the offer in this browser session
    const hasSeenOffer = localStorage.getItem('gnj_amc_offer_session');
    
    if (!hasSeenOffer) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        localStorage.setItem('gnj_amc_offer_session', 'triggered');
      }, 3000); // Trigger after 3 seconds

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone is required';
    } else if (!/^\+?[\d\s-]{10,14}$/.test(formData.phone.trim())) {
      tempErrors.phone = 'Invalid phone number';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      tempErrors.email = 'Invalid email address';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleClaim = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      console.log('Offer claimed:', formData);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer"
        onClick={handleClose}
      />

      {/* Popup Body */}
      <div id="offer-popup" className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl z-10 animate-scale-up border border-slate-100/50">
        
        {/* Top ribbon banner visual design */}
        <div className="bg-gradient-gnj px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/20 p-2 text-white animate-bounce">
              <Gift className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-pink-200">
                LIMITED PERIOD CORPORATE BONUS
              </span>
              <h3 className="text-lg font-display font-extrabold text-white leading-tight">
                Special Offer 🎉
              </h3>
            </div>
          </div>
          <button 
            id="btn-close-offer-popup"
            onClick={handleClose}
            className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Success State */}
        {isSuccess ? (
          <div className="p-8 text-center flex flex-col items-center">
            <div className="mb-4 rounded-full bg-emerald-50 p-3 text-emerald-500">
              <CheckCircle2 className="h-12 w-12" />
            </div>
            <h4 className="text-xl font-display font-bold text-slate-900">
              Offer Code Activated!
            </h4>
            <p className="mt-2 text-sm text-slate-600">
              Thank you! Our team will contact you shortly with your customized <strong>20% discount structure</strong> on GNJ Hardware AMC services.
            </p>
            <button
              id="btn-close-offer-success"
              onClick={handleClose}
              className="mt-6 w-full rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              Continue Browsing
            </button>
          </div>
        ) : (
          /* Form State */
          <form onSubmit={handleClaim} className="p-6 space-y-4">
            <div className="text-center mb-1">
              <span className="text-2xl font-display font-extrabold text-gradient-purple-pink">
                Get 20% OFF
              </span>
              <p className="text-xs font-semibold text-slate-700 mt-1">
                On customized Enterprise Hardware AMC Contracts
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Applicable for companies located in the Mumbai Metropolitan Region (MMR).
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <input
                  type="text"
                  placeholder="Your Full Name *"
                  required
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${
                    errors.name ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-brand-purple'
                  }`}
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Business Email Address *"
                  required
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${
                    errors.email ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-brand-purple'
                  }`}
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Phone Number (WhatsApp Preferred) *"
                  required
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${
                    errors.phone ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-brand-purple'
                  }`}
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Company Name"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                  value={formData.companyName}
                  onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                />
              </div>
            </div>

            <button
              id="btn-submit-amc-offer"
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-gnj py-2.5 text-center text-sm font-bold text-white shadow-lg shadow-brand-purple/15 hover:opacity-95 transition-all select-none cursor-pointer"
            >
              {isSubmitting ? 'Claiming Coupon...' : 'Claim My 20% Discount'}
            </button>

            <p className="text-[10px] text-center text-slate-400">
              No credit card required. We respects your inbox. Offer strictly restricted to corporate operations.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
