import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldAlert, Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#070d1e] border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm py-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded bg-[#1e3a8a] dark:bg-blue-600 flex items-center justify-center text-white">
                <Activity className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-[#0f172a] dark:text-white text-base">EEG-HNAT Framework</span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed max-w-sm">
              An intelligent hybrid framework for Sleep Apnea detection using CNN, BiLSTM, and Neural Attention applied to single-channel EEG signals.
            </p>
            <div className="flex items-center space-x-2 text-[11px] text-slate-500 dark:text-slate-400">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>Research Prototype. Designed for automated Sleep Apnea screening.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-bold text-[#0f172a] dark:text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">Home Overview</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">About EEG-HNAT</Link>
              </li>
              <li>
                <Link to="/detect" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">EEG Analysis / Upload</Link>
              </li>
              <li>
                <Link to="/signin" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">Sign In</Link>
              </li>
            </ul>
          </div>

          {/* Research / Developer Views */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="text-xs font-bold text-[#0f172a] dark:text-white uppercase tracking-wider flex items-center space-x-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#1e3a8a] dark:text-cyan-400" />
              <span>Research Developer View (Modules 1–7)</span>
            </h4>
            <div className="grid grid-cols-1 gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              <Link to="/research/module-1" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">Module 1: Dataset Collection</Link>
              <Link to="/research/module-2" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">Module 2: EEG Preprocessing</Link>
              <Link to="/research/module-3" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">Module 3: EEG-HNAT Signal Enhancement</Link>
              <Link to="/research/module-4" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">Module 4: VMD Decomposition</Link>
              <Link to="/research/module-5" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">Module 5: CNN Feature Extraction</Link>
              <Link to="/research/module-6" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">Module 6: BiLSTM + Neural Attention</Link>
              <Link to="/research/module-7" className="hover:text-[#1e3a8a] dark:hover:text-cyan-400 transition-colors">Module 7: Classification Evaluation</Link>
            </div>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} EEG-HNAT Research Prototype. All rights reserved.</p>
          <p>Model Architecture: CNN + BiLSTM + Neural Attention</p>
        </div>
      </div>
    </footer>
  );
}
