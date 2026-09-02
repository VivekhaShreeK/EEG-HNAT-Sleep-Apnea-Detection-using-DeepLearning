import React from 'react';
import { Layers, Activity, Cpu } from 'lucide-react';
import { getWaveletComponents } from '../services/eegHnatService';

export default function WaveletComponentsVisualizer({ decompositionLevel = 4 }) {
  const components = getWaveletComponents(decompositionLevel);

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <Layers className="w-5 h-5 text-purple-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            Multi-Level Wavelet Decomposition Components
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-slate-900 text-purple-300 border border-slate-700 font-semibold">
          Level {decompositionLevel} DWT Sub-bands
        </span>
      </div>

      <div className="space-y-3">
        {components.map((comp, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-2 hover:border-slate-700 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: comp.color }} />
                <span className="font-mono font-bold text-white">{comp.levelName}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                  {comp.frequencyBand}
                </span>
              </div>
              <span className="text-[11px] text-slate-400">{comp.description}</span>
            </div>

            {/* Micro SVG Wavelet Component Trace */}
            <div className="h-16 w-full bg-[#070c18] border border-slate-800/60 rounded-lg p-1.5 flex items-center overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 600 50" preserveAspectRatio="none">
                <line x1="0" y1="25" x2="600" y2="25" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <path
                  fill="none"
                  stroke={comp.color}
                  strokeWidth="1.5"
                  d={comp.data.map((pt, i) => {
                    const x = (i / (comp.data.length - 1)) * 600;
                    const y = 25 - pt.value * 12;
                    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                  }).join(' ')}
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
