import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PIPELINE_MODULES } from '../data/trainedRecords';
import { useAnalysis } from '../context/AnalysisContext';
import { CheckCircle2, ChevronRight, CircleDot, Clock, Lock } from 'lucide-react';

export default function PipelineSidebar({ activeModule = 1, onSelectModule }) {
  const { completedModules, isModuleUnlocked, selectedRecord } = useAnalysis();
  const navigate = useNavigate();

  const handleModuleClick = (modId) => {
    if (onSelectModule) {
      onSelectModule(modId);
    }
    if (isModuleUnlocked(modId)) {
      navigate(`/detection/module-${modId}`);
    }
  };

  return (
    <aside className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
        <div>
          <h3 className="text-sm font-heading font-bold text-white uppercase tracking-wider">
            Project Pipeline
          </h3>
          <p className="text-xs text-slate-400">EEG-HNAT 7-Stage Workflow</p>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50">
          v1.0.0
        </span>
      </div>

      <div className="space-y-2.5 relative">
        {/* Connecting line */}
        <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-slate-800/80 z-0" />

        {PIPELINE_MODULES.map((mod) => {
          const isCurrent = mod.id === activeModule;
          const isCompleted = completedModules.includes(mod.id);
          const unlocked = isModuleUnlocked(mod.id);

          let statusLabel = isCompleted ? 'COMPLETED' : isCurrent ? 'ACTIVE' : unlocked ? 'UNLOCKED' : 'LOCKED';
          let badgeColor = isCompleted
            ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
            : isCurrent
            ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30'
            : unlocked
            ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
            : 'bg-slate-500/15 text-slate-400 border-slate-500/30';

          return (
            <div
              key={mod.id}
              onClick={() => handleModuleClick(mod.id)}
              className={`relative z-10 flex items-start space-x-3 p-3 rounded-xl transition-all duration-200 ${
                unlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'
              } ${
                isCurrent
                  ? 'bg-cyan-950/40 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                  : unlocked
                  ? 'bg-slate-900/30 border border-slate-800/40 hover:bg-slate-800/40 hover:border-slate-700/60'
                  : 'bg-slate-950/40 border border-slate-900'
              }`}
            >
              {/* Status Icon */}
              <div className="mt-0.5 flex-shrink-0">
                {isCompleted ? (
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                ) : isCurrent ? (
                  <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center animate-pulse">
                    <CircleDot className="w-3.5 h-3.5" />
                  </div>
                ) : unlocked ? (
                  <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 flex items-center justify-center">
                    <CircleDot className="w-3.5 h-3.5 opacity-60" />
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full bg-slate-800 text-slate-500 border border-slate-700/50 flex items-center justify-center">
                    <Lock className="w-3 h-3" />
                  </div>
                )}
              </div>

              {/* Module Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono font-bold ${
                    isCurrent ? 'text-cyan-400' : isCompleted ? 'text-emerald-400' : 'text-slate-400'
                  }`}>
                    {mod.code}
                  </span>

                  <span className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded border ${badgeColor}`}>
                    {statusLabel}
                  </span>
                </div>

                <h4 className={`text-xs font-semibold mt-0.5 truncate ${
                  isCurrent ? 'text-white font-bold' : 'text-slate-200'
                }`}>
                  {mod.title}
                </h4>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  {mod.subtitle}
                </p>
              </div>

              {isCurrent && (
                <ChevronRight className="w-4 h-4 text-cyan-400 self-center" />
              )}
            </div>
          );
        })}
      </div>

      {/* Active Session info */}
      <div className="mt-5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs">
        <div className="flex items-center space-x-2 text-slate-300 font-medium mb-1">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>Session: {selectedRecord?.recordId || 'tr03-0005'}</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Modules execute sequentially. Each stage must be processed to unlock the subsequent module.
        </p>
      </div>
    </aside>
  );
}

