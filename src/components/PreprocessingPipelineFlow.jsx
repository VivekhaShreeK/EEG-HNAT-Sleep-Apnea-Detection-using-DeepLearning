import React from 'react';
import { Activity, Sliders, ShieldAlert, BarChart2, Layers, CheckCircle2, Clock, Loader2 } from 'lucide-react';

export default function PreprocessingPipelineFlow({ currentStep = 0, isProcessing = false, isCompleted = false }) {
  const steps = [
    {
      name: "RAW EEG",
      icon: Activity,
      desc: "Raw multi-channel PSG signal input at 200 Hz",
      color: "text-blue-400"
    },
    {
      name: "BAND-PASS FILTERING",
      icon: Sliders,
      desc: "0.5 – 45 Hz Butterworth filter removes drift & muscle jitter",
      color: "text-cyan-400"
    },
    {
      name: "NOISE REDUCTION",
      icon: ShieldAlert,
      desc: "EOG ocular artifact & baseline wander suppression",
      color: "text-teal-400"
    },
    {
      name: "NORMALIZATION",
      icon: BarChart2,
      desc: "Z-score normalization (Mean → 0, Standard Deviation → 1)",
      color: "text-purple-400"
    },
    {
      name: "30-SECOND EPOCH SEGMENTATION",
      icon: Layers,
      desc: "Continuous signal divided into 6000-sample 30s windows",
      color: "text-amber-400"
    },
    {
      name: "PREPROCESSED EEG",
      icon: CheckCircle2,
      desc: "Clean segmented EEG dataset ready for EEG-HNAT",
      color: "text-emerald-400"
    }
  ];

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div>
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            Preprocessing Pipeline Sequence
          </h3>
          <p className="text-xs text-slate-400">
            Sequential EEG cleaning & segmentation workflow
          </p>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-slate-900 text-cyan-400 border border-slate-700 font-semibold">
          6-Stage Process
        </span>
      </div>

      {/* Vertical / Responsive Grid Flowchart */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 pt-2">
        {steps.map((step, idx) => {
          const IconComp = step.icon;

          let statusText = "○ Pending";
          let statusStyle = "bg-slate-900 text-slate-500 border-slate-800";

          if (isCompleted || idx < currentStep) {
            statusText = "✓ Completed";
            statusStyle = "bg-emerald-950/60 text-emerald-400 border-emerald-800/50";
          } else if (isProcessing && idx === currentStep) {
            statusText = "● Processing";
            statusStyle = "bg-cyan-950/80 text-cyan-300 border-cyan-500/50 animate-pulse";
          }

          return (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border transition-all relative flex flex-col justify-between ${
                isProcessing && idx === currentStep
                  ? 'bg-cyan-950/40 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                  : isCompleted || idx < currentStep
                  ? 'bg-slate-900/80 border-slate-800'
                  : 'bg-slate-950/40 border-slate-900 opacity-70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-slate-500">
                    0{idx + 1}
                  </span>
                  <div className={`p-1.5 rounded-lg bg-slate-900 border border-slate-800 ${step.color}`}>
                    {isProcessing && idx === currentStep ? (
                      <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                    ) : (
                      <IconComp className="w-4 h-4" />
                    )}
                  </div>
                </div>

                <h4 className="text-xs font-heading font-bold text-white tracking-tight leading-snug">
                  {step.name}
                </h4>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-800/60">
                <span className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded border inline-block ${statusStyle}`}>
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
