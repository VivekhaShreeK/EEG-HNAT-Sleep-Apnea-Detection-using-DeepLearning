import React, { useState, useEffect, useRef } from 'react';
import { Layers, Activity, Radio, ZoomIn, ZoomOut, RotateCcw, Info, BarChart2 } from 'lucide-react';
import { generateVMDModes, reconstructFromModes } from '../services/vmdService';

export default function VmdModeComparison({
  recordId = "tr03-0005",
  epochId = "Epoch 001",
  K = 4,
  vmdModes,
  reconstructedPoints
}) {
  const [selectedModeTab, setSelectedModeTab] = useState('all'); // 'all', '1', '2', '3', '4'
  const [domainMode, setDomainMode] = useState('time'); // 'time', 'frequency'
  const [zoomLevel, setZoomLevel] = useState(1);
  const canvasRef = useRef(null);

  const modes = vmdModes || generateVMDModes(K);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const width = canvas.width = canvas.parentElement.clientWidth || 800;
    const height = canvas.height = 360;

    // Dark canvas background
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

    if (domainMode === 'frequency') {
      // FREQUENCY DOMAIN FFT SPECTRAL VIEW
      ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText('POWER SPECTRAL DENSITY (FFT MAGNITUDE SPECTRUM)', 16, 20);

      modes.forEach((mode, idx) => {
        if (selectedModeTab !== 'all' && selectedModeTab !== String(mode.modeNumber)) return;

        ctx.strokeStyle = mode.color;
        ctx.lineWidth = 2;
        ctx.beginPath();

        mode.fftData.forEach((pt, i) => {
          const x = (pt.freqHz / 50.0) * width;
          const y = height - 30 - (pt.magnitude * 2.5);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Label Peak Center Freq
        const peakX = (mode.centerFreqHz / 50.0) * width;
        ctx.fillStyle = mode.color;
        ctx.fillText(`Mode ${mode.modeNumber} (${mode.centerFreqHz}Hz)`, peakX - 20, 50 + idx * 25);
      });

      // Frequency Axis
      for (let f = 0; f <= 50; f += 10) {
        const x = (f / 50.0) * width;
        ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
        ctx.fillText(`${f} Hz`, x + 2, height - 8);
      }
    } else {
      // TIME DOMAIN WAVEFORM VIEW
      if (selectedModeTab === 'all') {
        // Display all modes overlaid or stacked
        const numToDraw = modes.length;
        const rowH = height / numToDraw;

        modes.forEach((mode, idx) => {
          const centerY = (idx + 0.5) * rowH;

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
          ctx.beginPath();
          ctx.moveTo(0, centerY);
          ctx.lineTo(width, centerY);
          ctx.stroke();

          ctx.fillStyle = mode.color;
          ctx.font = '600 10px font-mono';
          ctx.fillText(`Mode ${mode.modeNumber} (${mode.centerFreqHz} Hz)`, 10, centerY - rowH * 0.25);

          ctx.strokeStyle = mode.color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();

          mode.timeData.forEach((pt, i) => {
            const x = (i / (mode.timeData.length - 1)) * width;
            const y = centerY - pt.amplitude * (rowH * 0.35);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          ctx.stroke();
        });
      } else {
        // Single Selected Mode Large View
        const modeIndex = parseInt(selectedModeTab, 10) - 1;
        const mode = modes[modeIndex] || modes[0];

        ctx.strokeStyle = mode.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();

        mode.timeData.forEach((pt, i) => {
          const x = (i / (mode.timeData.length - 1)) * width;
          const y = height / 2 - pt.amplitude * 45;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        ctx.fillStyle = mode.color;
        ctx.font = '600 12px font-mono';
        ctx.fillText(`${mode.modeName} (${mode.frequencyRange}) • Center: ${mode.centerFreqHz} Hz`, 16, 25);
      }

      // Time axis
      ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
      ctx.font = '10px "JetBrains Mono", monospace';
      for (let i = 0; i <= 10; i++) {
        const x = (width / 10) * i;
        const sec = (i * 3 * zoomLevel).toFixed(1);
        ctx.fillText(`${sec}s`, x + 4, height - 6);
      }
    }
  }, [selectedModeTab, domainMode, zoomLevel, K, modes]);

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-teal-950 border border-teal-800/50 text-teal-400">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-heading font-bold text-white">
              Mode Comparison & Spectral Analysis
            </h3>
            <p className="text-xs text-slate-400">
              Interactive time-domain and frequency-domain multi-mode comparison
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2 flex-wrap gap-y-2 font-mono text-xs">
          {/* Domain Mode Switcher */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 space-x-1">
            <button
              onClick={() => setDomainMode('time')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                domainMode === 'time' ? 'bg-teal-950 text-teal-300 border border-teal-800/50 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Time Domain
            </button>
            <button
              onClick={() => setDomainMode('frequency')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                domainMode === 'frequency' ? 'bg-purple-950 text-purple-300 border border-purple-800/50 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Frequency Domain (FFT)
            </button>
          </div>

          {/* Mode Selector Tabs */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 space-x-1">
            <button
              onClick={() => setSelectedModeTab('all')}
              className={`px-2 py-0.5 rounded transition-all ${
                selectedModeTab === 'all' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400'
              }`}
            >
              All Modes
            </button>
            {modes.map(m => (
              <button
                key={m.modeNumber}
                onClick={() => setSelectedModeTab(String(m.modeNumber))}
                className={`px-2 py-0.5 rounded transition-all ${
                  selectedModeTab === String(m.modeNumber) ? 'bg-teal-950 text-teal-300 font-bold border border-teal-800' : 'text-slate-400'
                }`}
              >
                M{m.modeNumber}
              </button>
            ))}
          </div>

          {/* Zoom */}
          <div className="flex items-center rounded-lg bg-slate-900 border border-slate-800 p-1 space-x-1">
            <button onClick={() => setZoomLevel(prev => Math.max(0.5, prev * 0.8))} className="p-1 text-slate-400 hover:text-white">
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setZoomLevel(prev => Math.min(3, prev * 1.25))} className="p-1 text-slate-400 hover:text-white">
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setZoomLevel(1)} className="p-1 text-slate-400 hover:text-white">
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative rounded-xl overflow-hidden border border-slate-800/80 shadow-inner">
        <canvas ref={canvasRef} className="w-full h-[360px] block" />
      </div>

      {/* Overview Note */}
      <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-teal-400 flex-shrink-0" />
          <span>
            <strong>Signal Decomposition Overview:</strong> Enhanced EEG (Input) → VMD Optimization → Mode 1 + Mode 2 + ... + Mode {K}
          </span>
        </div>
        <span className="font-mono text-[10px] text-teal-400 font-bold">
          Sum(Modes) ≈ Enhanced Input
        </span>
      </div>
    </div>
  );
}
