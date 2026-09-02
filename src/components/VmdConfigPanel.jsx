import React from 'react';
import { Sliders, Settings, HelpCircle, RefreshCw } from 'lucide-react';

export default function VmdConfigPanel({ params, onChangeParams, disabled = false }) {
  const handleKChange = (e) => {
    const val = parseInt(e.target.value, 10) || 4;
    onChangeParams({ ...params, K: Math.max(2, Math.min(8, val)) });
  };

  const handleAlphaChange = (e) => {
    const val = parseInt(e.target.value, 10) || 2000;
    onChangeParams({ ...params, alpha: val });
  };

  const handleTauChange = (e) => {
    const val = parseFloat(e.target.value) || 0;
    onChangeParams({ ...params, tau: val });
  };

  const handleDCToggle = () => {
    onChangeParams({ ...params, DC: params.DC === 0 ? 1 : 0 });
  };

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <Settings className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            VMD Parameters
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
          vmd(alpha=2000, tau=0, K=4, DC=0, init=1, tol=1e-7)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
        {/* 1. Number of Modes (K) */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200">Number of Modes (K)</span>
            <span className="text-[10px] text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800 font-bold">Default: 4</span>
          </div>
          <input
            type="number"
            min="2"
            max="8"
            value={params.K}
            onChange={handleKChange}
            disabled={disabled}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-bold text-cyan-300 focus:outline-none focus:border-cyan-500 disabled:opacity-50"
          />
          <span className="text-[10px] text-slate-400 block font-sans">Predefined number of band-limited IMFs</span>
        </div>

        {/* 2. Penalty Factor (Alpha) */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200">Penalty Factor (Alpha)</span>
            <span className="text-[10px] text-purple-400 bg-purple-950 px-1.5 py-0.5 rounded border border-purple-800 font-bold">Default: 2000</span>
          </div>
          <input
            type="number"
            step="100"
            min="500"
            max="10000"
            value={params.alpha}
            onChange={handleAlphaChange}
            disabled={disabled}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-bold text-purple-300 focus:outline-none focus:border-purple-500 disabled:opacity-50"
          />
          <span className="text-[10px] text-slate-400 block font-sans">Controls bandwidth constraint tightness</span>
        </div>

        {/* 3. Noise Tolerance (Tau) */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200">Noise Tolerance (Tau)</span>
            <span className="text-[10px] text-teal-400 bg-teal-950 px-1.5 py-0.5 rounded border border-teal-800 font-bold">Default: 0</span>
          </div>
          <input
            type="number"
            step="0.1"
            min="0"
            max="1"
            value={params.tau}
            onChange={handleTauChange}
            disabled={disabled}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-bold text-teal-300 focus:outline-none focus:border-teal-500 disabled:opacity-50"
          />
          <span className="text-[10px] text-slate-400 block font-sans">Dual ascent step size (0 = exact reconstruction)</span>
        </div>

        {/* 4. DC Component */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200">DC Component</span>
            <span className="text-[10px] text-slate-400 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">DC=0</span>
          </div>
          <button
            onClick={handleDCToggle}
            disabled={disabled}
            className={`w-full py-1.5 px-3 rounded-lg font-bold text-xs transition-all ${
              params.DC === 1
                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                : 'bg-slate-950 text-slate-400 border border-slate-800'
            }`}
          >
            {params.DC === 1 ? 'Enabled (DC Mode Fixed)' : 'Disabled (DC=0)'}
          </button>
          <span className="text-[10px] text-slate-400 block font-sans">Imposes zero DC offset in first mode</span>
        </div>

        {/* 5. Initialization */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200">Initialization (init)</span>
            <span className="text-[10px] text-emerald-400 bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800">init=1</span>
          </div>
          <select
            value={params.init || 1}
            onChange={(e) => onChangeParams({ ...params, init: Number(e.target.value) })}
            disabled={disabled}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-bold text-emerald-300 focus:outline-none focus:border-emerald-500 disabled:opacity-50"
          >
            <option value={1}>Uniform Center Freq (init=1)</option>
            <option value={0}>All Zeros (init=0)</option>
            <option value={2}>Random Freq (init=2)</option>
          </select>
          <span className="text-[10px] text-slate-400 block font-sans">Omegas uniform initialization</span>
        </div>

        {/* 6. Convergence Tolerance (Tol) */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200">Convergence Tol</span>
            <span className="text-[10px] text-purple-400 bg-purple-950 px-1.5 py-0.5 rounded border border-purple-800">tol=1e-7</span>
          </div>
          <input
            type="text"
            value={params.tol || "1e-7"}
            onChange={(e) => onChangeParams({ ...params, tol: e.target.value })}
            disabled={disabled}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-bold text-purple-300 focus:outline-none focus:border-purple-500 disabled:opacity-50"
          />
          <span className="text-[10px] text-slate-400 block font-sans">Stopping criterion for optimization loop</span>
        </div>
      </div>
    </div>
  );
}
