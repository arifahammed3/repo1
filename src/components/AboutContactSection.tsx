import React from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  Globe,
  MapPin,
  Target,
  Compass,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { COMPANY_DETAILS, buildQuickWhatsApp } from '../data/businessData';
import { BookingSection } from './BookingSection';
import { BrandLogo } from './BrandLogo';

interface AboutContactSectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const AboutContactSection: React.FC<AboutContactSectionProps> = ({ onOpenBooking }) => {
  return (
    <div>
      {/* 📄 ABOUT US SECTION */}
      <section id="about" className="py-16 sm:py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Story & Mission/Vision */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                About CoolGlows
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Simpler Maintenance for Homes & Businesses in <span className="text-sky-400">Kolkata</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                <strong className="text-white">CoolGlows – AC Comfort & Lighting Solutions</strong> is a service-focused company providing AC and lighting solutions for residential and commercial customers across Kolkata.
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Our services include AC servicing, repair, installation, gas charging, AMC, LED signboards, banners, glow signs, and commercial/decorative lighting. Our core objective is to make maintenance simpler for customers by providing multiple related services under one trustworthy brand.
              </p>

              {/* Mission & Vision Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2 shadow-sm">
                  <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-white">
                    Our Mission
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    To provide dependable service, transparent communication, and practical solutions for every customer.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2 shadow-sm">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-white">
                    Our Vision
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    To become a trusted local service brand for AC maintenance, commercial signage, and lighting solutions in Kolkata.
                  </p>
                </div>
              </div>
            </div>

              {/* Right Summary Badge Grid */}
            <div className="lg:col-span-5 space-y-6">
              {/* Official Brand Identity Presentation */}
              <BrandLogo variant="full" theme="dark" className="shadow-2xl" />

              <div className="bg-gradient-to-b from-slate-800 to-sky-950 p-6 sm:p-7 rounded-3xl border border-sky-900/50 shadow-xl space-y-4">
                <h3 className="font-heading text-lg font-bold text-white pb-2 border-b border-slate-700">
                  Why Kolkata Relies on Us
                </h3>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-bold">100% Genuine AC Parts & Refrigerants</strong>
                      <span className="text-slate-300 text-xs">Direct OEM spare sourcing & safe gas handling.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-bold">High-Grade LED Modules & Acrylic</strong>
                      <span className="text-slate-300 text-xs">Weather-sealed IP67 LED transformers and long-life acrylics.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-bold">Transparent On-Site Estimates</strong>
                      <span className="text-slate-300 text-xs">Clear pricing discussed before major work begins.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => onOpenBooking()}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Book a Consultation Today</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 📞 CONTACT US SECTION & EMBEDDED SERVICE FORM */}
      <section id="contact" className="py-16 sm:py-24 bg-slate-100/90 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Phone className="w-3.5 h-3.5 text-sky-600" />
              Get In Touch
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Need AC Service or Business Lighting?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Let CoolGlows take care of it. Connect with our Kolkata service team via call, WhatsApp, or instant form.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Direct Contact Cards (Left) */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Phone Card */}
              <a
                id="contact-call-box"
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-sky-400 hover:shadow-md transition-all flex items-center gap-4 block group"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Direct Hotline
                  </span>
                  <h4 className="font-heading text-lg font-bold text-slate-900">
                    {COMPANY_DETAILS.phone}
                  </h4>
                  <p className="text-xs text-slate-500">Tap to call our service executive</p>
                </div>
              </a>

              {/* WhatsApp Card */}
              <a
                id="contact-whatsapp-box"
                href={buildQuickWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200 shadow-sm hover:border-emerald-400 hover:shadow-md transition-all flex items-center gap-4 block group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">
                    Official WhatsApp
                  </span>
                  <h4 className="font-heading text-lg font-bold text-emerald-950">
                    {COMPANY_DETAILS.whatsapp}
                  </h4>
                  <p className="text-xs text-emerald-700">Instant chat & booking inquiries</p>
                </div>
              </a>

              {/* Email Card */}
              <a
                id="contact-email-box"
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-sky-400 hover:shadow-md transition-all flex items-center gap-4 block"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Email Support
                  </span>
                  <h4 className="font-heading text-base font-bold text-slate-900">
                    {COMPANY_DETAILS.email}
                  </h4>
                  <p className="text-xs text-slate-500">For quotations & corporate proposals</p>
                </div>
              </a>

              {/* Location & Hours Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs font-bold uppercase text-slate-400 block tracking-wider">
                      Location
                    </strong>
                    <span className="text-xs font-bold text-slate-800">
                      {COMPANY_DETAILS.location}
                    </span>
                    <p className="text-[11px] text-slate-500">Serving across all Kolkata districts</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
                  <Clock className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs font-bold uppercase text-slate-400 block tracking-wider">
                      Operating Hours
                    </strong>
                    <span className="text-xs font-semibold text-slate-800">
                      {COMPANY_DETAILS.serviceHours}
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Embedded Interactive Booking Form (Right) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl">
              <div className="mb-6 pb-4 border-b border-slate-100">
                <span className="text-[11px] uppercase font-extrabold tracking-widest text-sky-600">
                  Fast Online Request
                </span>
                <h3 className="font-heading text-2xl font-bold text-slate-900">
                  📋 Book a Service or Get Quotation
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in your details below for instant WhatsApp routing or fast callback.
                </p>
              </div>

              <BookingSection />
            </div>

          </div>

        </div>
      </section>
    </div>
  );
};
