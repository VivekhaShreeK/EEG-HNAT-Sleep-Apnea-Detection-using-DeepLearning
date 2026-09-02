import React from 'react';
import { Layers, Cpu, Sparkles, CheckCircle2, ArrowRight, Activity } from 'lucide-react';

export default function CnnSummaryCards({
  currentRecordId = "tr03-0005",
  currentEpochId = "Epoch 001",
  K = 4,
  isExtracted = false
}) {
  const cards = [
    {
      title: "Input",
      value: `VMD Modes (K=${K})`,
      subtext: "Output from Module 4",
      icon: Layers,
      accentColor: "from-teal-600/20 to-emerald-500/20 border-teal-500/30 text-teal-400",
      iconBg: "bg-teal-500/10 text-teal-400"
    },
    {
      title: "CNN Model",
      value: "1D ConvNet",
      subtext: "Deep spatial-temporal features",
      icon: Cpu,
      accentColor: "from-purple-600/20 to-indigo-500/20 border-purple-500/30 text-purple-400",
      iconBg: "bg-purple-500/10 text-purple-400"
    },
    {
      title: "Feature Representation",
      value: isExtracted ? "128-dim Vector" : "Pending",
      subtext: isExtracted ? "Feature vector generated" : "Awaiting CNN extraction",
      icon: isExtracted ? CheckCircle2 : Activity,
      accentColor: isExtracted
        ? "from-emerald-600/20 to-teal-500/20 border-emerald-500/30 text-emerald-400"
        : "from-amber-600/20 to-orange-500/20 border-amber-500/30 text-amber-400",
      iconBg: isExtracted ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
    },
    {
      title: "Next Stage",
      value: "BiLSTM + Attention",
      subtext: "Ready after feature extraction",
      icon: ArrowRight,
      accentColor: "from-cyan-600/20 to-blue-500/20 border-cyan-500/30 text-cyan-400",
      iconBg: "bg-cyan-500/10 text-cyan-400"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        return (
          <div
            key={idx}
            className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 relative overflow-hidden transition-all duration-300 hover:border-slate-700 hover:-translate-y-0.5"
          >
            <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-gradient-to-br ${card.accentColor} blur-xl opacity-40 pointer-events-none`} />

            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`p-2.5 rounded-xl border border-slate-700/50 ${card.iconBg}`}>
                <IconComponent className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-3">
              <h3 className="text-xl font-heading font-extrabold text-white tracking-tight font-mono truncate">
                {card.value}
              </h3>
              <p className="text-xs text-slate-400 mt-1 font-medium truncate">
                {card.subtext}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
