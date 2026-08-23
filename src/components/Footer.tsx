import React from 'react';
import {
  Snowflake,
  Lightbulb,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { COMPANY_DETAILS, buildQuickWhatsApp } from '../data/businessData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
  onOpenBooking: (serviceName?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLegal, onOpenBooking }) => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-24 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="cursor-pointer" onClick={() => onNavigate('home')}>
              <BrandLogo variant="horizontal" theme="dark" size="md" />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Professional AC Servicing, AMC, Installation, Repair, LED Signage, Banner & Commercial Lighting Solutions in Kolkata, West Bengal.
            </p>

            <div className="pt-2 text-xs font-semibold text-sky-400">
              AC Services • AMC • Installation • Repair • LED Signage • Banner • Lighting
            </div>

            <div className="pt-1 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-800 text-emerald-400 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Serving All Kolkata Pincodes
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-sky-400 transition-colors flex items-center gap-1"
                >
                  <ChevronRight className="w-3 h-3 text-slate-600" /> Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ac-services')}
                  className="hover:text-sky-400 transition-colors flex items-center gap-1"
                >
                  <ChevronRight className="w-3 h-3 text-slate-600" /> AC Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ac-amc')}
                  className="hover:text-sky-400 transition-colors flex items-center gap-1"
                >
                  <ChevronRight className="w-3 h-3 text-slate-600" /> AC AMC Plans
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('signage-lighting')}
                  className="hover:text-sky-400 transition-colors flex items-center gap-1"
                >
                  <ChevronRight className="w-3 h-3 text-slate-600" /> Signage & Lighting
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('business-solutions')}
                  className="hover:text-sky-400 transition-colors flex items-center gap-1"
                >
                  <ChevronRight className="w-3 h-3 text-slate-600" /> Business Packages
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-sky-400 transition-colors flex items-center gap-1"
                >
                  <ChevronRight className="w-3 h-3 text-slate-600" /> About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-sky-400 transition-colors flex items-center gap-1"
                >
                  <ChevronRight className="w-3 h-3 text-slate-600" /> Contact & Booking
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Our Core Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onOpenBooking('Split AC Servicing')}
                  className="hover:text-sky-400 transition-colors"
                >
                  ❄️ Split & Inverter AC Jet Wash
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('AC Repair')}
                  className="hover:text-sky-400 transition-colors"
                >
                  🔧 AC Troubleshooting & PCB Repair
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('AC Gas Charging')}
                  className="hover:text-sky-400 transition-colors"
                >
                  🧊 Refrigerant Gas Charging (R32/R410A)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Home & Office AMC')}
                  className="hover:text-sky-400 transition-colors"
                >
                  📋 Annual Maintenance Contracts (AMC)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('LED Signboard')}
                  className="hover:text-amber-400 transition-colors"
                >
                  💡 3D Acrylic LED Signboards
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Glow Signboard')}
                  className="hover:text-amber-400 transition-colors"
                >
                  ✨ Illuminated Box Glow Signs
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Commercial Lighting')}
                  className="hover:text-amber-400 transition-colors"
                >
                  🏢 Commercial & Decorative Lighting
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Connect With Us
            </h4>
            
            <div className="space-y-2.5 text-xs text-slate-300">
              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                className="flex items-center gap-2 text-sky-400 hover:text-sky-300 font-bold"
              >
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{COMPANY_DETAILS.phone}</span>
              </a>

              <a
                href={buildQuickWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-bold"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp: {COMPANY_DETAILS.whatsapp}</span>
              </a>

              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{COMPANY_DETAILS.email}</span>
              </a>

              <div className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{COMPANY_DETAILS.location}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenBooking()}
                className="w-full py-2.5 px-3 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Schedule Technician Visit
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright & legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 <strong className="text-slate-400">CoolGlows</strong>. All Rights Reserved.
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenLegal('terms')}
              className="hover:text-slate-300 transition-colors"
            >
              Terms & Conditions
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
