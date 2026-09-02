import React from 'react';
import { Sparkles, BarChart2, Activity, Info } from 'lucide-react';
import { getCNNFeatureVector, getFeatureStatistics } from '../services/cnnService';

export default function CnnFeatureVectorVisualizer({ isExtracted = false, featureVector, stats }) {
  const defaultVector = getCNNFeatureVector(128);
  const defaultStats = getFeatureStatistics(defaultVector);

  const vector = featureVector || defaultVector;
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
              CNN Feature Vector & Statistics
            </h3>
            <p className="text-xs text-slate-400">
              128-dimensional deep spatial-temporal feature embedding output
            </p>
          </div>
        </div>

        <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold self-start sm:self-auto">
          Output: 128 Extracted Features
        </span>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Number of Features</span>
          <span className="font-bold text-emerald-400 text-sm">{statistics.numFeatures} features</span>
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

      {/* Feature Heatmap / Bar Visualizer */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-slate-300 font-semibold">128-Dimensional Feature Embedding Vector</span>
          <span className="text-slate-500">Value Range: [{statistics.min}, {statistics.max}]</span>
        </div>

        <div className="p-4 rounded-xl bg-[#070c18] border border-slate-800 space-y-3">
          {/* Dense mini bar chart visualization of 128 feature values */}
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
                    backgroundColor: isPositive ? '#34d399' : '#38bdf8'
                  }}
                  title={`${f.name}: ${f.value}`}
                />
              );
            })}
          </div>

          <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-800/80">
            <span>Feature 001</span>
            <span>Feature 032</span>
            <span>Feature 064</span>
            <span>Feature 096</span>
            <span>Feature 128</span>
          </div>
        </div>
      </div>

      {/* Labeling Note */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>
            <strong className="text-white">CNN Feature Representation:</strong> 128-dimensional feature embedding vector generated by global average pooling, ready for BiLSTM temporal sequence modeling.
          </span>
        </div>
      </div>
    </div>
  );
}
