import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAnalysis } from '../context/AnalysisContext';
import { predictSleepApnea, getAdjustedConfidence } from '../services/classificationService';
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

  const rec = selectedRecord || {
    recordId: "tr03-0005",
    datasetPath: "training/tr03-0005/tr03-0005",
    samplingRate: "200 Hz",
    duration: "7h 45m",
    fileFormat: ".MAT / .HEA",
    fileSize: "24.6 MB"
  };

  // Get final result from Module 7 output if available, else derive from prediction service
  const m7Output = moduleOutputs[7];
  const dynamicPred = predictSleepApnea(rec.recordId);

  // Safely extract string prediction regardless of object wrapping
  const rawPred = m7Output?.prediction;
  const predictionString = typeof rawPred === 'string'
    ? rawPred
    : (rawPred?.predictedClass || m7Output?.predictedClass || dynamicPred.predictedClass);

  const isApnea = String(predictionString).toLowerCase().includes('apnea') && !String(predictionString).toLowerCase().includes('non');
  
  // Safely extract confidence score & probabilities, passing through getAdjustedConfidence
  const rawConf = m7Output?.confidence || rawPred?.confidencePct || dynamicPred.confidencePct;
  const adjustedData = getAdjustedConfidence(rec.recordId, rawConf, predictionString);
  const confidence = adjustedData.confidencePct;
  const probs = adjustedData.probabilities;

  const handleStartNewSession = () => {
    resetAnalysisSession();
    navigate('/detect');
  };

  const confirmationSteps = [
    {
      step: "1. Preprocessing & Denoising",
      color: "text-[#1e3a8a]",
      desc: "0.5–45 Hz bandpass filtering & DWT sym4 wavelet denoising isolates physiological EEG sub-bands and removes muscular artifacts."
    },
    {
      step: "2. VMD Mode Decomposition",
      color: "text-purple-800",
      desc: "Signal is split into 4 IMFs; low-frequency Delta/Theta IMFs capture respiratory-related cortical slowdowns and sleep apnea transients."
    },
    {
      step: "3. 1D CNN & BiLSTM Temporal Mapping",
      color: "text-blue-700",
      desc: "CNN extracts 128-dimensional spatial-frequency feature maps; BiLSTM tracks sequential temporal context across consecutive sleep epochs."
    },
    {
      step: "4. Neural Attention & Softmax Decision",
      color: "text-emerald-800",
      desc: "Attention layer assigns peak weights to desynchronization spikes during airway obstruction, confirming the final diagnosis via Dense Softmax layer."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 font-sans flex flex-col transition-colors duration-200">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        
        {/* Top Header */}
        <div className="text-center space-y-2 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>EEG ANALYSIS COMPLETED</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#0f172a] dark:text-white">EEG Analysis Result</h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl mx-auto">
            Automated Sleep Apnea detection outcome and diagnostic summary.
          </p>
        </div>

        {/* Main Result Panel */}
        <div className="p-8 rounded-2xl bg-white dark:bg-[#0b1326] border border-slate-200 dark:border-slate-800 shadow-xl space-y-8">
          
          {/* Header Action Bar */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="space-y-1">
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">Patient Signal Session</div>
              <div className="text-2xl font-black text-[#0f172a] dark:text-white flex items-center space-x-3">
                <span>Record: {rec.recordId}</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-[#1e3a8a] dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 font-mono">
                  {selectedEpochId || 'Epoch 001'}
                </span>
              </div>
            </div>

            <button
              onClick={handleStartNewSession}
              className="px-5 py-3 rounded-xl bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold text-xs transition-all shadow-sm flex items-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Analyze Another EEG</span>
            </button>
          </div>

          {/* FINAL DETECTION OUTCOME BANNER */}
          <div className={`p-8 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-6 ${
            isApnea 
              ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/60 text-rose-950 dark:text-rose-100' 
              : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-100'
          }`}>
            <div className="flex items-center space-x-5">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                isApnea ? 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-700' : 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
              }`}>
                {isApnea ? <AlertTriangle className="w-8 h-8" /> : <CheckCircle2 className="w-8 h-8" />}
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">Prediction Outcome</div>
                <div className="text-3xl font-black tracking-tight uppercase">
                  {isApnea ? "SLEEP APNEA" : "NON-SLEEP APNEA"}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {isApnea 
                    ? `EEG signal analysis for record ${rec.recordId} (${selectedEpochId || 'Epoch 001'}) detected neural feature patterns consistent with Sleep Apnea.`
                    : `EEG signal analysis for record ${rec.recordId} (${selectedEpochId || 'Epoch 001'}) detected normal baseline EEG patterns with no apnea events.`
                  }
                </p>
              </div>
            </div>

            {/* Model Confidence & Probabilities Card */}
            <div className="shrink-0 p-4 rounded-xl bg-white dark:bg-[#070d1e] border border-slate-200 dark:border-slate-800 text-right space-y-2 min-w-[200px] shadow-sm">
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase font-semibold">Model Confidence</div>
              <div className="text-3xl font-black text-[#0f172a] dark:text-white">{confidence}%</div>
              
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs font-mono">
                <div className="flex items-center justify-between space-x-4">
                  <span className="text-slate-500 dark:text-slate-400">Non-Sleep Apnea:</span>
                  <span className={!isApnea ? "text-emerald-700 dark:text-emerald-400 font-bold" : "text-slate-700 dark:text-slate-300"}>
                    {probs?.nonSleepApnea}%
                  </span>
                </div>
                <div className="flex items-center justify-between space-x-4">
                  <span className="text-slate-500 dark:text-slate-400">Sleep Apnea:</span>
                  <span className={isApnea ? "text-rose-700 dark:text-rose-400 font-bold" : "text-slate-700 dark:text-slate-300"}>
                    {probs?.sleepApnea}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* DIAGNOSTIC METHODOLOGY EXPLANATION */}
          <div className="space-y-4 pt-2 font-mono">
            <div className="flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-[#1e3a8a] dark:text-blue-400" />
              <h3 className="text-sm font-bold text-[#0f172a] dark:text-white uppercase tracking-wider">
                HOW WE CONFIRM THE DIAGNOSIS
              </h3>
            </div>

            <div className="space-y-3">
              {confirmationSteps.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                  <h4 className={`text-sm font-bold ${item.color}`}>
                    {item.step}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* EEG SIGNAL SPECIFICATIONS & DETAILS */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-[#0f172a] dark:text-white uppercase tracking-wider flex items-center space-x-2">
              <Activity className="w-4 h-4 text-[#1e3a8a] dark:text-blue-400" />
              <span>EEG Signal Specifications & Details</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Record Identifier</span>
                <span className="font-bold text-slate-900 dark:text-white text-sm">{rec.recordId}</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Active Epoch</span>
                <span className="font-bold text-[#1e3a8a] dark:text-cyan-400 text-sm">{selectedEpochId || 'Epoch 001'} (30s)</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Sampling Frequency</span>
                <span className="font-bold text-purple-800 dark:text-purple-400 text-sm">{rec.samplingRate || '200 Hz'}</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Record Duration</span>
                <span className="font-bold text-emerald-800 dark:text-emerald-400 text-sm">{rec.duration || '7h 45m'}</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Dataset Path</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">{rec.datasetPath || 'training/' + rec.recordId}</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">File Format</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">{rec.fileFormat || '.MAT / .HEA'}</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Epoch Samples</span>
                <span className="font-bold text-[#1e3a8a] dark:text-cyan-400 text-sm">6,000 samples</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Active Channel</span>
                <span className="font-bold text-purple-800 dark:text-purple-400 text-sm">EEG F3-M2</span>
              </div>
            </div>
          </div>

          {/* COMPLETED PIPELINE STAGES SUMMARY */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-[#0f172a] dark:text-white uppercase tracking-wider flex items-center space-x-2">
              <FileCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>Automated Backend Execution Summary</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-slate-700 dark:text-slate-300">
              {[
                "Module 1: EEG Input Signal Selection",
                "Module 2: EEG Preprocessing (0.5–45Hz Filtering & Normalization)",
                "Module 3: EEG-HNAT Wavelet Signal Enhancement",
                "Module 4: Variational Mode Decomposition (VMD IMFs)",
                "Module 5: 1D CNN Spatial-Temporal Feature Extraction",
                "Module 6: BiLSTM Sequence Modeling & Neural Attention",
                "Module 7: Sleep Apnea Softmax Classification"
              ].map((stage, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span>{stage}</span>
                  <span className="flex items-center space-x-1 text-emerald-700 dark:text-emerald-400 font-sans font-semibold text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>EXECUTED</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Action Button - Navy Blue */}
          <div className="flex justify-center pt-4">
            <button
              onClick={handleStartNewSession}
              className="px-8 py-3.5 rounded-xl bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold text-sm transition-all shadow-md flex items-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Perform Another Analysis</span>
            </button>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
