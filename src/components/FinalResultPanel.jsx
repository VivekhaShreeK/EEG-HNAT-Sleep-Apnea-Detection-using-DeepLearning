import React from 'react';
import { ShieldCheck, Award, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function FinalResultPanel() {
  const steps = [
    { title: "Raw EEG", desc: "2000 Training Records" },
    { title: "Preprocessing", desc: "Bandpass + Epoching" },
    { title: "EEG-HNAT", desc: "Wavelet Noise Removal" },
    { title: "VMD", desc: "K=4 Intrinsic Modes" },
    { title: "CNN", desc: "128-dim Spatial Features" },
    { title: "BiLSTM", desc: "Temporal Sequence Model" },
    { title: "Neural Attention", desc: "Multi-Head Weighting" },
    { title: "Classification", desc: "Softmax Decision Layer" },
    { title: "Final Result", desc: "Sleep Apnea Detection" }
  ];

  const checklist = [
    "Dataset Collection (Module 1)",
    "EEG Preprocessing (Module 2)",
    "EEG-HNAT Enhancement (Module 3)",
    "VMD Decomposition (Module 4)",
    "CNN Feature Extraction (Module 5)",
    "BiLSTM + Neural Attention (Module 6)",
    "Sleep Apnea Classification & Evaluation (Module 7)"
  ];

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-emerald-500/40 p-6 shadow-2xl shadow-emerald-950/20 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Award className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-heading font-extrabold text-white tracking-tight">
                EEG-HNAT Framework Completed
              </h2>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
                COMPLETED
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              An Intelligent Hybrid Framework for Sleep Apnea Detection Using CNN, BiLSTM and Neural Attention
            </p>
          </div>
        </div>

        <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold self-start sm:self-auto">
          Status: Research Prototype Completed
        </span>
      </div>

      {/* 9-Stage End-to-End Pipeline Visualization */}
      <div className="space-y-3">
        <h3 className="text-xs font-heading font-bold text-slate-300 uppercase tracking-wider flex items-center">
          <Sparkles className="w-4 h-4 text-emerald-400 mr-2" />
          End-to-End Pipeline Architecture Flow
        </h3>

        <div className="overflow-x-auto py-2">
          <div className="flex items-center min-w-[900px] justify-between px-1">
            {steps.map((s, idx) => {
              const isLast = idx === steps.length - 1;

              return (
                <React.Fragment key={idx}>
                  <div className="flex flex-col items-center text-center max-w-[100px]">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border font-mono text-xs font-bold ${
                      isLast
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/30'
                        : 'bg-slate-900 text-emerald-400 border-slate-700'
                    }`}>
                      {idx + 1}
                    </div>

                    <span className={`text-[10px] font-semibold mt-2 ${isLast ? 'text-emerald-400 font-bold' : 'text-slate-200'}`}>
                      {s.title}
                    </span>

                    <span className="text-[8px] font-mono text-slate-500 mt-0.5">
                      {s.desc}
                    </span>
                  </div>

                  {!isLast && (
                    <div className="flex-1 px-0.5">
                      <div className="h-0.5 w-full bg-gradient-to-r from-emerald-500/50 to-teal-500/50" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Completion Checklist */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3 font-mono text-xs">
        <h4 className="font-heading font-bold text-white uppercase tracking-wider flex items-center">
          <ShieldCheck className="w-4 h-4 text-emerald-400 mr-2" />
          Pipeline Completion Verification
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300">
          {checklist.map((item, idx) => (
            <div key={idx} className="flex items-center space-x-2 p-2 rounded bg-slate-950 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2 text-center text-xs text-slate-400 font-mono">
        EEG-HNAT processing pipeline completed successfully. Research prototype completed.
      </div>
    </div>
  );
}
