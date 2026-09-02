import React from 'react';
import { Sparkles, Settings, Cpu, Layers, Activity, CheckCircle2, Loader2 } from 'lucide-react';

export default function VmdPipelineFlow({ currentStep = 0, isProcessing = false, isCompleted = false }) {
  const steps = [
    { name: "ENHANCED EEG", icon: Sparkles, desc: "Reconstructed signal from Module 3", color: "text-purple-400" },
    { name: "PARAM INITIALIZATION", icon: Settings, desc: "K, Alpha=2000, Tau, Tol=1e-7 setup", color: "text-cyan-400" },
    { name: "VMD OPTIMIZATION", icon: Cpu, desc: "ADMM variational optimization loop", color: "text-teal-400" },
    { name: "MODE EXTRACTION", icon: Layers, desc: "Band-limited IMFs isolation", color: "text-emerald-400" },
    { name: "CENTER FREQ ESTIMATION", icon: Activity, desc: "Center frequency omega estimation", color: "text-amber-400" },
    { name: "CONVERGENCE CHECK", icon: CheckCircle2, desc: "Tol criterion convergence verified", color: "text-blue-400" },
    { name: "IMFS GENERATED", icon: CheckCircle2, desc: "Output ready for CNN extraction", color: "text-emerald-400" }
  ];

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div>
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            VMD Decomposition Pipeline Sequence
          </h3>
          <p className="text-xs text-slate-400">
            Non-recursive variational mode optimization sequence
          </p>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-slate-900 text-teal-400 border border-slate-700 font-semibold">
          7-Stage VMD Sequence
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5 pt-2">
        {steps.map((step, idx) => {
          const IconComp = step.icon;

          let statusText = "○ Pending";
          let statusStyle = "bg-slate-900 text-slate-500 border-slate-800";

          if (isCompleted || idx < currentStep) {
            statusText = "✓ Done";
            statusStyle = "bg-emerald-950/60 text-emerald-400 border-emerald-800/50";
          } else if (isProcessing && idx === currentStep) {
            statusText = "● Active";
            statusStyle = "bg-teal-950/80 text-teal-300 border-teal-500/50 animate-pulse";
          }

          return (
            <div
              key={idx}
              className={`p-3 rounded-xl border transition-all flex flex-col justify-between ${
                isProcessing && idx === currentStep
                  ? 'bg-teal-950/40 border-teal-500/50 shadow-lg shadow-teal-500/10'
                  : isCompleted || idx < currentStep
                  ? 'bg-slate-900/80 border-slate-800'
                  : 'bg-slate-950/40 border-slate-900 opacity-70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-mono font-bold text-slate-500">0{idx + 1}</span>
                  <div className={`p-1 rounded-lg bg-slate-900 border border-slate-800 ${step.color}`}>
                    {isProcessing && idx === currentStep ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-400" />
                    ) : (
                      <IconComp className="w-3.5 h-3.5" />
                    )}
                  </div>
                </div>

                <h4 className="text-[11px] font-heading font-bold text-white tracking-tight leading-snug">
                  {step.name}
                </h4>
                <p className="text-[9px] text-slate-400 mt-1 leading-tight">
                  {step.desc}
                </p>
              </div>

              <div className="mt-2 pt-1.5 border-t border-slate-800/60">
                <span className={`text-[8px] font-mono font-semibold px-1.5 py-0.5 rounded border inline-block ${statusStyle}`}>
                  {statusText}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
