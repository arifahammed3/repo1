import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Wrench,
  Snowflake,
  Lightbulb,
  CheckCircle2,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Star
} from 'lucide-react';
import { COMPANY_DETAILS, buildQuickWhatsApp } from '../data/businessData';
import { BrandLogo } from './BrandLogo';

interface HeroProps {
  onOpenBooking: (serviceName?: string) => void;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ac' | 'lighting'>('all');

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-sky-950 text-white pt-10 pb-16 lg:py-20">
      {/* Ambient background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top verified badge */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700/80 shadow-xs backdrop-blur-xs">
            <BrandLogo variant="mark" size="sm" />
            <span className="text-xs font-bold text-slate-200">
              Cool<span className="text-sky-400">Glows</span> Kolkata
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-200 text-xs font-semibold backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            Kolkata’s Premier Dual AC & Signage Solutions
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 text-xs font-semibold backdrop-blur-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            Accepting Kolkata Bookings Today
          </span>
        </div>

        {/* Main Headline & Copy */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
            Keep Your Space <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-200 bg-clip-text text-transparent">Cool.</span>{' '}
            Make Your Business <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-300 bg-clip-text text-transparent">Shine.</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto">
            At <strong className="text-white font-semibold">CoolGlows</strong>, we provide reliable AC servicing, repair, installation and AMC solutions, along with LED signboards, banners and lighting services for homes, shops, offices and commercial properties across Kolkata.
          </p>

          <p className="text-sm sm:text-base text-sky-200/90 font-medium">
            Whether you need your home AC serviced, multiple office ACs maintained, a new AC installed, or a professional LED signboard for your business — <span className="text-white underline decoration-cyan-400 decoration-2 underline-offset-4">CoolGlows is your complete service partner.</span>
          </p>

          {/* Primary 3 Action Buttons Requested by User */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-2xl mx-auto">
            
            {/* 1. Call Now */}
            <a
              id="hero-call-now-btn"
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm sm:text-base border border-slate-700 hover:border-sky-400/50 shadow-lg transition-all hover:scale-[1.02]"
            >
              <div className="w-8 h-8 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-300">
                <Phone className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase font-semibold text-slate-400 leading-none">Emergency & Inquiries</span>
                <span className="font-heading font-bold text-sm tracking-wide">📞 Call Now</span>
              </div>
            </a>

            {/* 2. WhatsApp Us */}
            <a
              id="hero-whatsapp-btn"
              href={buildQuickWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-950/40 transition-all hover:scale-[1.02]"
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase font-semibold text-emerald-200 leading-none">Instant Chat Reply</span>
                <span className="font-heading font-bold text-sm tracking-wide">💬 WhatsApp Us</span>
              </div>
            </a>

            {/* 3. Book a Service */}
            <button
              id="hero-book-service-btn"
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl shadow-cyan-500/25 transition-all hover:scale-[1.02]"
            >
              <div className="w-8 h-8 rounded-full bg-slate-950/10 flex items-center justify-center text-slate-950">
                <Wrench className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase font-bold text-slate-900/80 leading-none">Schedule Slot</span>
                <span className="font-heading font-extrabold text-sm tracking-wide">🔧 Book a Service</span>
              </div>
            </button>
          </div>
        </div>

        {/* Dual Pillar Highlights Interactive Card */}
        <div className="mt-12 lg:mt-16 bg-slate-800/80 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-slate-700/80 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-700/60">
            <div>
              <h2 className="font-heading text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <span>Explore CoolGlows Complete Solutions</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Choose your requirement or combine both for total business peace of mind
              </p>
            </div>

            {/* Quick Segment Filter */}
            <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-700/80 text-xs font-semibold">
              <button
                id="hero-filter-all"
                onClick={() => setActiveCategory('all')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeCategory === 'all'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All Services
              </button>
              <button
                id="hero-filter-ac"
                onClick={() => setActiveCategory('ac')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  activeCategory === 'ac'
                    ? 'bg-cyan-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Snowflake className="w-3.5 h-3.5 text-cyan-300" />
                AC Solutions
              </button>
              <button
                id="hero-filter-lighting"
                onClick={() => setActiveCategory('lighting')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  activeCategory === 'lighting'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-300" />
                Signage & Lighting
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            
            {/* AC Solutions Pillar */}
            {(activeCategory === 'all' || activeCategory === 'ac') && (
              <div className="relative rounded-xl p-5 sm:p-6 bg-gradient-to-br from-sky-950/70 to-slate-900/90 border border-sky-500/30 hover:border-sky-400/60 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30 group-hover:scale-105 transition-transform">
                      <Snowflake className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-sky-400">Cooling Solutions</span>
                      <h3 className="font-heading text-xl font-bold text-white">AC Servicing, Repair & AMC</h3>
                    </div>
                  </div>
                  <span className="text-xs bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2.5 py-1 rounded-full font-medium">
                    All AC Types
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                  Deep jet wash, split/window servicing, precision gas charging, compressor diagnostics, and annual maintenance contracts for Kolkata homes & commercial setups.
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 mb-5">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>Split & Inverter Servicing</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>Quick Diagnostic & Repair</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>Home & Office AC AMC</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>Gas Charging & Leak Check</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-700/60">
                  <button
                    onClick={() => onNavigate('ac-services')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-white transition-colors"
                  >
                    View AC Details <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-slate-600">•</span>
                  <button
                    onClick={() => onOpenBooking('AC Servicing')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 ml-auto"
                  >
                    Instant AC Book →
                  </button>
                </div>
              </div>
            )}

            {/* Signage & Lighting Pillar */}
            {(activeCategory === 'all' || activeCategory === 'lighting') && (
              <div className="relative rounded-xl p-5 sm:p-6 bg-gradient-to-br from-amber-950/40 to-slate-900/90 border border-amber-500/30 hover:border-amber-400/60 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30 group-hover:scale-105 transition-transform">
                      <Lightbulb className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">Illumination & Branding</span>
                      <h3 className="font-heading text-xl font-bold text-white">LED Signboards & Lighting</h3>
                    </div>
                  </div>
                  <span className="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-full font-medium">
                    Custom Built
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                  Make your shop, restaurant, or showroom stand out with 3D acrylic LED boards, glowing flex signs, promotional banners, and custom commercial lighting.
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 mb-5">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>3D LED Acrylic Signboards</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>High-Glow Night Signs</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Shop Launch Flex & Banners</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Commercial & Mood Lighting</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-700/60">
                  <button
                    onClick={() => onNavigate('signage-lighting')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-white transition-colors"
                  >
                    Explore Signage Designs <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-slate-600">•</span>
                  <button
                    onClick={() => onOpenBooking('LED Signboard')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 ml-auto"
                  >
                    Request Signage Quote →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Trust Badges Strip */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50 flex flex-col items-center">
            <ShieldCheck className="w-5 h-5 text-sky-400 mb-1" />
            <span className="font-heading text-sm font-bold text-white">Verified Technicians</span>
            <span className="text-[11px] text-slate-400">Trained & safety-audited</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50 flex flex-col items-center">
            <Zap className="w-5 h-5 text-amber-400 mb-1" />
            <span className="font-heading text-sm font-bold text-white">Clear Upfront Estimates</span>
            <span className="text-[11px] text-slate-400">No surprise billings</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50 flex flex-col items-center">
            <MapPin className="w-5 h-5 text-emerald-400 mb-1" />
            <span className="font-heading text-sm font-bold text-white">All Kolkata Localities</span>
            <span className="text-[11px] text-slate-400">Quick on-site dispatch</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50 flex flex-col items-center">
            <Star className="w-5 h-5 text-yellow-400 mb-1 fill-yellow-400" />
            <span className="font-heading text-sm font-bold text-white">Complete One-Stop Care</span>
            <span className="text-[11px] text-slate-400">AC + Signboard + Lighting</span>
          </div>
        </div>

      </div>
    </section>
  );
};
