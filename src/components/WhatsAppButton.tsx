/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageSquare } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappNumber = '+919876543210'; // Placeholder as requested
  const textMessage = encodeURIComponent('Hello GNJ Hardware Services, I want to know more about your hardware services.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${textMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <a
        id="whatsapp-floating-bubble"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-500 to-green-400 text-white shadow-xl hover:scale-105 active:scale-95 transition-all group"
        title="Chat on WhatsApp"
      >
        {/* Continuous soft background pulse animation */}
        <span className="absolute inset-0 -z-10 rounded-full bg-emerald-400 opacity-75 animate-ping" />
        
        {/* Custom premium SVG for authentic WhatsApp vector logo */}
        <svg 
          className="h-7 w-7 fill-white transition-transform group-hover:scale-110" 
          viewBox="0 0 24 24"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.01 14.069.993 11.453.992 6.01.992 1.586 5.36 1.583 10.8c-.001 1.745.462 3.447 1.344 4.96l-.97 3.541 3.633-.948zm12.388-7.904c-.318-.159-1.885-.931-2.175-1.037-.29-.106-.5-.159-.712.159-.211.318-.82.159-1.006.159-.186 0-.372-.093-.69-.252-1.34-.67-2.228-1.125-3.023-2.487-.21-.359-.21-.718-.318-1.002-.108-.284-.213-.531-.106-.743.106-.212.11-.424.21-.636.1-.212.21-.318.32-.424.11-.106.21-.159.32-.265.1-.106.16-.212.21-.424.05-.212-.11-.424-.21-.636-.106-.212-.85-2.05-.159-2.26-.29-.212-.583-.159-.8-.159s-.424.053-.636.265c-.212.212-.847.828-.847 2.016 0 1.188.847 2.336 1.059 2.548.21.212 1.666 2.541 4.037 3.565.564.244 1.005.389 1.347.498.567.18 1.082.154 1.492.093.456-.068 1.524-.622 1.737-1.22.211-.598.211-1.112.148-1.218-.061-.106-.231-.159-.553-.318z" />
        </svg>

        {/* Floating tooltip label visible on hover */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 scale-0 rounded bg-slate-900 px-2.5 py-1.5 text-xs text-medium tracking-wide text-white select-none pointer-events-none group-hover:scale-100 transition-all shadow-md whitespace-nowrap">
          Quick Help Desk
        </span>
      </a>
    </div>
  );
}
