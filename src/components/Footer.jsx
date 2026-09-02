import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldAlert, Cpu, BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#040814] border-t border-slate-800/80 text-slate-400 text-sm py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Activity className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-200 text-base">EEG-HNAT Framework</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              An intelligent hybrid framework for Sleep Apnea detection using CNN, BiLSTM, and Neural Attention mechanism applied to single-channel EEG signals.
            </p>
            <div className="flex items-center space-x-2 text-[11px] text-slate-500">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500/80 shrink-0" />
              <span>Research Prototype. Not certified for direct clinical diagnosis.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cyan-400 transition-colors">About EEG-HNAT</Link>
              </li>
              <li>
                <Link to="/signin" className="hover:text-cyan-400 transition-colors">Sign In</Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-cyan-400 transition-colors">Create Account</Link>
              </li>
            </ul>
          </div>

          {/* Pipeline Stages */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Framework Architecture</h4>
            <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-400">
              <span>1. Dataset Collection</span>
              <span>5. CNN Extraction</span>
              <span>2. Signal Preprocessing</span>
              <span>6. BiLSTM + Attention</span>
              <span>3. HNAT Enhancement</span>
              <span>7. Classification</span>
              <span>4. VMD Decomposition</span>
              <span className="text-cyan-400">Final Detection</span>
            </div>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} EEG-HNAT Research Prototype. All rights reserved.</p>
          <p>Model Architecture: CNN + BiLSTM + Neural Attention | 2000 Training Records</p>
        </div>
      </div>
    </footer>
  );
}
