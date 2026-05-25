/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Send, MapPin, Phone, Mail, CheckCircle2, Building, Clock, Map } from 'lucide-react';
import { LeadSubmission } from '../types';

interface ContactProps {
  initialService?: string;
}

export default function Contact({ initialService = 'General Inquiry' }: ContactProps) {
  const [formData, setFormData] = useState<LeadSubmission>({
    name: '',
    phone: '',
    email: '',
    companyName: '',
    serviceRequirement: initialService || 'General Inquiry',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,14}$/.test(formData.phone.trim())) {
      tempErrors.phone = 'Please provide a valid 10-12 digit phone';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      tempErrors.email = 'Please provide a valid business email';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      console.log('Contact form inquiry compiled:', formData);
    }, 1200);
  };

  return (
    <div className="space-y-16 py-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-purple bg-purple-50 px-3.5 py-1.5 rounded-full">
          CENTRALIZED HELP DESK
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-none">
          Contact GNJ Hardware Services
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 font-sans leading-relaxed">
          Ready to establish a binding maintenance SLA, request a hardware procurement quote, or plan a data center relocation? Drop us a line.
        </p>
        <div className="h-1.5 w-16 bg-gradient-gnj mx-auto rounded-full mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Contact info column */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 tracking-tight leading-snug">
              Bandra Kurla Complex (BKC) Headquarters
            </h2>
            <p className="text-sm text-slate-500 font-sans leading-relaxed">
              Our central sparing warehouse and logistics dispatch center are based locally in the BKC corporate hub, providing rapid 4-hour response access to all of Mumbai MMR.
            </p>
          </div>

          {/* Details list */}
          <div className="space-y-6">
            
            <div id="contact-info-mumbai" className="flex gap-4">
              <div className="rounded-2xl bg-purple-50 p-3 text-brand-purple h-12 w-12 flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase text-slate-400 block tracking-wider">
                  OFFICE LOCATION
                </span>
                <p className="text-sm font-semibold text-slate-800 leading-snug">
                  GNJ Service House, BKC Sector-3, Mumbai, Maharashtra 400051, India
                </p>
              </div>
            </div>

            <div id="contact-info-phone" className="flex gap-4">
              <div className="rounded-2xl bg-pink-50 p-3 text-brand-pink h-12 w-12 flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase text-slate-400 block tracking-wider">
                  SUPPORT PHONE
                </span>
                <p className="text-sm font-semibold text-slate-800">
                  +91 (22) 8765 4321
                </p>
                <p className="text-[10px] text-slate-400">Emergency SLA on-calls are dispatched 24/7/365</p>
              </div>
            </div>

            <div id="contact-info-email" className="flex gap-4">
              <div className="rounded-2xl bg-purple-50 p-3 text-brand-purple h-12 w-12 flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase text-slate-400 block tracking-wider">
                  CORPORATE EMAIL
                </span>
                <p className="text-sm font-semibold text-slate-800">
                  support@gnjsoft.com
                </p>
                <p className="text-[10px] text-slate-400">Response guaranteed in 4 business hours</p>
              </div>
            </div>

            <div id="contact-info-hours" className="flex gap-4">
              <div className="rounded-2xl bg-pink-50 p-3 text-brand-pink h-12 w-12 flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase text-slate-400 block tracking-wider">
                  BUSINESS HOURS
                </span>
                <p className="text-sm font-semibold text-slate-800">
                  Monday to Saturday — 9:00 AM to 6:00 PM
                </p>
              </div>
            </div>

          </div>

          {/* Interactive Custom Styled Map Placeholder as requested */}
          <div id="contact-map-placeholder" className="relative h-60 rounded-3xl bg-slate-900 overflow-hidden border border-slate-800 flex flex-col justify-end p-6 text-white text-center">
            {/* Ambient visual background map drawing */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:16px_16px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-purple/25 text-9xl">
              <Map className="h-40 w-40 mx-auto" strokeWidth={0.5} />
            </div>
            
            <div className="relative z-10 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple bg-opacity-90 px-3 py-1 font-semibold text-xs text-white">
                <MapPin className="h-3.5 w-3.5 animate-bounce" />
                <span>BKC Sector-3, Mumbai</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed max-w-sm mx-auto font-sans">
                Our operations team is strategically hosted right inside BKC to guarantee immediate access to both Central and Western transport corridors.
              </p>
            </div>
          </div>

        </div>

        {/* Lead Capture Form Column */}
        <div id="contact-form-container" className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 p-6 sm:p-10 shadow-sm">
          
          <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 tracking-tight block mb-1">
            Request GNJ Service Sizing
          </h2>
          <p className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-8">
            Complete the form fields below to connect with an engineering dispatcher
          </p>

          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-16 text-center animate-scale-up">
              <div className="mb-4 rounded-full bg-emerald-50 p-4 text-emerald-500">
                <CheckCircle2 className="h-12 w-12" />
              </div>
              <h3 className="text-2xl font-display font-black text-slate-900 leading-tight">
                Inquiry Logged Successfully!
              </h3>
              <p className="mt-3 text-sm text-slate-500 max-w-md font-sans leading-relaxed">
                Thank you, <strong>{formData.name}</strong>. GNJ Hardware Services, Mumbai has registered your requirement for <strong>{formData.serviceRequirement}</strong>. A technical architect will call you back shortly.
              </p>
              
              <button
                id="btn-contact-form-success-reset"
                onClick={() => {
                  setIsSuccess(false);
                  setFormData({
                    name: '',
                    phone: '',
                    email: '',
                    companyName: '',
                    serviceRequirement: 'General Inquiry',
                    message: ''
                  });
                }}
                className="mt-8 rounded-xl bg-slate-950 px-6 py-3 font-bold text-xs uppercase tracking-wider text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                File Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-6 text-sm font-sans">
              
              <div>
                <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                  What is your Full Name? <span className="text-[#db2777]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Patel"
                  required
                  className={`w-full rounded-xl border px-4 py-3 text-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/15 ${
                    errors.name ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-brand-purple'
                  }`}
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                    Business Email Address <span className="text-[#db2777]">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    required
                    className={`w-full rounded-xl border px-3.5 py-3 text-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/15 ${
                      errors.email ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-brand-purple'
                    }`}
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                    Mobile Phone Number <span className="text-[#db2777]">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    required
                    className={`w-full rounded-xl border px-3.5 py-3 text-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/15 ${
                      errors.phone ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-brand-purple'
                    }`}
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                    Company Name / Entity
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. GnJ Worldwide Mumbai"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/15"
                    value={formData.companyName}
                    onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                    Primary Service Requirement
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/15"
                    value={formData.serviceRequirement}
                    onChange={e => setFormData({ ...formData, serviceRequirement: e.target.value })}
                  >
                    <option value="General Inquiry">General IT Inquiry</option>
                    <option value="Annual Maintenance Contract (AMC)">Annual Maintenance Contract (AMC)</option>
                    <option value="Server Setup & Configuration">Server Setup & Configuration</option>
                    <option value="Network Troubleshooting">Network Troubleshooting</option>
                    <option value="Sparing & Sourcing Sparing">Sparing & Sourcing</option>
                    <option value="IT Relocation Logistics">IT Relocation Logistics</option>
                    <option value="Workstation Rental / Leasing">Workstation Rental / Leasing</option>
                    <option value="Cyber Security audit">Cyber Security audit</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider uppercase text-slate-600 mb-2">
                  Describe Your Hardware Scope & Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Outline model numbers, sever quantities or locations required to size your custom pricing model..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/15"
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                id="btn-contact-submit"
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-gnj py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-brand-purple/20 hover:opacity-95 transition-all select-none cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Filing Sourcing Request...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    File Service Request
                  </>
                )}
              </button>

            </form>
          )}

        </div>

      </div>

    </div>
  );
}
