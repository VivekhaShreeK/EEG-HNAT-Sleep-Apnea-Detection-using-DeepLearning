import React, { useState } from 'react';
import { Database, Search, Check, ChevronDown, Cpu, FileCode, CheckCircle2 } from 'lucide-react';
import { trainedRecords } from '../data/trainedRecords';

export default function RecordSelector({ selectedRecord, onSelectRecord }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const currentRecord = selectedRecord || trainedRecords[0];

  const filteredRecords = trainedRecords.filter(r =>
    r.recordId.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
    r.datasetPath.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  const handleSelect = (rec) => {
    onSelectRecord(rec);
    setIsOpen(false);
  };

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div>
          <div className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-heading font-bold text-white tracking-tight">
              Select EEG Record
            </h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800 font-semibold">
              2000 training records available
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Choose an EEG recording from the 2000 trained records for preprocessing & epoching.
          </p>
        </div>

        {/* Searchable Dropdown Trigger */}
        <div className="relative w-full sm:w-72">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-900 border border-cyan-500/40 text-xs font-mono text-cyan-300 hover:border-cyan-400 transition-all shadow-sm"
          >
            <span className="font-bold">Record: {currentRecord.recordId}</span>
            <ChevronDown className={`w-4 h-4 text-cyan-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute right-0 top-11 w-full sm:w-80 bg-[#090e1a] border border-slate-700 rounded-xl shadow-2xl z-50 p-2 space-y-2 max-h-72 flex flex-col">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search record ID or path..."
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  autoFocus
                />
              </div>

              <div className="overflow-y-auto flex-1 space-y-1 pr-1">
                {filteredRecords.length > 0 ? (
                  filteredRecords.map(rec => (
                    <button
                      key={rec.recordId}
                      onClick={() => handleSelect(rec)}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-xs font-mono text-left transition-colors ${
                        rec.recordId === currentRecord.recordId
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/50 font-bold'
                          : 'hover:bg-slate-800/60 text-slate-300'
                      }`}
                    >
                      <div className="truncate">
                        <span className="block font-bold">{rec.recordId}</span>
                        <span className="text-[10px] text-slate-500 truncate block">{rec.datasetPath}</span>
                      </div>
                      {rec.recordId === currentRecord.recordId && (
                        <Check className="w-4 h-4 text-cyan-400 flex-shrink-0 ml-2" />
                      )}
                    </button>
                  ))
                ) : (
                  <div className="p-3 text-center text-xs text-slate-500 font-mono">
                    No matching records
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Selected Record Metadata Display */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
        <div>
          <span className="text-slate-400 block text-[11px] font-mono">Record ID</span>
          <span className="font-mono font-bold text-cyan-400 text-sm">{currentRecord.recordId}</span>
        </div>

        <div>
          <span className="text-slate-400 block text-[11px] font-mono">Dataset Path</span>
          <span className="font-mono text-slate-200 truncate block" title={currentRecord.datasetPath}>{currentRecord.datasetPath}</span>
        </div>

        <div>
          <span className="text-slate-400 block text-[11px] font-mono">File Format</span>
          <span className="font-mono text-purple-400 font-semibold">{currentRecord.fileFormat}</span>
        </div>

        <div>
          <span className="text-slate-400 block text-[11px] font-mono">Sampling Frequency</span>
          <span className="font-mono text-emerald-400 font-semibold">{currentRecord.samplingRate || "200 Hz"}</span>
        </div>
      </div>

      {/* Available Channels */}
      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
        <span className="text-slate-400 font-mono text-[11px]">Available EEG Channels:</span>
        {['EEG F3-M2', 'EEG F4-M1', 'EEG C3-M2', 'EEG C4-M1', 'EEG O1-M2', 'EEG O2-M1', 'EOG Left', 'EMG Chin'].map(ch => (
          <span key={ch} className="px-2 py-0.5 rounded bg-slate-900 text-cyan-300 border border-slate-800 text-[10px] font-mono">
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
}
