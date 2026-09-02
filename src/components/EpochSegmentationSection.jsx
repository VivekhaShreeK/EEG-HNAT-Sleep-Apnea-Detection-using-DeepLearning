import React, { useState } from 'react';
import { Layers, Clock, Eye, CheckCircle2, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import EpochDetailModal from './EpochDetailModal';

export default function EpochSegmentationSection({
  recordId = "tr03-0005",
  epochData,
  isProcessed = false
}) {
  const [selectedEpoch, setSelectedEpoch] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 10;

  const totalEpochsCount = epochData ? epochData.totalEpochs : 930;
  const samplesPerEpoch = epochData ? epochData.samplesPerEpoch : 6000;
  const epochsList = epochData ? epochData.epochsPreview : Array.from({ length: 20 }, (_, i) => {
    const epochNum = i + 1;
    const startSec = i * 30;
    const endSec = (i + 1) * 30;
    const startMinStr = String(Math.floor(startSec / 60)).padStart(2, '0');
    const startSecStr = String(startSec % 60).padStart(2, '0');
    const endMinStr = String(Math.floor(endSec / 60)).padStart(2, '0');
    const endSecStr = String(endSec % 60).padStart(2, '0');

    return {
      epochNumber: epochNum,
      epochId: `Epoch ${String(epochNum).padStart(3, '0')}`,
      startTime: `${startMinStr}:${startSecStr}`,
      endTime: `${endMinStr}:${endSecStr}`,
      startSec,
      endSec,
      samples: samplesPerEpoch,
      samplingRate: "200 Hz",
      status: "READY"
    };
  });

  const filteredEpochs = epochsList.filter(ep =>
    ep.epochId.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
    ep.startTime.includes(searchTerm) ||
    ep.endTime.includes(searchTerm)
  );

  const totalPages = Math.ceil(filteredEpochs.length / itemsPerPage) || 1;
  const paginatedEpochs = filteredEpochs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <Layers className="w-5 h-5 text-purple-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            EEG Epoch Segmentation
          </h3>
        </div>
        <div className="flex items-center space-x-3 text-xs font-mono">
          <span className="text-slate-400">Epoch Duration: <strong className="text-purple-300">30 seconds</strong></span>
          <span className="px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800/50 font-bold">
            Total Epochs: {totalEpochsCount}
          </span>
        </div>
      </div>

      {/* Interactive Timeline Visualizer */}
      <div className="space-y-2 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <span className="text-xs font-heading font-bold text-slate-300 uppercase tracking-wider block">
          30-Second Window Timeline Segmentation
        </span>

        <div className="overflow-x-auto py-2">
          <div className="min-w-[650px] flex items-center space-x-2 font-mono text-xs">
            {[1, 2, 3, 4, 5].map(num => (
              <div
                key={num}
                className="flex-1 p-3 rounded-lg bg-slate-900 border border-purple-500/30 text-center relative group hover:border-purple-400 transition-all cursor-pointer"
              >
                <span className="text-[10px] text-purple-400 font-bold block uppercase">
                  Epoch {String(num).padStart(3, '0')}
                </span>
                <span className="text-xs font-bold text-white block mt-0.5">
                  {(num - 1) * 30}s – {num * 30}s
                </span>
                <span className="text-[9px] text-slate-500 block mt-0.5">
                  {samplesPerEpoch} samples @ 200 Hz
                </span>
              </div>
            ))}
            <div className="px-3 text-slate-500 font-bold">...</div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-center opacity-60">
              <span className="text-[10px] text-slate-400 font-bold block">
                Epoch {totalEpochsCount}
              </span>
              <span className="text-xs font-bold text-slate-300 block mt-0.5">
                {(totalEpochsCount - 1) * 30}s – {totalEpochsCount * 30}s
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Epochs Table */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h4 className="text-xs font-heading font-bold text-slate-300 uppercase tracking-wider">
            Generated EEG Epochs ({totalEpochsCount} Total)
          </h4>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              placeholder="Search epoch or time..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/90 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-4 font-semibold">Epoch</th>
                <th className="py-2.5 px-4 font-semibold">Start Time</th>
                <th className="py-2.5 px-4 font-semibold">End Time</th>
                <th className="py-2.5 px-4 font-semibold">Samples</th>
                <th className="py-2.5 px-4 font-semibold">Status</th>
                <th className="py-2.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs font-mono">
              {paginatedEpochs.map((ep) => (
                <tr key={ep.epochNumber} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-2.5 px-4 font-bold text-purple-400">
                    {ep.epochId}
                  </td>
                  <td className="py-2.5 px-4 text-slate-300">
                    {ep.startTime} ({ep.startSec}s)
                  </td>
                  <td className="py-2.5 px-4 text-slate-300">
                    {ep.endTime} ({ep.endSec}s)
                  </td>
                  <td className="py-2.5 px-4 text-emerald-400 font-semibold">
                    {ep.samples} samples
                  </td>
                  <td className="py-2.5 px-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {ep.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedEpoch(ep)}
                      className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-purple-950 hover:bg-purple-900 border border-purple-800/60 text-purple-300 hover:text-white text-xs transition-all"
                    >
                      <Eye className="w-3 h-3" />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Pagination */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2">
          <span>Page {currentPage} of {totalPages}</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 rounded bg-slate-900 border border-slate-800 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 rounded bg-slate-900 border border-slate-800 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Epoch Detail Modal */}
      {selectedEpoch && (
        <EpochDetailModal
          epoch={selectedEpoch}
          recordId={recordId}
          onClose={() => setSelectedEpoch(null)}
        />
      )}
    </div>
  );
}
