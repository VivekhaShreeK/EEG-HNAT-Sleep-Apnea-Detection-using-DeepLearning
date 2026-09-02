import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { 
  Activity, 
  ArrowRight, 
  BrainCircuit, 
  Layers, 
  Sliders, 
  BarChart3, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  FileSpreadsheet,
  LineChart
} from 'lucide-react';

export default function Home() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleStartDetection = () => {
    if (isAuthenticated) {
      navigate('/detect');
    } else {
      navigate('/signin', { state: { from: { pathname: '/detect' } } });
    }
  };

  return (
    <div className="min-h-screen bg-[#050914] text-slate-100 font-sans flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden border-b border-slate-800/60">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Text */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold tracking-wide">
                  <Activity className="w-3.5 h-3.5" />
                  <span>INTELLIGENT HYBRID FRAMEWORK</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight leading-tight">
                  AI-Assisted Sleep Apnea Detection from EEG Signals
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  EEG-HNAT is a research framework that processes sleep EEG signals through signal enhancement, VMD decomposition, deep feature extraction, temporal learning and neural attention to identify patterns associated with Sleep Apnea.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={handleStartDetection}
                    className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-cyan-500/20 flex items-center space-x-2 group"
                  >
                    <span>Detect Sleep Apnea</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <Link
                    to="/about"
                    className="px-6 py-3.5 rounded-xl border border-slate-700 hover:border-slate-500 bg-slate-900/60 hover:bg-slate-800 text-slate-200 font-semibold text-sm transition-all flex items-center space-x-2"
                  >
                    <span>Explore the Framework</span>
                  </Link>
                </div>

                {/* Framework Highlights Bar */}
                <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-md">
                  <div>
                    <div className="text-xl font-bold text-cyan-400">2,000</div>
                    <div className="text-xs text-slate-400">Trained Records</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-cyan-400">200 Hz</div>
                    <div className="text-xs text-slate-400">Sampling Rate</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-cyan-400">7 Stages</div>
                    <div className="text-xs text-slate-400">Pipeline Workflow</div>
                  </div>
                </div>
              </div>

              {/* Right Hero Visual: EEG Waveform Dashboard Card */}
              <div className="lg:col-span-5">
                <div className="bg-[#0a1126] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
                  {/* Header info */}
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-mono text-slate-300">SESSION: RECORD tr03-0005</span>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      200 Hz • Single-Channel EEG
                    </span>
                  </div>

                  {/* Waveform Graphic */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                      <span>Raw Signal (C4-A1)</span>
                      <span>30s Epoch</span>
                    </div>
                    <div className="h-28 bg-[#050914] rounded-lg border border-slate-800 p-2 relative overflow-hidden flex items-center">
                      {/* SVG Waveform path */}
                      <svg className="w-full h-full text-cyan-400/90 stroke-current" viewBox="0 0 500 100" fill="none">
                        <path
                          d="M0 50 Q 15 20, 30 50 T 60 50 T 90 20 T 120 70 T 150 30 T 180 80 T 210 20 T 240 50 T 270 10 T 300 90 T 330 40 T 360 60 T 390 30 T 420 70 T 450 50 T 480 50 L 500 50"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      {/* Scanning Line overlay */}
                      <div className="absolute top-0 bottom-0 w-1 bg-cyan-400/50 shadow-[0_0_8px_#22d3ee] animate-[ping_3s_infinite]" />
                    </div>
                  </div>

                  {/* Processing Step indicators */}
                  <div className="grid grid-cols-4 gap-2 pt-1 text-[10px] font-mono text-center">
                    <div className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                      <div className="text-emerald-400 font-bold">1. EEG</div>
                      <div>Signal</div>
                    </div>
                    <div className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                      <div className="text-cyan-400 font-bold">2. HNAT</div>
                      <div>VMD Filter</div>
                    </div>
                    <div className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                      <div className="text-blue-400 font-bold">3. CNN</div>
                      <div>BiLSTM</div>
                    </div>
                    <div className="p-1.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                      <div className="text-cyan-400 font-bold">4. Apnea</div>
                      <div>Detection</div>
                    </div>
                  </div>

                  {/* Output Preview */}
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <BrainCircuit className="w-5 h-5 text-cyan-400" />
                      <div>
                        <div className="text-xs font-semibold text-slate-200">Neural Attention Weight</div>
                        <div className="text-[11px] text-slate-400">High temporal density detected</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/30">
                      Sleep Apnea Detected
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ABOUT THE FRAMEWORK & WHY EEG SECTION */}
        <section className="py-16 bg-[#070d1e] border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">RESEARCH BACKGROUND</h2>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-100">
                Automated Sleep Apnea Analysis via Single-Channel EEG
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Sleep Apnea is a widespread sleep disorder characterized by repeated interruptions in breathing. Traditional polysomnography (PSG) involves complex multi-sensor monitoring. EEG-HNAT provides an intelligent automated alternative using single-channel electroencephalogram signals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 rounded-xl bg-[#050914] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Activity className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-100">Why EEG Signals?</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  EEG waveforms capture neurophysiological sleep-disruption patterns and transient cortical changes triggered by sleep apnea events, making single-channel EEG effective for automated screening.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#050914] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-100">Hybrid Architecture</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Combines Variational Mode Decomposition (VMD), Convolutional Neural Networks (CNN) for spatial-frequency feature representation, and Bidirectional LSTM with Attention.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#050914] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-100">Evaluated on 2,000 Records</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Rigorously validated across 2,000 standard EEG sleep dataset records to evaluate generalization, metric stability, and robust classification performance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS - 7 STAGE PIPELINE */}
        <section className="py-16 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">PIPELINE WORKFLOW</h2>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-100">
                The 7 Processing Stages of EEG-HNAT
              </h3>
              <p className="text-sm text-slate-300">
                Each EEG record moves sequentially through seven specialized processing stages.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { stage: "01", title: "Dataset Collection", desc: "Organization & indexing of 2,000 standard EEG sleep records." },
                { stage: "02", title: "EEG Preprocessing", desc: "Bandpass filtering (0.5–45 Hz), Z-score normalization & 30s epoch segmentation." },
                { stage: "03", title: "EEG-HNAT Enhancement", desc: "Hybrid noise removal & signal enhancement using discrete wavelet decomposition." },
                { stage: "04", title: "VMD Decomposition", desc: "Variational Mode Decomposition extracting band-limited intrinsic mode functions." },
                { stage: "05", title: "CNN Feature Extraction", desc: "Deep multi-layer spatial-frequency feature representation extraction." },
                { stage: "06", title: "BiLSTM + Attention", desc: "Bidirectional sequence modeling with temporal neural attention weighting." },
                { stage: "07", title: "Classification & Eval", desc: "Final Sleep Apnea stage classification and evaluation report." }
              ].map((item, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-[#0a1126] border border-slate-800/80 space-y-2 hover:border-slate-700 transition-colors">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-cyan-400 font-bold">MODULE {item.stage}</span>
                    <span className="w-2 h-2 rounded-full bg-cyan-500/40" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-100">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FRAMEWORK ARCHITECTURE DIAGRAM SECTION */}
        <section className="py-16 bg-[#070d1e] border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">ARCHITECTURE DIAGRAM</h2>
              <h3 className="text-2xl font-bold text-slate-100">End-to-End Data Transformation</h3>
            </div>

            <div className="p-6 md:p-8 rounded-2xl bg-[#050914] border border-slate-800 overflow-x-auto">
              <div className="flex items-center justify-between min-w-[750px] space-x-2 text-center text-xs font-mono">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 flex-1">
                  <div className="text-cyan-400 font-bold">Raw EEG</div>
                  <div className="text-[10px] text-slate-400">200 Hz Record</div>
                </div>

                <div className="text-slate-600 font-bold">↓</div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 flex-1">
                  <div className="text-cyan-400 font-bold">Preprocessing</div>
                  <div className="text-[10px] text-slate-400">Filtering & Epochs</div>
                </div>

                <div className="text-slate-600 font-bold">↓</div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 flex-1">
                  <div className="text-cyan-400 font-bold">EEG-HNAT</div>
                  <div className="text-[10px] text-slate-400">Wavelet Filter</div>
                </div>

                <div className="text-slate-600 font-bold">↓</div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 flex-1">
                  <div className="text-cyan-400 font-bold">VMD</div>
                  <div className="text-[10px] text-slate-400">IMFs Modes</div>
                </div>

                <div className="text-slate-600 font-bold">↓</div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 flex-1">
                  <div className="text-cyan-400 font-bold">CNN</div>
                  <div className="text-[10px] text-slate-400">Feature Maps</div>
                </div>

                <div className="text-slate-600 font-bold">↓</div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 flex-1">
                  <div className="text-cyan-400 font-bold">BiLSTM</div>
                  <div className="text-[10px] text-slate-400">+ Attention</div>
                </div>

                <div className="text-slate-600 font-bold">↓</div>

                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 flex-1">
                  <div className="text-emerald-400 font-bold">Classification</div>
                  <div className="text-[10px] text-emerald-400/80">Sleep Apnea Result</div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* CALL TO ACTION */}
        <section className="py-20 bg-gradient-to-b from-[#070d1e] to-[#050914]">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
            <h2 className="text-3xl font-bold text-slate-100">Ready to Analyze Sleep EEG Recordings?</h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto">
              Select an EEG record from the dataset and proceed sequentially through the 7-stage processing workflow to get sleep apnea predictions.
            </p>
            <div className="pt-2">
              <button
                onClick={handleStartDetection}
                className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-base transition-all shadow-xl shadow-cyan-500/20 inline-flex items-center space-x-2"
              >
                <span>Detect Sleep Apnea</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
