import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export default function DataFlowToModule7({ onNavigateToModule7, isProcessed = false }) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const timelineSteps = [
    { title: "CNN Feature Representation Received", status: "Completed" },
    { title: "Feature Sequence Prepared", status: "Completed" },
    { title: "BiLSTM Temporal Learning Completed", status: "Completed" },
    { title: "Neural Attention Completed", status: "Completed" },
    { title: "Context Vector Generated", status: "Completed" },
    { title: "Ready for Classification & Evaluation", status: "Next Stage" }
  ];

  const handleConfirm = () => {
    setShowConfirmModal(false);
    if (onNavigateToModule7) {
      onNavigateToModule7();
    }
  };

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-6 shadow-xl shadow-black/40 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-heading font-bold text-white tracking-tight">
              Ready for Sleep Apnea Classification
            </h3>
            <p className="text-xs text-slate-400">
              Hand-off pipeline sequence for Module 7: Sleep Apnea Classification & Evaluation
            </p>
          </div>
        </div>

        <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-bold">
          <Sparkles className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
          Module 6 Completed
        </div>
      </div>

      {/* Timeline Flow */}
      <div className="overflow-x-auto py-2">
        <div className="flex items-center min-w-[750px] justify-between px-2">
          {timelineSteps.map((step, idx) => {
            const isLast = idx === timelineSteps.length - 1;
            return (
              <React.Fragment key={idx}>
                <div className="flex flex-col items-center text-center max-w-[130px]">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                    !isLast
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                      : 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40 animate-pulse'
                  }`}>
                    {!isLast ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </div>

                  <span className={`text-[11px] font-semibold mt-2 ${
                    !isLast ? 'text-slate-200' : 'text-cyan-300 font-bold'
                  }`}>
                    {step.title}
                  </span>

                  <span className={`text-[9px] font-mono mt-0.5 ${
                    !isLast ? 'text-emerald-400' : 'text-cyan-400'
                  }`}>
                    {!isLast ? '✓ Done' : '→ Next'}
                  </span>
                </div>

                {!isLast && (
                  <div className="flex-1 px-1 flex items-center justify-center">
                    <div className="h-0.5 w-full bg-gradient-to-r from-emerald-500/50 to-cyan-500/50 relative">
                      <ArrowRight className="w-3 h-3 text-cyan-400 absolute right-0 -top-1.5" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Continue to Classification Button */}
      <div className="flex justify-end pt-2">
        <button
          onClick={() => setShowConfirmModal(true)}
          className="group relative inline-flex items-center space-x-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 text-slate-950 font-heading font-extrabold text-sm tracking-wide shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          <span>Continue to Classification</span>
          <ArrowRight className="w-4 h-4 text-slate-950 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0b1021] border border-cyan-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl shadow-cyan-950/50 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-bold text-white">
                  BiLSTM & Neural Attention Complete
                </h3>
                <span className="text-xs font-mono text-emerald-400">
                  Ready for Sleep Apnea Classification
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
              <p className="font-semibold text-slate-200">
                BiLSTM and Neural Attention processing completed successfully.
              </p>
              <p className="text-slate-400 leading-relaxed">
                The attention-weighted feature representation is ready for Sleep Apnea classification and evaluation (Module 7).
              </p>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="inline-flex items-center space-x-2 px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-heading font-bold transition-all shadow-md shadow-cyan-500/20"
              >
                <span>Proceed to Module 7</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
