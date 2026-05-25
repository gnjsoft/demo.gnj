/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'hardware-products'
  | 'cyber-security'
  | 'maintenance'
  | 'professional-services'
  | 'logistics-as-a-service'
  | 'hardware-rental-leasing'
  | 'blogs'
  | 'about'
  | 'contact'
  | 'service-detail';

export interface Route {
  pageId: PageId;
  subPageId?: string; // e.g. 'network-maintenance', 'server-setup', etc.
}

export interface ServiceDetail {
  id: string;
  category: 'maintenance' | 'professional';
  title: string;
  shortDesc: string;
  longDesc: string;
  icon: string; // Lucide icon name or indicator
  features: string[];
  benefits: string[];
  challengesSolved: string[];
  ctaText: string;
}

export interface HardwareProduct {
  id: string;
  title: string;
  category: string;
  description: string;
  specs: string[];
  features: string[];
  image: string; // placeholder or decorative CSS gradient
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  summary: string;
  content: string[];
  imageGradient: string;
}

export interface LeadSubmission {
  name: string;
  phone: string;
  email: string;
  companyName?: string;
  serviceRequirement?: string;
  message?: string;
}
