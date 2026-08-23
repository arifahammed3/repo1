import React, { useState } from 'react';
import {
  Calendar,
  Phone,
  User,
  MapPin,
  MessageSquare,
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  Layers
} from 'lucide-react';
import {
  COMPANY_DETAILS,
  KOLKATA_LOCALITIES,
  buildWhatsAppUrl
} from '../data/businessData';
import { BookingFormData } from '../types';

interface BookingSectionProps {
  preselectedService?: string;
  onSuccess?: () => void;
  isModal?: boolean;
}

const SERVICE_OPTIONS = [
  'AC Servicing',
  'AC Repair',
  'AC Installation',
  'AC AMC',
  'Gas Charging',
  'LED Signboard',
  'Banner/Flex',
  'Lighting',
  'Other'
];

export const BookingSection: React.FC<BookingSectionProps> = ({
  preselectedService = 'AC Servicing',
  isModal = false
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    serviceRequired: preselectedService,
    unitCount: 1,
    location: '',
    preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    preferredTimeSlot: 'Morning (9:00 AM – 1:00 PM)',
    propertyType: 'Residential',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number';
    } else if (!/^[0-9+ ]{10,14}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!formData.location.trim()) newErrors.location = 'Please select or enter your Kolkata location';
    if (!formData.preferredDate) newErrors.preferredDate = 'Please choose a preferred date';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleOnlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Generate random booking ID
    const ref = 'CG-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);
    setSubmitted(true);
  };

  const handleDirectWhatsApp = () => {
    if (!validateForm()) return;
    const url = buildWhatsAppUrl(formData);
    window.open(url, '_blank');
  };

  const handleLocalitySelect = (locName: string) => {
    setFormData((prev) => ({ ...prev, location: locName }));
    if (errors.location) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.location;
        return next;
      });
    }
  };

  return (
    <div id="booking-form-container" className="w-full">
      {!submitted ? (
        <form onSubmit={handleOnlineSubmit} className="space-y-5">
          
          {/* Header notice */}
          {!isModal && (
            <div className="flex items-center gap-2 p-3 bg-sky-50 rounded-xl border border-sky-200 text-sky-900 text-xs font-medium">
              <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
              <span>
                Technician slots available in Kolkata for today & tomorrow. Free callback within 15 minutes!
              </span>
            </div>
          )}

          {/* Name & Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  id="form-name-input"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full pl-10 pr-3.5 py-2.5 bg-white border ${
                    errors.name ? 'border-rose-500' : 'border-slate-300'
                  } rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500`}
                />
              </div>
              {errors.name && <p className="text-[11px] text-rose-600 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Phone Number <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  id="form-phone-input"
                  type="tel"
                  placeholder="Enter your phone number (e.g. 9876543210)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`w-full pl-10 pr-3.5 py-2.5 bg-white border ${
                    errors.phone ? 'border-rose-500' : 'border-slate-300'
                  } rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500`}
                />
              </div>
              {errors.phone && <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>}
            </div>
          </div>

          {/* Service Required & Units */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Service Required <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Layers className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <select
                  id="form-service-select"
                  value={formData.serviceRequired}
                  onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
                >
                  {SERVICE_OPTIONS.map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Number of AC Units / Size
              </label>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  id="unit-decrement-btn"
                  onClick={() => setFormData({ ...formData, unitCount: Math.max(1, formData.unitCount - 1) })}
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center border border-slate-300 transition-colors"
                >
                  -
                </button>
                <div className="flex-1 text-center font-heading font-bold text-base py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900">
                  {formData.unitCount} {formData.unitCount === 1 ? 'Unit' : 'Units'}
                </div>
                <button
                  type="button"
                  id="unit-increment-btn"
                  onClick={() => setFormData({ ...formData, unitCount: formData.unitCount + 1 })}
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center border border-slate-300 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Location with Quick Localities */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Location in Kolkata <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                id="form-location-input"
                type="text"
                placeholder="Enter your Kolkata area (e.g. Salt Lake, Ballygunge, Behala, Park St)"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className={`w-full pl-10 pr-3.5 py-2.5 bg-white border ${
                  errors.location ? 'border-rose-500' : 'border-slate-300'
                } rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500`}
              />
            </div>
            {errors.location && <p className="text-[11px] text-rose-600 mt-1">{errors.location}</p>}

            {/* Popular Localities Chips */}
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-400 mr-1">Popular:</span>
              {KOLKATA_LOCALITIES.slice(0, 6).map((loc) => (
                <button
                  type="button"
                  key={loc.name}
                  onClick={() => handleLocalitySelect(loc.name)}
                  className={`text-[11px] px-2 py-0.5 rounded-md font-medium border transition-colors ${
                    formData.location === loc.name
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                  }`}
                >
                  {loc.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Date & Time Slot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Preferred Date <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  id="form-date-input"
                  type="date"
                  value={formData.preferredDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Preferred Time Slot
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <select
                  id="form-timeslot-select"
                  value={formData.preferredTimeSlot}
                  onChange={(e) => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Morning (9:00 AM – 1:00 PM)">Morning (9:00 AM – 1:00 PM)</option>
                  <option value="Afternoon (1:00 PM – 5:00 PM)">Afternoon (1:00 PM – 5:00 PM)</option>
                  <option value="Evening (5:00 PM – 8:30 PM)">Evening (5:00 PM – 8:30 PM)</option>
                  <option value="Urgent / Earliest Today">Urgent / Earliest Available</option>
                </select>
              </div>
            </div>
          </div>

          {/* Message / Details */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Message / Problem Description
            </label>
            <div className="relative">
              <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <textarea
                id="form-message-textarea"
                rows={2}
                placeholder="e.g. AC is not cooling properly / need quotation for 10ft acrylic LED board"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full pl-10 pr-3.5 py-2 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              ></textarea>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* WhatsApp instant button with prefilled template */}
              <button
                type="button"
                id="form-whatsapp-instant-btn"
                onClick={handleDirectWhatsApp}
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </button>

              {/* Submit Online Enquiry */}
              <button
                type="submit"
                id="form-submit-enquiry-btn"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                <Send className="w-4 h-4" />
                <span>Submit Enquiry</span>
              </button>
            </div>

            <p className="text-center text-[11px] text-slate-500 font-medium">
              🔒 Your phone and details are protected. No spam guarantee.
            </p>
          </div>
        </form>
      ) : (
        /* Success State */
        <div className="text-center py-6 px-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-4">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
              Booking Request Received
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 mt-2">
              Thank You, {formData.name}!
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-1">
              Your request for <strong className="text-slate-800">{formData.serviceRequired}</strong> in <strong className="text-slate-800">{formData.location}</strong> has been assigned.
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-emerald-200/80 max-w-sm mx-auto text-left text-xs space-y-1.5 shadow-xs">
            <div className="flex justify-between text-slate-500">
              <span>Reference ID:</span>
              <span className="font-mono font-bold text-slate-900">{bookingRef}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Preferred Date:</span>
              <span className="font-semibold text-slate-900">{formData.preferredDate}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Phone:</span>
              <span className="font-semibold text-slate-900">{formData.phone}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Units:</span>
              <span className="font-semibold text-slate-900">{formData.unitCount} Unit(s)</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              id="success-whatsapp-chat-btn"
              href={buildWhatsAppUrl(formData)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect on WhatsApp</span>
            </a>

            <button
              id="book-another-btn"
              onClick={() => {
                setSubmitted(false);
                setFormData((prev) => ({ ...prev, name: '', phone: '', message: '' }));
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-xl text-xs transition-colors"
            >
              Book Another Service
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
