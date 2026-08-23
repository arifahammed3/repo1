import React, { useState } from 'react';
import {
  MapPin,
  Search,
  CheckCircle2,
  Clock,
  PhoneCall,
  MessageCircle,
  ArrowRight,
  Shield
} from 'lucide-react';
import { KOLKATA_LOCALITIES, COMPANY_DETAILS, buildQuickWhatsApp } from '../data/businessData';

interface ServiceAreaCheckerProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const ServiceAreaChecker: React.FC<ServiceAreaCheckerProps> = ({ onOpenBooking }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>('all');

  const filteredLocalities = KOLKATA_LOCALITIES.filter((loc) => {
    const matchesSearch = loc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesZone = selectedZone === 'all' || loc.zone === selectedZone;
    return matchesSearch && matchesZone;
  });

  return (
    <section id="coverage" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-sky-600" />
            Kolkata Service Coverage
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Serving <span className="text-sky-600">All of Kolkata</span> & Surrounding Areas
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            We provide prompt AC servicing, AMC visits, and signage installation across North, South, Central, and East Kolkata with dedicated local technician routing.
          </p>
        </div>

        {/* Search & Zone Filter Bar */}
        <div className="max-w-3xl mx-auto mb-10 space-y-3">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search your Kolkata locality (e.g. Salt Lake, Behala, Ballygunge, Dum Dum, New Town)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500 shadow-xs"
            />
          </div>

          {/* Zones */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs font-bold">
            {['all', 'East', 'South', 'Central', 'North', 'Suburbs'].map((zone) => (
              <button
                key={zone}
                onClick={() => setSelectedZone(zone)}
                className={`px-3 py-1.5 rounded-xl border transition-all ${
                  selectedZone === zone
                    ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {zone === 'all' ? 'All Zones' : `${zone} Kolkata`}
              </button>
            ))}
          </div>
        </div>

        {/* Localities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {filteredLocalities.map((loc, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-sky-100 text-sky-800">
                    {loc.zone} Kolkata
                  </span>
                  <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {loc.responseTime}
                  </span>
                </div>

                <h4 className="font-heading font-bold text-sm text-slate-900">
                  {loc.name}
                </h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  Active technician dispatch zone
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between">
                <button
                  onClick={() => onOpenBooking(`Service in ${loc.name}`)}
                  className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1"
                >
                  <span>Book in this area</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Can't find your area note */}
        <div className="bg-sky-50 rounded-2xl p-6 border border-sky-200 text-center max-w-2xl mx-auto space-y-3">
          <h4 className="font-heading text-base font-bold text-slate-900">
            Don't see your specific locality listed?
          </h4>
          <p className="text-xs text-slate-600">
            We cover almost every pincode across Kolkata and Greater Kolkata. Contact us on WhatsApp to verify instant availability for your address.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              id="coverage-whatsapp-btn"
              href={buildQuickWhatsApp("Hello CoolGlows, please check technician availability for my area in Kolkata.")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Check Area on WhatsApp</span>
            </a>
            <a
              id="coverage-call-btn"
              href={`tel:${COMPANY_DETAILS.phoneRaw}`}
              className="px-4 py-2 bg-white text-slate-800 font-bold text-xs rounded-xl border border-slate-300 hover:bg-slate-50 shadow-xs flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-sky-600" />
              <span>Call: {COMPANY_DETAILS.phoneDisplay}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
