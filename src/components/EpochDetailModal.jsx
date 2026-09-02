import React from 'react';
import { X, Layers, Clock, Cpu, CheckCircle2, Activity } from 'lucide-react';

export default function EpochDetailModal({ epoch, recordId = "tr03-0005", onClose }) {
  if (!epoch) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="bg-[#0b1021] border border-cyan-500/40 rounded-2xl w-full max-w-3xl shadow-2xl shadow-cyan-950/50 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-heading font-bold text-white">
                  Epoch Details: {epoch.epochId}
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  {epoch.status}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                Record: {recordId} • Window: {epoch.startTime} – {epoch.endTime} ({epoch.startSec}s – {epoch.endSec}s)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Metadata Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 block text-[11px] font-mono">Epoch Number</span>
              <span className="font-mono font-bold text-purple-400 text-sm">{epoch.epochId}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 block text-[11px] font-mono">Time Window</span>
              <span className="font-mono text-cyan-300 font-semibold">{epoch.startTime} – {epoch.endTime}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 block text-[11px] font-mono">Number of Samples</span>
              <span className="font-mono text-emerald-400 font-semibold">{epoch.samples} samples</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 block text-[11px] font-mono">Sampling Frequency</span>
              <span className="font-mono text-slate-200 font-semibold">{epoch.samplingRate || "200 Hz"}</span>
            </div>
          </div>

          {/* Epoch Waveform Preview Trace */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-heading font-bold text-slate-300 uppercase tracking-wider flex items-center">
                <Activity className="w-4 h-4 text-cyan-400 mr-1.5" />
                30-Second Preprocessed EEG Waveform (6000 Samples @ 200 Hz)
              </h4>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                Channel: EEG F3-M2
              </span>
            </div>

            <div className="h-44 w-full bg-[#070c18] border border-slate-800 rounded-xl p-3 relative flex items-center overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 600 120" preserveAspectRatio="none">
                {/* Background grid */}
                <line x1="0" y1="60" x2="600" y2="60" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                <line x1="150" y1="0" x2="150" y2="120" stroke="rgba(255,255,255,0.05)" />
                <line x1="300" y1="0" x2="300" y2="120" stroke="rgba(255,255,255,0.05)" />
                <line x1="450" y1="0" x2="450" y2="120" stroke="rgba(255,255,255,0.05)" />

                {/* Preprocessed Z-score epoch trace */}
                <path
                  fill="none"
                  stroke="#00f2fe"
                  strokeWidth="1.8"
                  d={Array.from({ length: 100 }).map((_, i) => {
                    const x = i * 6;
                    const t = (i / 100) * 30;
                    const y = 60 + Math.sin(t * 8) * 22 + Math.cos(t * 18) * 10 + Math.sin(t * 2.5) * 15;
                    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                  }).join(' ')}
                />
              </svg>

              <div className="absolute bottom-2 left-3 text-[10px] font-mono text-slate-500">0s</div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-mono text-slate-500">15s</div>
              <div className="absolute bottom-2 right-3 text-[10px] font-mono text-slate-500">30s</div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-900/80 border-t border-slate-800 flex justify-between items-center">
          <span className="text-xs font-mono text-slate-400">
            Epoch segmented & ready for VMD decomposition
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors"
          >
            Close Epoch Details
          </button>
        </div>
      </div>
    </div>
  );
}
