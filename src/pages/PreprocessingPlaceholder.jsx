import React from 'react';
import { ArrowLeft, Cpu, Sliders, CheckCircle2, Clock, Activity } from 'lucide-react';
import Header from '../components/Header';
import PipelineSidebar from '../components/PipelineSidebar';

export default function PreprocessingPlaceholder({ onBackToModule1 }) {
  return (
    <div className="min-h-screen bg-[#050914] text-slate-100 font-sans pb-12">
      {/* Top Header */}
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3">
            <PipelineSidebar activeModule={2} onSelectModule={(id) => {
              if (id === 1 && onBackToModule1) onBackToModule1();
            }} />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Top Back Navigation */}
            <button
              onClick={onBackToModule1}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
            >
              <ArrowLeft className="w-4 h-4 text-cyan-400" />
              <span>← Back to Module 1: EEG Dataset Collection</span>
            </button>

            {/* Main Card */}
            <div className="bg-[#0b1021]/90 rounded-2xl border border-cyan-500/30 p-8 shadow-2xl shadow-cyan-950/30 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                <div>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                      <Sliders className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest block">
                        MODULE 2 • NEXT STAGE
                      </span>
                      <h1 className="text-3xl font-heading font-extrabold text-white tracking-tight mt-0.5">
                        EEG Preprocessing
                      </h1>
                    </div>
                  </div>
                  <p className="text-base text-cyan-200/90 font-medium mt-3">
                    The next stage of the EEG-HNAT framework.
                  </p>
                </div>

                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
                  PIPELINE STAGE 2
                </span>
              </div>

              {/* Status Box */}
              <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
                <div className="flex items-center space-x-3 text-emerald-400 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Module 1 Dataset Hand-off Confirmed (2000 EEG Records)</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  In Module 2, the 2000 collected EEG records will undergo Butterworth bandpass filtering (0.5–35 Hz), baseline wander removal, electro-oculogram (EOG) artifact elimination, and 200 Hz standardized temporal resampling prior to VMD Decomposition.
                </p>
              </div>

              {/* Upcoming Tasks Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <Activity className="w-5 h-5 text-cyan-400" />
                  <h4 className="text-xs font-bold text-white uppercase font-mono">1. Bandpass Filter</h4>
                  <p className="text-[11px] text-slate-400">0.5 - 35 Hz frequency band selection for PSG signal isolation</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <Cpu className="w-5 h-5 text-teal-400" />
                  <h4 className="text-xs font-bold text-white uppercase font-mono">2. Artifact Removal</h4>
                  <p className="text-[11px] text-slate-400">Independent Component Analysis (ICA) EOG & muscle noise filtering</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <Sliders className="w-5 h-5 text-purple-400" />
                  <h4 className="text-xs font-bold text-white uppercase font-mono">3. Epoch Windowing</h4>
                  <p className="text-[11px] text-slate-400">30-second epoch segmentation matching standard sleep scoring</p>
                </div>
              </div>

              {/* Return to Module 1 */}
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <span className="text-xs font-mono text-slate-400">
                  Current Pipeline State: Awaiting Module 2 Execution
                </span>
                <button
                  onClick={onBackToModule1}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-heading font-bold transition-all shadow-lg shadow-cyan-500/20"
                >
                  Return to Module 1 Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
