import React, { useState } from 'react';
import { Cpu, Layers, Activity, Sliders, Info } from 'lucide-react';
import { getFeatureMaps } from '../services/cnnService';

export default function CnnFeatureMapsVisualizer({ isExtracted = false }) {
  const [selectedLayer, setSelectedLayer] = useState('layer1'); // 'layer1', 'layer2', 'layer3'

  const mapsLayer1 = getFeatureMaps("Conv1D Layer 1", 8, 150);
  const mapsLayer2 = getFeatureMaps("Conv1D Layer 2", 8, 150);
  const mapsLayer3 = getFeatureMaps("Conv1D Layer 3", 8, 150);

  const activeMaps = selectedLayer === 'layer1' ? mapsLayer1 : selectedLayer === 'layer2' ? mapsLayer2 : mapsLayer3;
  const layerTitle = selectedLayer === 'layer1' ? "Conv Layer 1 (64 Filters, Kernel=7)" : selectedLayer === 'layer2' ? "Conv Layer 2 (64 Filters, Kernel=5)" : "Conv Layer 3 (128 Filters, Kernel=3)";

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-purple-500/30 p-6 shadow-xl shadow-purple-950/20 space-y-6">
      {/* Header & Layer Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
            <Cpu className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-extrabold text-white tracking-tight">
              CNN Feature Maps & Layer Activations
            </h3>
            <p className="text-xs text-slate-400">
              Spatial-temporal activations learned by 1D convolutional kernel filters
            </p>
          </div>
        </div>

        {/* Layer Tabs */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 space-x-1 font-mono text-xs">
          <button
            onClick={() => setSelectedLayer('layer1')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedLayer === 'layer1' ? 'bg-purple-950 text-purple-300 border border-purple-800 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Conv Layer 1
          </button>
          <button
            onClick={() => setSelectedLayer('layer2')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedLayer === 'layer2' ? 'bg-cyan-950 text-cyan-300 border border-cyan-800 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Conv Layer 2
          </button>
          <button
            onClick={() => setSelectedLayer('layer3')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedLayer === 'layer3' ? 'bg-teal-950 text-teal-300 border border-teal-800 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Conv Layer 3
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <span className="text-purple-300 font-semibold">{layerTitle}</span>
        <span className="text-slate-500">Displaying 8 Representative Feature Map Channels</span>
      </div>

      {/* Grid of 8 Feature Map Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {activeMaps.map((map) => (
          <div
            key={map.filterId}
            className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 hover:border-slate-700 transition-all"
          >
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="font-bold text-white">{map.filterName}</span>
              <span className="text-[10px] text-purple-400 bg-purple-950 px-1.5 py-0.5 rounded border border-purple-800">
                Activation Map
              </span>
            </div>

            <div className="h-20 w-full bg-[#070c18] border border-slate-800 rounded-lg p-1 flex items-center overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 150 40" preserveAspectRatio="none">
                <line x1="0" y1="20" x2="150" y2="20" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 2" />
                <path
                  fill="none"
                  stroke={selectedLayer === 'layer1' ? '#a78bfa' : selectedLayer === 'layer2' ? '#38bdf8' : '#34d399'}
                  strokeWidth="1.5"
                  d={map.data.map((pt, i) => {
                    const x = (i / (map.data.length - 1)) * 150;
                    const y = 20 - pt.activation * 18;
                    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                  }).join(' ')}
                />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Labeling Note */}
      <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-purple-950/20 border border-purple-800/30 text-purple-300 text-xs">
        <Info className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">CNN Feature Maps Representation:</strong> Activations depict high-frequency transient bursts and multi-scale temporal features extracted from VMD modes before global average pooling aggregation.
        </p>
      </div>
    </div>
  );
}
