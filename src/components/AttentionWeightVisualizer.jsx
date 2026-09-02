import React, { useState } from 'react';
import { Eye, Layers, Sparkles, Activity, Info } from 'lucide-react';
import { getAttentionWeights } from '../services/bilstmAttentionService';

export default function AttentionWeightVisualizer({ isProcessed = false, attentionData, topTemporalPeaks }) {
  const [selectedHeadTab, setSelectedHeadTab] = useState('overall'); // 'overall', '1', '2', '3', '4'

  const defaultAttn = getAttentionWeights(30, 4);
  const attn = attentionData || defaultAttn;

  const currentWeights = selectedHeadTab === 'overall'
    ? attn.overallWeights
    : (attn.heads.find(h => String(h.headId) === selectedHeadTab) || attn.heads[0]).weights;

  const headTitle = selectedHeadTab === 'overall'
    ? "Overall Multi-Head Averaged Attention Profile"
    : (attn.heads.find(h => String(h.headId) === selectedHeadTab) || attn.heads[0]).headName;

  const maxWeight = Math.max(...currentWeights.map(w => w.weight)) * 1.2 || 0.1;

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-amber-500/30 p-6 shadow-2xl shadow-amber-950/20 space-y-6">
      {/* Header & Head Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Eye className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-extrabold text-white tracking-tight">
              Neural Attention Weight Visualization
            </h3>
            <p className="text-xs text-slate-400">
              Context-aware temporal importance weights ($\alpha_t$) assigned across 30 sequence steps
            </p>
          </div>
        </div>

        {/* Multi-Head Selector Tabs */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 space-x-1 font-mono text-xs flex-wrap gap-y-1">
          <button
            onClick={() => setSelectedHeadTab('overall')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              selectedHeadTab === 'overall' ? 'bg-amber-950 text-amber-300 border border-amber-800 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Overall Averaged
          </button>
          {attn.heads.map(h => (
            <button
              key={h.headId}
              onClick={() => setSelectedHeadTab(String(h.headId))}
              className={`px-2 py-1 rounded-lg transition-all ${
                selectedHeadTab === String(h.headId) ? 'bg-amber-950 text-amber-300 font-bold border border-amber-800' : 'text-slate-400 hover:text-white'
              }`}
            >
              Head 0{h.headId}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <span className="text-amber-300 font-semibold">{headTitle}</span>
        <span className="text-slate-500 font-sans">{"Condition: \\sum_{t=1}^{30} \\alpha_t = 1.0"}</span>
      </div>

      {/* Temporal Attention Weight Heatmap / Bar Chart */}
      <div className="p-4 rounded-xl bg-[#070c18] border border-slate-800 space-y-3">
        <div className="h-36 w-full flex items-end justify-between space-x-1 overflow-hidden">
          {currentWeights.map((item) => {
            const heightPct = Math.max(8, (item.weight / maxWeight) * 100);
            const isHigh = item.weight > 0.05;

            return (
              <div
                key={item.step}
                className="flex-1 h-full flex flex-col justify-end items-center group relative cursor-pointer"
              >
                {/* Tooltip on hover */}
                <div className="absolute -top-9 hidden group-hover:flex flex-col items-center z-10">
                  <div className="bg-slate-900 text-amber-300 font-mono text-[10px] px-2 py-1 rounded border border-amber-800 shadow-lg whitespace-nowrap">
                    Step {item.step} ({item.timeLabel}): {(item.weight * 100).toFixed(2)}%
                  </div>
                </div>

                {/* Bar Area */}
                <div className="w-full flex-1 flex items-end">
                  <div
                    className={`w-full rounded-t-sm transition-all duration-300 ${
                      isHigh ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'bg-amber-500/40 hover:bg-amber-400/70'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>

                <span className="text-[8px] font-mono text-slate-500 mt-1 flex-shrink-0">
                  {item.step}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-800">
          <span>0s (Start)</span>
          <span>10s</span>
          <span>20s</span>
          <span>30s (End Epoch)</span>
        </div>
      </div>

      {/* Top High Attention Temporal Epochs */}
      {topTemporalPeaks && (
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
          <h4 className="text-xs font-heading font-bold text-white uppercase tracking-wider flex items-center">
            <Sparkles className="w-4 h-4 text-amber-400 mr-1.5" />
            Top Temporal Attention Peaks
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 font-mono text-xs">
            {topTemporalPeaks.map((p, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-400">Step {p.step}</span>
                  <span className="text-amber-400 font-bold">{p.weightPct}%</span>
                </div>
                <span className="text-white font-bold block text-[11px]">{p.timeLabel}</span>
                <span className="text-[9px] text-emerald-400 block font-sans">{p.importanceLevel}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Note */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span>
            <strong className="text-white">Temporal Attention Weighting:</strong> Neural Attention assigns high contextual weights ($\alpha_t$) to transient waveform bursts prior to context vector aggregation.
          </span>
        </div>
      </div>
    </div>
  );
}
