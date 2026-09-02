import React from 'react';
import { Sliders, Cpu, ShieldCheck, Sparkles, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

export default function HnatPipelineFlow({ currentStep = 0, isProcessing = false, isCompleted = false }) {
  const steps = [
    {
      name: "PREPROCESSED EEG",
      icon: Sliders,
      desc: "Cleaned 30s epoch signal from Module 2 (200 Hz)",
      color: "text-cyan-400"
    },
    {
      name: "ADAPTIVE WAVELET PROCESSING",
      icon: Cpu,
      desc: "DWT multi-scale decomposition across frequency bands",
      color: "text-purple-400"
    },
    {
      name: "HYBRID NOISE REMOVAL",
      icon: ShieldCheck,
      desc: "VisuShrink soft thresholding & artifact suppression",
      color: "text-teal-400"
    },
    {
      name: "ENHANCED EEG",
      icon: Sparkles,
      desc: "Reconstructed high-fidelity signal via IDWT",
      color: "text-emerald-400"
    },
    {
      name: "READY FOR VMD",
      icon: CheckCircle2,
      desc: "Hand-off to Module 4: VMD Decomposition",
      color: "text-blue-400"
    }
  ];

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-purple-500/30 p-5 shadow-xl shadow-purple-950/20 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div>
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            EEG-HNAT Signal Enhancement Pipeline
          </h3>
          <p className="text-xs text-slate-400">
            Adaptive wavelet decomposition & hybrid noise reduction sequence
          </p>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-purple-950 text-purple-400 border border-purple-800 font-semibold">
          Stage 3 Architecture
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
        {steps.map((step, idx) => {
          const IconComp = step.icon;

          let statusText = "○ Pending";
          let statusStyle = "bg-slate-900 text-slate-500 border-slate-800";

          if (isCompleted || idx < currentStep) {
            statusText = "✓ Completed";
            statusStyle = "bg-emerald-950/60 text-emerald-400 border-emerald-800/50";
          } else if (isProcessing && idx === currentStep) {
            statusText = "● Processing";
            statusStyle = "bg-purple-950/80 text-purple-300 border-purple-500/50 animate-pulse";
          }

          return (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border transition-all relative flex flex-col justify-between ${
                isProcessing && idx === currentStep
                  ? 'bg-purple-950/40 border-purple-500/50 shadow-lg shadow-purple-500/10'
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
                      <Loader2 className="w-4 h-4 animate-spin text-purple-400" />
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
