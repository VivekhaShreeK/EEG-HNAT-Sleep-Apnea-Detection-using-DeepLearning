import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import PipelineSidebar from '../components/PipelineSidebar';
import VmdSummaryCards from '../components/VmdSummaryCards';
import VmdExplanationCard from '../components/VmdExplanationCard';
import VmdConfigPanel from '../components/VmdConfigPanel';
import VmdPipelineFlow from '../components/VmdPipelineFlow';
import RunVmdButton from '../components/RunVmdButton';
import VmdModesVisualizer from '../components/VmdModesVisualizer';
import CenterFrequenciesChart from '../components/CenterFrequenciesChart';
import VmdModeComparison from '../components/VmdModeComparison';
import VmdModeTable from '../components/VmdModeTable';
import VmdSummaryPanel from '../components/VmdSummaryPanel';
import { useAnalysis } from '../context/AnalysisContext';
import { runVMDPipeline } from '../services/vmdService';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function VmdDecomposition() {
  const { selectedRecord, selectedEpochId, markModuleCompleted } = useAnalysis();
  const navigate = useNavigate();

  const recordId = selectedRecord?.recordId || 'tr03-0005';
  const epochId = selectedEpochId || 'Epoch 001';

  const [params, setParams] = useState({
    K: 4,
    alpha: 2000,
    tau: 0,
    DC: 0,
    init: 1,
    tol: "1e-7"
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStageText, setCurrentStageText] = useState("");
  const [currentPipelineStep, setCurrentPipelineStep] = useState(0);
  const [vmdResults, setVmdResults] = useState(null);

  const handleRunVMD = async () => {
    setIsProcessing(true);
    setIsCompleted(false);
    setProgress(0);
    setCurrentPipelineStep(1);

    try {
      const results = await runVMDPipeline(
        recordId,
        epochId,
        params,
        ({ progress: prog, stage }) => {
          setProgress(prog);
          setCurrentStageText(stage);

          if (prog >= 35 && prog < 60) setCurrentPipelineStep(2);
          else if (prog >= 60 && prog < 85) setCurrentPipelineStep(3);
          else if (prog >= 85 && prog < 100) setCurrentPipelineStep(5);
          else if (prog >= 100) setCurrentPipelineStep(6);
        }
      );

      setVmdResults(results);
      setIsCompleted(true);
      markModuleCompleted(4, results);
    } catch (err) {
      console.error("VMD error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleContinueToModule5 = () => {
    navigate('/detection/module-5');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 font-sans pb-12 transition-colors duration-200">
      <Header activeModule={4} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <VmdSummaryCards currentRecordId={recordId} currentEpochId={epochId} K={params.K} isDecomposed={isCompleted} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 xl:col-span-3 sticky top-24">
            <PipelineSidebar activeModule={4} />
          </div>

          <div className="lg:col-span-8 xl:col-span-9 space-y-8">
            {/* Input Signal Banner */}
            <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-purple-950 border border-purple-800/50 text-purple-400">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-heading font-bold text-white">Enhanced EEG Input (Module 3 Output)</h3>
                    <p className="text-xs text-slate-400">Reconstructed EEG-HNAT enhanced signal carried forward from Module 3</p>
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
                <div><span className="text-slate-400 block text-[11px]">Active Channel</span><span className="font-bold text-purple-400">EEG F3-M2</span></div>
                <div><span className="text-slate-400 block text-[11px]">Processing Status</span><span className="font-bold text-emerald-400">✓ Enhanced (Module 3)</span></div>
              </div>
            </div>

            <VmdExplanationCard />
            <VmdConfigPanel params={params} onChangeParams={setParams} disabled={isProcessing} />
            <VmdPipelineFlow currentStep={currentPipelineStep} isProcessing={isProcessing} isCompleted={isCompleted} />
            <RunVmdButton onRunVMD={handleRunVMD} isProcessing={isProcessing} isCompleted={isCompleted} progress={progress} currentStageText={currentStageText} />
            <VmdModesVisualizer K={params.K} vmdModes={vmdResults?.vmdModes} />
            <CenterFrequenciesChart K={params.K} vmdModes={vmdResults?.vmdModes} />
            <VmdModeComparison recordId={recordId} epochId={epochId} K={params.K} vmdModes={vmdResults?.vmdModes} reconstructedPoints={vmdResults?.reconstructedPoints} />
            <VmdModeTable recordId={recordId} epochId={epochId} K={params.K} vmdModes={vmdResults?.vmdModes} />
            <VmdSummaryPanel summaryData={vmdResults?.summary} qualityChecks={vmdResults?.qualityCheck} isDecomposed={isCompleted} />

            {/* Continue to Module 5 */}
            <div className="flex justify-end pt-4 pb-8">
              <button
                onClick={handleContinueToModule5}
                disabled={!isCompleted}
                className={`group relative inline-flex items-center space-x-3 px-6 py-3.5 rounded-2xl font-heading font-extrabold text-sm tracking-wide shadow-xl transition-all duration-200 ${
                  isCompleted
                    ? 'bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 text-slate-950 shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none'
                }`}
              >
                <span>Continue to CNN →</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
