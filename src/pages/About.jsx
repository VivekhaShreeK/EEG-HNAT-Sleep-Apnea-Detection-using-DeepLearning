import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ShieldAlert, Activity, CheckCircle2, FileText, Cpu, Stethoscope } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 font-sans flex flex-col transition-colors duration-200">
      <Navbar />

      <main className="flex-1 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header */}
          <div className="space-y-3 text-center">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-[#1e3a8a] dark:text-blue-300 text-xs font-bold">
              <FileText className="w-3.5 h-3.5" />
              <span>RESEARCH DOCUMENTATION</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] dark:text-white tracking-tight">
              About EEG-HNAT Framework
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
              An Intelligent Hybrid Framework for Sleep Apnea Detection Using CNN, BiLSTM and Neural Attention
            </p>
          </div>

          {/* Research Prototype Disclaimer Banner */}
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex items-start space-x-3 text-amber-900 dark:text-amber-200 text-xs leading-relaxed shadow-sm">
            <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold text-amber-900 dark:text-amber-200">Project Nature & Disclaimer:</strong> EEG-HNAT is a research prototype designed for automated EEG-based Sleep Apnea detection testing and evaluation. It is strictly intended for scientific research and educational demonstration and does NOT constitute certified clinical diagnosis, medical validation, or a replacement for professional healthcare evaluation.
            </div>
          </div>

          {/* Problem Statement */}
          <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-[#0b1326] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl font-extrabold text-[#0f172a] dark:text-white flex items-center space-x-2">
              <Stethoscope className="w-5 h-5 text-[#1e3a8a] dark:text-blue-400" />
              <span>Clinical Problem Statement</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Obstructive Sleep Apnea (OSA) is a widespread nocturnal respiratory disorder marked by repeated partial or complete airway collapse. Conventional diagnosis relies on overnight Polysomnography (PSG) in specialized sleep clinics, involving 10 to 24 sensors including respiratory belts, nasal airflow, pulse oximetry, and multi-channel EEG.
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              This traditional clinical setup is expensive, uncomfortable, and resource-intensive. Automated detection from single-channel EEG signals offers a non-invasive, accessible alternative; however, raw EEG signals suffer from low signal-to-noise ratios, non-stationarity, motion artifacts, and temporal complexity. EEG-HNAT addresses these challenges through a specialized 7-stage hybrid architecture.
            </p>
          </div>

          {/* Proposed Framework */}
          <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-[#0b1326] border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h2 className="text-xl font-extrabold text-[#0f172a] dark:text-white flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-[#1e3a8a] dark:text-blue-400" />
              <span>Proposed Hybrid Framework Methodology</span>
            </h2>
            
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              The EEG-HNAT system decouples non-stationary EEG signals into clean frequency modes and extracts multi-resolution temporal features through a unified 7-stage pipeline:
            </p>

            <div className="space-y-4 pt-2">
              {[
                { stage: "Stage 1: Dataset Collection", detail: "Index and structure 100 standard single-channel EEG sleep records sampled at 200 Hz." },
                { stage: "Stage 2: EEG Preprocessing", detail: "Bandpass filtering (0.5–45 Hz) to eliminate baseline wander and high-frequency noise, followed by Z-score normalization and 30-second epoch segmentation." },
                { stage: "Stage 3: EEG-HNAT Signal Enhancement", detail: "Hybrid noise removal employing discrete wavelet transformation and thresholding to enhance signal clarity." },
                { stage: "Stage 4: VMD Decomposition", detail: "Variational Mode Decomposition (VMD) decomposing enhanced signals into Intrinsic Mode Functions (IMFs) with center frequency stabilization." },
                { stage: "Stage 5: CNN Feature Extraction", detail: "1D Convolutional Neural Network layers extracting local spatial-frequency feature maps from each decomposed mode." },
                { stage: "Stage 6: BiLSTM + Neural Attention", detail: "Bidirectional Long Short-Term Memory sequence network capturing long-range temporal dependencies, with Neural Attention weighting key sleep apnea events." },
                { stage: "Stage 7: Sleep Apnea Classification & Evaluation", detail: "Softmax classification projecting hidden representations into binary predictions: Sleep Apnea vs. Non-Sleep Apnea." }
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-start space-x-3">
                  <span className="w-7 h-7 rounded-full bg-[#1e3a8a] dark:bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 shadow-sm">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-[#0f172a] dark:text-white">{item.stage}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
