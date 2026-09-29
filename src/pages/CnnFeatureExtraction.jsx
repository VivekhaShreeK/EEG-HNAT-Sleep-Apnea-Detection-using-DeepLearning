import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import PipelineSidebar from '../components/PipelineSidebar';
import CnnSummaryCards from '../components/CnnSummaryCards';
import CnnArchitectureVisualizer from '../components/CnnArchitectureVisualizer';
import CnnConfigPanel from '../components/CnnConfigPanel';
import RunCnnButton from '../components/RunCnnButton';
import CnnFeatureMapsVisualizer from '../components/CnnFeatureMapsVisualizer';
import CnnFeatureVectorVisualizer from '../components/CnnFeatureVectorVisualizer';
import CnnSummaryPanel from '../components/CnnSummaryPanel';
import { useAnalysis } from '../context/AnalysisContext';
import { runCNNFeatureExtraction } from '../services/cnnService';
import { Layers, ArrowRight } from 'lucide-react';

export default function CnnFeatureExtraction() {
  const { selectedRecord, selectedEpochId, markModuleCompleted } = useAnalysis();
  const navigate = useNavigate();

  const recordId = selectedRecord?.recordId || 'tr03-0005';
  const epochId = selectedEpochId || 'Epoch 001';
  const numModes = 4;

  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStageText, setCurrentStageText] = useState("");
  const [cnnResults, setCnnResults] = useState(null);

  const handleExtractFeatures = async () => {
    setIsProcessing(true);
    setIsCompleted(false);
    setProgress(0);

    try {
      const results = await runCNNFeatureExtraction(
        recordId,
        epochId,
        numModes,
        ({ progress: prog, stage }) => {
          setProgress(prog);
          setCurrentStageText(stage);
        }
      );

      setCnnResults(results);
      setIsCompleted(true);
      markModuleCompleted(5, results);
    } catch (err) {
      console.error("CNN feature extraction error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleContinueToModule6 = () => {
    navigate('/detection/module-6');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 font-sans pb-12 transition-colors duration-200">
      <Header activeModule={5} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <CnnSummaryCards currentRecordId={recordId} currentEpochId={epochId} K={numModes} isExtracted={isCompleted} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 xl:col-span-3 sticky top-24">
            <PipelineSidebar activeModule={5} />
          </div>

          <div className="lg:col-span-8 xl:col-span-9 space-y-8">
            {/* VMD Input Data Banner */}
            <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-teal-950 border border-teal-800/50 text-teal-400">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-heading font-bold text-white">VMD Input (Module 4 Output)</h3>
                    <p className="text-xs text-slate-400">Variational Mode Functions carried forward from Module 4</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-semibold">Record: {recordId}</span>
                  <span className="px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800 font-semibold">{epochId}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono">
                <div><span className="text-slate-400 block text-[11px]">Sampling Rate</span><span className="font-bold text-white">200 Hz</span></div>
                <div><span className="text-slate-400 block text-[11px]">Epoch Samples</span><span className="font-bold text-cyan-400">6000 samples</span></div>
                <div><span className="text-slate-400 block text-[11px]">VMD Modes (K)</span><span className="font-bold text-teal-400">{numModes} Modes</span></div>
                <div><span className="text-slate-400 block text-[11px]">Input Shape</span><span className="font-bold text-purple-400">6000 × {numModes}</span></div>
              </div>
            </div>

            <CnnArchitectureVisualizer />
            <CnnConfigPanel />
            <RunCnnButton onExtractFeatures={handleExtractFeatures} isProcessing={isProcessing} isCompleted={isCompleted} progress={progress} currentStageText={currentStageText} />
            <CnnFeatureMapsVisualizer isExtracted={isCompleted} />
            <CnnFeatureVectorVisualizer isExtracted={isCompleted} featureVector={cnnResults?.featureVector} stats={cnnResults?.stats} />
            <CnnSummaryPanel summaryData={cnnResults?.summary} qualityChecks={cnnResults?.qualityCheck} isExtracted={isCompleted} />

            {/* Continue to Module 6 */}
            <div className="flex justify-end pt-4 pb-8">
              <button
                onClick={handleContinueToModule6}
                disabled={!isCompleted}
                className={`group relative inline-flex items-center space-x-3 px-6 py-3.5 rounded-2xl font-heading font-extrabold text-sm tracking-wide shadow-xl transition-all duration-200 ${
                  isCompleted
                    ? 'bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 text-slate-950 shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none'
                }`}
              >
                <span>Continue to BiLSTM + Attention →</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
