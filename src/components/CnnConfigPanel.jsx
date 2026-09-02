import React from 'react';
import { Settings, Cpu, Layers } from 'lucide-react';

export default function CnnConfigPanel() {
  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4 font-mono text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <Settings className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight font-sans">
            CNN Model Configuration
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
          Hyperparameters
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-slate-400 block text-[11px]">Conv Layer 1</span>
          <span className="font-bold text-purple-400 block">64 Filters • Kernel 7</span>
          <span className="text-[10px] text-slate-500 font-sans block">BatchNorm + ReLU</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-slate-400 block text-[11px]">Conv Layer 2</span>
          <span className="font-bold text-cyan-400 block">64 Filters • Kernel 5</span>
          <span className="text-[10px] text-slate-500 font-sans block">MaxPool 4 + Dropout 0.3</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-slate-400 block text-[11px]">Conv Layer 3</span>
          <span className="font-bold text-teal-400 block">128 Filters • Kernel 3</span>
          <span className="text-[10px] text-slate-500 font-sans block">BatchNorm + ReLU</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-slate-400 block text-[11px]">Feature Representation</span>
          <span className="font-bold text-emerald-400 block">128-dim Vector</span>
          <span className="text-[10px] text-slate-500 font-sans block">Global Avg Pooling</span>
        </div>
      </div>
    </div>
  );
}
