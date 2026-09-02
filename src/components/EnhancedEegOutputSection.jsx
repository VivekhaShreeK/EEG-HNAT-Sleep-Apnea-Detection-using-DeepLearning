import React from 'react';
import { Sparkles, CheckCircle2, ArrowRight, Activity, Database, Cpu } from 'lucide-react';

export default function EnhancedEegOutputSection({
  recordId = "tr03-0005",
  epochId = "Epoch 001",
  isEnhanced = false
}) {
  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-emerald-500/30 p-5 shadow-xl shadow-black/40 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base font-heading font-bold text-white">
                Enhanced EEG Signal Output
              </h3>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-semibold border ${
                isEnhanced
                  ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                  : 'bg-slate-900 text-slate-400 border-slate-700'
              }`}>
                {isEnhanced ? '✓ Enhancement Completed' : 'Awaiting Pipeline Execution'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              EEG-HNAT reconstructed signal ready for VMD decomposition (Module 4)
            </p>
          </div>
        </div>

        <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold flex items-center self-start sm:self-auto">
          Output: Ready for VMD Decomposition
          <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
        </span>
      </div>

      {/* Specifications Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono">
        <div>
          <span className="text-slate-400 block text-[11px]">Record ID</span>
          <span className="font-bold text-white text-sm">{recordId}</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[11px]">Epoch ID</span>
          <span className="font-bold text-purple-400">{epochId}</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[11px]">Sampling Frequency</span>
          <span className="font-bold text-emerald-400">200 Hz</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[11px]">Number of Samples</span>
          <span className="font-bold text-cyan-400">6000 samples</span>
        </div>
      </div>

      {/* Waveform Output Display */}
      <div className="h-44 w-full bg-[#070c18] border border-slate-800 rounded-xl p-3 relative flex items-center overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 600 120" preserveAspectRatio="none">
          <line x1="0" y1="60" x2="600" y2="60" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
          <line x1="150" y1="0" x2="150" y2="120" stroke="rgba(255,255,255,0.04)" />
          <line x1="300" y1="0" x2="300" y2="120" stroke="rgba(255,255,255,0.04)" />
          <line x1="450" y1="0" x2="450" y2="120" stroke="rgba(255,255,255,0.04)" />

          <path
            fill="none"
            stroke="#34d399"
            strokeWidth="2.0"
            d={Array.from({ length: 100 }).map((_, i) => {
              const x = i * 6;
              const t = (i / 100) * 30;
              const y = 60 - (Math.sin(t * 10) * 22 + Math.sin(t * 1.8) * 35 + Math.cos(t * 22) * 10);
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
          />
        </svg>

        <div className="absolute top-2 right-3 text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
          EEG-HNAT Enhanced Signal Trace
        </div>
      </div>
    </div>
  );
}
