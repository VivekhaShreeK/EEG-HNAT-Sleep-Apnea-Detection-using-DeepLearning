import React from 'react';
import { Info, Layers } from 'lucide-react';

export default function VmdExplanationCard() {
  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-cyan-500/30 p-5 shadow-xl shadow-cyan-950/20 flex items-start space-x-4">
      <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex-shrink-0 mt-0.5">
        <Layers className="w-6 h-6 animate-pulse" />
      </div>

      <div className="space-y-1">
        <div className="flex items-center space-x-2">
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            What is VMD?
          </h3>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
            Signal Processing Concept
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Variational Mode Decomposition (VMD) decomposes a complex EEG signal into a predefined number of band-limited intrinsic modes, allowing different frequency components of the signal to be analyzed separately.
        </p>
      </div>
    </div>
  );
}
