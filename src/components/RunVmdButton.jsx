import React from 'react';
import { Play, Loader2, CheckCircle2, Layers } from 'lucide-react';

export default function RunVmdButton({
  onRunVMD,
  isProcessing,
  isCompleted,
  progress,
  currentStageText
}) {
  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-teal-500/40 p-5 shadow-xl shadow-teal-950/20 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-heading font-bold text-white tracking-tight flex items-center">
            <Layers className="w-5 h-5 text-teal-400 mr-2 animate-pulse" />
            Execute Variational Mode Decomposition Pipeline
          </h3>
          <p className="text-xs text-slate-400">
            Decompose Module 3 enhanced EEG signal into K=4 band-limited intrinsic mode functions (IMFs) for multi-scale feature extraction.
          </p>
        </div>

        <button
          onClick={onRunVMD}
          disabled={isProcessing}
          className={`px-6 py-3.5 rounded-xl font-heading font-extrabold text-sm tracking-wide transition-all shadow-lg flex items-center justify-center space-x-2.5 ${
            isProcessing
              ? 'bg-teal-950 text-teal-400 border border-teal-500/50 cursor-wait'
              : isCompleted
              ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-emerald-500/20'
              : 'bg-teal-500 text-slate-950 hover:bg-teal-400 shadow-teal-500/25 hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-teal-400" />
              <span>Decomposing Modes...</span>
            </>
          ) : isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
              <span>Re-Run VMD Decomposition</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 text-slate-950 fill-slate-950" />
              <span>Run VMD Decomposition</span>
            </>
          )}
        </button>
      </div>

      {(isProcessing || isCompleted) && (
        <div className="pt-3 border-t border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-teal-300 font-semibold flex items-center">
              {isProcessing && <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5 text-teal-400" />}
              {currentStageText || "VMD Ready"}
            </span>
            <span className="text-emerald-400 font-bold">{progress}%</span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden p-0.5 border border-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 via-emerald-400 to-cyan-400 transition-all duration-300 shadow-[0_0_12px_rgba(20,184,166,0.6)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
