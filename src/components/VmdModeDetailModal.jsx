import React from 'react';
import { X, Layers, Clock, Activity, CheckCircle2, Radio } from 'lucide-react';

export default function VmdModeDetailModal({ mode, recordId = "tr03-0005", epochId = "Epoch 001", onClose }) {
  if (!mode) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="bg-[#0b1021] border border-teal-500/40 rounded-2xl w-full max-w-3xl shadow-2xl shadow-teal-950/50 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-heading font-bold text-white">
                  VMD Mode Details: {mode.modeName}
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  {mode.status}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                Record: {recordId} • {epochId} • Center Freq: {mode.centerFreqHz} Hz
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
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Mode Designation</span>
              <span className="font-bold text-teal-400 text-sm">Mode {mode.modeNumber}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Center Frequency</span>
              <span className="font-bold text-cyan-300 text-sm">{mode.centerFreqHz} Hz</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Relative Energy</span>
              <span className="font-bold text-emerald-400 text-sm">{mode.energyPct}%</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 block text-[11px]">Number of Samples</span>
              <span className="font-bold text-slate-200">{mode.samples} samples</span>
            </div>
          </div>

          {/* Sub-band Information Box */}
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1 text-xs">
            <span className="font-mono font-bold text-teal-400 block">{mode.bandName}</span>
            <span className="text-slate-300 block font-mono">Frequency Sub-band Range: {mode.frequencyRange}</span>
          </div>

          {/* Zoomed Mode Trace */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-heading font-bold text-slate-300 uppercase tracking-wider flex items-center">
                <Activity className="w-4 h-4 text-teal-400 mr-1.5" />
                VMD Mode {mode.modeNumber} Waveform Trace (6000 Samples @ 200 Hz)
              </h4>
              <span className="text-[10px] font-mono text-teal-400 bg-teal-950 px-2 py-0.5 rounded border border-teal-800">
                Mode {mode.modeNumber} IMF
              </span>
            </div>

            <div className="h-44 w-full bg-[#070c18] border border-slate-800 rounded-xl p-3 relative flex items-center overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 600 120" preserveAspectRatio="none">
                <line x1="0" y1="60" x2="600" y2="60" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                <path
                  fill="none"
                  stroke={mode.color}
                  strokeWidth="2.0"
                  d={mode.timeData.map((pt, i) => {
                    const x = (i / (mode.timeData.length - 1)) * 600;
                    const y = 60 - pt.amplitude * 30;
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
            Intrinsic Mode Function ready for CNN feature extraction (Module 5)
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors"
          >
            Close Mode Details
          </button>
        </div>
      </div>
    </div>
  );
}
