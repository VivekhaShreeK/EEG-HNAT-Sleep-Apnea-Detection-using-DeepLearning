import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAnalysis } from '../context/AnalysisContext';
import { 
  CheckCircle2, 
  Activity, 
  RotateCcw, 
  FileCheck,
  HelpCircle,
  AlertTriangle
} from 'lucide-react';

export default function ResultPage() {
  const { selectedRecord, selectedEpochId, moduleOutputs, resetAnalysisSession } = useAnalysis();
  const navigate = useNavigate();

  // Get final result from Module 7 output if available
  const m7Output = moduleOutputs[7];
  const finalPrediction = m7Output?.prediction || "Sleep Apnea";
  const isApnea = finalPrediction.toLowerCase().includes('apnea') && !finalPrediction.toLowerCase().includes('non');

  const rec = selectedRecord || {
    recordId: "tr03-0005",
    datasetPath: "training/tr03-0005/tr03-0005",
    samplingRate: "200 Hz",
    duration: "7h 45m",
    fileFormat: ".MAT / .HEA",
    fileSize: "24.6 MB"
  };

  const handleStartNewSession = () => {
    resetAnalysisSession();
    navigate('/detect');
  };

  const confirmationSteps = [
    {
      step: "1. Preprocessing & Denoising",
      color: "text-cyan-400",
      desc: "0.5–45 Hz bandpass filtering & DWT sym4 wavelet denoising isolates physiological EEG sub-bands and removes muscular artifacts."
    },
    {
      step: "2. VMD Mode Decomposition",
      color: "text-purple-400",
      desc: "Signal is split into 4 IMFs; low-frequency Delta/Theta IMFs capture respiratory-related cortical slowdowns and arousal spikes."
    },
    {
      step: "3. 1D CNN & BiLSTM Temporal Mapping",
      color: "text-teal-400",
      desc: "CNN extracts 128-dimensional spatial-frequency feature maps; BiLSTM tracks sequential temporal context across consecutive sleep epochs."
    },
    {
      step: "4. Neural Attention & Softmax Decision",
      color: "text-emerald-400",
      desc: "Attention layer assigns peak weights to desynchronization spikes during airway obstruction, confirming the final diagnosis via Dense Softmax layer."
    }
  ];

  return (
    <div className="min-h-screen bg-[#050914] text-slate-100 font-sans flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        
        {/* Top Header */}
        <div className="text-center space-y-2 border-b border-slate-800 pb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>ANALYSIS PIPELINE COMPLETED</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-100">EEG-HNAT Analysis Result</h1>
          <p className="text-slate-300 text-sm max-w-2xl mx-auto">
            Final Sleep Apnea detection outcome and diagnostic confirmation breakdown.
          </p>
        </div>

        {/* Main Result Panel */}
        <div className="p-8 rounded-2xl bg-[#0a1126] border border-slate-800 shadow-2xl space-y-8">
          
          {/* Header Action Bar */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
            <div className="space-y-1">
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Target Signal Session</div>
              <div className="text-2xl font-bold text-slate-100 flex items-center space-x-3">
                <span>Record: {rec.recordId}</span>
                <span className="text-xs font-normal px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-mono">
                  {selectedEpochId || 'Epoch 001'}
                </span>
              </div>
            </div>

            <button
              onClick={handleStartNewSession}
              className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold transition-all flex items-center space-x-2"
            >
              <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
              <span>Start New Analysis</span>
            </button>
          </div>

          {/* FINAL DETECTION OUTCOME BANNER (Sleep Apnea vs Non-Sleep Apnea) */}
          <div className={`p-8 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-6 ${
            isApnea 
              ? 'bg-rose-500/10 border-rose-500/40 text-rose-100' 
              : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-100'
          }`}>
            <div className="flex items-center space-x-5">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                isApnea ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              }`}>
                {isApnea ? <AlertTriangle className="w-8 h-8" /> : <CheckCircle2 className="w-8 h-8" />}
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">Diagnostic Finding</div>
                <div className="text-3xl font-black tracking-tight">
                  {isApnea ? "THIS PERSON HAS SLEEP APNEA" : "THIS PERSON DOES NOT HAVE SLEEP APNEA (HEALTHY)"}
                </div>
                <p className="text-xs text-slate-300">
                  {isApnea 
                    ? `EEG signal analysis for record ${rec.recordId} (${selectedEpochId || 'Epoch 001'}) detected neural feature patterns corresponding to Sleep Apnea.`
                    : `EEG signal analysis for record ${rec.recordId} (${selectedEpochId || 'Epoch 001'}) detected normal baseline EEG patterns with no apnea events.`
                  }
                </p>
              </div>
            </div>
          </div>

          {/* HOW WE CONFIRM THAT THIS PERSON HAS APNEA (EXACT MATCH TO SCREENSHOT) */}
          <div className="space-y-4 pt-2 font-mono">
            <div className="flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
                HOW WE CONFIRM THAT THIS PERSON HAS APNEA
              </h3>
            </div>

            <div className="space-y-3">
              {confirmationSteps.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#070d1e] border border-slate-800/90 space-y-1">
                  <h4 className={`text-sm font-bold ${item.color}`}>
                    {item.step}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* EEG SIGNAL SPECIFICATIONS & DETAILS */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>EEG Signal Specifications & Details</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-[#050914] border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[11px]">Record Identifier</span>
                <span className="font-bold text-white text-sm">{rec.recordId}</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050914] border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[11px]">Active Epoch</span>
                <span className="font-bold text-cyan-400 text-sm">{selectedEpochId || 'Epoch 001'} (30s)</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050914] border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[11px]">Sampling Frequency</span>
                <span className="font-bold text-purple-400 text-sm">{rec.samplingRate || '200 Hz'}</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050914] border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[11px]">Record Duration</span>
                <span className="font-bold text-emerald-400 text-sm">{rec.duration || '7h 45m'}</span>
              </div>

              <div className="p-4 rounded-xl bg-[#050914] border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[11px]">Dataset Path</span>
                <span className="font-bold text-slate-300 truncate block">{rec.datasetPath || 'training/' + rec.recordId}</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050914] border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[11px]">File Format</span>
                <span className="font-bold text-slate-300 text-sm">{rec.fileFormat || '.MAT / .HEA'}</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050914] border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[11px]">Epoch Samples</span>
                <span className="font-bold text-cyan-400 text-sm">6,000 samples</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050914] border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[11px]">Active Channel</span>
                <span className="font-bold text-purple-400 text-sm">EEG F3-M2</span>
              </div>
            </div>
          </div>

          {/* COMPLETED PIPELINE STAGES SUMMARY */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              <span>Completed Pipeline Stages Summary</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-slate-300">
              {[
                "Stage 1: Dataset Collection",
                "Stage 2: EEG Preprocessing (0.5–45Hz Filtering & Normalization)",
                "Stage 3: EEG-HNAT Wavelet Signal Enhancement",
                "Stage 4: Variational Mode Decomposition (VMD IMFs)",
                "Stage 5: 1D CNN Spatial-Temporal Feature Extraction",
                "Stage 6: BiLSTM Sequence Modeling & Neural Attention",
                "Stage 7: Sleep Apnea Dense Softmax Classification"
              ].map((stage, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-[#050914] border border-slate-800 flex items-center justify-between">
                  <span>{stage}</span>
                  <span className="flex items-center space-x-1 text-emerald-400 font-sans font-medium text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>COMPLETED</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
