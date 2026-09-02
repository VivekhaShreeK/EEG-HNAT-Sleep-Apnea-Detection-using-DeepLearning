import React from 'react';
import { Radio, BarChart2, Activity } from 'lucide-react';
import { generateVMDModes } from '../services/vmdService';

export default function CenterFrequenciesChart({ K = 4, vmdModes }) {
  const modes = vmdModes || generateVMDModes(K);

  const maxFreq = Math.max(...modes.map(m => m.centerFreqHz)) * 1.25 || 50;

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <BarChart2 className="w-5 h-5 text-teal-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            Mode Center Frequencies (Hz)
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-teal-300 border border-slate-700 font-semibold">
          Omegas Optimization
        </span>
      </div>

      <p className="text-xs text-slate-400">
        Center frequency estimates ($\omega_k$) for each band-limited intrinsic mode extracted by the VMD optimization loop.
      </p>

      {/* Bar Chart Representation */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="space-y-3">
          {modes.map((mode) => {
            const barWidthPct = (mode.centerFreqHz / maxFreq) * 100;

            return (
              <div key={mode.modeNumber} className="space-y-1 text-xs font-mono">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="font-bold flex items-center">
                    <span className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: mode.color }} />
                    Mode {mode.modeNumber} ({mode.modeName})
                  </span>
                  <span className="font-bold text-teal-400">
                    {mode.centerFreqHz} Hz
                  </span>
                </div>

                <div className="w-full h-4 bg-slate-950 rounded-lg overflow-hidden p-0.5 border border-slate-800 relative">
                  <div
                    className="h-full rounded-md transition-all duration-500 shadow-md"
                    style={{
                      width: `${barWidthPct}%`,
                      backgroundColor: mode.color
                    }}
                  />
                  <span className="absolute right-2 top-0.5 text-[9px] text-slate-400 font-sans">
                    {mode.frequencyRange}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* X-axis Spectrum Scale */}
        <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-800">
          <span>0 Hz (DC)</span>
          <span>12.5 Hz (Theta/Alpha)</span>
          <span>25.0 Hz (Beta)</span>
          <span>50.0 Hz (Nyquist Limit)</span>
        </div>
      </div>
    </div>
  );
}
