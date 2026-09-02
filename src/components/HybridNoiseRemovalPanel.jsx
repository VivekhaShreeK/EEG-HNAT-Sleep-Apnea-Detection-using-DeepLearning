import React from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2, Sliders, RefreshCw, Zap } from 'lucide-react';

export default function HybridNoiseRemovalPanel({ onApplyNoiseRemoval, isNoiseRemoved = false, disabled = false }) {
  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-teal-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            Hybrid Noise Removal
          </h3>
        </div>
        <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full font-semibold border ${
          isNoiseRemoved
            ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
            : 'bg-slate-900 text-slate-400 border-slate-700'
        }`}>
          {isNoiseRemoved ? '✓ Noise removal completed' : 'READY'}
        </span>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800">
        Reduces unwanted myogenic artifacts, remnant ocular EOG blinks, and high-frequency noise spikes while strictly preserving sharp EEG transients and sleep apnea event characteristics.
      </p>

      {/* Visual Sequence Flow */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-[11px] font-mono overflow-x-auto gap-2">
        <div className="text-purple-300 font-bold bg-purple-950/60 px-2.5 py-1 rounded border border-purple-800/50">Wavelet-Processed EEG</div>
        <ArrowRight className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
        <div className="text-amber-300 font-bold bg-slate-900 px-2.5 py-1 rounded border border-slate-800">Noise Identification</div>
        <ArrowRight className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
        <div className="text-teal-300 font-bold bg-slate-900 px-2.5 py-1 rounded border border-slate-800">Hybrid Noise Removal</div>
        <ArrowRight className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
        <div className="text-emerald-300 font-bold bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800/50">Enhanced EEG</div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
          <Zap className="w-3.5 h-3.5 text-teal-400" />
          <span>Artifact Suppression: EOG Blinks + EMG Muscle Spikes</span>
        </div>

        <button
          onClick={onApplyNoiseRemoval}
          disabled={disabled}
          className={`px-4 py-2 rounded-xl text-xs font-heading font-bold transition-all flex items-center space-x-2 ${
            isNoiseRemoved
              ? 'bg-emerald-950 text-emerald-300 border border-emerald-800 hover:bg-emerald-900'
              : 'bg-teal-500 hover:bg-teal-400 text-slate-950 shadow-md shadow-teal-500/20'
          }`}
        >
          {isNoiseRemoved ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>✓ Noise Removal Completed</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-3.5 h-3.5 text-slate-950" />
              <span>Apply Noise Removal</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
