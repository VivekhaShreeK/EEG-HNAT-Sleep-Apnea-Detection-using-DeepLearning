import React from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function PipelineStatusTimeline() {
  const steps = [
    { title: "EEG Records Collected", status: "Completed" },
    { title: "Dataset Organized", status: "Completed" },
    { title: "2000 Records Selected", status: "Completed" },
    { title: "Training Dataset Ready", status: "Completed" },
    { title: "Proceed to EEG Preprocessing", status: "Next Stage" }
  ];

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-6 shadow-xl shadow-black/40 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-heading font-bold text-white tracking-tight">
              Module 1 Status
            </h3>
            <p className="text-xs text-slate-400">
              EEG Dataset Collection verification timeline
            </p>
          </div>
        </div>

        <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
          <Sparkles className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
          Module 1 Completed
        </div>
      </div>

      {/* Horizontal Flowchart Timeline */}
      <div className="overflow-x-auto py-3">
        <div className="flex items-center min-w-[700px] justify-between px-2">
          {steps.map((step, idx) => {
            const isLast = idx === steps.length - 1;
            return (
              <React.Fragment key={idx}>
                {/* Node */}
                <div className="flex flex-col items-center text-center group max-w-[140px]">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                    !isLast
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                      : 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40 animate-pulse shadow-lg shadow-cyan-500/10'
                  }`}>
                    {!isLast ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <ArrowRight className="w-5 h-5" />
                    )}
                  </div>

                  <span className={`text-xs font-semibold mt-2 ${
                    !isLast ? 'text-slate-200' : 'text-cyan-300 font-bold'
                  }`}>
                    {step.title}
                  </span>

                  <span className={`text-[10px] font-mono mt-0.5 ${
                    !isLast ? 'text-emerald-400' : 'text-cyan-400'
                  }`}>
                    {!isLast ? '✓ Done' : '→ Next'}
                  </span>
                </div>

                {/* Arrow Connector */}
                {!isLast && (
                  <div className="flex-1 px-2 flex items-center justify-center">
                    <div className="h-0.5 w-full bg-gradient-to-r from-emerald-500/50 to-cyan-500/50 relative">
                      <ArrowRight className="w-3.5 h-3.5 text-cyan-400 absolute right-0 -top-1.5" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
