import React, { useState, useEffect, useRef } from 'react';
import { Activity, Cpu, Sparkles, ZoomIn, ZoomOut, RotateCcw, Info } from 'lucide-react';

export default function HnatSignalComparison({
  recordId = "tr03-0005",
  epochId = "Epoch 001",
  isEnhanced = false,
  reconstructedPoints = []
}) {
  const [viewMode, setViewMode] = useState('compare'); // 'input', 'wavelet', 'enhanced', 'compare'
  const [selectedChannel, setSelectedChannel] = useState('EEG F3-M2');
  const [zoomLevel, setZoomLevel] = useState(1);
  const canvasRef = useRef(null);

  const channels = ['EEG F3-M2', 'EEG F4-M1', 'EEG C3-M2', 'EEG C4-M1', 'EEG O1-M2', 'EEG O2-M1', 'EOG Left', 'EMG Chin'];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const width = canvas.width = canvas.parentElement.clientWidth || 800;
    const height = canvas.height = 360;

    // Dark grid background
    ctx.fillStyle = '#070c18';
    ctx.fillRect(0, 0, width, height);

    // Grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    const gridStepX = width / (10 * zoomLevel);
    for (let x = 0; x <= width; x += gridStepX) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    const drawTrace = (mode, color, strokeWidth, offsetY = height / 2) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = strokeWidth;
      ctx.beginPath();

      for (let x = 0; x < width; x += 2) {
        const t = (x / width) * (30 * zoomLevel);

        const alpha = Math.sin(t * 10) * 20;
        const delta = Math.sin(t * 1.8) * 32;
        const beta = Math.cos(t * 22) * 10;
        const baseSignal = alpha + delta + beta;

        let val = baseSignal;

        if (mode === 'input') {
          // Preprocessed signal with minor residual jitter
          const residualJitter = Math.sin(x * 55.4) * 8;
          val = baseSignal + residualJitter;
        } else if (mode === 'wavelet') {
          // Intermediate DWT decomposed approximation
          val = (alpha * 0.9 + delta * 1.1);
        } else if (mode === 'enhanced') {
          // EEG-HNAT Enhanced clean signal with sharp sleep apnea transients
          val = (alpha * 1.15 + delta * 1.1 + beta);
        }

        const y = offsetY - val;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    if (viewMode === 'input') {
      drawTrace('input', '#38bdf8', 1.8); // Cyan preprocessed input
    } else if (viewMode === 'wavelet') {
      drawTrace('wavelet', '#a78bfa', 1.8); // Purple wavelet intermediate
    } else if (viewMode === 'enhanced') {
      drawTrace('enhanced', '#34d399', 2.0); // Emerald HNAT enhanced output
    } else {
      // Compare Mode: Synchronized stacked traces
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Top Track: Preprocessed Input
      ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
      ctx.fillRect(10, 10, 150, 22);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '600 11px font-mono';
      ctx.fillText('BEFORE (PREPROCESSED)', 16, 25);
      drawTrace('input', '#38bdf8', 1.5, height * 0.28);

      // Bottom Track: EEG-HNAT Enhanced Output
      ctx.fillStyle = 'rgba(52, 211, 153, 0.15)';
      ctx.fillRect(10, height / 2 + 10, 160, 22);
      ctx.fillStyle = '#34d399';
      ctx.font = '600 11px font-mono';
      ctx.fillText('AFTER (HNAT ENHANCED)', 16, height / 2 + 25);
      drawTrace('enhanced', '#34d399', 1.8, height * 0.76);
    }

    // Time axis labels
    ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
    ctx.font = '10px "JetBrains Mono", monospace';
    for (let i = 0; i <= 10; i++) {
      const x = (width / 10) * i;
      const sec = (i * 3 * zoomLevel).toFixed(1);
      ctx.fillText(`${sec}s`, x + 4, height - 6);
    }

  }, [viewMode, selectedChannel, zoomLevel, isEnhanced]);

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-purple-950 border border-purple-800/50 text-purple-400">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base font-heading font-bold text-white">
                EEG Signal Enhancement Comparison
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-purple-400 border border-slate-700">
                {recordId} • {epochId}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Synchronized before & after signal comparison for EEG-HNAT adaptive enhancement
            </p>
          </div>
        </div>

        {/* View Controls & Toggles */}
        <div className="flex items-center space-x-2 flex-wrap gap-y-2">
          <select
            value={selectedChannel}
            onChange={(e) => setSelectedChannel(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-purple-500 font-mono"
          >
            {channels.map(ch => <option key={ch} value={ch}>{ch}</option>)}
          </select>

          {/* Toggle buttons */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 space-x-1 text-xs font-mono">
            <button
              onClick={() => setViewMode('input')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                viewMode === 'input' ? 'bg-cyan-950 text-cyan-400 border border-cyan-800/50 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Input
            </button>
            <button
              onClick={() => setViewMode('wavelet')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                viewMode === 'wavelet' ? 'bg-purple-950 text-purple-400 border border-purple-800/50 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Wavelet
            </button>
            <button
              onClick={() => setViewMode('enhanced')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                viewMode === 'enhanced' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/50 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Enhanced
            </button>
            <button
              onClick={() => setViewMode('compare')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                viewMode === 'compare' ? 'bg-teal-950 text-teal-300 border border-teal-800/50 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Compare
            </button>
          </div>

          {/* Zoom controls */}
          <div className="flex items-center rounded-lg bg-slate-900 border border-slate-800 p-1 space-x-1">
            <button onClick={() => setZoomLevel(prev => Math.max(0.5, prev * 0.8))} className="p-1 text-slate-400 hover:text-white" title="Zoom In">
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setZoomLevel(prev => Math.min(3, prev * 1.25))} className="p-1 text-slate-400 hover:text-white" title="Zoom Out">
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setZoomLevel(1)} className="p-1 text-slate-400 hover:text-white" title="Reset">
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Canvas Signal Container */}
      <div className="relative rounded-xl overflow-hidden border border-slate-800/80 shadow-inner">
        <canvas ref={canvasRef} className="w-full h-[360px] block" />

        {/* Legend */}
        <div className="absolute top-2 right-3 flex items-center space-x-3 text-[10px] font-mono bg-slate-950/80 px-2.5 py-1 rounded border border-slate-800">
          <div className="flex items-center space-x-1">
            <span className="w-2.5 h-0.5 bg-cyan-400 inline-block" />
            <span className="text-cyan-300">Preprocessed (Input)</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-2.5 h-0.5 bg-emerald-400 inline-block" />
            <span className="text-emerald-400">EEG-HNAT Enhanced</span>
          </div>
        </div>
      </div>

      {/* Explanation Box */}
      <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-purple-950/20 border border-purple-800/30 text-purple-300 text-xs">
        <Info className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">EEG-HNAT Signal Enhancement Notice:</strong> EEG-HNAT enhances the input EEG representation while preparing the signal for subsequent VMD decomposition.
        </p>
      </div>
    </div>
  );
}
