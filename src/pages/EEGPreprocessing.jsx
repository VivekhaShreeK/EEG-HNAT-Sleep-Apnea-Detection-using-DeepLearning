import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import PipelineSidebar from '../components/PipelineSidebar';
import PreprocessingSummaryCards from '../components/PreprocessingSummaryCards';
import RecordSelector from '../components/RecordSelector';
import PreprocessingPipelineFlow from '../components/PreprocessingPipelineFlow';
import PreprocessingConfig from '../components/PreprocessingConfig';
import ProcessButton from '../components/ProcessButton';
import PreprocessingWaveformCompare from '../components/PreprocessingWaveformCompare';
import EpochSegmentationSection from '../components/EpochSegmentationSection';
import PreprocessingSummaryPanel from '../components/PreprocessingSummaryPanel';
import { useAnalysis } from '../context/AnalysisContext';
import { runPreprocessingPipeline } from '../services/preprocessingService';
import { ArrowRight } from 'lucide-react';

export default function EEGPreprocessing() {
  const { selectedRecord, markModuleCompleted } = useAnalysis();
  const navigate = useNavigate();

  const [params, setParams] = useState({
    lowCutoff: 0.5,
    highCutoff: 45,
    enableZScore: true,
    epochDuration: 30
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStageText, setCurrentStageText] = useState("");
  const [currentPipelineStep, setCurrentPipelineStep] = useState(0);
  const [pipelineResults, setPipelineResults] = useState(null);

  const handleStartPreprocessing = async () => {
    setIsProcessing(true);
    setIsCompleted(false);
    setProgress(0);
    setCurrentPipelineStep(1);

    try {
      const results = await runPreprocessingPipeline(
        selectedRecord?.recordId || 'tr03-0005',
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

      setPipelineResults(results);
      setIsCompleted(true);
      markModuleCompleted(2, results);
    } catch (err) {
      console.error("Preprocessing error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleContinueToModule3 = () => {
    navigate('/detection/module-3');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 font-sans pb-12 transition-colors duration-200">
      {/* Dynamic Header */}
      <Header activeModule={2} />

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Top Summary Cards */}
        <PreprocessingSummaryCards
          selectedRecord={selectedRecord}
          isProcessed={isCompleted}
          samplingRate={200}
          epochDuration={params.epochDuration}
        />

        {/* Layout Grid: Sidebar & Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Pipeline Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3 sticky top-24">
            <PipelineSidebar activeModule={2} />
          </div>

          {/* Main Module 2 Dashboard */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-8">
            {/* Record Selector (read-only display of selected record) */}
            <RecordSelector
              selectedRecord={selectedRecord}
              onSelectRecord={() => {}}
            />

            {/* Pipeline Flowchart */}
            <PreprocessingPipelineFlow
              currentStep={currentPipelineStep}
              isProcessing={isProcessing}
              isCompleted={isCompleted}
            />

            {/* Parameters Configuration */}
            <PreprocessingConfig
              params={params}
              onChangeParams={setParams}
              disabled={isProcessing}
            />

            {/* Start Preprocessing Action Button */}
            <ProcessButton
              onStartPreprocessing={handleStartPreprocessing}
              isProcessing={isProcessing}
              isCompleted={isCompleted}
              progress={progress}
              currentStageText={currentStageText}
            />

            {/* Raw vs Preprocessed Visualizer */}
            <PreprocessingWaveformCompare
              recordId={selectedRecord?.recordId || 'tr03-0005'}
              isProcessed={isCompleted}
              lowCutoff={params.lowCutoff}
              highCutoff={params.highCutoff}
            />

            {/* 30-Second Epoch Segmentation Section */}
            <EpochSegmentationSection
              recordId={selectedRecord?.recordId || 'tr03-0005'}
              epochData={pipelineResults?.epochData}
              isProcessed={isCompleted}
            />

            {/* Summary & Signal Quality Check */}
            <PreprocessingSummaryPanel
              summaryData={pipelineResults?.summary}
              qualityChecks={pipelineResults?.qualityCheck}
              isProcessed={isCompleted}
            />

            {/* Continue to Module 3 */}
            <div className="flex justify-end pt-4 pb-8">
              <button
                onClick={handleContinueToModule3}
                disabled={!isCompleted}
                className={`group relative inline-flex items-center space-x-3 px-6 py-3.5 rounded-2xl font-heading font-extrabold text-sm tracking-wide shadow-xl transition-all duration-200 ${
                  isCompleted
                    ? 'bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 text-slate-950 shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none'
                }`}
              >
                <span>Continue to EEG-HNAT →</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

