import React, { useState } from 'react';
import {
  Lightbulb,
  Sparkles,
  Layers,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Eye,
  Zap,
  Building,
  Store,
  Palette
} from 'lucide-react';
import { SIGNAGE_SERVICES, COMPANY_DETAILS, buildWhatsAppUrl } from '../data/businessData';

interface SignageLightingSectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const SignageLightingSection: React.FC<SignageLightingSectionProps> = ({ onOpenBooking }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('led-signboards');

  const selectedService = SIGNAGE_SERVICES.find((s) => s.id === selectedServiceId) || SIGNAGE_SERVICES[0];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'signage':
        return <Lightbulb className="w-6 h-6 text-amber-500" />;
      case 'banner':
        return <Layers className="w-6 h-6 text-sky-500" />;
      case 'glow':
        return <Sparkles className="w-6 h-6 text-rose-500" />;
      case 'lighting':
        return <Zap className="w-6 h-6 text-yellow-500" />;
      default:
        return <Lightbulb className="w-6 h-6 text-amber-500" />;
    }
  };

  const handleWhatsAppSignageInquiry = (serviceTitle: string) => {
    const msg = `Hello CoolGlows, I would like to enquire about your ${serviceTitle} solutions in Kolkata.

Business/Property Type:
Approximate Size/Dimensions:
Location in Kolkata:

Please share the portfolio samples and estimate.`;

    const url = `https://wa.me/${COMPANY_DETAILS.whatsappRaw}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="signage-lighting" className="py-16 sm:py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Luminous background accents */}
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            Make Your Business Stand Out
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            LED Signboards, Glow Signs & <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 bg-clip-text text-transparent">Commercial Lighting</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
            CoolGlows helps shops, restaurants, offices, and commercial properties in Kolkata improve customer visibility with custom 3D acrylic LED boards, glowing flex signs, and commercial lighting installations.
          </p>
        </div>

        {/* 4-Step Process Banner */}
        <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-slate-700/80 mb-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Palette className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-base font-bold text-white">
                  Our End-to-End Signage Execution
                </h3>
                <p className="text-xs text-slate-400">
                  Full custom fabrication & safety mounting across Kolkata
                </p>
              </div>
            </div>

            {/* Workflow steps */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-lg bg-slate-900 text-sky-300 border border-sky-500/30 flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-sky-500 text-slate-950 text-[10px] flex items-center justify-center font-black">1</span>
                Design & 3D Mockup
              </span>
              <span className="text-slate-600 hidden sm:inline">→</span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-900 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] flex items-center justify-center font-black">2</span>
                Fabrication
              </span>
              <span className="text-slate-600 hidden sm:inline">→</span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-900 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-emerald-500 text-slate-950 text-[10px] flex items-center justify-center font-black">3</span>
                Installation
              </span>
              <span className="text-slate-600 hidden sm:inline">→</span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-900 text-purple-300 border border-purple-500/30 flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-purple-500 text-slate-950 text-[10px] flex items-center justify-center font-black">4</span>
                Maintenance
              </span>
            </div>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {SIGNAGE_SERVICES.map((item) => {
            const isSelected = item.id === selectedServiceId;
            return (
              <div
                key={item.id}
                className={`rounded-2xl p-6 border transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-slate-800 border-amber-400 shadow-xl shadow-amber-500/10 ring-2 ring-amber-400/20'
                    : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-slate-600'
                }`}
                onClick={() => setSelectedServiceId(item.id)}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-700">
                      {getCategoryIcon(item.category)}
                    </div>
                    {isSelected && (
                      <span className="text-[10px] uppercase font-extrabold bg-amber-400 text-slate-950 px-2 py-0.5 rounded">
                        Viewing
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">
                    {item.shortDesc}
                  </p>

                  <div className="space-y-1.5 text-xs text-slate-300">
                    <div className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                      Popular Uses:
                    </div>
                    {item.applications.slice(0, 3).map((app, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[11px]">
                        <CheckCircle2 className="w-3 h-3 text-amber-400 shrink-0" />
                        <span className="text-slate-300">{app}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-700/80 flex items-center justify-between">
                  <span className="text-xs text-amber-300 font-bold">
                    View Specs
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Service Detailed Focus Box */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                  {selectedService.category.toUpperCase()} SOLUTIONS
                </span>
                <span className="text-xs text-slate-400">
                  Custom Sized for Kolkata Facades
                </span>
              </div>

              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                  {selectedService.title}
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  {selectedService.shortDesc}
                </p>
              </div>

              <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-700 text-xs text-slate-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  <strong>Key Feature:</strong> {selectedService.highlight}
                </span>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Suitable For All Property Types:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedService.applications.map((app, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-slate-900/90 text-slate-200 text-xs font-medium rounded-lg border border-slate-700"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-900 p-6 rounded-2xl border border-slate-700 space-y-4 text-center">
              <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center mx-auto">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-white">
                  Get Free On-Site Measurement
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Our signage technician visits your shop/office in Kolkata to take precise measurements.
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  id={`request-signage-quote-${selectedService.id}-btn`}
                  onClick={() => onOpenBooking(selectedService.title)}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs shadow-md transition-all"
                >
                  Book Free Site Measurement
                </button>

                <button
                  type="button"
                  id={`whatsapp-signage-btn`}
                  onClick={() => handleWhatsAppSignageInquiry(selectedService.title)}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center justify-center gap-2 border border-slate-700"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Ask Quote on WhatsApp</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
