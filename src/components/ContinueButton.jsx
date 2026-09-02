import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContinueButton({ onNavigateToModule2 }) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleConfirm = () => {
    setShowConfirmModal(false);
    if (onNavigateToModule2) {
      onNavigateToModule2();
    }
  };

  return (
    <>
      {/* Floating / Sticky Bottom Bar or Button Container */}
      <div className="flex justify-end pt-4 pb-8">
        <button
          onClick={() => setShowConfirmModal(true)}
          className="group relative inline-flex items-center space-x-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 text-slate-950 font-heading font-extrabold text-sm tracking-wide shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          <span>Continue to Module 2</span>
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
                  Dataset Collection Complete
                </h3>
                <span className="text-xs font-mono text-emerald-400">
                  Ready for EEG Preprocessing
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
              <p className="font-semibold text-slate-200">
                Dataset collection completed successfully.
              </p>
              <p className="text-slate-400 leading-relaxed">
                2000 EEG records are ready for preprocessing (bandpass filtering, artifact removal, and signal resampling).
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
                <span>Proceed to Module 2</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
