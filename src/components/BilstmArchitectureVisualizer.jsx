import React from 'react';
import { Zap, Eye, Settings, ArrowRight } from 'lucide-react';

export default function BilstmArchitectureVisualizer() {
  const blocks = [
    { title: "CNN FEATURE SEQUENCE", desc: "Shape: [30 Time Steps × 128 Features]", color: "border-purple-500/40 text-purple-400 bg-purple-950/30" },
    { title: "FORWARD LSTM", desc: "64 Units • Past-to-Future State Evolution", color: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" },
    { title: "BACKWARD LSTM", desc: "64 Units • Future-to-Past State Evolution", color: "border-indigo-500/40 text-indigo-400 bg-indigo-950/30" },
    { title: "BIDIRECTIONAL FUSION", desc: "128 Units Concatenation • return_sequences=True", color: "border-teal-500/40 text-teal-400 bg-teal-950/30" },
    { title: "NEURAL ATTENTION", desc: "Multi-Head Attention (4 Heads) Weighting", color: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
    { title: "CONTEXT VECTOR", desc: "128-dimensional Attention-Weighted Vector", color: "border-emerald-400 text-emerald-300 bg-emerald-950/60" }
  ];

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <Zap className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            BiLSTM + Neural Attention Architecture
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
          Bidirectional(LSTM(64, return_sequences=True))
        </span>
      </div>

      {/* Architecture Blocks Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {blocks.map((b, idx) => (
          <div
            key={idx}
            className={`p-3.5 rounded-xl border flex flex-col justify-between space-y-2 font-mono text-xs ${b.color}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold opacity-60">0{idx + 1}</span>
              <Zap className="w-4 h-4 opacity-80" />
            </div>

            <div>
              <h4 className="font-bold text-white tracking-tight text-[11px] leading-snug">
                {b.title}
              </h4>
              <p className="text-[10px] text-slate-400 font-sans mt-1 leading-relaxed">
                {b.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Parameters Panel */}
      <div className="pt-3 border-t border-slate-800 space-y-2 font-mono text-xs">
        <div className="flex items-center space-x-2 text-slate-300 font-bold mb-2">
          <Settings className="w-4 h-4 text-cyan-400" />
          <span>BiLSTM & Neural Attention Parameters</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">LSTM Units</span>
            <span className="font-bold text-cyan-300">64 × 2 = 128</span>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">BiLSTM Layers</span>
            <span className="font-bold text-purple-300">1 Layer</span>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Return Sequences</span>
            <span className="font-bold text-emerald-400">True</span>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Dropout</span>
            <span className="font-bold text-teal-300">0.3</span>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Recurrent Dropout</span>
            <span className="font-bold text-amber-300">0.2</span>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Attention Heads</span>
            <span className="font-bold text-amber-400">4 Heads</span>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Seq Length</span>
            <span className="font-bold text-cyan-400">30 Steps</span>
          </div>
        </div>
      </div>
    </div>
  );
}
