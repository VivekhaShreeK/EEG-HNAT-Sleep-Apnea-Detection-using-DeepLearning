import React from 'react';
import { Activity, ShieldCheck, Database, Layers, BrainCircuit } from 'lucide-react';
import { useAnalysis } from '../context/AnalysisContext';

export default function Header({
  activeModule = 1,
  title,
  subtitle,
  badgeText,
  badgeColor,
  breadcrumb
}) {
  const { selectedRecord, selectedEpochId } = useAnalysis();

  const isMod1 = activeModule === 1;
  const isMod2 = activeModule === 2;
  const isMod3 = activeModule === 3;
  const isMod4 = activeModule === 4;
  const isMod5 = activeModule === 5;
  const isMod6 = activeModule === 6;
  const isMod7 = activeModule === 7;

  const displayTitle = title || (
    isMod1 ? "EEG Dataset Collection" :
    isMod2 ? "EEG Preprocessing" :
    isMod3 ? "EEG-HNAT Signal Enhancement" :
    isMod4 ? "VMD Decomposition" :
    isMod5 ? "CNN Feature Extraction" :
    isMod6 ? "BiLSTM + Neural Attention" :
    "Classification & Evaluation"
  );

  const displaySubtitle = subtitle || (
    isMod1 ? "Selection & dataset entry for 100 trained records." :
    isMod2 ? "Clean, normalize and segment EEG recordings before feature extraction." :
    isMod3 ? "Hybrid noise removal & signal enhancement using discrete wavelet decomposition." :
    isMod4 ? "Variational Mode Decomposition extracting band-limited intrinsic mode functions." :
    isMod5 ? "Spatial-temporal feature extraction using 1D Convolutional Neural Network." :
    isMod6 ? "Bidirectional sequence modeling with temporal neural attention weighting." :
    "Final Sleep Apnea stage classification and evaluation report."
  );

  const displayBadge = badgeText || `MODULE ${activeModule} • ACTIVE`;
  const displayBadgeColor = badgeColor || "bg-cyan-500/15 text-cyan-400 border-cyan-500/30";
  const displayBreadcrumb = breadcrumb || `Project / Module ${activeModule} / ${displayTitle}`;

  return (
    <header className="border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#090d1a]/90 backdrop-blur-md sticky top-0 z-30 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Top Framework Identity Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-[#1e3a8a] dark:bg-[#080d1a] rounded-[10px] flex items-center justify-center">
                <Activity className="w-5 h-5 text-white dark:text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-heading font-extrabold tracking-tight text-[#0f172a] dark:text-white">
                  EEG-HNAT
                </h1>
                <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-full bg-blue-50 dark:bg-cyan-950 text-[#1e3a8a] dark:text-cyan-400 border border-blue-200 dark:border-cyan-800/50 uppercase">
                  Medical AI Framework
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                An Intelligent Hybrid Framework for Sleep Apnea Detection Using CNN, BiLSTM and Neural Attention
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 self-start md:self-auto">
            {/* Active Session Indicator */}
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-cyan-950/40 border border-blue-200 dark:border-cyan-500/30 text-xs font-mono text-[#1e3a8a] dark:text-cyan-300">
              <BrainCircuit className="w-3.5 h-3.5 text-[#1e3a8a] dark:text-cyan-400" />
              <span>RECORD: <strong className="text-slate-900 dark:text-white">{selectedRecord?.recordId || 'tr03-0005'}</strong></span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300">
              <Database className="w-3.5 h-3.5 text-[#1e3a8a] dark:text-cyan-400" />
              <span>{selectedEpochId || 'Epoch 001'}</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 text-xs font-medium text-emerald-800 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>100 Trained Records</span>
            </div>
          </div>
        </div>

        {/* Breadcrumb & Page Heading */}
        <div className="pt-3">
          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-1 flex items-center space-x-1">
            <span>{displayBreadcrumb}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center space-x-3">
                <h2 className="text-2xl font-heading font-bold text-[#0f172a] dark:text-white tracking-tight">
                  {displayTitle}
                </h2>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold font-mono border ${displayBadgeColor}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-1.5 animate-ping" />
                  {displayBadge}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {displaySubtitle}
              </p>
            </div>

            <div className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900/60 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800">
              <Layers className="w-4 h-4 text-[#1e3a8a] dark:text-cyan-400" />
              <span>Pipeline Sequence: Stage {activeModule} of 7</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

