import React, { useState, useEffect, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Play, Pause, Activity, Info, Eye } from 'lucide-react';

const CHANNELS = [
  { id: 'F3-M2', name: 'EEG F3-M2', color: '#00f2fe', freq: 8, amp: 28 },
  { id: 'F4-M1', name: 'EEG F4-M1', color: '#38bdf8', freq: 10, amp: 25 },
  { id: 'C3-M2', name: 'EEG C3-M2', color: '#34d399', freq: 12, amp: 30 },
  { id: 'C4-M1', name: 'EEG C4-M1', color: '#a78bfa', freq: 7, amp: 22 },
  { id: 'EOG-L', name: 'EOG Left', color: '#fbbf24', freq: 2, amp: 40 },
  { id: 'EMG-CH', name: 'EMG Chin', color: '#f87171', freq: 24, amp: 15 }
];

export default function EEGWaveformPreview({ recordId = "tr03-0005" }) {
  const canvasRef = useRef(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [timeWindow, setTimeWindow] = useState(10); // 10s window
  const [offset, setOffset] = useState(0);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frame = 0;

    const render = () => {
      const width = canvas.width = canvas.parentElement.clientWidth || 800;
      const height = canvas.height = 360;

      // Dark medical grid background
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, width, height);

      // Grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;

      // Vertical grid (time markers)
      const numTimeDivs = 10 * zoomLevel;
      const gridStepX = width / numTimeDivs;
      for (let x = 0; x <= width; x += gridStepX) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal channel dividers
      const numChannels = CHANNELS.length;
      const channelHeight = height / numChannels;

      CHANNELS.forEach((channel, idx) => {
        const centerY = (idx + 0.5) * channelHeight;

        // Channel baseline
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.moveTo(0, centerY);
        ctx.lineTo(width, centerY);
        ctx.stroke();

        // Channel Label background
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(10, centerY - 12, 90, 24);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.strokeRect(10, centerY - 12, 90, 24);

        ctx.fillStyle = channel.color;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText(channel.name, 16, centerY + 4);

        // Draw EEG signal waveform
        ctx.strokeStyle = channel.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();

        const timeShift = isPlaying ? frame * 0.05 + offset : offset;

        for (let x = 0; x < width; x += 2) {
          const t = (x / width) * timeWindow * zoomLevel + timeShift;
          
          // Synthetic EEG signal components: Delta, Theta, Alpha, Beta + Artifact spikes
          const alphaWave = Math.sin(t * channel.freq) * channel.amp * 0.4;
          const deltaWave = Math.sin(t * 1.2) * (channel.amp * 0.5);
          const betaWave = Math.cos(t * 22) * (channel.amp * 0.15);
          const noise = (Math.sin(x * 99 + t * 5) * 2);

          // Occasional sleep apnea signal attenuation/spikes simulation
          const apneaPhase = Math.sin(t * 0.3);
          const amplitudeModulation = apneaPhase < -0.6 ? 0.3 : 1.0;

          const signalY = centerY + (alphaWave + deltaWave + betaWave + noise) * amplitudeModulation;

          if (x === 0) {
            ctx.moveTo(x, signalY);
          } else {
            ctx.lineTo(x, signalY);
          }
        }
        ctx.stroke();
      });

      // Time axis at bottom
      ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
      ctx.font = '10px "JetBrains Mono", monospace';
      for (let i = 0; i <= 10; i++) {
        const x = (width / 10) * i;
        const timeSec = (i * (timeWindow / 10) * zoomLevel + (isPlaying ? frame * 0.05 : offset)).toFixed(1);
        ctx.fillText(`${timeSec}s`, x + 4, height - 6);
      }

      if (isPlaying) {
        frame++;
      }
      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [zoomLevel, isPlaying, timeWindow, offset]);

  const handleZoomIn = () => setZoomLevel(prev => Math.max(0.5, prev * 0.8));
  const handleZoomOut = () => setZoomLevel(prev => Math.min(3, prev * 1.25));
  const handleReset = () => {
    setZoomLevel(1);
    setOffset(0);
  };

  return (
    <div className="bg-[#090d1a] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-800/40 text-cyan-400">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="text-base font-heading font-bold text-white">
                EEG Signal Preview
              </h4>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                Record: {recordId}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Multi-channel PSG / EEG trace visualizer (200 Hz sampling)
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center space-x-2 self-start sm:self-auto flex-wrap gap-y-2">
          <div className="flex items-center rounded-lg bg-slate-900 border border-slate-800 p-1 space-x-1">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-1.5 rounded-md text-xs font-medium transition-all ${
                isPlaying ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'text-slate-400 hover:text-white'
              }`}
              title={isPlaying ? "Pause Signal Trace" : "Play Signal Trace"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              onClick={handleZoomIn}
              className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
              title="Zoom In Time Scale"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleZoomOut}
              className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
              title="Zoom Out Time Scale"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
              title="Reset View"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <select
            value={timeWindow}
            onChange={(e) => setTimeWindow(Number(e.target.value))}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            <option value={5}>5s Window</option>
            <option value={10}>10s Window</option>
            <option value={30}>30s Window</option>
          </select>
        </div>
      </div>

      {/* Canvas Signal Container */}
      <div className="relative rounded-xl overflow-hidden border border-slate-800/80 shadow-inner">
        <canvas
          ref={canvasRef}
          className="w-full h-[360px] block cursor-grab active:cursor-grabbing"
        />

        {/* Axis Labels Overlay */}
        <div className="absolute top-2 right-3 text-[10px] font-mono text-slate-400 bg-slate-950/80 px-2 py-1 rounded border border-slate-800 flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>Amplitude: ±50 μV</span>
        </div>
      </div>

      {/* Mandatory Disclaimer Box */}
      <div className="flex items-start space-x-3 p-3 rounded-xl bg-amber-950/20 border border-amber-800/30 text-amber-300/90 text-xs">
        <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-semibold text-amber-300">
            UI Preview Visualizer Notice:
          </p>
          <p className="text-[11px] text-amber-400/80 leading-relaxed">
            This canvas presents a simulated multi-channel EEG waveform preview for dataset inspectability. Actual raw signal binary content is locked inside the designated <code className="bg-amber-950/60 px-1 py-0.5 rounded border border-amber-800/40 text-amber-200">.mat</code> and <code className="bg-amber-950/60 px-1 py-0.5 rounded border border-amber-800/40 text-amber-200">.hea</code> header records.
          </p>
        </div>
      </div>
    </div>
  );
}
