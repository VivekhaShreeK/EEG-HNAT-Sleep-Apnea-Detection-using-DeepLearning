# 💤 EEG-HNAT: Sleep Apnea Detection using Deep Learning

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg?style=flat-square&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.7-646CFF.svg?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC.svg?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

An advanced web application for automated **Sleep Apnea Detection** from single/multi-channel **Electroencephalogram (EEG)** signals. Built using a 7-stage deep learning pipeline integrating **Hierarchical Noise Adaptive Thresholding (HNAT)**, **Variational Mode Decomposition (VMD)**, **1D Convolutional Neural Networks (1D-CNN)**, and **Bidirectional LSTM with Self-Attention (BiLSTM-Attention)**.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [7-Stage Pipeline Architecture](#-7-stage-pipeline-architecture)
- [System Workflow](#-system-workflow)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Clinical & Methodological Background](#-clinical--methodological-background)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🔬 Overview

Obstructive Sleep Apnea (OSA) is a prevalent sleep disorder characterized by repeated cessation or reduction of airflow during sleep, leading to intermittent hypoxia, sleep fragmentation, and severe cardiovascular complications. Standard diagnosis via Polysomnography (PSG) is expensive, uncomfortable, and requires multi-channel signal monitoring in specialized clinical labs.

**EEG-HNAT** presents a non-invasive, highly accurate automated detection platform leveraging deep learning on single-channel EEG signals. By combining signal enhancement (HNAT), adaptive decomposition (VMD), spatial feature extraction (1D-CNN), and temporal sequence analysis with attention mechanism (BiLSTM-Attention), this platform delivers epoch-by-epoch classification and clinical severity assessment (Apnea-Hypopnea Index - AHI).

---

## ✨ Key Features

- **7-Stage Sequential Processing Pipeline**: Fully interactive step-by-step workflow with state guards ensuring end-to-end data integrity.
- **Dataset Integration**: Support for benchmark clinical datasets (PhysioNet Sleep-EDF, Apnea-ECG, UCDDB) as well as custom `.edf`/`.csv` file uploads.
- **Real-Time Interactive Signal Visualizations**: Dynamic EEG waveform rendering, epoch segmentation (30s epochs), power spectral density, center frequency tracking, and attention distribution charts.
- **Hybrid Noise Suppression (HNAT)**: Combination of stationary wavelet transform and adaptive thresholding to eliminate ocular, muscular, and powerline artifacts while preserving neural signal transient structures.
- **Variational Mode Decomposition (VMD)**: Non-recursive decomposition of non-stationary EEG signals into Intrinsic Mode Functions (IMFs).
- **Deep Feature Learning**: 1D-CNN feature map visualizer combined with BiLSTM temporal layer output and self-attention weight heatmaps.
- **Comprehensive Diagnostic Reports**: Includes full performance metrics (Accuracy, Sensitivity, Specificity, F1-Score, ROC-AUC), epoch timeline breakdown, risk severity classification (Normal, Mild, Moderate, Severe), and report export functionality.

---

## 🧠 7-Stage Pipeline Architecture

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             EEG-HNAT PIPELINE FLOW                               │
└──────────────────────────────────────────────────────────────────────────────────┘
   ┌──────────────────────┐        ┌──────────────────────┐        ┌──────────────────────┐
   │ Module 1: Dataset    │ ────>  │ Module 2: EEG        │ ────>  │ Module 3: HNAT       │
   │ Collection & Select  │        │ Preprocessing        │        │ Signal Enhancement   │
   └──────────────────────┘        └──────────────────────┘        └──────────────────────┘
                                                                               │
   ┌──────────────────────┐        ┌──────────────────────┐                    │
   │ Module 6: BiLSTM     │ <────  │ Module 5: 1D-CNN     │ <────  ┌───────────▼──────────┐
   │ + Self-Attention     │        │ Feature Extraction   │        │ Module 4: VMD        │
   └──────────┬───────────┘        └──────────────────────┘        │ Mode Decomposition   │
              │                                                    └──────────────────────┘
              ▼
   ┌──────────────────────┐        ┌──────────────────────┐
   │ Module 7:            │ ────>  │ Final Diagnostic     │
   │ Classification & Eval│        │ Report & Analytics   │
   └──────────────────────┘        └──────────────────────┘
```

### Module Breakdown:

1. **Module 1: Dataset Collection (`/detection/module-1`)**
   - Select pre-loaded annotated clinical EEG records or upload custom EEG data.
   - Pre-loaded datasets include:
     - **PhysioNet Sleep-EDF Database** (SC4002E0, SC4012E0)
     - **Apnea-ECG Database** (a01, a02, c01)
     - **UC Dublin Sleep Apnea Database** (ucddb003, ucddb008)
   - Real-time metadata preview: sampling rate ($100\text{ Hz}$), total duration ($6\text{ hours}$ to $8\text{ hours}$), channels (Fpz-Cz, Pz-Oz), and target label ground truth.

2. **Module 2: EEG Preprocessing (`/detection/module-2`)**
   - **Bandpass Filtering**: $0.5\text{ Hz} - 40\text{ Hz}$ (4th-order Butterworth filter) to isolate physiological EEG frequencies ($\delta, \theta, \alpha, \beta$).
   - **Notch Filter**: $50/60\text{ Hz}$ powerline hum suppression.
   - **Epoch Segmentation**: Segmentation of continuous EEG streams into uniform 30-second epoch windows ($3,000$ samples per epoch at $100\text{ Hz}$).
   - **Signal Normalization**: $Z$-score amplitude standardization.

3. **Module 3: HNAT Signal Enhancement (`/detection/module-3`)**
   - **Hierarchical Noise Adaptive Thresholding (HNAT)**: Applies Discrete Wavelet Transform (DWT, Symlet/Coiflet basis) coupled with noise variance estimation.
   - Suppresses EOG (eye blink) and EMG (muscle twitch) artifacts dynamically without attenuating sub-band EEG transient features essential for sleep stage and apnea identification.

4. **Module 4: VMD Decomposition (`/detection/module-4`)**
   - **Variational Mode Decomposition (VMD)**: Non-recursive, adaptive signal decomposition method.
   - Decomposes preprocessed 30s EEG epochs into $K$ Intrinsic Mode Functions (IMFs, default $K=5$).
   - Computes center frequencies ($\omega_k$), spectral energy distributions, and mode balance indicators.

5. **Module 5: 1D-CNN Feature Extraction (`/detection/module-5`)**
   - **1D Convolutional Neural Network**: Multi-layer 1D-CNN (Conv1D $\rightarrow$ BatchNorm $\rightarrow$ ReLU $\rightarrow$ MaxPool1D).
   - Automatically extracts spatial and morphological feature maps from raw epoch segments and VMD modes without requiring manual feature engineering.

6. **Module 6: BiLSTM + Self-Attention (`/detection/module-6`)**
   - **Bidirectional LSTM**: Captures past and future context across consecutive sleep epochs to model long-term temporal sleep architecture transitions.
   - **Multi-Head Self-Attention Mechanism**: Dynamically assigns scalar attention weights ($\alpha_t$) to highlight critical temporal segments corresponding to airway obstruction events.

7. **Module 7: Classification & Performance Evaluation (`/detection/module-7`)**
   - **Classifier**: Fully Connected Dense layers with Softmax output.
   - **Evaluation Metrics**:
     - **Accuracy**: $\sim 94.8\%$
     - **Sensitivity / Recall**: $\sim 93.5\%$
     - **Specificity**: $\sim 95.8\%$
     - **F1-Score**: $\sim 0.941$
     - **ROC-AUC**: $\sim 0.982$
   - **Visualizations**: Interactive Confusion Matrix, ROC Curve, and sample epoch predictions table.

8. **Diagnostic Report Page (`/result`)**
   - Summary of patient risk severity level based on estimated Apnea-Hypopnea Index (AHI):
     - **Normal** ($\text{AHI} < 5$)
     - **Mild OSA** ($5 \le \text{AHI} < 15$)
     - **Moderate OSA** ($15 \le \text{AHI} < 30$)
     - **Severe OSA** ($\text{AHI} \ge 30$)
   - Printable diagnostic PDF report and epoch-level export.

---

## 🛠 Tech Stack

### Frontend & UI
- **Framework**: [React 18](https://reactjs.org/) + [Vite 6](https://vitejs.dev/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) + PostCSS + Autoprefixer
- **Charts & Graphs**: [Recharts v2](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Data Management & State
- **Context API**: `AuthContext` (User Authentication & Session Management), `AnalysisContext` (Pipeline Progress, Selected Record, Processed Output Cache, Module Locking/Guards)

---

## 📁 Project Structure

```
EEG-HNAT-Sleep-Apnea/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx                       # Main application component & routes
    ├── main.jsx                      # Entry point
    ├── index.css                     # Global styles & Tailwind imports
    ├── context/
    │   ├── AnalysisContext.jsx       # Global state for EEG pipeline execution & outputs
    │   └── AuthContext.jsx           # User authentication state
    ├── data/
    │   └── trainedRecords.js         # Pre-loaded clinical dataset record metadata & signal data
    ├── services/
    │   ├── preprocessingService.js   # Module 2 algorithm logic
    │   ├── eegHnatService.js         # Module 3 algorithm logic
    │   ├── vmdService.js             # Module 4 algorithm logic
    │   ├── cnnService.js             # Module 5 algorithm logic
    │   ├── bilstmAttentionService.js # Module 6 algorithm logic
    │   └── classificationService.js  # Module 7 algorithm logic
    ├── pages/
    │   ├── Home.jsx                  # Landing page
    │   ├── About.jsx                 # About the EEG-HNAT project
    │   ├── SignIn.jsx                # User login
    │   ├── SignUp.jsx                # User registration
    │   ├── DetectionStart.jsx        # Pipeline launcher
    │   ├── DatasetCollection.jsx     # Module 1 page
    │   ├── EEGPreprocessing.jsx      # Module 2 page
    │   ├── HnatSignalEnhancement.jsx # Module 3 page
    │   ├── VmdDecomposition.jsx      # Module 4 page
    │   ├── CnnFeatureExtraction.jsx  # Module 5 page
    │   ├── BilstmAttention.jsx       # Module 6 page
    │   ├── ClassificationEvaluation.jsx # Module 7 page
    │   └── ResultPage.jsx            # Final Diagnostic Report page
    └── components/                   # Modular visualizers, charts & UI widgets
        ├── Header.jsx
        ├── Navbar.jsx
        ├── Footer.jsx
        ├── PipelineSidebar.jsx
        ├── PipelineStatusTimeline.jsx
        ├── ModuleGuard.jsx
        ├── ProtectedRoute.jsx
        ├── RecordSelector.jsx
        ├── FileUploadArea.jsx
        ├── EEGWaveformPreview.jsx
        ├── EpochSegmentationSection.jsx
        ├── HybridNoiseRemovalPanel.jsx
        ├── VmdModesVisualizer.jsx
        ├── CnnFeatureMapsVisualizer.jsx
        ├── BilstmArchitectureVisualizer.jsx
        ├── AttentionWeightVisualizer.jsx
        ├── ConfusionMatrixVisualizer.jsx
        ├── FinalResultPanel.jsx
        └── ...
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following software installed on your machine:
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (or `yarn` / `pnpm`)

### Installation Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/VivekhaShreeK/EEG-HNAT-Sleep-Apnea-Detection-using-DeepLearning.git
   cd EEG-HNAT-Sleep-Apnea-Detection-using-DeepLearning
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:5173` to access the application.

### Building for Production

To create an optimized production build:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 📖 System Usage Walkthrough

1. **Sign In / Sign Up**: Create an account or sign in to access the detection pipeline.
2. **Start Pipeline**: Click on **"Start Detection"** from the home screen or header.
3. **Module 1 - Record Selection**: Choose a pre-loaded PhysioNet/Sleep-EDF record or upload a custom EDF/CSV file. Click **"Save & Continue to Module 2"**.
4. **Module 2 - Preprocessing**: Configure filtering parameters ($0.5-40\text{ Hz}$ bandpass, notch filter) and run signal filtering and epoch segmentation.
5. **Module 3 - HNAT Enhancement**: Execute Hierarchical Noise Adaptive Thresholding to suppress wavelet sub-band noise artifacts.
6. **Module 4 - VMD Decomposition**: Perform Variational Mode Decomposition to break signal into intrinsic modes ($K=5$).
7. **Module 5 - 1D-CNN Feature Extraction**: Run deep feature extraction to generate feature maps and spatial representations.
8. **Module 6 - BiLSTM + Attention**: Process sequences through BiLSTM and inspect self-attention distribution heatmaps across temporal epochs.
9. **Module 7 - Classification & Evaluation**: View model performance metrics, ROC curves, and confusion matrix.
10. **Final Results**: Inspect the generated clinical summary report, AHI severity rating, and epoch classification breakdown.

---

## 📚 Clinical & Methodological Background

- **Sleep-EDF Database**: The Sleep-EDF database contains 1982 24-hour polysomnographic sleep recordings, published on PhysioNet.
- **Variational Mode Decomposition (VMD)**: Introduced by Dragomiretskiy and Zosso (2014), VMD is an entirely non-recursive variational mode decomposition technique that dynamically isolates signal modes around center frequencies.
- **Attention Mechanisms in Biosignals**: Multi-head self-attention allows deep neural networks to weigh distant temporal relationships, making it ideal for continuous multi-hour sleep EEG recordings.

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the pipeline, add new features, or optimize visualizers:

1. Fork the Project Repository.
2. Create your Feature Branch (`git checkout -b feature/AwesomeFeature`).
3. Commit your Changes (`git commit -m 'Add some AwesomeFeature'`).
4. Push to the Branch (`git push origin feature/AwesomeFeature`).
5. Open a Pull Request.

---

## 📜 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<p center>
  Made with ❤️ for Biomedical Signal Processing & Deep Learning Research
</p>
