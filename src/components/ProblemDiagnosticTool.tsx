import React, { useState } from 'react';
import {
  AlertCircle,
  Wrench,
  CheckCircle2,
  Clock,
  ArrowRight,
  MessageCircle,
  Sparkles,
  HelpCircle,
  Snowflake,
  Lightbulb
} from 'lucide-react';
import { DIAGNOSTIC_ISSUES, COMPANY_DETAILS } from '../data/businessData';

interface ProblemDiagnosticToolProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const ProblemDiagnosticTool: React.FC<ProblemDiagnosticToolProps> = ({ onOpenBooking }) => {
  const [selectedIssueId, setSelectedIssueId] = useState<string>(DIAGNOSTIC_ISSUES[0].id);

  const selectedIssue = DIAGNOSTIC_ISSUES.find((i) => i.id === selectedIssueId) || DIAGNOSTIC_ISSUES[0];

  const handleWhatsAppDiagnosis = () => {
    const msg = `Hello CoolGlows, I am facing an issue with my AC / Lighting in Kolkata:

Symptom: ${selectedIssue.symptom}
Urgency: ${selectedIssue.urgency}

Please send a technician for inspection & repair.`;

    const url = `https://wa.me/${COMPANY_DETAILS.whatsappRaw}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="py-14 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-700 shadow-2xl">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-bold uppercase tracking-wider mb-2">
              <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
              Quick Symptom Diagnostic
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
              Is Your AC or Lighting Giving Trouble?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">
              Select what is happening to understand the probable cause and get fast technician dispatch in Kolkata.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Symptom selector list */}
            <div className="lg:col-span-6 space-y-2.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Click Your Symptom:
              </label>
              {DIAGNOSTIC_ISSUES.map((issue) => {
                const isSelected = issue.id === selectedIssueId;
                return (
                  <button
                    key={issue.id}
                    id={`symptom-${issue.id}`}
                    onClick={() => setSelectedIssueId(issue.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-400 shadow-md ring-1 ring-sky-300/30'
                        : 'bg-slate-900/80 hover:bg-slate-900 text-slate-300 border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {issue.category === 'ac' ? (
                          <Snowflake className="w-4 h-4" />
                        ) : (
                          <Lightbulb className="w-4 h-4" />
                        )}
                      </div>
                      <span className="text-xs sm:text-sm font-semibold">
                        {issue.symptom}
                      </span>
                    </div>

                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      issue.urgency === 'Immediate'
                        ? 'bg-rose-500 text-white'
                        : issue.urgency === 'High'
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-700 text-slate-200'
                    }`}>
                      {issue.urgency}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Diagnosis Result Card */}
            <div className="lg:col-span-6 bg-slate-950 p-6 rounded-2xl border border-slate-700 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-widest text-sky-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Technician Assessment
                </span>
                <span className="text-xs text-slate-400">
                  Priority: <strong className="text-white">{selectedIssue.urgency}</strong>
                </span>
              </div>

              <div>
                <h4 className="font-heading text-lg font-bold text-white">
                  {selectedIssue.symptom}
                </h4>
                <p className="text-xs text-slate-400 mt-2">
                  <strong className="text-slate-200">Probable Cause:</strong> {selectedIssue.possibleCause}
                </p>
              </div>

              <div className="p-3.5 bg-sky-950/50 rounded-xl border border-sky-800/60 text-xs text-sky-200">
                <strong className="text-sky-300 block mb-0.5">Recommended Action:</strong>
                {selectedIssue.actionRecommended}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  id="book-diagnosis-service-btn"
                  onClick={() => onOpenBooking(`Repair for: ${selectedIssue.symptom}`)}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Wrench className="w-4 h-4" />
                  <span>Book Inspection Visit</span>
                </button>

                <button
                  type="button"
                  id="whatsapp-diagnosis-btn"
                  onClick={handleWhatsAppDiagnosis}
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask on WhatsApp</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
