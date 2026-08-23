import React, { useState } from 'react';
import {
  Fan,
  Wrench,
  Settings,
  Gauge,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  PhoneCall,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { AC_SERVICES, buildWhatsAppUrl, buildQuickWhatsApp } from '../data/businessData';

interface ACServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

export const ACServicesSection: React.FC<ACServicesSectionProps> = ({ onBookService }) => {
  const [selectedTab, setSelectedTab] = useState<string>('ac-servicing');
  const [activeChecklistFilter, setActiveChecklistFilter] = useState<'all' | 'split' | 'inverter'>('all');

  const currentService = AC_SERVICES.find((s) => s.id === selectedTab) || AC_SERVICES[0];

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Fan':
        return <Fan className="w-6 h-6 text-sky-500" />;
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-rose-500" />;
      case 'Settings':
        return <Settings className="w-6 h-6 text-emerald-500" />;
      case 'Gauge':
        return <Gauge className="w-6 h-6 text-amber-500" />;
      default:
        return <Fan className="w-6 h-6 text-sky-500" />;
    }
  };

  return (
    <section id="ac-services" className="py-16 sm:py-24 bg-slate-100/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Fan className="w-3.5 h-3.5 text-sky-600 animate-spin-slow" />
            Reliable Climate Engineering
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Professional <span className="text-sky-600">AC Services</span> in Kolkata
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            From seasonal jet-wash servicing and sudden breakdown repairs to precision copper piping installations and certified gas charging — our Kolkata technicians deliver unmatched cooling performance.
          </p>
        </div>

        {/* 4 Interactive Service Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mb-8">
          {AC_SERVICES.map((service) => {
            const isSelected = selectedTab === service.id;
            return (
              <button
                key={service.id}
                id={`ac-tab-${service.id}`}
                onClick={() => setSelectedTab(service.id)}
                className={`text-left p-4 sm:p-5 rounded-2xl border transition-all relative overflow-hidden ${
                  isSelected
                    ? 'bg-white border-sky-500 shadow-lg shadow-sky-500/10 ring-2 ring-sky-500/20'
                    : 'bg-white/70 hover:bg-white border-slate-200 text-slate-700 hover:border-slate-300 shadow-xs'
                }`}
              >
                {service.badge && (
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md absolute top-3 right-3 ${
                    isSelected ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {service.badge}
                  </span>
                )}
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center mb-3">
                  {getServiceIcon(service.iconName)}
                </div>
                <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 leading-tight">
                  {service.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                  {service.turnaroundTime}
                </p>
              </button>
            );
          })}
        </div>

        {/* Detailed Service Feature Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Description & Checklist Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
                  {currentService.badge || 'Verified Service'}
                </span>
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> Kolkata Verified Team
                </span>
              </div>

              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {currentService.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                  {currentService.shortDesc}
                </p>
              </div>

              {/* Supported types chips */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  AC Models & Systems Supported:
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentService.typesSupported.map((type) => (
                    <span
                      key={type}
                      className="px-2.5 py-1 bg-slate-100 text-slate-800 text-xs font-medium rounded-lg border border-slate-200/80"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Multi-point Checklist */}
              <div className="space-y-3">
                <h4 className="font-heading text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-sky-600" />
                  What is Included in Our Inspection & Service:
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentService.checklist.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Note for Gas Charging & safety */}
              {currentService.id === 'ac-gas-charging' && (
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200/80 text-amber-900 text-xs sm:text-sm flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold">Important Safety Note:</strong> Refrigerant charging should be carried out only after appropriate system inspection and according to the AC manufacturer’s specifications. We pressure-test with nitrogen first.
                  </div>
                </div>
              )}
            </div>

            {/* Right Action & Quick Estimation Column */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-sky-950 text-white rounded-2xl p-6 sm:p-7 space-y-6 shadow-xl">
              <div className="space-y-1 pb-4 border-b border-slate-700">
                <span className="text-[11px] uppercase font-bold tracking-widest text-sky-400">
                  Ready to Schedule?
                </span>
                <h4 className="font-heading text-xl font-bold text-white">
                  Book {currentService.title}
                </h4>
                <p className="text-xs text-slate-300">
                  Ideal for: {currentService.bestFor}
                </p>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex items-center justify-between py-1.5 border-b border-slate-800">
                  <span className="text-slate-400">Turnaround Time:</span>
                  <span className="font-semibold text-white">{currentService.turnaroundTime}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-800">
                  <span className="text-slate-400">Service Coverage:</span>
                  <span className="font-semibold text-sky-300">All Areas in Kolkata</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-800">
                  <span className="text-slate-400">Technician Safety:</span>
                  <span className="font-semibold text-emerald-400">Verified & Uniformed</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-slate-400">Spare Parts:</span>
                  <span className="font-semibold text-white">100% Genuine OEM Spares</span>
                </div>
              </div>

              {/* Direct booking CTA buttons */}
              <div className="space-y-2.5 pt-2">
                <button
                  id={`book-service-${currentService.id}-btn`}
                  onClick={() => onBookService(currentService.title)}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-sky-500/20 flex items-center justify-center gap-2 transition-all"
                >
                  <span>Book {currentService.title} →</span>
                </button>

                <a
                  id={`whatsapp-service-${currentService.id}-btn`}
                  href={buildWhatsAppUrl({ serviceRequired: currentService.title })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>

              <div className="text-center">
                <span className="text-[11px] text-slate-400">
                  Or call directly:{' '}
                  <a href={`tel:+917863936813`} className="text-sky-300 font-bold hover:underline">
                    +91 7863936813
                  </a>
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
