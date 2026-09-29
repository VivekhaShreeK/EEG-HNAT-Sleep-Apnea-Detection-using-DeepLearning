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
      file.name.endsWith('.mat') || file.name.endsWith('.hea') || file.name.endsWith('.edf')
    );

    if (validFiles.length === 0) {
      setUploadMessage({
        type: 'error',
        text: 'Please select valid .MAT, .HEA, or .EDF EEG recording files.'
      });
      return;
    }

    const newRecords = validFiles.map((file, idx) => ({
      id: Date.now() + idx,
      recordId: file.name.replace(/\.(mat|hea|edf)$/i, ''),
      datasetPath: `additional/${file.name}`,
      fileName: file.name,
      fileSize: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      fileFormat: file.name.endsWith('.mat') ? '.MAT' : file.name.endsWith('.edf') ? '.EDF' : '.HEA',
      status: 'CUSTOM_PATIENT_FILE',
      uploadTime: new Date().toLocaleTimeString()
    }));

    setAdditionalFiles(prev => [...newRecords, ...prev]);
    setUploadMessage({
      type: 'success',
      text: `Added ${validFiles.length} file(s) to Patient Dataset Records. (Ready for analysis)`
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
    <div className="bg-white dark:bg-[#0b1326] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="text-base font-bold text-[#0f172a] dark:text-white tracking-tight">
            Add Custom EEG Recordings
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Ingest custom patient EEG recording files (.MAT / .HEA / .EDF) for analysis.
          </p>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-semibold">
          Patient Upload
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
            ? 'border-[#1e3a8a] dark:border-blue-500 bg-blue-50/60 dark:bg-blue-950/40 shadow-md'
            : 'border-slate-300 dark:border-slate-700 hover:border-[#1e3a8a] dark:hover:border-blue-500 bg-slate-50/50 dark:bg-slate-900/40'
        }`}
      >
        <input
          type="file"
          id="eeg-file-upload"
          multiple
          accept=".mat,.hea,.edf"
          onChange={handleFileChange}
          className="hidden"
        />
        <label htmlFor="eeg-file-upload" className="cursor-pointer space-y-3 block">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#1e3a8a] dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 flex items-center justify-center mx-auto shadow-sm">
            <Upload className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#0f172a] dark:text-white">
              Drag & Drop .MAT / .HEA / .EDF files
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              or <span className="text-[#1e3a8a] dark:text-cyan-400 font-bold underline underline-offset-2">Browse Files</span> from your device
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            Accepts binary signal files (.mat), WFDB header files (.hea), and European Data Format (.edf)
          </p>
        </label>
      </div>

      {uploadMessage && (
        <div className={`p-3.5 rounded-xl text-xs flex items-center space-x-2.5 ${
          uploadMessage.type === 'success'
            ? 'bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 font-medium'
            : 'bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/60 text-rose-800 dark:text-rose-300 font-medium'
        }`}>
          {uploadMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 flex-shrink-0" />
          )}
          <span>{uploadMessage.text}</span>
        </div>
      )}

      {/* Additional Records Table */}
      {additionalFiles.length > 0 && (
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center">
            <HardDrive className="w-4 h-4 text-[#1e3a8a] dark:text-cyan-400 mr-2" />
            Uploaded Patient Records ({additionalFiles.length})
          </h4>
          <div className="max-h-48 overflow-y-auto space-y-2">
            {additionalFiles.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs font-mono"
              >
                <div className="flex items-center space-x-2">
                  <FileUp className="w-4 h-4 text-[#1e3a8a] dark:text-cyan-400" />
                  <span className="text-slate-900 dark:text-white font-bold">{item.fileName}</span>
                  <span className="text-slate-500 dark:text-slate-400">({item.fileSize})</span>
                </div>
                <span className="px-2.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-[#1e3a8a] dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 text-[10px] font-sans font-semibold">
                  Uploaded & Ready
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
