import React from 'react';
import { Play, Loader2, CheckCircle2, Sliders } from 'lucide-react';

export default function ProcessButton({
  onStartPreprocessing,
  isProcessing,
  isCompleted,
  progress,
  currentStageText
}) {
  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-heading font-bold text-white tracking-tight flex items-center">
            <Sliders className="w-5 h-5 text-cyan-400 mr-2" />
            Execute Signal Preprocessing Pipeline
          </h3>
          <p className="text-xs text-slate-400">
            Apply Butterworth band-pass filtering (0.5–45 Hz), Z-score scaling, and 30s epoch segmentation.
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={onStartPreprocessing}
          disabled={isProcessing}
          className={`px-6 py-3.5 rounded-xl font-heading font-extrabold text-sm tracking-wide transition-all shadow-lg flex items-center justify-center space-x-2.5 ${
            isProcessing
              ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/50 cursor-wait'
              : isCompleted
              ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-emerald-500/20'
              : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-cyan-500/25 hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
              <span>Preprocessing Signal...</span>
            </>
          ) : isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
              <span>Re-Run Preprocessing</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 text-slate-950 fill-slate-950" />
              <span>Start Preprocessing</span>
            </>
          )}
        </button>
      </div>

      {/* Animated Progress Bar & Staged Status */}
      {(isProcessing || isCompleted) && (
        <div className="pt-3 border-t border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-300 font-semibold flex items-center">
              {isProcessing && <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5 text-cyan-400" />}
              {currentStageText || "Processing ready"}
            </span>
            <span className="text-emerald-400 font-bold">{progress}%</span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden p-0.5 border border-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 transition-all duration-300 shadow-[0_0_12px_rgba(6,182,212,0.6)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
