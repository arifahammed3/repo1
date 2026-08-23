import React from 'react';
import {
  Store,
  Utensils,
  Building2,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  PhoneCall,
  MessageCircle,
  Briefcase
} from 'lucide-react';
import { BUSINESS_BUNDLES, COMPANY_DETAILS, buildWhatsAppUrl } from '../data/businessData';

interface BusinessBundlesSectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const BusinessBundlesSection: React.FC<BusinessBundlesSectionProps> = ({ onOpenBooking }) => {
  const getBundleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Store':
        return <Store className="w-6 h-6 text-sky-600" />;
      case 'Utensils':
        return <Utensils className="w-6 h-6 text-amber-600" />;
      case 'Building2':
        return <Building2 className="w-6 h-6 text-indigo-600" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-purple-600" />;
      default:
        return <Briefcase className="w-6 h-6 text-sky-600" />;
    }
  };

  const handleBundleWhatsApp = (target: string) => {
    const msg = `Hello CoolGlows, I am interested in the All-in-One Business Maintenance Bundle (${target}) in Kolkata.

Business Name:
Location in Kolkata:
Number of ACs / Signage Needs:

Please connect for a personalized commercial proposal.`;

    const url = `https://wa.me/${COMPANY_DETAILS.whatsappRaw}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="business-solutions" className="py-16 sm:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5 text-sky-600" />
            B2B Commercial Solutions
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            One Partner for Your <span className="text-sky-600">AC & Lighting</span> Maintenance
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Businesses often need multiple vendors for AC maintenance, electricals, and signage. CoolGlows brings these critical services together under a single reliable SLA contract in Kolkata.
          </p>
        </div>

        {/* 4 Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {BUSINESS_BUNDLES.map((bundle) => (
            <div
              key={bundle.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center mb-4 border border-sky-100">
                  {getBundleIcon(bundle.iconName)}
                </div>

                <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
                  Kolkata Business Package
                </span>
                <h3 className="font-heading text-xl font-bold text-slate-900 mt-0.5">
                  {bundle.targetBusiness}
                </h3>
                <p className="text-xs text-sky-700 font-semibold mt-1">
                  {bundle.headline}
                </p>

                {/* What is combined */}
                <div className="mt-5 space-y-2">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    Combined In Bundle:
                  </div>
                  <div className="space-y-1.5">
                    {bundle.includes.map((inc, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Benefits */}
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                    Advantage:
                  </div>
                  {bundle.benefits.map((b, idx) => (
                    <div key={idx} className="text-[11px] text-slate-600 flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                <button
                  id={`book-bundle-${bundle.id}-btn`}
                  onClick={() => onOpenBooking(`Business Bundle (${bundle.targetBusiness})`)}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Book Package</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleBundleWhatsApp(bundle.targetBusiness)}
                  className="w-full py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Corporate Trust Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold text-cyan-300 uppercase tracking-widest">
              Need Multi-Location or Custom Facility AMC?
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold">
              Consolidate All Your Kolkata Store & Office Maintenance
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Get dedicated technician accounts, centralized monthly GST invoicing, and strict emergency response times.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              id="corporate-call-btn"
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="px-5 py-3 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm flex items-center gap-2 hover:bg-slate-100 shadow-md transition-all"
            >
              <PhoneCall className="w-4 h-4 text-sky-600" />
              <span>{COMPANY_DETAILS.phoneDisplay}</span>
            </a>
            <button
              id="corporate-consult-btn"
              onClick={() => onOpenBooking('Corporate Business Solutions')}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 text-slate-950 font-bold text-xs sm:text-sm hover:from-sky-400 hover:to-cyan-400 shadow-md transition-all"
            >
              Request Corporate Meeting
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
