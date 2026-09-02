import React from 'react';
import { Database, CheckCircle2, FileCode, Layers } from 'lucide-react';

export default function SummaryCards() {
  const cards = [
    {
      title: "Total EEG Records",
      value: "2000",
      subtext: "Records used for model training",
      icon: Database,
      accentColor: "from-blue-600/20 to-cyan-500/20 border-cyan-500/30 text-cyan-400",
      iconBg: "bg-cyan-500/10 text-cyan-400"
    },
    {
      title: "Dataset Status",
      value: "READY",
      subtext: "Training dataset prepared",
      icon: CheckCircle2,
      accentColor: "from-emerald-600/20 to-teal-500/20 border-emerald-500/30 text-emerald-400",
      iconBg: "bg-emerald-500/10 text-emerald-400"
    },
    {
      title: "Data Format",
      value: ".MAT + .HEA",
      subtext: "EEG recording files",
      icon: FileCode,
      accentColor: "from-purple-600/20 to-indigo-500/20 border-purple-500/30 text-purple-400",
      iconBg: "bg-purple-500/10 text-purple-400"
    },
    {
      title: "Pipeline Stage",
      value: "MODULE 1 / 7",
      subtext: "Dataset Collection",
      icon: Layers,
      accentColor: "from-amber-600/20 to-orange-500/20 border-amber-500/30 text-amber-400",
      iconBg: "bg-amber-500/10 text-amber-400"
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
            {/* Soft gradient background glow */}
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
              <h3 className="text-2xl font-heading font-extrabold text-white tracking-tight">
                {card.value}
              </h3>
              <p className="text-xs text-slate-400 mt-1 font-medium">
                {card.subtext}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
