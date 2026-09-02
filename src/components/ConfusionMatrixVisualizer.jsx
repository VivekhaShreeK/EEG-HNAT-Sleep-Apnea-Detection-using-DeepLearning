import React from 'react';
import { Grid, Layers, ShieldCheck } from 'lucide-react';
import { getConfusionMatrix, getClassWiseMetrics } from '../services/classificationService';

export default function ConfusionMatrixVisualizer({ confusionData, classWiseData }) {
  const defaultCm = getConfusionMatrix();
  const defaultCw = getClassWiseMetrics();

  const cm = confusionData || defaultCm;
  const cw = classWiseData || defaultCw;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* 1. Confusion Matrix Card */}
      <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
          <div className="flex items-center space-x-2">
            <Grid className="w-5 h-5 text-teal-400" />
            <h3 className="text-base font-heading font-bold text-white tracking-tight">
              Confusion Matrix
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-950 text-teal-400 border border-teal-800">
            N = 2,000 Test Epochs
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4 font-mono text-xs">
          {/* Matrix Header */}
          <div className="text-center font-bold text-slate-400 text-[11px] uppercase tracking-wider">
            PREDICTED CLASS
          </div>

          <div className="grid grid-cols-3 gap-2 text-center items-center">
            {/* Top Empty Cell */}
            <div className="text-[10px] text-slate-500 font-bold">ACTUAL CLASS</div>
            <div className="p-2 rounded bg-slate-950 font-bold text-slate-300">Healthy</div>
            <div className="p-2 rounded bg-slate-950 font-bold text-slate-300">Apnea</div>

            {/* Row 1: Actual Healthy */}
            <div className="p-2 font-bold text-slate-300 text-left">Healthy</div>
            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 space-y-1">
              <span className="text-xs text-slate-400 block font-sans">True Negative (TN)</span>
              <span className="text-lg font-extrabold block text-emerald-400">{cm.trueNegatives.toLocaleString()}</span>
            </div>
            <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-800/40 text-purple-300 space-y-1">
              <span className="text-xs text-slate-400 block font-sans">False Positive (FP)</span>
              <span className="text-lg font-extrabold block text-purple-300">{cm.falsePositives.toLocaleString()}</span>
            </div>

            {/* Row 2: Actual Apnea */}
            <div className="p-2 font-bold text-slate-300 text-left">Apnea</div>
            <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-800/40 text-purple-300 space-y-1">
              <span className="text-xs text-slate-400 block font-sans">False Negative (FN)</span>
              <span className="text-lg font-extrabold block text-purple-300">{cm.falseNegatives.toLocaleString()}</span>
            </div>
            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 space-y-1">
              <span className="text-xs text-slate-400 block font-sans">True Positive (TP)</span>
              <span className="text-lg font-extrabold block text-emerald-400">{cm.truePositives.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Class-Wise Evaluation Metrics */}
      <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-heading font-bold text-white tracking-tight">
              Class-Wise Evaluation
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
            Per-Class Performance
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800 font-mono text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/90 border-b border-slate-800 text-[11px] text-slate-400 uppercase">
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Precision</th>
                <th className="py-3 px-3">Recall</th>
                <th className="py-3 px-3">F1-Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {cw.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40">
                  <td className="py-3 px-3 font-bold text-white flex items-center space-x-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${idx === 0 ? 'bg-emerald-400' : 'bg-purple-400'}`} />
                    <span>{item.className}</span>
                  </td>
                  <td className="py-3 px-3 text-cyan-300 font-bold">{item.precision}%</td>
                  <td className="py-3 px-3 text-purple-300 font-bold">{item.recall}%</td>
                  <td className="py-3 px-3 text-emerald-400 font-bold">{item.f1Score}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
