import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FileUploadArea from '../components/FileUploadArea';
import { useAnalysis } from '../context/AnalysisContext';
import { useAuth } from '../context/AuthContext';
import { trainedRecords } from '../data/trainedRecords';
import { runAutomatedPipeline } from '../services/masterPipelineService';
import { Activity, Search, Play, AlertCircle, Loader2, FileSpreadsheet } from 'lucide-react';

export default function DetectionStart() {
  const { isAuthenticated } = useAuth();
  const { selectSignalRecord, markModuleCompleted } = useAnalysis();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return <Navigate to="/signin" state={{ from: { pathname: '/detect' } }} replace />;
  }

  const [searchTerm, setSearchTerm] = useState('');
  // User MUST select an EEG dataset - do not pre-select any record by default
  const [tempSelected, setTempSelected] = useState(null);
  
  // Pipeline execution state
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState('');
  const [errorMsg, setErrorMsg] = useState(null);

  const filteredRecords = trainedRecords.filter(r => 
    r.recordId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.datasetPath.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 40);

  const handleSelectRecord = (rec) => {
    setTempSelected(rec);
    selectSignalRecord(rec);
  };

  const handleAddCustomRecord = (newRec) => {
    setTempSelected(newRec);
    selectSignalRecord(newRec);
  };

  const handleStartAnalysis = async () => {
    if (!tempSelected) return;

    setIsAnalyzing(true);
    setProgress(0);
    setErrorMsg(null);
    setStageText('Initializing automated EEG pipeline...');

    try {
      // Save active record to context
      selectSignalRecord(tempSelected);

      // Execute automated background pipeline (Modules 1 -> 7)
      const results = await runAutomatedPipeline(
        tempSelected.recordId,
        'Epoch 001',
        ({ progress: prog, stageText: text }) => {
          setProgress(prog);
          setStageText(text);
        }
      );

      // Save output results across modules
      Object.keys(results.moduleOutputs).forEach(modId => {
        markModuleCompleted(Number(modId), results.moduleOutputs[modId]);
      });

      // Mark final module 7 complete with prediction payload
      markModuleCompleted(7, {
        ...results,
        prediction: results.prediction.predictedClass,
        confidence: results.prediction.confidencePct,
        probabilities: results.prediction.probabilities
      });

      // Seamless redirect to final result page
      navigate('/result');
    } catch (err) {
      console.error('Analysis error:', err);
      setErrorMsg('Unable to analyze the EEG signal. Please check the EEG file and try again.');
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 font-sans flex flex-col transition-colors duration-200">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        
        {/* Page Header */}
        <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-[#1e3a8a] dark:text-blue-300 text-xs font-bold">
            <Activity className="w-3.5 h-3.5 text-[#1e3a8a] dark:text-blue-400" />
            <span>PATIENT SIGNAL SELECTION & UPLOAD</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#0f172a] dark:text-white">Upload Patient EEG</h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm max-w-3xl">
            Select an EEG recording from the trained dataset library or upload a custom patient file (.MAT / .HEA / .EDF) to begin analysis.
          </p>
        </div>

        {/* Error Banner */}
        {errorMsg && (
          <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/60 flex items-center space-x-3 text-rose-800 dark:text-rose-300 text-sm animate-fadeIn">
            <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* LOADING / PROCESSING SCREEN */}
        {isAnalyzing ? (
          <div className="p-10 rounded-2xl bg-white dark:bg-[#0b1326] border border-slate-200 dark:border-slate-800 shadow-xl space-y-8 text-center max-w-3xl mx-auto my-12 animate-fadeIn">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 flex items-center justify-center text-[#1e3a8a] dark:text-blue-400 mx-auto shadow-sm">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#0f172a] dark:text-white">Analyzing EEG Signal</h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm max-w-lg mx-auto">
                Please wait while the automated system analyzes the selected EEG recording using the hybrid CNN, BiLSTM, and Neural Attention framework.
              </p>
            </div>

            {/* Progress Bar & Stage Status */}
            <div className="space-y-3 max-w-md mx-auto">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#1e3a8a] dark:text-cyan-400 font-bold">{stageText || 'Processing EEG signal...'}</span>
                <span className="text-slate-700 dark:text-slate-300 font-bold">{progress}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-900 rounded-full h-3.5 overflow-hidden border border-slate-200 dark:border-slate-800 p-0.5">
                <div 
                  className="bg-[#1e3a8a] dark:bg-blue-600 h-full rounded-full transition-all duration-300 shadow-sm"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 inline-block">
              Record ID: <strong className="text-slate-900 dark:text-white">{tempSelected?.recordId}</strong> • Sampling: <strong className="text-[#1e3a8a] dark:text-cyan-400">200 Hz</strong>
            </div>
          </div>
        ) : (
          /* NORMAL SIGNAL SELECTION & UPLOAD SCREEN */
          <div className="space-y-8">
            
            {/* Active Selection Hero Card (Only shown once user has selected a signal) */}
            {tempSelected ? (
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0b1326] border border-blue-200 dark:border-blue-900/60 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 animate-fadeIn">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950/60 text-[#1e3a8a] dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 font-bold">
                      SELECTED PATIENT RECORD
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">RECORD ID: {tempSelected.recordId}</span>
                  </div>
                  <h2 className="text-2xl font-black text-[#0f172a] dark:text-white flex items-center space-x-2">
                    <span>{tempSelected.recordId}</span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                      {tempSelected.status || 'READY'}
                    </span>
                  </h2>
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-600 dark:text-slate-400 pt-1">
                    <span>Sampling Rate: <strong className="text-slate-900 dark:text-slate-200">{tempSelected.samplingRate || '200 Hz'}</strong></span>
                    <span>Duration: <strong className="text-slate-900 dark:text-slate-200">{tempSelected.duration || '7h 45m'}</strong></span>
                    <span>Format: <strong className="text-slate-900 dark:text-slate-200">{tempSelected.fileFormat || '.MAT / .HEA'}</strong></span>
                    <span>Active Channel: <strong className="text-[#1e3a8a] dark:text-cyan-400 font-bold">EEG F3-M2</strong></span>
                  </div>
                </div>

                <div className="shrink-0 flex items-center space-x-3 w-full md:w-auto">
                  {/* Navy Blue Button */}
                  <button
                    onClick={handleStartAnalysis}
                    className="w-full md:w-auto px-8 py-4 rounded-xl bg-[#1e3a8a] hover:bg-blue-800 text-white font-extrabold text-base transition-all shadow-md flex items-center justify-center space-x-2.5"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    <span>Analyze EEG</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Prompt Banner when no dataset is selected yet */
              <div className="p-5 rounded-2xl bg-white dark:bg-[#0b1326] border border-slate-200 dark:border-slate-800 shadow-sm text-slate-700 dark:text-slate-300 text-sm flex items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#1e3a8a] dark:text-blue-300 border border-blue-200 dark:border-blue-800/60">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0f172a] dark:text-white text-sm">No EEG Dataset Selected Yet</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Please choose an EEG recording from Option A or Option B below to begin analysis.</p>
                  </div>
                </div>

                <button
                  disabled
                  className="px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 font-bold text-xs cursor-not-allowed shrink-0 border border-slate-200 dark:border-slate-700"
                >
                  Select a Signal to Analyze
                </button>
              </div>
            )}

            {/* Custom File Upload Area */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-[#0f172a] dark:text-white">Option A: Upload Custom Patient EEG File</h3>
              <FileUploadArea onAddAdditionalRecord={handleAddCustomRecord} />
            </div>

            {/* Dataset Record Selector Table */}
            <div className="bg-white dark:bg-[#0b1326] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-[#0f172a] dark:text-white">Option B: Select from Trained EEG Library</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Choose one of the 100 trained PhysioNet EEG recordings.</p>
                </div>

                {/* Search Input */}
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search record (e.g. tr03-0005)..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-[#1e3a8a] dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-950"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono text-slate-700 dark:text-slate-300">
                  <thead className="bg-slate-50 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 uppercase text-[11px] border-b border-slate-200 dark:border-slate-800 font-bold">
                    <tr>
                      <th className="py-3 px-4">Select</th>
                      <th className="py-3 px-4">Record ID</th>
                      <th className="py-3 px-4">Dataset Path</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Format</th>
                      <th className="py-3 px-4">Sampling</th>
                      <th className="py-3 px-4">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                    {filteredRecords.map((rec) => {
                      const isSelected = tempSelected?.recordId === rec.recordId;
                      return (
                        <tr
                          key={rec.id}
                          onClick={() => handleSelectRecord(rec)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-blue-50 dark:bg-blue-950/60 text-[#1e3a8a] dark:text-blue-300 font-bold' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          }`}
                        >
                          <td className="py-3 px-4">
                            <input
                              type="radio"
                              name="selected_record"
                              checked={isSelected}
                              onChange={() => handleSelectRecord(rec)}
                              className="text-[#1e3a8a] focus:ring-0 cursor-pointer"
                            />
                          </td>
                          <td className="py-3 px-4 text-slate-900 dark:text-white font-bold">{rec.recordId}</td>
                          <td className="py-3 px-4 text-slate-500 dark:text-slate-400">{rec.datasetPath}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 font-sans font-medium">
                              {rec.status || 'TRAINED'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{rec.fileFormat || '.MAT / .HEA'}</td>
                          <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{rec.samplingRate || '200 Hz'}</td>
                          <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{rec.duration || '7h 45m'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
