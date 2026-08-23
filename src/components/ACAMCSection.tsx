import React, { useState } from 'react';
import {
  ShieldCheck,
  Home,
  Building2,
  Hotel,
  CheckCircle2,
  ArrowRight,
  Calculator,
  MessageCircle,
  PhoneCall,
  Sparkles,
  Zap,
  Calendar,
  Layers
} from 'lucide-react';
import { AMC_PLANS, COMPANY_DETAILS, buildWhatsAppUrl } from '../data/businessData';

interface ACAMCSectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const ACAMCSection: React.FC<ACAMCSectionProps> = ({ onOpenBooking }) => {
  // AMC Interactive Estimator state
  const [propertyType, setPropertyType] = useState<'home' | 'office' | 'commercial'>('office');
  const [unitCount, setUnitCount] = useState<number>(6);
  const [visitsPerYear, setVisitsPerYear] = useState<number>(3);
  const [location, setLocation] = useState<string>('Salt Lake / Sector V');

  const getPlanIcon = (id: string) => {
    switch (id) {
      case 'home':
        return <Home className="w-6 h-6 text-sky-600" />;
      case 'office':
        return <Building2 className="w-6 h-6 text-indigo-600" />;
      case 'commercial':
        return <Hotel className="w-6 h-6 text-amber-600" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-sky-600" />;
    }
  };

  // Dynamic estimate calculation logic: ₹2000 per unit
  const calculateEstimate = () => {
    const ratePerUnit = 2000;
    const subtotal = ratePerUnit * unitCount;
    return { ratePerUnit, subtotal };
  };

  const { ratePerUnit, subtotal } = calculateEstimate();

