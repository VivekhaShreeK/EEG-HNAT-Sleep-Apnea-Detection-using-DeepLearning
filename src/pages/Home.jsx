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
  CheckCircle2, 
  ShieldCheck, 
  FileSpreadsheet,
  LineChart,
  Stethoscope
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
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 font-sans flex flex-col transition-colors duration-200">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 bg-white dark:bg-[#070d1e] border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Text */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-[#1e3a8a] dark:text-blue-300 text-xs font-bold tracking-wide">
                  <Stethoscope className="w-3.5 h-3.5 text-[#1e3a8a] dark:text-blue-400" />
                  <span>HEALTHCARE AI RESEARCH PLATFORM</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] dark:text-white tracking-tight leading-tight">
                  EEG-HNAT: Intelligent Sleep Apnea Detection
                </h1>

                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  Analyze EEG recordings using an automated hybrid deep-learning framework to identify Sleep Apnea patterns accurately.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={handleStartDetection}
                    className="px-7 py-4 rounded-xl bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold text-base transition-all shadow-md flex items-center space-x-2.5 group"
                  >
                    <span>Detect Sleep Apnea</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <Link
                    to="/about"
                    className="px-6 py-4 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-base transition-all flex items-center space-x-2 shadow-sm"
                  >
                    <span>Learn Framework Details</span>
                  </Link>
                </div>

                {/* Framework Highlights Bar */}
                <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-6 max-w-md">
                  <div>
                    <div className="text-2xl font-black text-[#1e3a8a] dark:text-blue-400">100</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Trained Records</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-[#1e3a8a] dark:text-blue-400">200 Hz</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Sampling Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-[#1e3a8a] dark:text-blue-400">92.89%</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Model Accuracy</div>
                  </div>
                </div>
              </div>

              {/* Right Hero Visual: Medical Card */}
              <div className="lg:col-span-5">
                <div className="bg-white dark:bg-[#0b1326] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Automated EEG Screening</span>
                    </div>
                    <span className="text-xs font-mono bg-blue-50 dark:bg-blue-950/60 text-[#1e3a8a] dark:text-blue-300 px-2.5 py-0.5 rounded border border-blue-200 dark:border-blue-800/60 font-semibold">
                      Live Backend
                    </span>
                  </div>

                  {/* Single Channel EEG Waveform Preview Box */}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                      <span>Channel: EEG F3-M2</span>
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold">200 Hz • 30s Epochs</span>
                    </div>
                    
                    {/* Visual Waveform Lines */}
                    <div className="h-24 w-full bg-white dark:bg-[#070d1e] rounded-lg border border-slate-200 dark:border-slate-800 p-2 flex items-center justify-center relative overflow-hidden">
                      <svg className="w-full h-full text-[#1e3a8a] dark:text-blue-400" viewBox="0 0 300 60" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M 0 30 Q 15 10, 30 30 T 60 30 T 90 10 T 120 50 T 150 20 T 180 40 T 210 15 T 240 45 T 270 25 T 300 30" />
                      </svg>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                      <span>Input: Raw EEG Signal</span>
                      <span className="text-[#1e3a8a] dark:text-blue-400 font-bold">7-Stage Pipeline Output</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/60 text-xs text-[#1e3a8a] dark:text-blue-300 font-medium flex items-center justify-between">
                    <span>Clinical Screening Workflow</span>
                    <span className="font-bold">Automated Analysis →</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] dark:text-white">
              Healthcare-Grade Sleep Apnea Analysis
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Designed for clinical accuracy, ease of use, and automated signal processing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-[#0b1326] p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/60 flex items-center justify-center text-[#1e3a8a] dark:text-blue-400">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0f172a] dark:text-white">1. Patient Signal Selection</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Choose from 100 trained PhysioNet EEG recordings or upload custom patient files (.MAT / .HEA / .EDF) with 200 Hz sampling.
              </p>
            </div>

            <div className="bg-white dark:bg-[#0b1326] p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/60 flex items-center justify-center text-[#1e3a8a] dark:text-blue-400">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0f172a] dark:text-white">2. Automated Hybrid Pipeline</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Executes DWT Symlet-4 denoising, Variational Mode Decomposition, 1D CNN feature extraction, BiLSTM sequence modeling, and Neural Attention in the background.
              </p>
            </div>

            <div className="bg-white dark:bg-[#0b1326] p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/60 flex items-center justify-center text-[#1e3a8a] dark:text-blue-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0f172a] dark:text-white">3. Diagnostic Result</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Receive clear diagnostic findings (Sleep Apnea vs Non-Sleep Apnea), prediction probability breakdown, and signal specifications.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
