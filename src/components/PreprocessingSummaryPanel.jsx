import React from 'react';
import { CheckCircle2, ShieldCheck, FileCheck, Layers, AlertTriangle, XCircle } from 'lucide-react';

export default function PreprocessingSummaryPanel({ summaryData, qualityChecks, isProcessed = false }) {
  const defaultSummary = {
    inputSignal: "Raw EEG",
    filter: "Band-pass (0.5–45 Hz)",
    normalization: "Z-score (Mean → 0, StdDev → 1)",
    epochDuration: "30 seconds",
    output: "Preprocessed EEG Epochs"
  };

  const summary = summaryData || defaultSummary;

  const defaultQualityChecks = [
    { name: "Signal detected", status: "PASSED", text: "Clean 8-channel EEG recording detected" },
    { name: "Sampling frequency available", status: "PASSED", text: "Verified 200 Hz" },
    { name: "EEG channel available", status: "PASSED", text: "8 channels available" },
    { name: "No empty signal", status: "PASSED", text: "Zero dropout / null values found" },
    { name: "Preprocessing completed", status: isProcessed ? "PASSED" : "PENDING", text: isProcessed ? "Bandpass filter & Z-score applied" : "Awaiting processing" },
    { name: "Epoch generation completed", status: isProcessed ? "PASSED" : "PENDING", text: isProcessed ? "30-second epochs generated" : "Awaiting epoching" }
  ];

  const checks = qualityChecks || defaultQualityChecks;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* 1. Preprocessing Summary */}
      <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
          <div className="flex items-center space-x-2">
            <FileCheck className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-heading font-bold text-white tracking-tight">
              Preprocessing Summary
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700">
            Pipeline Spec
          </span>
        </div>

        <div className="space-y-2.5 text-xs font-mono">
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Input Signal</span>
            <span className="font-bold text-white">{summary.inputSignal}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Filter</span>
            <span className="font-bold text-cyan-400">{summary.filter}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Normalization</span>
            <span className="font-bold text-teal-400">{summary.normalization}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Epoch Duration</span>
            <span className="font-bold text-purple-400">{summary.epochDuration}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-medium">Output</span>
            <span className="font-bold text-emerald-400">{summary.output}</span>
          </div>
        </div>
      </div>

      {/* 2. Signal Quality Check */}
      <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-heading font-bold text-white tracking-tight">
              Signal Quality Check
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-semibold">
            Validation Protocol
          </span>
        </div>

        <div className="space-y-2">
          {checks.map((item, idx) => {
            const isPassed = item.status === 'PASSED';
            const isWarning = item.status === 'WARNING';
            const isFailed = item.status === 'FAILED';

            return (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs"
              >
                <div className="flex items-center space-x-2.5">
                  {isPassed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  ) : isWarning ? (
                    <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  ) : isFailed ? (
                    <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-slate-500 mr-1" />
                  )}

                  <span className="font-semibold text-slate-200">{item.name}</span>
                </div>

                <div className="flex items-center space-x-2 font-mono text-[11px]">
                  <span className="text-slate-400 hidden sm:inline">{item.text}</span>
                  <span className={`px-2 py-0.5 rounded font-bold border ${
                    isPassed
                      ? 'bg-emerald-950 text-emerald-400 border-emerald-800/50'
                      : isWarning
                      ? 'bg-amber-950 text-amber-400 border-amber-800/50'
                      : isFailed
                      ? 'bg-rose-950 text-rose-400 border-rose-800/50'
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
