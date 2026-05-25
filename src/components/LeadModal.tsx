/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { LeadSubmission } from '../types';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  sourceText?: string;
}

export default function LeadModal({ isOpen, onClose, defaultService = '', sourceText = 'Get Free Consultation' }: LeadModalProps) {
  const [formData, setFormData] = useState<LeadSubmission>({
    name: '',
    phone: '',
    email: '',
    companyName: '',
    serviceRequirement: defaultService || 'General Inquiry',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  React.useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        serviceRequirement: defaultService || prev.serviceRequirement || 'General Inquiry'
      }));
      setIsSuccess(false);
      setErrors({});
    }
  }, [isOpen, defaultService]);

  if (!isOpen) return null;

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'FullName is required';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,14}$/.test(formData.phone.trim())) {
      tempErrors.phone = 'Enter a valid 10-12 digit phone number';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      tempErrors.email = 'Enter a valid email address';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Persist to local log to simulate storage
      console.log('Lead submitted successfully:', formData);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-300 animate-scale-up z-10">
        {/* Border Accent Gradient */}
        <div className="h-1.5 w-full bg-gradient-gnj" />
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-brand-purple">
              {sourceText}
            </span>
            <h3 className="text-xl font-display font-semibold text-slate-900 mt-1">
              Connect With Our IT Experts
            </h3>
          </div>
          <button 
            id="btn-close-lead-modal"
            onClick={onClose} 
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Success State */}
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
            <div className="mb-4 rounded-full bg-emerald-50 p-3 text-emerald-500">
              <CheckCircle2 className="h-12 w-12" />
            </div>
            <h4 className="text-2xl font-display font-bold text-slate-900">
              Inquiry Shared!
            </h4>
            <p className="mt-2 text-sm text-slate-600 max-w-sm">
              Thank you for contacting GNJ Hardware Services, Mumbai. Our senior architect will review your requirement and call you back within <strong>4 hours</strong>.
            </p>
            <button
              id="btn-modal-success-close"
              onClick={onClose}
              className="mt-6 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-color"
            >
              Close Window
            </button>
          </div>
        ) : (
          /* Form State */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-1.5">
                Full Name <span className="text-brand-pink">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Anand Iyer"
                required
                className={`w-full rounded-xl border px-3.5 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${errors.name ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-brand-purple'}`}
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
              {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-1.5">
                  Business Email <span className="text-brand-pink">*</span>
                </label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  required
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${errors.email ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-brand-purple'}`}
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-1.5">
                  Phone Number <span className="text-brand-pink">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  required
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/20 ${errors.phone ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-brand-purple'}`}
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-1.5">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. GnJ Worldwide Mumbai"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                  value={formData.companyName}
                  onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-1.5">
                  Service Requirement
                </label>
                <select
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                  value={formData.serviceRequirement}
                  onChange={e => setFormData({ ...formData, serviceRequirement: e.target.value })}
                >
                  <option value="General Inquiry">General IT Inquiry</option>
                  <option value="Hardware AMC Contract">Annual Maintenance Contract (AMC)</option>
                  <option value="Server Setup">Server Configuration & Setup</option>
                  <option value="Network Maintenance">Network Repair Support</option>
                  <option value="Logistics As A Service">IT Relocation Logistics</option>
                  <option value="Hardware Rental / Leasing">Workstation & Server Rental</option>
                  <option value="Cyber Security Audit">Security Auditing & Firewalls</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold tracking-wider text-slate-600 uppercase mb-1.5">
                Outline Message / Hardware Scope
              </label>
              <textarea
                rows={3}
                placeholder="Please describe your hardware model numbers, server count, or approximate staff count..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <button
              id="btn-lead-submit"
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-gnj py-2.5 text-center text-sm font-semibold text-white shadow-md shadow-brand-purple/15 hover:opacity-95 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Processing Sourcing Request...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Request Free Expert Consultation
                </>
              )}
            </button>
            <p className="text-[10px] text-center text-slate-400">
              We value security. Your information is managed in absolute confidence and never shared externally.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
