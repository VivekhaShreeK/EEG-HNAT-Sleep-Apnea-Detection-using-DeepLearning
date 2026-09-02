import React, { useState } from 'react';
import { Upload, FileUp, CheckCircle2, AlertCircle, HardDrive } from 'lucide-react';

export default function FileUploadArea({ onAddAdditionalRecord }) {
  const [dragActive, setDragActive] = useState(false);
  const [additionalFiles, setAdditionalFiles] = useState([]);
  const [uploadMessage, setUploadMessage] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFiles = (files) => {
    const validFiles = Array.from(files).filter(file => 
      file.name.endsWith('.mat') || file.name.endsWith('.hea')
    );

    if (validFiles.length === 0) {
      setUploadMessage({
        type: 'error',
        text: 'Please select valid .MAT or .HEA EEG recording files.'
      });
      return;
    }

    const newRecords = validFiles.map((file, idx) => ({
      id: Date.now() + idx,
      recordId: file.name.replace(/\.(mat|hea)$/i, ''),
      datasetPath: `additional/${file.name}`,
      fileName: file.name,
      fileSize: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      fileFormat: file.name.endsWith('.mat') ? '.MAT' : '.HEA',
      status: 'PENDING_PREPROCESSING',
      uploadTime: new Date().toLocaleTimeString()
    }));

    setAdditionalFiles(prev => [...newRecords, ...prev]);
    setUploadMessage({
      type: 'success',
      text: `Added ${validFiles.length} file(s) to Additional Dataset Records. (The original 2000 trained records remain unchanged.)`
    });

    if (onAddAdditionalRecord) {
      newRecords.forEach(rec => onAddAdditionalRecord(rec));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFiles(e.target.files);
    }
  };

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div>
          <h3 className="text-base font-heading font-bold text-white tracking-tight">
            Add EEG Recordings
          </h3>
          <p className="text-xs text-slate-400">
            Ingest supplementary EEG recording files (.MAT / .HEA) for future pipeline runs.
          </p>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
          Optional Input
        </span>
      </div>

      {/* Drag & Drop Box */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer ${
          dragActive
            ? 'border-cyan-400 bg-cyan-950/30 shadow-lg shadow-cyan-500/10'
            : 'border-slate-800 hover:border-slate-700 bg-slate-900/40'
        }`}
      >
        <input
          type="file"
          id="eeg-file-upload"
          multiple
          accept=".mat,.hea"
          onChange={handleFileChange}
          className="hidden"
        />
        <label htmlFor="eeg-file-upload" className="cursor-pointer space-y-3 block">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center mx-auto">
            <Upload className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-200">
              Drag & Drop .MAT / .HEA files
            </p>
            <p className="text-xs text-slate-400 mt-1">
              or <span className="text-cyan-400 underline underline-offset-2">Browse Files</span> from your device
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500">
            Accepts binary signal files (.mat) and WFDB header files (.hea)
          </p>
        </label>
      </div>

      {uploadMessage && (
        <div className={`p-3 rounded-xl text-xs flex items-center space-x-2 ${
          uploadMessage.type === 'success'
            ? 'bg-emerald-950/40 border border-emerald-800/40 text-emerald-300'
            : 'bg-rose-950/40 border border-rose-800/40 text-rose-300'
        }`}>
          {uploadMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
          )}
          <span>{uploadMessage.text}</span>
        </div>
      )}

      {/* Additional Records Table */}
      {additionalFiles.length > 0 && (
        <div className="pt-3 border-t border-slate-800/80 space-y-3">
          <h4 className="text-xs font-heading font-bold text-slate-300 uppercase tracking-wider flex items-center">
            <HardDrive className="w-4 h-4 text-cyan-400 mr-2" />
            Additional Dataset Records ({additionalFiles.length})
          </h4>
          <div className="max-h-48 overflow-y-auto space-y-2">
            {additionalFiles.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono"
              >
                <div className="flex items-center space-x-2">
                  <FileUp className="w-4 h-4 text-cyan-400" />
                  <span className="text-white font-semibold">{item.fileName}</span>
                  <span className="text-slate-500">({item.fileSize})</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50 text-[10px]">
                  Pending Preprocessing
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
