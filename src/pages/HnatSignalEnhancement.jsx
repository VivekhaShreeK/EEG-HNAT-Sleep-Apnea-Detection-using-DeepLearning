import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import PipelineSidebar from '../components/PipelineSidebar';
import HnatSummaryCards from '../components/HnatSummaryCards';
import HnatPipelineFlow from '../components/HnatPipelineFlow';
import WaveletProcessingPanel from '../components/WaveletProcessingPanel';
import HybridNoiseRemovalPanel from '../components/HybridNoiseRemovalPanel';
import RunHnatButton from '../components/RunHnatButton';
import HnatSignalComparison from '../components/HnatSignalComparison';
import WaveletComponentsVisualizer from '../components/WaveletComponentsVisualizer';
import EnhancedEegOutputSection from '../components/EnhancedEegOutputSection';
import HnatSummaryPanel from '../components/HnatSummaryPanel';
import { useAnalysis } from '../context/AnalysisContext';
import { runEEGHNATPipeline } from '../services/eegHnatService';
import { Sliders, ArrowRight } from 'lucide-react';

export default function HnatSignalEnhancement() {
  const { selectedRecord, selectedEpochId, markModuleCompleted } = useAnalysis();
  const navigate = useNavigate();

  const recordId = selectedRecord?.recordId || 'tr03-0005';
  const epochId = selectedEpochId || 'Epoch 001';

  const [params, setParams] = useState({
    waveletFamily: 'sym4',
    decompositionLevel: 4,
    thresholdMethod: 'VisuShrink Soft'
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isNoiseRemoved, setIsNoiseRemoved] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStageText, setCurrentStageText] = useState("");
  const [currentPipelineStep, setCurrentPipelineStep] = useState(0);
  const [hnatResults, setHnatResults] = useState(null);

  const handleRunEEGHNAT = async () => {
    setIsProcessing(true);
    setIsCompleted(false);
    setProgress(0);
    setCurrentPipelineStep(1);

    try {
      const results = await runEEGHNATPipeline(
        recordId,
        epochId,
        params,
        ({ progress: prog, stage }) => {
          setProgress(prog);
          setCurrentStageText(stage);

          if (prog >= 40 && prog < 65) setCurrentPipelineStep(2);
          else if (prog >= 65 && prog < 85) setCurrentPipelineStep(3);
          else if (prog >= 85 && prog < 100) setCurrentPipelineStep(4);
          else if (prog >= 100) setCurrentPipelineStep(5);
        }
      );

      setHnatResults(results);
      setIsNoiseRemoved(true);
      setIsCompleted(true);
      markModuleCompleted(3, results);
    } catch (err) {
      console.error("EEG-HNAT error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApplyNoiseRemovalOnly = () => {
    setIsNoiseRemoved(true);
  };

  const handleContinueToModule4 = () => {
    navigate('/detection/module-4');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 font-sans pb-12 transition-colors duration-200">
      <Header activeModule={3} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <HnatSummaryCards
          currentRecordId={recordId}
          currentEpochId={epochId}
          isEnhanced={isCompleted}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 xl:col-span-3 sticky top-24">
            <PipelineSidebar activeModule={3} />
          </div>

          <div className="lg:col-span-8 xl:col-span-9 space-y-8">
            {/* Input EEG Signal Banner */}
            <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-cyan-950 border border-cyan-800/50 text-cyan-400">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-heading font-bold text-white">
                      Input EEG Signal (Module 2 Output)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Preprocessed, 30s epoched EEG recording carried over from Module 2
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-semibold">
                    Record: {recordId}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800 font-semibold">
                    {epochId}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono">
                <div>
                  <span className="text-slate-400 block text-[11px]">Sampling Rate</span>
                  <span className="font-bold text-white">200 Hz</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Epoch Samples</span>
                  <span className="font-bold text-cyan-400">6000 samples</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Active Channel</span>
                  <span className="font-bold text-purple-400">EEG F3-M2</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Input Status</span>
                  <span className="font-bold text-emerald-400">✓ Preprocessed</span>
                </div>
              </div>
            </div>

            <HnatPipelineFlow currentStep={currentPipelineStep} isProcessing={isProcessing} isCompleted={isCompleted} />
            <WaveletProcessingPanel params={params} onChangeParams={setParams} disabled={isProcessing} />
            <HybridNoiseRemovalPanel onApplyNoiseRemoval={handleApplyNoiseRemovalOnly} isNoiseRemoved={isNoiseRemoved || isCompleted} disabled={isProcessing} />
            <RunHnatButton onRunEEGHNAT={handleRunEEGHNAT} isProcessing={isProcessing} isCompleted={isCompleted} progress={progress} currentStageText={currentStageText} />
            <HnatSignalComparison recordId={recordId} epochId={epochId} isEnhanced={isCompleted} reconstructedPoints={hnatResults?.reconstructedPoints} />
            <WaveletComponentsVisualizer decompositionLevel={params.decompositionLevel} />
            <EnhancedEegOutputSection recordId={recordId} epochId={epochId} isEnhanced={isCompleted} />
            <HnatSummaryPanel summaryData={hnatResults?.summary} qualityChecks={hnatResults?.qualityCheck} isEnhanced={isCompleted} />

            {/* Continue to Module 4 */}
            <div className="flex justify-end pt-4 pb-8">
              <button
                onClick={handleContinueToModule4}
                disabled={!isCompleted}
                className={`group relative inline-flex items-center space-x-3 px-6 py-3.5 rounded-2xl font-heading font-extrabold text-sm tracking-wide shadow-xl transition-all duration-200 ${
                  isCompleted
                    ? 'bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 text-slate-950 shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none'
                }`}
              >
                <span>Continue to VMD →</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
