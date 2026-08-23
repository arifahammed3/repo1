import React, { useState } from 'react';
import {
  Home,
  ShoppingBag,
  UtensilsCrossed,
  Briefcase,
  GraduationCap,
  Warehouse,
  CheckCircle2,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { WHO_WE_SERVE_LIST } from '../data/businessData';

interface WhoWeServeSectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const WhoWeServeSection: React.FC<WhoWeServeSectionProps> = ({ onOpenBooking }) => {
  const [activeTab, setActiveTab] = useState<string>('Residential');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home':
        return <Home className="w-5 h-5 text-sky-600" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-5 h-5 text-amber-600" />;
      case 'UtensilsCrossed':
        return <UtensilsCrossed className="w-5 h-5 text-rose-600" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-indigo-600" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-teal-600" />;
      case 'Warehouse':
        return <Warehouse className="w-5 h-5 text-purple-600" />;
      default:
        return <Home className="w-5 h-5 text-sky-600" />;
    }
  };

  const activeItem = WHO_WE_SERVE_LIST.find((item) => item.category === activeTab) || WHO_WE_SERVE_LIST[0];

  return (
    <section className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            Tailored Sector Expertise
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Who We <span className="text-sky-600">Serve</span> Across Kolkata
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            From single-bedroom apartments in Behala to multi-floor tech parks in Salt Lake Sector V and bustling food hubs on Park Street.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {WHO_WE_SERVE_LIST.map((item) => {
            const isActive = item.category === activeTab;
            return (
              <button
                key={item.category}
                id={`who-we-serve-tab-${item.category.toLowerCase()}`}
                onClick={() => setActiveTab(item.category)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-sky-500/30'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {getCategoryIcon(item.icon)}
                <span>{item.category}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Sector Focus Card */}
        <div className="bg-gradient-to-br from-slate-50 to-sky-50/50 rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-100 px-3 py-1 rounded-full">
                  {activeItem.category} Sector
                </span>
                <span className="text-xs text-slate-500 font-semibold">
                  Customized Kolkata Service Plans
                </span>
              </div>

              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {activeItem.headline}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                  {activeItem.desc}
                </p>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
                  Typical Clients in this Segment:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeItem.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-2.5 bg-white rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 shadow-2xs"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{ex}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-md text-center space-y-4">
              <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center mx-auto border border-sky-100">
                {getCategoryIcon(activeItem.icon)}
              </div>

              <div>
                <h4 className="font-heading text-base font-bold text-slate-900">
                  Need {activeItem.category} Support?
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  We provide flexible booking slots, GST compliant billing, and tailored multi-unit discounts.
                </p>
              </div>

              <button
                id={`book-for-${activeItem.category.toLowerCase()}-btn`}
                onClick={() => onOpenBooking(`${activeItem.category} Service`)}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Book for {activeItem.category}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
