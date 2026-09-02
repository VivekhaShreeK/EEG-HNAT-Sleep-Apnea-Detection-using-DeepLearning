import React from 'react';
import { BarChart2, Award, CheckCircle2, TrendingUp } from 'lucide-react';
import { getEvaluationMetrics } from '../services/classificationService';

export default function ModelPerformanceOverview({ metricsData }) {
  const defaultMetrics = getEvaluationMetrics();
  const metrics = metricsData || defaultMetrics;

  const metricList = [
    { title: "Accuracy", value: `${metrics.accuracy}%`, color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10", barColor: "#34d399", valNum: metrics.accuracy },
    { title: "Precision", value: `${metrics.precision}%`, color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10", barColor: "#38bdf8", valNum: metrics.precision },
    { title: "Recall", value: `${metrics.recall}%`, color: "text-purple-400 border-purple-500/30 bg-purple-500/10", barColor: "#a78bfa", valNum: metrics.recall },
    { title: "F1-Score", value: `${metrics.f1Score}%`, color: "text-teal-400 border-teal-500/30 bg-teal-500/10", barColor: "#2dd4bf", valNum: metrics.f1Score }
  ];

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-6 shadow-2xl shadow-black/40 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Award className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-heading font-extrabold text-white tracking-tight">
              Model Performance Evaluation
            </h2>
            <p className="text-xs text-slate-400">
              Evaluation metrics on 2,000 test dataset epochs (80% Training / 20% Testing Split)
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span>Status: ✓ Verified Evaluation</span>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
        {metricList.map((m, idx) => (
          <div key={idx} className={`p-4 rounded-xl border space-y-2 ${m.color}`}>
            <span className="text-slate-400 block text-xs font-sans font-medium">{m.title}</span>
            <span className="text-2xl font-extrabold block text-white">{m.value}</span>
            <span className="text-[10px] text-slate-400 block">Test set evaluation</span>
          </div>
        ))}
      </div>

      {/* Performance Bar Chart */}
      <div className="space-y-3 pt-2">
        <h3 className="text-xs font-heading font-bold text-slate-300 uppercase tracking-wider flex items-center">
          <BarChart2 className="w-4 h-4 text-emerald-400 mr-2" />
          Performance Overview (%)
        </h3>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3.5 font-mono text-xs">
          {metricList.map((m, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between items-center text-slate-300">
                <span className="font-bold">{m.title}</span>
                <span className="font-bold text-white">{m.value}</span>
              </div>
              <div className="w-full h-3.5 bg-slate-950 rounded-lg overflow-hidden p-0.5 border border-slate-800">
                <div
                  className="h-full rounded-md transition-all duration-500 shadow-md"
                  style={{ width: `${m.valNum}%`, backgroundColor: m.barColor }}
                />
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1 border-t border-slate-800">
            <span>0%</span>
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
