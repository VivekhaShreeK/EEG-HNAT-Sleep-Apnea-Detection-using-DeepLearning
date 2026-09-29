// EEG-HNAT Framework - Master Automated Background Pipeline Service
// Executes Modules 1 through 7 sequentially in the background

import { runPreprocessingPipeline } from './preprocessingService';
import { runEEGHNATPipeline } from './eegHnatService';
import { runVMDPipeline } from './vmdService';
import { runCNNFeatureExtraction } from './cnnService';
import { runBiLSTMAttentionPipeline } from './bilstmAttentionService';
import { runClassificationPipeline } from './classificationService';

/**
 * Executes the complete 7-module automated backend processing pipeline for a selected EEG signal.
 * 
 * Pipeline Flow:
 * Selected EEG -> Module 1 (Input) -> Module 2 (Preprocessing) -> Module 3 (EEG-HNAT) -> Module 4 (VMD) -> Module 5 (CNN) -> Module 6 (BiLSTM + Attention) -> Module 7 (Classification) -> Final Prediction
 * 
 * @param {string} recordId - Target patient EEG record ID
 * @param {string} epochId - Selected epoch identifier (default: "Epoch 001")
 * @param {function} onProgress - Callback receiving ({ progress, stageText })
 * @returns {Promise<object>} Complete analysis results including predictions and module outputs
 */
export async function runAutomatedPipeline(recordId = "tr03-0005", epochId = "Epoch 001", onProgress) {
  const updateProgress = (pct, stageText) => {
    if (typeof onProgress === 'function') {
      onProgress({ progress: Math.min(100, Math.max(0, pct)), stageText });
    }
  };

  try {
    // ----------------------------------------------------
    // STEP 1: Module 1 - EEG Record Selection & Input
    // ----------------------------------------------------
    updateProgress(5, "Initializing patient EEG recording...");
    await new Promise(resolve => setTimeout(resolve, 200));

    // ----------------------------------------------------
    // STEP 2: Module 2 - EEG Preprocessing
    // ----------------------------------------------------
    updateProgress(20, "Preprocessing EEG signal (0.5–45 Hz filter & Z-score)...");
    const m2Output = await runPreprocessingPipeline(recordId, {
      lowCutoff: 0.5,
      highCutoff: 45,
      enableZScore: true,
      epochDuration: 30
    });

    // ----------------------------------------------------
    // STEP 3: Module 3 - EEG-HNAT Wavelet Signal Enhancement
    // ----------------------------------------------------
    updateProgress(40, "Enhancing EEG signal (Symlet-4 DWT & VisuShrink denoising)...");
    const m3Output = await runEEGHNATPipeline(recordId, epochId, {
      waveletFamily: 'sym4',
      decompositionLevel: 4,
      thresholdMethod: 'VisuShrink Soft'
    });

    // ----------------------------------------------------
    // STEP 4: Module 4 - Variational Mode Decomposition (VMD)
    // ----------------------------------------------------
    updateProgress(55, "Performing Variational Mode Decomposition (K=4 IMFs)...");
    const m4Output = await runVMDPipeline(recordId, epochId, {
      K: 4,
      alpha: 2000,
      tau: 0,
      DC: 0,
      init: 1,
      tol: "1e-7"
    });

    // ----------------------------------------------------
    // STEP 5: Module 5 - 1D CNN Spatial-Temporal Feature Extraction
    // ----------------------------------------------------
    updateProgress(70, "Extracting spatial-temporal features via 1D CNN...");
    const m5Output = await runCNNFeatureExtraction(recordId, epochId, 4);

    // ----------------------------------------------------
    // STEP 6: Module 6 - BiLSTM Sequence Modeling & Multi-Head Attention
    // ----------------------------------------------------
    updateProgress(85, "Modeling temporal sequence via BiLSTM & Neural Attention...");
    const m6Output = await runBiLSTMAttentionPipeline(recordId, epochId);

    // ----------------------------------------------------
    // STEP 7: Module 7 - Sleep Apnea Classification & Evaluation
    // ----------------------------------------------------
    updateProgress(95, "Generating diagnostic classification...");
    const m7Output = await runClassificationPipeline(recordId, epochId);

    updateProgress(100, "Analysis completed!");

    return {
      recordId,
      epochId,
      prediction: m7Output.prediction,
      metrics: m7Output.metrics,
      summary: m7Output.summary,
      moduleOutputs: {
        1: { recordId, status: 'COMPLETED' },
        2: m2Output,
        3: m3Output,
        4: m4Output,
        5: m5Output,
        6: m6Output,
        7: m7Output
      }
    };
  } catch (err) {
    console.error("Automated pipeline execution error:", err);
    throw new Error("Unable to analyze the EEG signal. Please check the EEG file and try again.");
  }
}
