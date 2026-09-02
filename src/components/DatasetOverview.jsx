import React from 'react';
import { Database, CheckCircle, ArrowRight, FileCheck, Layers, PieChart } from 'lucide-react';

export default function DatasetOverview() {
  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <PieChart className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            Dataset Overview
          </h3>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold">
          100% Prepared
        </span>
      </div>

      {/* Donut / Progress Visualization & Key Specs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* SVG Donut Chart */}
        <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              {/* Background track */}
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              {/* Progress stroke - 100% */}
              <path
                className="text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]"
                strokeDasharray="100, 100"
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center text-center">
              <span className="text-2xl font-heading font-extrabold text-white tracking-tight">
                2000 / 2000
              </span>
              <span className="text-[10px] font-mono text-cyan-400 font-semibold uppercase">
                Records
              </span>
            </div>
          </div>

          <div className="mt-3 text-center">
            <h4 className="text-xs font-semibold text-white">
              Training Dataset Ready
            </h4>
            <p className="text-[11px] text-emerald-400 font-mono mt-0.5 font-medium">
              100% Dataset Prepared
            </p>
          </div>
        </div>

        {/* Detailed Metrics Table */}
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Total Records</span>
            <span className="font-mono font-bold text-white">2000</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Training Records</span>
            <span className="font-mono font-bold text-cyan-400">2000</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Dataset Status</span>
            <span className="font-mono font-bold text-emerald-400 flex items-center">
              <CheckCircle className="w-3.5 h-3.5 mr-1" />
              Ready
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Collection Stage</span>
            <span className="font-mono font-bold text-emerald-400">Completed</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Input Format</span>
            <span className="font-mono font-bold text-purple-400">.MAT / .HEA</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Next Processing Stage</span>
            <span className="font-mono font-bold text-cyan-300 flex items-center">
              EEG Preprocessing
              <ArrowRight className="w-3 h-3 ml-1" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
