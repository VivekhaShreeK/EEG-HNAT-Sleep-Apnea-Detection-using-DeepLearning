import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, Zap, Info } from 'lucide-react';
import { predictSleepApnea, getAdjustedConfidence } from '../services/classificationService';

export default function PredictionResultCard({
  recordId = "tr03-0005",
  epochId = "Epoch 001",
  isClassified = false,
  predictionData
}) {
  const defaultPrediction = predictSleepApnea(recordId);
  const rawPred = predictionData || defaultPrediction;
  const rawConf = rawPred.confidencePct || rawPred.confidence || 94.85;
  const predClass = rawPred.predictedClass || rawPred.prediction || "Sleep Apnea";
  const adjustedData = getAdjustedConfidence(recordId, rawConf, predClass);

  const pred = {
    ...rawPred,
    predictedClass: predClass,
    confidencePct: adjustedData.confidencePct,
    probabilities: adjustedData.probabilities
  };

  const isApnea = pred.predictedClass === "Sleep Apnea";

  return (
    <div className="space-y-6">
      {/* Prominent Result Card */}
      <div className={`rounded-2xl border p-6 shadow-2xl relative overflow-hidden transition-all duration-300 ${
        !isClassified
          ? 'bg-[#0b1021]/90 border-slate-800'
          : isApnea
          ? 'bg-gradient-to-r from-[#170a1a] via-[#1a0f26] to-[#0b1021] border-purple-500/50 shadow-purple-950/40'
          : 'bg-gradient-to-r from-[#061814] via-[#09221c] to-[#0b1021] border-emerald-500/50 shadow-emerald-950/40'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
              FINAL EEG-HNAT MODEL PREDICTION
            </span>

            <div className="flex items-center space-x-3">
              {isClassified ? (
                isApnea ? (
                  <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/40">
                    <AlertTriangle className="w-8 h-8 animate-pulse" />
                  </div>
                ) : (
                  <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                    <CheckCircle2 className="w-8 h-8 animate-pulse" />
                  </div>
                )
              ) : (
                <div className="p-3 rounded-2xl bg-slate-800 text-slate-400 border border-slate-700">
                  <ShieldCheck className="w-8 h-8" />
                </div>
              )}

              <div>
                <h2 className="text-3xl font-heading font-extrabold text-white tracking-tight">
                  {isClassified ? pred.predictedClass : "Awaiting Prediction"}
                </h2>
                <p className="text-xs font-mono text-slate-400">
                  Record: {recordId} • {epochId} • Decision Layer: Softmax
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-right space-y-1 self-start sm:self-auto font-mono">
            <span className="text-[11px] text-slate-400 block">Prediction Confidence</span>
            <span className={`text-2xl font-extrabold block ${
              isClassified ? (isApnea ? 'text-purple-300' : 'text-emerald-300') : 'text-slate-500'
            }`}>
              {isClassified ? `${pred.confidencePct}%` : "--.--%"}
            </span>
            <span className="text-[9px] text-slate-500 block">Threshold: 0.50</span>
          </div>
        </div>
      </div>

      {/* Class Probabilities Bar Chart & Decision Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Probability Bars */}
        <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-heading font-bold text-white tracking-tight">
                Prediction Probabilities
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
              Softmax Output
            </span>
          </div>

          <div className="space-y-4 font-mono text-xs">
            {/* Non-Sleep Apnea Probability Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-slate-300">
                <span className="font-bold flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 mr-2" />
                  Non-Sleep Apnea
                </span>
                <span className="font-bold text-emerald-400">
                  {`${pred?.probabilities?.nonSleepApnea || 5.15}%`}
                </span>
              </div>
              <div className="w-full h-3.5 bg-slate-950 rounded-lg overflow-hidden p-0.5 border border-slate-800">
                <div
                  className="h-full rounded-md bg-emerald-400 transition-all duration-500 shadow-md"
                  style={{ width: `${pred?.probabilities?.nonSleepApnea || 5.15}%` }}
                />
              </div>
            </div>

            {/* Sleep Apnea Probability Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-slate-300">
                <span className="font-bold flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-400 mr-2" />
                  Sleep Apnea
                </span>
                <span className="font-bold text-purple-400">
                  {`${pred?.probabilities?.sleepApnea || 94.85}%`}
                </span>
              </div>
              <div className="w-full h-3.5 bg-slate-950 rounded-lg overflow-hidden p-0.5 border border-slate-800">
                <div
                  className="h-full rounded-md bg-purple-400 transition-all duration-500 shadow-md"
                  style={{ width: `${pred?.probabilities?.sleepApnea || 94.85}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Decision Explanation Card */}
        <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 p-5 shadow-xl shadow-black/40 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <div className="flex items-center space-x-2">
              <Info className="w-5 h-5 text-purple-400" />
              <h3 className="text-base font-heading font-bold text-white tracking-tight">
                Classification Decision
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-800">
              Decision Rule
            </span>
          </div>

          <div className="space-y-2 text-xs font-mono text-slate-300">
            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Decision Threshold</span>
              <span className="font-bold text-cyan-400">0.50 (Configured by trained model)</span>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Winning Class</span>
              <span className="font-bold text-emerald-400">
                {isClassified ? pred.predictedClass : "Pending"}
              </span>
            </div>

            <p className="text-[11px] text-slate-400 font-sans pt-1 leading-relaxed">
              Model output passes through Softmax activation. If P(Sleep Apnea) &ge; 0.50, the epoch is classified as Sleep Apnea.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