  const handleAMCWhatsAppQuote = () => {
    const propertyLabel =
      propertyType === 'home' ? 'Home / Apartment' : propertyType === 'office' ? 'Office / Clinic / Shop' : 'Commercial / Restaurant / Hotel';
    
    const message = `Hello CoolGlows, I would like to get an AMC Quote for my AC units in Kolkata.

Property Type: ${propertyLabel}
Number of AC Units: ${unitCount} Units
AMC Rate: ₹2,000 / unit / year
Estimated Total: ₹${subtotal.toLocaleString('en-IN')} / year
Visits Per Year: ${visitsPerYear} Preventive Servicing Visits
Location in Kolkata: ${location}

Please share the official AMC contract proposal and discount details.`;

    const url = `https://wa.me/${COMPANY_DETAILS.whatsappRaw}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="ac-amc" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Annual Maintenance Contract (AMC)
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Year-Round Cooling & Zero Breakdowns with <span className="text-sky-600">CoolGlows AMC</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Keep your AC systems running smoothly throughout the year. Our AMC plans for homes, offices, shops, restaurants, and commercial facilities ensure scheduled preventive servicing and priority breakdown support across Kolkata.
          </p>
        </div>

        {/* 3 AMC Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {AMC_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-6 sm:p-7 border flex flex-col justify-between transition-all duration-200 relative ${
                plan.popular
                  ? 'bg-slate-900 text-white border-sky-500 shadow-2xl ring-2 ring-sky-400/30'
                  : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-slate-300 shadow-md'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950 text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full shadow-md">
                  Most Chosen in Kolkata
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    plan.popular ? 'bg-sky-500/20 text-sky-400' : 'bg-white shadow-xs'
                  }`}>
                    {getPlanIcon(plan.id)}
                  </div>
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${
                    plan.popular ? 'bg-slate-800 text-sky-300' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {plan.frequency}
                  </span>
                </div>

                <h3 className={`font-heading text-2xl font-bold ${plan.popular ? 'text-white' : 'text-slate-900'}`}>
                  {plan.name}
                </h3>
                
                {/* Price Display */}
                <div className="mt-2.5 mb-1 flex items-baseline gap-1.5">
                  <span className={`text-2xl font-extrabold font-heading tracking-tight ${
                    plan.popular ? 'text-cyan-300' : 'text-sky-700'
                  }`}>
                    ₹2,000
                  </span>
                  <span className={`text-xs font-bold ${
                    plan.popular ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    / unit / year
                  </span>
                </div>

                <p className={`text-xs mt-1 leading-relaxed ${plan.popular ? 'text-slate-300' : 'text-slate-600'}`}>
                  {plan.subtitle}
                </p>

                {/* Ideal For Section */}
                <div className="mt-5 mb-4">
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider block mb-2 ${
                    plan.popular ? 'text-sky-400' : 'text-slate-500'
                  }`}>
                    Ideal For:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {plan.idealFor.map((item, idx) => (
                      <span
                        key={idx}
                        className={`text-xs px-2 py-0.5 rounded-md font-medium ${
                          plan.popular
                            ? 'bg-slate-800 text-slate-200 border border-slate-700'
                            : 'bg-white text-slate-700 border border-slate-200'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features Checklist */}
                <div className="space-y-2.5 my-6 pt-4 border-t border-slate-200/40">
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider block mb-1 ${
                    plan.popular ? 'text-sky-400' : 'text-slate-500'
                  }`}>
                    Service Coverage Includes:
                  </span>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs leading-snug">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${
                        plan.popular ? 'text-cyan-400' : 'text-emerald-600'
                      }`} />
                      <span className={plan.popular ? 'text-slate-200' : 'text-slate-700'}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Bottom CTA */}
              <div className="pt-4 border-t border-slate-200/40 space-y-2">
                <button
                  id={`get-amc-${plan.id}-btn`}
                  onClick={() => onOpenBooking(`AC AMC - ${plan.name}`)}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    plan.popular
                      ? 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/25'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <span>Get {plan.name} Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive AMC Quote Calculator */}
        <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-sky-800/40 shadow-2xl">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
                  <Calculator className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                    Instant AMC Quotation & Plan Estimator
                  </h3>
                  <p className="text-xs text-slate-300">
                    Calculate estimated annual maintenance costs for your Kolkata property
                  </p>
                </div>
              </div>

              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                ⚡ Volume Discounts for 5+ Units
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-center">
              
              {/* Controls */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. Property Type Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    1. Select Property Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPropertyType('home')}
                      className={`p-3 rounded-xl text-xs font-bold border text-center transition-all ${
                        propertyType === 'home'
                          ? 'bg-sky-600 border-sky-400 text-white shadow-md'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <Home className="w-4 h-4 mx-auto mb-1 text-sky-300" />
                      Home / Flat
                    </button>
                    <button
                      type="button"
                      onClick={() => setPropertyType('office')}
                      className={`p-3 rounded-xl text-xs font-bold border text-center transition-all ${
                        propertyType === 'office'
                          ? 'bg-sky-600 border-sky-400 text-white shadow-md'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <Building2 className="w-4 h-4 mx-auto mb-1 text-sky-300" />
                      Office / Shop
                    </button>
                    <button
                      type="button"
                      onClick={() => setPropertyType('commercial')}
                      className={`p-3 rounded-xl text-xs font-bold border text-center transition-all ${
                        propertyType === 'commercial'
                          ? 'bg-sky-600 border-sky-400 text-white shadow-md'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <Hotel className="w-4 h-4 mx-auto mb-1 text-sky-300" />
                      Commercial / Hotel
                    </button>
                  </div>
                </div>

                {/* 2. Number of AC Units Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      2. Number of AC Units
                    </label>
                    <span className="font-heading font-extrabold text-base text-cyan-300">
                      {unitCount} {unitCount === 1 ? 'Unit' : 'Units'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="35"
                    value={unitCount}
                    onChange={(e) => setUnitCount(parseInt(e.target.value))}
                    className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>1 Unit (Home)</span>
                    <span>10 Units (Office)</span>
                    <span>25+ Units (Facility)</span>
                  </div>
                </div>

                {/* 3. Frequency of Servicing */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      3. Visits / Year
                    </label>
                    <select
                      value={visitsPerYear}
                      onChange={(e) => setVisitsPerYear(parseInt(e.target.value))}
                      className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-2.5 text-xs font-semibold focus:outline-hidden focus:ring-2 focus:ring-sky-500"
                    >
                      <option value={2}>2 Periodic Deep Clean Visits</option>
                      <option value={3}>3 Scheduled Visits (Recommended)</option>
                      <option value={4}>4 Quarterly Maintenance Visits</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      4. Kolkata Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Salt Lake, Park Street"
                      className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-2.5 text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

              </div>

              {/* Calculation Summary Card */}
              <div className="lg:col-span-5 bg-slate-800/90 rounded-2xl p-6 border border-slate-700 space-y-5">
                <span className="text-[11px] uppercase font-bold tracking-widest text-sky-400 block">
                  Estimated AMC Package
                </span>

                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
                    ₹{subtotal.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-slate-400">/ year (approx)</span>
                  </div>
                  <p className="text-xs text-emerald-400 font-medium mt-1">
                    ~ ₹{Math.round(ratePerUnit)} per AC unit / year
                  </p>
                </div>

                <div className="space-y-2 text-xs text-slate-300 py-3 border-y border-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Units:</span>
                    <span className="font-semibold text-white">{unitCount} ACs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Visits:</span>
                    <span className="font-semibold text-white">{visitsPerYear * unitCount} Service Checks / Year</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Emergency Support:</span>
                    <span className="font-semibold text-cyan-300">Priority Kolkata Dispatch</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">GST Invoice:</span>
                    <span className="font-semibold text-white">Available for ITC</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    id="amc-whatsapp-proposal-btn"
                    onClick={handleAMCWhatsAppQuote}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Get AMC Proposal via WhatsApp</span>
                  </button>

                  <button
                    id="amc-quote-modal-btn"
                    onClick={() => onOpenBooking(`AC AMC (${unitCount} Units - ${location})`)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Request Callback for AMC</span>
                  </button>
                </div>

                <p className="text-[10px] text-center text-slate-400">
                  *Final AMC quote subject to on-site inspection & AC condition.
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
