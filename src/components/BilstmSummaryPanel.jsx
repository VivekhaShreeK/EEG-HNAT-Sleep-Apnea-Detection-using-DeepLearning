import React from 'react';
import { ShieldCheck, FileCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export default function BilstmSummaryPanel({ summaryData, qualityChecks, isProcessed = false }) {
  const defaultSummary = {
    inputSignal: "CNN Feature Representation (Module 5)",
    bilstmModel: "BiLSTM (64 units forward + 64 units backward)",
    attentionMechanism: "Multi-Head Neural Attention (4 Heads)",
    output: "Context-Aware Feature Representation (128-dim)",
    nextStage: "Sleep Apnea Classification & Evaluation (Module 7)"
  };

  const summary = summaryData || defaultSummary;

  const defaultQualityChecks = [
    { name: "CNN features received", status: "PASSED", text: "Loaded Module 5 CNN features" },
    { name: "Sequence prepared", status: isProcessed ? "PASSED" : "PENDING", text: "Sequence shape: [30, 128]" },
    { name: "BiLSTM processing completed", status: isProcessed ? "PASSED" : "PENDING", text: "Bidirectional temporal learning converged" },
    { name: "Attention processing completed", status: isProcessed ? "PASSED" : "PENDING", text: "4 Multi-Head Attention heads calculated" },
    { name: "Context vector generated", status: isProcessed ? "PASSED" : "PENDING", text: "128-dim context vector created" },
    { name: "Output ready for classification", status: isProcessed ? "PASSED" : "PENDING", text: "Ready for Module 7 classification" }
  ];

  const checks = qualityChecks || defaultQualityChecks;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* 1. Processing Summary */}
      <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
          <div className="flex items-center space-x-2">
            <FileCheck className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-heading font-bold text-white tracking-tight">
              BiLSTM + Attention Summary
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
            Pipeline Spec
          </span>
        </div>

        <div className="space-y-2.5 text-xs font-mono">
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Input Signal</span>
            <span className="font-bold text-purple-400">{summary.inputSignal}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">BiLSTM Model</span>
            <span className="font-bold text-cyan-400">{summary.bilstmModel}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Attention</span>
            <span className="font-bold text-amber-400">{summary.attentionMechanism}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Output</span>
            <span className="font-bold text-emerald-400">{summary.output}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Next Stage</span>
            <span className="font-bold text-teal-300 flex items-center">
              {summary.nextStage}
              <ArrowRight className="w-3 h-3 ml-1" />
            </span>
          </div>
        </div>
      </div>

      {/* 2. Module 6 Validation Check */}
      <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-heading font-bold text-white tracking-tight">
              Module 6 Validation Protocol
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-semibold">
            Validation Protocol
          </span>
        </div>

        <div className="space-y-2">
          {checks.map((item, idx) => {
            const isPassed = item.status === 'PASSED';

            return (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs"
              >
                <div className="flex items-center space-x-2.5">
                  <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${isPassed ? 'text-emerald-400' : 'text-slate-500'}`} />
                  <span className="font-semibold text-slate-200">{item.name}</span>
                </div>

                <div className="flex items-center space-x-2 font-mono text-[11px]">
                  <span className="text-slate-400 hidden sm:inline">{item.text}</span>
                  <span className={`px-2 py-0.5 rounded font-bold border ${
                    isPassed
                      ? 'bg-emerald-950 text-emerald-400 border-emerald-800/50'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
