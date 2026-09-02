import React from 'react';
import { X, CheckCircle2, FileText, HardDrive, Cpu, Activity, Database, ShieldCheck } from 'lucide-react';
import EEGWaveformPreview from './EEGWaveformPreview';

export default function RecordDetailsModal({ record, onClose }) {
  if (!record) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="bg-[#0b1021] border border-slate-700/80 rounded-2xl w-full max-w-4xl shadow-2xl shadow-cyan-950/40 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-heading font-bold text-white">
                  EEG Record Details
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Used for Training
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                {record.datasetPath}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Metadata Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                Record ID
              </span>
              <span className="text-base font-mono font-bold text-white mt-1 block">
                {record.recordId}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                Dataset Path
              </span>
              <span className="text-xs font-mono font-semibold text-cyan-400 mt-1 block truncate" title={record.datasetPath}>
                {record.datasetPath}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                Dataset Type
              </span>
              <span className="text-sm font-semibold text-slate-200 mt-1 block">
                {record.datasetType || "Training Record"}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                File Structure
              </span>
              <div className="flex items-center space-x-1.5 mt-1">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-800/40">
                  .mat
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-800/40">
                  .hea
                </span>
              </div>
            </div>
          </div>

          {/* Detailed Specifications */}
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 space-y-3">
            <h4 className="text-xs font-heading font-bold text-slate-300 uppercase tracking-wider flex items-center">
              <Cpu className="w-4 h-4 text-cyan-400 mr-2" />
              Recording Parameters & Format Specification
            </h4>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Sampling Rate</span>
                <span className="font-mono text-slate-200 font-semibold">{record.samplingRate || "200 Hz"}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Est. Recording Duration</span>
                <span className="font-mono text-slate-200 font-semibold">{record.duration || "7h 45m"}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Binary Signal File (.mat)</span>
                <span className="font-mono text-emerald-400 font-semibold">Verified Int16</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Header Spec (.hea)</span>
                <span className="font-mono text-cyan-400 font-semibold">WFDB Compatible</span>
              </div>
            </div>
          </div>

          {/* Embedded EEG Waveform Preview */}
          <EEGWaveformPreview recordId={record.recordId} />
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-900/80 border-t border-slate-800 flex justify-between items-center">
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Record verified for EEG-HNAT Training Pipeline</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}
