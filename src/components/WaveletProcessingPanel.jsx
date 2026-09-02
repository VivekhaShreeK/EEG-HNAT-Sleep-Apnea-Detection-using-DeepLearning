import React from 'react';
import { Cpu, Layers, Sliders, ArrowRight, HelpCircle } from 'lucide-react';

export default function WaveletProcessingPanel({ params, onChangeParams, disabled = false }) {
  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-purple-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            Adaptive Wavelet Processing
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-800">
          Discrete Wavelet Transform (DWT)
        </span>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800">
        Transforms the EEG signal into multi-scale wavelet components to improve representation of signal characteristics across different frequency scales prior to hybrid noise filtering.
      </p>

      {/* Visual Sequence Flow */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-[11px] font-mono overflow-x-auto gap-2">
        <div className="text-cyan-400 font-bold bg-slate-900 px-2.5 py-1 rounded border border-slate-800">Input EEG</div>
        <ArrowRight className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
        <div className="text-purple-300 font-bold bg-purple-950/60 px-2.5 py-1 rounded border border-purple-800/50">Wavelet Decomposition</div>
        <ArrowRight className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
        <div className="text-teal-300 font-bold bg-slate-900 px-2.5 py-1 rounded border border-slate-800">Wavelet Components</div>
        <ArrowRight className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
        <div className="text-emerald-300 font-bold bg-slate-900 px-2.5 py-1 rounded border border-slate-800">Adaptive Processing</div>
        <ArrowRight className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
        <div className="text-cyan-300 font-bold bg-slate-900 px-2.5 py-1 rounded border border-slate-800">Reconstructed Signal</div>
      </div>

      {/* Wavelet Parameters Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Wavelet Family */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-200">Wavelet Family</span>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800">Configurable</span>
          </div>
          <select
            value={params.waveletFamily || 'sym4'}
            onChange={(e) => onChangeParams({ ...params, waveletFamily: e.target.value })}
            disabled={disabled}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-purple-300 focus:outline-none focus:border-purple-500 disabled:opacity-50"
          >
            <option value="sym4">Symlet 4 (sym4)</option>
            <option value="db4">Daubechies 4 (db4)</option>
            <option value="coif3">Coiflet 3 (coif3)</option>
            <option value="bior3.5">Biorthogonal 3.5 (bior3.5)</option>
          </select>
          <span className="text-[10px] text-slate-400 block">Optimal phase linearity for EEG transients</span>
        </div>

        {/* Decomposition Level */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-200">Decomposition Level</span>
            <span className="text-[10px] font-mono text-purple-400 bg-purple-950 px-1.5 py-0.5 rounded border border-purple-800">Configurable</span>
          </div>
          <select
            value={params.decompositionLevel || 4}
            onChange={(e) => onChangeParams({ ...params, decompositionLevel: Number(e.target.value) })}
            disabled={disabled}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-purple-300 focus:outline-none focus:border-purple-500 disabled:opacity-50"
          >
            <option value={3}>Level 3 (A3, D1–D3)</option>
            <option value={4}>Level 4 (A4, D1–D4)</option>
            <option value={5}>Level 5 (A5, D1–D5)</option>
          </select>
          <span className="text-[10px] text-slate-400 block">Matches standard sub-band resolution</span>
        </div>

        {/* Thresholding Method */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-200">Thresholding Method</span>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800">Configurable</span>
          </div>
          <select
            value={params.thresholdMethod || 'VisuShrink Soft'}
            onChange={(e) => onChangeParams({ ...params, thresholdMethod: e.target.value })}
            disabled={disabled}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-purple-300 focus:outline-none focus:border-purple-500 disabled:opacity-50"
          >
            <option value="VisuShrink Soft">VisuShrink Soft Thresholding</option>
            <option value="SureShrink">SureShrink Adaptive</option>
            <option value="Minimax">Minimax Thresholding</option>
          </select>
          <span className="text-[10px] text-slate-400 block">Universal soft threshold noise suppression</span>
        </div>
      </div>
    </div>
  );
}
