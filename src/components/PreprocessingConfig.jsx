import React from 'react';
import { Sliders, HelpCircle, Check, Shield, Layers, RefreshCw } from 'lucide-react';

export default function PreprocessingConfig({ params, onChangeParams, disabled = false }) {
  const handleLowCutoffChange = (e) => {
    const val = parseFloat(e.target.value) || 0.1;
    onChangeParams({ ...params, lowCutoff: val });
  };

  const handleHighCutoffChange = (e) => {
    const val = parseFloat(e.target.value) || 30;
    onChangeParams({ ...params, highCutoff: val });
  };

  const handleZScoreToggle = () => {
    onChangeParams({ ...params, enableZScore: !params.enableZScore });
  };

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <Sliders className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            Preprocessing Parameters
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
          Butterworth & Z-Score
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* 1. Band-pass Filter */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-heading font-bold text-white uppercase tracking-wider flex items-center">
              <Sliders className="w-3.5 h-3.5 text-cyan-400 mr-1.5" />
              Band-pass Filter
            </h4>
            <span className="text-[10px] font-mono text-cyan-400">Order 4</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-mono text-slate-400 block mb-1">
                Low Cutoff (Hz)
              </label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                max="10"
                value={params.lowCutoff}
                onChange={handleLowCutoffChange}
                disabled={disabled}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500 disabled:opacity-50"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-slate-400 block mb-1">
                High Cutoff (Hz)
              </label>
              <input
                type="number"
                step="1"
                min="15"
                max="100"
                value={params.highCutoff}
                onChange={handleHighCutoffChange}
                disabled={disabled}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500 disabled:opacity-50"
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-950/60 p-2 rounded border border-slate-800/50">
            Removes unwanted low-frequency drift and high-frequency noise.
          </p>
        </div>

        {/* 2. Normalization */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-heading font-bold text-white uppercase tracking-wider flex items-center">
              <Shield className="w-3.5 h-3.5 text-teal-400 mr-1.5" />
              Normalization
            </h4>
            <span className="text-[10px] font-mono text-emerald-400">Standardized</span>
          </div>

          <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div>
              <span className="text-xs font-semibold text-slate-200 block">Z-score Normalization</span>
              <span className="text-[10px] font-mono text-slate-400">Standard Scaling</span>
            </div>
            <button
              onClick={handleZScoreToggle}
              disabled={disabled}
              className={`px-3 py-1 rounded-md text-xs font-mono font-bold transition-all ${
                params.enableZScore
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-slate-800 text-slate-400 border border-slate-700'
              }`}
            >
              {params.enableZScore ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-teal-300 bg-slate-950/60 p-2 rounded border border-slate-800/50">
            <span>Mean → 0</span>
            <span>Standard Deviation → 1</span>
          </div>
        </div>

        {/* 3. Epoch Segmentation */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-heading font-bold text-white uppercase tracking-wider flex items-center">
              <Layers className="w-3.5 h-3.5 text-purple-400 mr-1.5" />
              Epoch Segmentation
            </h4>
            <span className="text-[10px] font-mono text-purple-400">AASM Standard</span>
          </div>

          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-200">Epoch Duration</span>
            <span className="text-xs font-mono font-bold text-purple-300 px-2 py-0.5 rounded bg-purple-950 border border-purple-800/50">
              30 seconds
            </span>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-950/60 p-2 rounded border border-slate-800/50">
            30-second EEG windows (6000 samples @ 200 Hz).
          </p>
        </div>
      </div>
    </div>
  );
}
