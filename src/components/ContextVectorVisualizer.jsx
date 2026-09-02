import React, { useState } from 'react';
import { Sparkles, Layers, Activity, Info } from 'lucide-react';
import { getCNNFeatureVector, getFeatureStatistics } from '../services/cnnService';
import { getContextVector } from '../services/bilstmAttentionService';

export default function ContextVectorVisualizer({ isProcessed = false, contextVector, stats, bilstmOutputs }) {
  const [selectedDirection, setSelectedDirection] = useState('combined'); // 'forward', 'backward', 'combined'

  const defaultVector = getCNNFeatureVector(128);
  const defaultStats = getFeatureStatistics(defaultVector);

  const vector = contextVector || defaultVector;
  const statistics = stats || defaultStats;

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-emerald-500/30 p-6 shadow-2xl shadow-emerald-950/20 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-extrabold text-white tracking-tight">
              Attention Context Vector Output
            </h3>
            <p className="text-xs text-slate-400">
              128-dimensional context-aware feature representation ready for classification
            </p>
          </div>
        </div>

        {/* Directional Tabs */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 space-x-1 font-mono text-xs">
          <button
            onClick={() => setSelectedDirection('forward')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              selectedDirection === 'forward' ? 'bg-cyan-950 text-cyan-300 border border-cyan-800 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Forward
          </button>
          <button
            onClick={() => setSelectedDirection('backward')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              selectedDirection === 'backward' ? 'bg-indigo-950 text-indigo-300 border border-indigo-800 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Backward
          </button>
          <button
            onClick={() => setSelectedDirection('combined')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              selectedDirection === 'combined' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Combined Context
          </button>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Context Dimensions</span>
          <span className="font-bold text-emerald-400 text-sm">{statistics.numFeatures} dimensions</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Minimum Value</span>
          <span className="font-bold text-cyan-300">{statistics.min}</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Maximum Value</span>
          <span className="font-bold text-purple-300">{statistics.max}</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Mean ($\mu$)</span>
          <span className="font-bold text-slate-200">{statistics.mean}</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Std Dev ($\sigma$)</span>
          <span className="font-bold text-teal-300">{statistics.stdDev}</span>
        </div>
      </div>

      {/* Context Vector Bar Chart */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-slate-300 font-semibold">128-Dimensional Attention-Weighted Context Vector</span>
          <span className="text-slate-500">Value Range: [{statistics.min}, {statistics.max}]</span>
        </div>

        <div className="p-4 rounded-xl bg-[#070c18] border border-slate-800 space-y-3">
          <div className="h-28 w-full flex items-end justify-between space-x-[1px] overflow-hidden">
            {vector.map((f) => {
              const heightPct = Math.max(10, ((f.value - statistics.min) / (statistics.max - statistics.min || 1)) * 100);
              const isPositive = f.value >= 0;

              return (
                <div
                  key={f.index}
                  className="flex-1 transition-all duration-300 rounded-t-[1px] group relative"
                  style={{
                    height: `${heightPct}%`,
                    backgroundColor: isPositive ? '#10b981' : '#06b6d4'
                  }}
                  title={`${f.name}: ${f.value}`}
                />
              );
            })}
          </div>

          <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-800">
            <span>Dim 001</span>
            <span>Dim 032</span>
            <span>Dim 064</span>
            <span>Dim 096</span>
            <span>Dim 128</span>
          </div>
        </div>
      </div>

      {/* Note */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>
            <strong className="text-white">Context-Aware Representation:</strong> The attention-weighted context vector aggregates temporal BiLSTM state features into a dense 128-dimensional embedding ready for Module 7 classification.
          </span>
        </div>
      </div>
    </div>
  );
}
