import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  Snowflake,
  Lightbulb,
  MapPin,
  Clock,
  ChevronDown,
  ShieldCheck,
  CalendarCheck
} from 'lucide-react';
import { COMPANY_DETAILS, buildQuickWhatsApp } from '../data/businessData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenBooking: (serviceName?: string) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'ac-services', label: 'AC Services', hasDropdown: true },
    { id: 'ac-amc', label: 'AC AMC' },
    { id: 'signage-lighting', label: 'Signage & Lighting' },
    { id: 'business-solutions', label: 'Business Packages' },
    { id: 'coverage', label: 'Service Areas' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white text-xs py-2 px-4 border-b border-sky-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3 text-slate-300">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium text-[11px] border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Kolkata Technicians on Duty
            </span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-sky-400" /> 8:00 AM – 9:30 PM
            </span>
            <span className="hidden md:inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" /> Serving All Kolkata & Suburbs
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              id="topbar-call-link"
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="inline-flex items-center gap-1.5 text-sky-200 hover:text-white font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              <span>{COMPANY_DETAILS.phoneDisplay}</span>
            </a>
            <span className="text-slate-600">|</span>
            <a
              id="topbar-whatsapp-link"
              href={buildQuickWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center text-left focus:outline-hidden group hover:opacity-95 transition-opacity"
            aria-label="CoolGlows Home"
          >
            <BrandLogo variant="horizontal" size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      id={`nav-link-${link.id}`}
                      onClick={() => handleNavClick(link.id)}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        activeSection === link.id
                          ? 'text-sky-600 bg-sky-50 font-bold'
                          : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
                      }`}
                    >
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </button>

                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 p-2 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
                          AC Services & Repairs
                        </div>
                        <button
                          onClick={() => handleNavClick('ac-services')}
                          className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700 transition-colors flex items-center justify-between"
                        >
                          <span>AC Servicing & Jet Wash</span>
                          <span className="text-[10px] bg-sky-100 text-sky-700 px-1.5 py-0.5 rounded">Deep Clean</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('ac-services')}
                          className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700 transition-colors flex items-center justify-between"
                        >
                          <span>AC Repair & Diagnostics</span>
                          <span className="text-[10px] bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">Fast Fix</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('ac-services')}
                          className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700 transition-colors"
                        >
                          AC Installation & Relocation
                        </button>
                        <button
                          onClick={() => handleNavClick('ac-services')}
                          className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700 transition-colors"
                        >
                          Gas Charging & Leak Check
                        </button>
                        <div className="border-t border-slate-100 my-2 pt-2">
                          <button
                            onClick={() => handleNavClick('ac-amc')}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-sky-700 bg-sky-50/70 hover:bg-sky-100 transition-colors flex items-center gap-1.5"
                          >
                            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                            Annual AMC Contracts
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    activeSection === link.id
                      ? 'text-sky-600 bg-sky-50 font-bold'
                      : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              id="header-call-btn"
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 text-sky-600" />
              <span>Call Now</span>
            </a>

            <button
              id="header-book-btn"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 shadow-md shadow-sky-500/25 hover:shadow-lg transition-all"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book a Service</span>
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-quick-book-btn"
              onClick={() => onOpenBooking()}
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-sky-600 shadow-xs"
            >
              Book
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
            <a
              id="mobile-drawer-call-btn"
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200"
            >
              <Phone className="w-4 h-4 text-sky-600" />
              <span>Call Us</span>
            </a>
            <a
              id="mobile-drawer-whatsapp-btn"
              href={buildQuickWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="space-y-1 py-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                  activeSection === link.id
                    ? 'bg-sky-50 text-sky-700 font-bold'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span>{link.label}</span>
                {link.id === 'ac-amc' && (
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                    Save 30%
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-cyan-600 shadow-md flex items-center justify-center gap-2"
            >
              <CalendarCheck className="w-4 h-4" />
              Book Service in Kolkata
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
