import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import PipelineSidebar from '../components/PipelineSidebar';
import BilstmSummaryCards from '../components/BilstmSummaryCards';
import BilstmExplanationCard from '../components/BilstmExplanationCard';
import BilstmArchitectureVisualizer from '../components/BilstmArchitectureVisualizer';
import RunBilstmButton from '../components/RunBilstmButton';
import AttentionWeightVisualizer from '../components/AttentionWeightVisualizer';
import ContextVectorVisualizer from '../components/ContextVectorVisualizer';
import BilstmSummaryPanel from '../components/BilstmSummaryPanel';
import { useAnalysis } from '../context/AnalysisContext';
import { runBiLSTMAttentionPipeline } from '../services/bilstmAttentionService';
import { Cpu, Layers, ArrowRight } from 'lucide-react';

export default function BilstmAttention() {
  const { selectedRecord, selectedEpochId, markModuleCompleted } = useAnalysis();
  const navigate = useNavigate();

  const recordId = selectedRecord?.recordId || 'tr03-0005';
  const epochId = selectedEpochId || 'Epoch 001';

  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStageText, setCurrentStageText] = useState("");
  const [bilstmResults, setBilstmResults] = useState(null);

  const handleRunBiLSTMAttention = async () => {
    setIsProcessing(true);
    setIsCompleted(false);
    setProgress(0);

    try {
      const results = await runBiLSTMAttentionPipeline(
        recordId,
        epochId,
        ({ progress: prog, stage }) => {
          setProgress(prog);
          setCurrentStageText(stage);
        }
      );

      setBilstmResults(results);
      setIsCompleted(true);
      markModuleCompleted(6, results);
    } catch (err) {
      console.error("BiLSTM + Attention processing error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleContinueToModule7 = () => {
    navigate('/detection/module-7');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 font-sans pb-12 transition-colors duration-200">
      <Header activeModule={6} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <BilstmSummaryCards currentRecordId={recordId} currentEpochId={epochId} isProcessed={isCompleted} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 xl:col-span-3 sticky top-24">
            <PipelineSidebar activeModule={6} />
          </div>

          <div className="lg:col-span-8 xl:col-span-9 space-y-8">
            {/* CNN Feature Input Banner */}
            <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-purple-950 border border-purple-800/50 text-purple-400">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-heading font-bold text-white">CNN Feature Input (Module 5 Output)</h3>
                    <p className="text-xs text-slate-400">128-dimensional spatial-temporal feature embedding carried forward from Module 5</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-semibold">Record: {recordId}</span>
                  <span className="px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800 font-semibold">{epochId}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono">
                <div><span className="text-slate-400 block text-[11px]">Feature Dimensions</span><span className="font-bold text-white">128 features</span></div>
                <div><span className="text-slate-400 block text-[11px]">Sequence Length</span><span className="font-bold text-cyan-400">30 Time Steps</span></div>
                <div><span className="text-slate-400 block text-[11px]">Tensor Shape</span><span className="font-bold text-purple-400">[30, 128]</span></div>
                <div><span className="text-slate-400 block text-[11px]">Input Status</span><span className="font-bold text-emerald-400">✓ CNN Output Received</span></div>
              </div>
            </div>

            {/* Sequence Preparation Panel */}
            <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="text-sm font-heading font-bold text-white font-sans flex items-center">
                  <Layers className="w-4 h-4 text-cyan-400 mr-2" />
                  Sequence Preparation
                </h3>
                <span className="text-[10px] text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800 font-bold">
                  Reshaped Sequence: [30, 128]
                </span>
              </div>
              <p className="text-slate-400 font-sans text-xs">
                CNN 128-dimensional feature embedding is formatted into a 30-step temporal sequence vector for BiLSTM recurrent state transitions.
              </p>
              <div className="flex items-center justify-around p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300">
                <span className="text-purple-400 font-bold">Input Tensor [128]</span>
                <span className="text-slate-500">→</span>
                <span className="text-cyan-400 font-bold">Sequence Transformation</span>
                <span className="text-slate-500">→</span>
                <span className="text-emerald-400 font-bold">BiLSTM Input [30, 128]</span>
              </div>
            </div>

            <BilstmExplanationCard />
            <BilstmArchitectureVisualizer />
            <RunBilstmButton onRunBiLSTMAttention={handleRunBiLSTMAttention} isProcessing={isProcessing} isCompleted={isCompleted} progress={progress} currentStageText={currentStageText} />
            <AttentionWeightVisualizer isProcessed={isCompleted} attentionData={bilstmResults?.attentionData} topTemporalPeaks={bilstmResults?.topTemporalPeaks} />
            <ContextVectorVisualizer isProcessed={isCompleted} contextVector={bilstmResults?.contextVector} stats={bilstmResults?.stats} bilstmOutputs={bilstmResults?.bilstmOutputs} />
            <BilstmSummaryPanel summaryData={bilstmResults?.summary} qualityChecks={bilstmResults?.qualityCheck} isProcessed={isCompleted} />

            {/* Continue to Module 7 */}
            <div className="flex justify-end pt-4 pb-8">
              <button
                onClick={handleContinueToModule7}
                disabled={!isCompleted}
                className={`group relative inline-flex items-center space-x-3 px-6 py-3.5 rounded-2xl font-heading font-extrabold text-sm tracking-wide shadow-xl transition-all duration-200 ${
                  isCompleted
                    ? 'bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 text-slate-950 shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none'
                }`}
              >
                <span>Continue to Classification →</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
