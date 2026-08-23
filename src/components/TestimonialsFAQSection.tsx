import React, { useState } from 'react';
import {
  Star,
  Quote,
  ChevronDown,
  HelpCircle,
  Sparkles,
  MessageCircle,
  CheckCircle2,
  MapPin
} from 'lucide-react';
import { TESTIMONIALS, FAQS, COMPANY_DETAILS, buildQuickWhatsApp } from '../data/businessData';

export const TestimonialsFAQSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [activeFaqCategory, setActiveFaqCategory] = useState<string>('all');

  const filteredFaqs = FAQS.filter(
    (faq) => activeFaqCategory === 'all' || faq.category === activeFaqCategory
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ⭐ TESTIMONIALS */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3 border border-amber-200">
            <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
            Kolkata Customer Reviews
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Trusted by Homes & Businesses Across <span className="text-sky-600">Kolkata</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Read what our clients say about our AC servicing, AMC management, and LED signage installations.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">{test.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic mb-4">
                  "{test.feedback}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <h4 className="font-heading font-bold text-sm text-slate-900">
                  {test.name}
                </h4>
                <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-sky-500" />
                  <span>{test.location}</span>
                </div>
                <div className="mt-1.5 inline-block text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                  {test.serviceUsed}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ❓ FAQS ACCORDION */}
        <div className="max-w-4xl mx-auto pt-10 border-t border-slate-200">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
              Frequently Asked Questions
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
              Got Questions? We Have Answers.
            </h3>
          </div>

          {/* FAQ Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8 text-xs font-bold">
            {[
              { id: 'all', label: 'All Questions' },
              { id: 'ac', label: 'AC Servicing & Gas' },
              { id: 'amc', label: 'Annual AMC Contracts' },
              { id: 'signage', label: 'Signboards & Lighting' },
              { id: 'booking', label: 'Booking & Dispatch' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFaqCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl border transition-all ${
                  activeFaqCategory === cat.id
                    ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-slate-900 hover:text-sky-600 transition-colors focus:outline-hidden"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-sky-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50 animate-in fade-in duration-150">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Help box */}
          <div className="mt-8 text-center bg-sky-50/70 rounded-2xl p-4 border border-sky-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-slate-700 font-medium">
              Have a specific question not listed here? Chat directly with our service team.
            </span>
            <a
              id="faq-whatsapp-btn"
              href={buildQuickWhatsApp("Hello CoolGlows, I have a question regarding your services in Kolkata.")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 shrink-0 shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
