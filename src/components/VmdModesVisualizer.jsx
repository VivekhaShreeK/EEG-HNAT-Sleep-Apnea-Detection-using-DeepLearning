import React from 'react';
import { Layers, Activity, Radio, Zap } from 'lucide-react';
import { generateVMDModes } from '../services/vmdService';

export default function VmdModesVisualizer({ K = 4, vmdModes }) {
  const modes = vmdModes || generateVMDModes(K);

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-teal-500/40 p-6 shadow-2xl shadow-teal-950/20 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400">
            <Layers className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-heading font-extrabold text-white tracking-tight">
                VMD Decomposed Modes
              </h2>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-teal-950 text-teal-400 border border-teal-800">
                K = {K} IMFs
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Band-limited Intrinsic Mode Functions extracted via Variational Mode Decomposition
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
          <Radio className="w-4 h-4 text-teal-400" />
          <span>Sampling: 200 Hz • 6000 Samples/Mode</span>
        </div>
      </div>

      {/* Mode Waveform Charts Stack */}
      <div className="space-y-4">
        {modes.map((mode) => (
          <div
            key={mode.modeNumber}
            className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-3 hover:border-slate-700 transition-all shadow-md"
          >
            {/* Mode Card Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
              <div className="flex items-center space-x-3">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: mode.color }}
                />
                <span className="font-bold text-white text-sm">
                  {mode.modeName}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                  {mode.bandName}
                </span>
              </div>

              <div className="flex items-center space-x-3 text-[11px]">
                <span className="text-slate-400">
                  Center Freq: <strong className="text-teal-400">{mode.centerFreqHz} Hz</strong>
                </span>
                <span className="text-slate-400">
                  Band: <strong className="text-slate-200">{mode.frequencyRange}</strong>
                </span>
                <span className="px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800/60 font-bold">
                  Energy: {mode.energyPct}%
                </span>
              </div>
            </div>

            {/* SVG Mode Waveform Trace */}
            <div className="h-24 w-full bg-[#070c18] border border-slate-800/60 rounded-xl p-2 relative flex items-center overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 600 70" preserveAspectRatio="none">
                <line x1="0" y1="35" x2="600" y2="35" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <path
                  fill="none"
                  stroke={mode.color}
                  strokeWidth="1.8"
                  d={mode.timeData.map((pt, i) => {
                    const x = (i / (mode.timeData.length - 1)) * 600;
                    const y = 35 - pt.amplitude * 16;
                    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                  }).join(' ')}
                />
              </svg>

              <div className="absolute top-1.5 right-2 text-[9px] font-mono text-slate-400 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800">
                Mode {mode.modeNumber} Trace
              </div>
              <div className="absolute bottom-1 left-2 text-[9px] font-mono text-slate-500">0s</div>
              <div className="absolute bottom-1 right-2 text-[9px] font-mono text-slate-500">30s</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
