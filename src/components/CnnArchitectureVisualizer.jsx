import React from 'react';
import { Cpu, Layers, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function CnnArchitectureVisualizer() {
  const blocks = [
    { title: "VMD INPUT TENSOR", desc: "Shape: [6000 × 4]", color: "border-teal-500/40 text-teal-400 bg-teal-950/30" },
    { title: "CONV1D BLOCK 1", desc: "64 Filters, Kernel=7, ReLU, BatchNorm", color: "border-purple-500/40 text-purple-400 bg-purple-950/30" },
    { title: "CONV1D BLOCK 2", desc: "64 Filters, Kernel=5, MaxPool=4, Dropout=0.3", color: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" },
    { title: "CONV1D BLOCK 3", desc: "128 Filters, Kernel=3, ReLU, BatchNorm", color: "border-indigo-500/40 text-indigo-400 bg-indigo-950/30" },
    { title: "FEATURE AGGREGATION", desc: "Global Average Pooling & Layer Flatten", color: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
    { title: "CNN FEATURE VECTOR", desc: "128-dimensional Feature Vector Output", color: "border-emerald-400 text-emerald-300 bg-emerald-950/60" }
  ];

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-purple-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            1D CNN Model Architecture
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-800">
          3-Stage Conv1D Neural Net
        </span>
      </div>

      <p className="text-xs text-slate-400">
        Deep 1D Convolutional Neural Network extracts local spatial-temporal wave patterns across VMD intrinsic mode functions.
      </p>

      {/* Responsive Horizontal / Vertical Architecture Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 pt-2">
        {blocks.map((b, idx) => (
          <div
            key={idx}
            className={`p-3.5 rounded-xl border flex flex-col justify-between space-y-2 relative font-mono text-xs ${b.color}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold opacity-60">0{idx + 1}</span>
              <Cpu className="w-4 h-4 opacity-80" />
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
    </div>
  );
}
