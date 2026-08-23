export interface ACServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  iconName: string;
  badge?: string;
  typesSupported: string[];
  checklist: string[];
  bestFor: string;
  turnaroundTime: string;
}

export interface AMCPlan {
  id: 'home' | 'office' | 'commercial';
  name: string;
  subtitle: string;
  idealFor: string[];
  features: string[];
  startingPriceEstimate: string;
  frequency: string;
  recommendedForUnits: string;
  popular?: boolean;
}

export interface SignageService {
  id: string;
  title: string;
  category: 'signage' | 'banner' | 'glow' | 'lighting';
  shortDesc: string;
  applications: string[];
  workflow: string[];
  highlight: string;
}

export interface BusinessBundle {
  id: string;
  targetBusiness: string;
  iconName: string;
  headline: string;
  includes: string[];
  benefits: string[];
  idealSize: string;
}

export interface KolkataLocality {
  name: string;
  zone: 'South' | 'North' | 'East' | 'Central' | 'Suburbs';
  responseTime: string;
  popular: boolean;
}

export interface DiagnosticIssue {
  id: string;
  symptom: string;
  category: 'ac' | 'lighting';
  possibleCause: string;
  urgency: 'Low' | 'Moderate' | 'High' | 'Immediate';
  actionRecommended: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  serviceUsed: string;
  feedback: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'ac' | 'amc' | 'signage' | 'booking';
}

export interface BookingFormData {
  name: string;
  phone: string;
  serviceRequired: string;
  unitCount: number;
  location: string;
  preferredDate: string;
  preferredTimeSlot: string;
  propertyType: string;
  message: string;
}
