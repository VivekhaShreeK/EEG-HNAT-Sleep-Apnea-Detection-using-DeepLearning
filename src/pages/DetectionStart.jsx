import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAnalysis } from '../context/AnalysisContext';
import { trainedRecords } from '../data/trainedRecords';
import { Activity, Search, Play, CheckCircle2, FileText, Sparkles, Filter, ChevronRight } from 'lucide-react';

export default function DetectionStart() {
  const { selectedRecord, selectSignalRecord, resetAnalysisSession } = useAnalysis();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [tempSelected, setTempSelected] = useState(selectedRecord || trainedRecords[4]);

  const filteredRecords = trainedRecords.filter(r => 
    r.recordId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.datasetPath.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 50); // Slice to 50 for smooth UI rendering while searching 2000 records

  const handleConfirmAndStart = () => {
    // Set persistent signal session
    selectSignalRecord(tempSelected);
    // Navigate to Module 1
    navigate('/detection/module-1');
  };

  return (
    <div className="min-h-screen bg-[#050914] text-slate-100 font-sans flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        
        {/* Page Header */}
        <div className="space-y-2 border-b border-slate-800 pb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
            <Activity className="w-3.5 h-3.5" />
            <span>PIPELINE INITIATION</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-100">Start EEG Analysis</h1>
          <p className="text-slate-300 text-sm max-w-3xl">
            Select an EEG record from the project's trained dataset to establish a persistent analysis session across all 7 EEG-HNAT processing modules.
          </p>
        </div>

        {/* Current Selected Session Hero Card */}
        <div className="p-6 rounded-2xl bg-[#0a1126] border border-cyan-500/30 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold">
                ACTIVE SIGNAL SESSION
              </span>
              <span className="text-xs text-slate-400 font-mono">RECORD ID: {tempSelected.recordId}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-100 flex items-center space-x-2">
              <span>{tempSelected.recordId}</span>
              <span className="text-xs font-normal px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                {tempSelected.status}
              </span>
            </h2>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400 pt-1">
              <span>Sampling: <strong className="text-slate-200">{tempSelected.samplingRate}</strong></span>
              <span>Duration: <strong className="text-slate-200">{tempSelected.duration}</strong></span>
              <span>Format: <strong className="text-slate-200">{tempSelected.fileFormat}</strong></span>
              <span>Size: <strong className="text-slate-200">{tempSelected.fileSize}</strong></span>
            </div>
          </div>

          <div className="shrink-0 flex items-center space-x-3">
            <button
              onClick={handleConfirmAndStart}
              className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 flex items-center space-x-2 group"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Begin Pipeline (Module 1)</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Dataset Record Selector Table Section */}
        <div className="bg-[#0a1126] rounded-2xl border border-slate-800 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-100">Select Dataset Record</h3>
              <p className="text-xs text-slate-400">Choose from the 2,000 standard EEG trained records.</p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search record ID (e.g. tr03-0005)..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#050914] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono text-slate-300">
              <thead className="bg-[#050914] text-slate-400 uppercase text-[11px] border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Action</th>
                  <th className="py-3 px-4">Record ID</th>
                  <th className="py-3 px-4">Dataset Path</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Format</th>
                  <th className="py-3 px-4">Sampling</th>
                  <th className="py-3 px-4">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredRecords.map((rec) => {
                  const isSelected = tempSelected.recordId === rec.recordId;
                  return (
                    <tr
                      key={rec.id}
                      onClick={() => setTempSelected(rec)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-cyan-500/10 text-cyan-200 font-semibold' : 'hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-3 px-4">
                        <input
                          type="radio"
                          name="selected_record"
                          checked={isSelected}
                          onChange={() => setTempSelected(rec)}
                          className="text-cyan-500 focus:ring-0 cursor-pointer"
                        />
                      </td>
                      <td className="py-3 px-4 text-slate-100 font-bold">{rec.recordId}</td>
                      <td className="py-3 px-4 text-slate-400">{rec.datasetPath}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-sans font-medium">
                          {rec.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-400">{rec.fileFormat}</td>
                      <td className="py-3 px-4 text-slate-400">{rec.samplingRate}</td>
                      <td className="py-3 px-4 text-slate-400">{rec.duration}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
