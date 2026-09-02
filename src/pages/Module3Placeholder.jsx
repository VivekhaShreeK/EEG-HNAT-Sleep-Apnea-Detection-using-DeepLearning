import React from 'react';
import { ArrowLeft, Cpu, Layers, Clock, Activity, CheckCircle2 } from 'lucide-react';
import Header from '../components/Header';
import PipelineSidebar from '../components/PipelineSidebar';

export default function Module3Placeholder({ onBackToModule2 }) {
  return (
    <div className="min-h-screen bg-[#050914] text-slate-100 font-sans pb-12">
      {/* Top Header */}
      <Header activeModule={3} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3">
            <PipelineSidebar
              activeModule={3}
              onSelectModule={(id) => {
                if (id === 2 && onBackToModule2) onBackToModule2();
              }}
            />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            <button
              onClick={onBackToModule2}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
            >
              <ArrowLeft className="w-4 h-4 text-purple-400" />
              <span>← Back to Module 2: EEG Preprocessing</span>
            </button>

            {/* Main Card */}
            <div className="bg-[#0b1021]/90 rounded-2xl border border-purple-500/30 p-8 shadow-2xl shadow-purple-950/30 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                <div>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/30">
                      <Cpu className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest block">
                        MODULE 3 • UPCOMING STAGE
                      </span>
                      <h1 className="text-3xl font-heading font-extrabold text-white tracking-tight mt-0.5">
                        EEG-HNAT Architecture
                      </h1>
                    </div>
                  </div>
                  <p className="text-base text-purple-200/90 font-medium mt-3">
                    The next stage of the Sleep Apnea detection framework.
                  </p>
                </div>

                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-purple-500/15 text-purple-400 border border-purple-500/30 self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5 mr-1.5 text-purple-400" />
                  PIPELINE STAGE 3
                </span>
              </div>

              <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
                <div className="flex items-center space-x-3 text-emerald-400 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Module 2 Preprocessed EEG Hand-off Confirmed</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  In Module 3, the preprocessed 30-second epoched EEG signals will enter the hybrid framework setup, routing through Variational Mode Decomposition (VMD) feature extraction, CNN spatial embedding, and BiLSTM temporal attention sequence modeling for Sleep Apnea Detection.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <span className="text-xs font-mono text-slate-400">
                  Current Pipeline State: Awaiting Module 3 Activation
                </span>
                <button
                  onClick={onBackToModule2}
                  className="px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 text-xs font-heading font-bold transition-all shadow-lg shadow-purple-500/20"
                >
                  Return to Module 2: EEG Preprocessing
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
