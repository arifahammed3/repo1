import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {type === 'privacy' ? (
              <ShieldCheck className="w-5 h-5 text-sky-400" />
            ) : (
              <FileText className="w-5 h-5 text-amber-400" />
            )}
            <h3 className="font-heading text-lg font-bold">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'} — CoolGlows
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-xs sm:text-sm text-slate-700 space-y-4 max-h-[70vh] overflow-y-auto leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p>
                <strong>Last Updated: 2026</strong>
              </p>
              <p>
                At CoolGlows (AC Comfort & Lighting Solutions), your privacy is of utmost importance to us. This Privacy Policy details how we collect, handle, and protect your information when booking our services in Kolkata.
              </p>
              <h4 className="font-heading font-bold text-slate-900 text-sm">1. Information Collection</h4>
              <p>
                When you request a service, AMC quotation, or sign inquiry via our website, WhatsApp, or phone, we collect details such as your name, mobile phone number, location/address in Kolkata, and service specifications.
              </p>
              <h4 className="font-heading font-bold text-slate-900 text-sm">2. Use of Information</h4>
              <p>
                Your contact details are strictly used to schedule technician visits, communicate quotation estimates, dispatch service teams, and provide AMC reminders. We never sell, rent, or trade your personal data with third-party advertisers.
              </p>
              <h4 className="font-heading font-bold text-slate-900 text-sm">3. Communications</h4>
              <p>
                By providing your number, you consent to receive direct service updates and estimate details via SMS, phone call, or WhatsApp regarding your requested AC or lighting work.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Last Updated: 2026</strong>
              </p>
              <p>
                Welcome to CoolGlows. By using our website or booking AC services, AMC contracts, or Signage solutions in Kolkata, you agree to the following terms:
              </p>
              <h4 className="font-heading font-bold text-slate-900 text-sm">1. Service Scope & Quotations</h4>
              <p>
                Initial cost estimates provided online or over phone are tentative. Exact final pricing depends on on-site inspection of equipment, copper pipe lengths, spare parts requirement, and gas pressure levels. Our technician presents the itemized estimate before commencing major work.
              </p>
              <h4 className="font-heading font-bold text-slate-900 text-sm">2. Warranty & Spare Parts</h4>
              <p>
                CoolGlows provides warranty on replaced genuine spare parts and technician workmanship as per the specific service receipt provided. Gas charging involves nitrogen leak testing prior to charging.
              </p>
              <h4 className="font-heading font-bold text-slate-900 text-sm">3. Annual Maintenance Contracts (AMC)</h4>
              <p>
                AMC packages include scheduled periodic maintenance visits. Breakdown callouts are prioritized for AMC plan holders during operational hours.
              </p>
              <h4 className="font-heading font-bold text-slate-900 text-sm">4. Signage & Fabrication</h4>
              <p>
                Custom LED signboards and flex banners are fabricated upon client design approval and advance payment according to project milestone terms.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
