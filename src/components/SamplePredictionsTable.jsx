import React from 'react';
import { Database, CheckCircle2 } from 'lucide-react';
import { getSamplePredictions } from '../services/classificationService';

export default function SamplePredictionsTable({ samplesData }) {
  const defaultSamples = getSamplePredictions();
  const samples = samplesData || defaultSamples;

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <Database className="w-5 h-5 text-purple-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            Sample Prediction Results
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-800 font-semibold">
          Evaluated Samples
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left border-collapse font-mono text-xs">
          <thead>
            <tr className="bg-slate-900/90 border-b border-slate-800 text-[11px] text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4 font-semibold">Record ID</th>
              <th className="py-3 px-4 font-semibold">Epoch</th>
              <th className="py-3 px-4 font-semibold">Actual Class</th>
              <th className="py-3 px-4 font-semibold">Predicted Class</th>
              <th className="py-3 px-4 font-semibold">Probability</th>
              <th className="py-3 px-4 font-semibold text-right">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {samples.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-3 px-4 font-bold text-cyan-400">{row.recordId}</td>
                <td className="py-3 px-4 text-purple-300 font-semibold">{row.epochId}</td>
                <td className="py-3 px-4 text-slate-300">{row.actualClass}</td>
                <td className="py-3 px-4 font-bold text-white">{row.predictedClass}</td>
                <td className="py-3 px-4 text-teal-400 font-bold">{row.probability}</td>
                <td className="py-3 px-4 text-right">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    {row.result}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
