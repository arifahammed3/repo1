import React from 'react';
import {
  ShieldCheck,
  Users,
  BadgePercent,
  Building,
  Layers,
  Headphones,
  MapPin,
  Sparkles,
  PhoneCall,
  MessageCircle,
  Calendar,
  Search,
  FileText,
  CheckCircle2,
  Sparkle
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS, HOW_IT_WORKS_STEPS, COMPANY_DETAILS } from '../data/businessData';

interface WhyChooseUsSectionProps {
  onOpenBooking: () => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({ onOpenBooking }) => {
  const getWhyIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-sky-600" />;
      case 'Users':
        return <Users className="w-6 h-6 text-indigo-600" />;
      case 'BadgePercent':
        return <BadgePercent className="w-6 h-6 text-emerald-600" />;
      case 'Building':
        return <Building className="w-6 h-6 text-amber-600" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-cyan-600" />;
      case 'Headphones':
        return <Headphones className="w-6 h-6 text-rose-600" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-purple-600" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-sky-600" />;
    }
  };

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'PhoneCall':
        return <PhoneCall className="w-5 h-5 text-sky-600" />;
      case 'MessageSquare':
        return <MessageCircle className="w-5 h-5 text-emerald-600" />;
      case 'Calendar':
        return <Calendar className="w-5 h-5 text-indigo-600" />;
      case 'Search':
        return <Search className="w-5 h-5 text-amber-600" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-purple-600" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-teal-600" />;
      case 'Sparkle':
        return <Sparkle className="w-5 h-5 text-rose-600" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ⭐ WHY CHOOSE US */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            The CoolGlows Standard
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Choose <span className="text-sky-600">CoolGlows?</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            We are dedicated to delivering dependable, honest, and high-quality AC cooling and commercial lighting services with clear communication at every step.
          </p>
        </div>

        {/* Why Choose 7 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className={`p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all ${
                idx === 0 ? 'lg:col-span-2 xl:col-span-1 bg-gradient-to-br from-white to-sky-50/50' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 border border-slate-100 shadow-2xs">
                {getWhyIcon(item.icon)}
              </div>
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}

          {/* Call to action card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-sky-950 text-white flex flex-col justify-between shadow-lg">
            <div>
              <span className="text-[10px] uppercase font-bold text-sky-400 tracking-wider">
                Speak to our Team
              </span>
              <h3 className="font-heading text-xl font-bold mt-1">
                Have a Custom Requirement?
              </h3>
              <p className="text-xs text-slate-300 mt-2">
                We provide on-site inspections for bulk ACs, AMC contracts & large LED signboards across Kolkata.
              </p>
            </div>
            <button
              onClick={onOpenBooking}
              className="mt-4 py-2.5 px-4 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              Book Inspection Now
            </button>
          </div>
        </div>

        {/* 🔄 HOW OUR SERVICE WORKS */}
        <div className="pt-10 border-t border-slate-200">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Simple 7-Step Experience
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              How Our Service <span className="text-sky-600">Works</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Transparent, professional, and zero-hassle service workflow designed for Kolkata homeowners and business managers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between relative group hover:border-sky-300 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="w-7 h-7 rounded-full bg-sky-600 text-white font-heading font-bold text-xs flex items-center justify-center shadow-xs">
                    {step.step}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center">
                    {getStepIcon(step.icon)}
                  </div>
                </div>

                <div>
                  <h4 className="font-heading font-bold text-sm text-slate-900 mb-1">
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
