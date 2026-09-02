import React, { useState } from 'react';
import { Layers, Eye, CheckCircle2 } from 'lucide-react';
import { generateVMDModes } from '../services/vmdService';
import VmdModeDetailModal from './VmdModeDetailModal';

export default function VmdModeTable({
  recordId = "tr03-0005",
  epochId = "Epoch 001",
  K = 4,
  vmdModes
}) {
  const [selectedMode, setSelectedMode] = useState(null);

  const modes = vmdModes || generateVMDModes(K);

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <Layers className="w-5 h-5 text-teal-400" />
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            VMD Mode Details
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-950 text-teal-400 border border-teal-800 font-semibold">
          {modes.length} Decomposed Modes
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900/90 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4 font-semibold">Mode</th>
              <th className="py-3 px-4 font-semibold">Samples</th>
              <th className="py-3 px-4 font-semibold">Center Frequency</th>
              <th className="py-3 px-4 font-semibold">Energy</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-xs font-mono">
            {modes.map((mode) => (
              <tr key={mode.modeNumber} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-3 px-4 font-bold text-teal-400 flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: mode.color }} />
                  <span>Mode {mode.modeNumber}</span>
                </td>
                <td className="py-3 px-4 text-slate-300">
                  {mode.samples} samples
                </td>
                <td className="py-3 px-4 text-cyan-300 font-bold">
                  {mode.centerFreqHz} Hz
                </td>
                <td className="py-3 px-4 text-emerald-400 font-semibold">
                  {mode.energyPct}%
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    {mode.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() => setSelectedMode(mode)}
                    className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-teal-950 hover:bg-teal-900 border border-teal-800/60 text-teal-300 hover:text-white text-xs transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mode Detail Modal */}
      {selectedMode && (
        <VmdModeDetailModal
          mode={selectedMode}
          recordId={recordId}
          epochId={epochId}
          onClose={() => setSelectedMode(null)}
        />
      )}
    </div>
  );
}
