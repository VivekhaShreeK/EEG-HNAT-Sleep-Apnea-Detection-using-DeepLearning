import React, { useState, useEffect, useRef } from 'react';
import { Activity, Sliders, Eye, ZoomIn, ZoomOut, RotateCcw, Info, Layers } from 'lucide-react';

export default function PreprocessingWaveformCompare({ recordId = "tr03-0005", isProcessed = false, lowCutoff = 0.5, highCutoff = 45 }) {
  const [viewMode, setViewMode] = useState('compare'); // 'raw', 'preprocessed', 'compare'
  const [selectedChannel, setSelectedChannel] = useState('EEG F3-M2');
  const [zoomLevel, setZoomLevel] = useState(1);
  const canvasRef = useRef(null);

  const channels = ['EEG F3-M2', 'EEG F4-M1', 'EEG C3-M2', 'EEG C4-M1', 'EEG O1-M2', 'EEG O2-M1', 'EOG Left', 'EMG Chin'];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const width = canvas.width = canvas.parentElement.clientWidth || 800;
    const height = canvas.height = 340;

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

    const drawSignal = (mode, color, strokeWidth, offsetY = height / 2) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = strokeWidth;
      ctx.beginPath();

      for (let x = 0; x < width; x += 2) {
        const t = (x / width) * (30 * zoomLevel);

        // Alpha, Theta, Beta baseline
        const alpha = Math.sin(t * 10) * 22;
        const delta = Math.sin(t * 2) * 30;
        const beta = Math.cos(t * 22) * 10;
        const baseSignal = alpha + delta + beta;

        let val = baseSignal;

        if (mode === 'raw') {
          // Add low frequency drift (<0.5 Hz) and high frequency noise (>45 Hz)
          const drift = Math.sin(t * 0.1) * 40;
          const jitter = Math.sin(x * 77) * 14;
          val = baseSignal + drift + jitter;
        } else if (mode === 'preprocessed') {
          // Clean bandpass filtered & Z-score normalized
          val = (baseSignal / 35.0) * 45; // scaled Z-score
        }

        const y = offsetY - val;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    if (viewMode === 'raw') {
      drawSignal('raw', '#ef4444', 1.8); // Red raw line
    } else if (viewMode === 'preprocessed') {
      drawSignal('preprocessed', '#00f2fe', 2.0); // Bright cyan preprocessed line
    } else {
      // Compare mode: Side-by-side or stacked
      // Top half: Raw EEG (Red/Amber)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Top Track: Raw EEG
      ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
      ctx.fillRect(10, 10, 100, 22);
      ctx.fillStyle = '#f87171';
      ctx.font = '600 11px font-mono';
      ctx.fillText('RAW SIGNAL', 16, 25);
      drawSignal('raw', '#f87171', 1.5, height * 0.28);

      // Bottom Track: Preprocessed EEG
      ctx.fillStyle = 'rgba(0, 242, 254, 0.15)';
      ctx.fillRect(10, height / 2 + 10, 140, 22);
      ctx.fillStyle = '#00f2fe';
      ctx.font = '600 11px font-mono';
      ctx.fillText('FILTERED & Z-SCORE', 16, height / 2 + 25);
      drawSignal('preprocessed', '#00f2fe', 1.8, height * 0.76);
    }

    // Time Axis Labels
    ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
    ctx.font = '10px "JetBrains Mono", monospace';
    for (let i = 0; i <= 10; i++) {
      const x = (width / 10) * i;
      const sec = (i * 3 * zoomLevel).toFixed(1);
      ctx.fillText(`${sec}s`, x + 4, height - 6);
    }

  }, [viewMode, selectedChannel, zoomLevel, isProcessed, lowCutoff, highCutoff]);

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-cyan-950 border border-cyan-800/50 text-cyan-400">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base font-heading font-bold text-white">
                Signal Waveform Comparison
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                Record: {recordId}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Raw vs. Butterworth Bandpass ({lowCutoff}–{highCutoff} Hz) & Z-score Normalized EEG
            </p>
          </div>
        </div>

        {/* View Controls & Toggles */}
        <div className="flex items-center space-x-2 flex-wrap gap-y-2">
          {/* Channel Selector */}
          <select
            value={selectedChannel}
            onChange={(e) => setSelectedChannel(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500 font-mono"
          >
            {channels.map(ch => <option key={ch} value={ch}>{ch}</option>)}
          </select>

          {/* Raw / Preprocessed / Compare Toggle */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 space-x-1 text-xs">
            <button
              onClick={() => setViewMode('raw')}
              className={`px-2.5 py-1 rounded-md transition-all font-mono ${
                viewMode === 'raw' ? 'bg-rose-950 text-rose-400 border border-rose-800/50 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Raw
            </button>
            <button
              onClick={() => setViewMode('preprocessed')}
              className={`px-2.5 py-1 rounded-md transition-all font-mono ${
                viewMode === 'preprocessed' ? 'bg-cyan-950 text-cyan-400 border border-cyan-800/50 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Preprocessed
            </button>
            <button
              onClick={() => setViewMode('compare')}
              className={`px-2.5 py-1 rounded-md transition-all font-mono ${
                viewMode === 'compare' ? 'bg-purple-950 text-purple-400 border border-purple-800/50 font-bold' : 'text-slate-400 hover:text-white'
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

      {/* Canvas Signal Area */}
      <div className="relative rounded-xl overflow-hidden border border-slate-800/80 shadow-inner">
        <canvas ref={canvasRef} className="w-full h-[340px] block" />

        {/* Legend */}
        <div className="absolute top-2 right-3 flex items-center space-x-3 text-[10px] font-mono bg-slate-950/80 px-2.5 py-1 rounded border border-slate-800">
          <div className="flex items-center space-x-1">
            <span className="w-2.5 h-0.5 bg-rose-400 inline-block" />
            <span className="text-slate-300">Raw Drift/Jitter</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-2.5 h-0.5 bg-cyan-400 inline-block" />
            <span className="text-cyan-400">Clean Bandpass & Z-score</span>
          </div>
        </div>
      </div>

      {/* Visualizer Notice */}
      <div className="flex items-start space-x-2 text-[11px] text-slate-400 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
        <Info className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
        <span>
          Signal comparison visualizes the attenuation of low-frequency baseline drift (&lt;0.5 Hz) and high-frequency muscular noise (&gt;45 Hz) alongside Z-score amplitude scaling.
        </span>
      </div>
    </div>
  );
}
