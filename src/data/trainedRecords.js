// EEG-HNAT Sleep Apnea Detection Framework - Module 1 Trained Records Dataset
// EXACT 2000 TRAINED RECORDS USED FOR MODEL TRAINING

export const trainedRecords = Array.from({ length: 2000 }).map((_, index) => {
  const padNum = String(index + 1).padStart(4, '0');
  const recordId = `tr03-${padNum}`;
  const path = `training/${recordId}/${recordId}`;
  return {
    id: index + 1,
    recordId: recordId,
    datasetPath: path,
    datasetType: "Training Record",
    fileFormat: ".MAT / .HEA",
    status: "TRAINED", // Used for Training
    isTrained: true,
    fileSize: "24.6 MB",
    samplingRate: "200 Hz",
    duration: "7h 45m",
    dateAdded: "2024-03-15"
  };
});

export const TRAINED_RECORDS_LIST = trainedRecords.map(r => r.datasetPath);

export const PIPELINE_MODULES = [
  {
    id: 1,
    code: "MODULE 1",
    title: "EEG Dataset Collection",
    subtitle: "Collection & Organization of 2000 Training Records",
    status: "COMPLETED",
    badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    active: true
  },
  {
    id: 2,
    code: "MODULE 2",
    title: "EEG Preprocessing",
    subtitle: "Artifact Removal, Bandpass Filtering & Resampling",
    status: "NEXT",
    badgeColor: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    active: false
  },
  {
    id: 3,
    code: "MODULE 3",
    title: "EEG-HNAT",
    subtitle: "Hybrid Network Architecture Setup",
    status: "UPCOMING",
    badgeColor: "bg-slate-500/15 text-slate-400 border-slate-500/30",
    active: false
  },
  {
    id: 4,
    code: "MODULE 4",
    title: "VMD Decomposition",
    subtitle: "Variational Mode Decomposition valuesSignal Processing",
    status: "UPCOMING",
    badgeColor: "bg-slate-500/15 text-slate-400 border-slate-500/30",
    active: false
  },
  {
    id: 5,
    code: "MODULE 5",
    title: "CNN Feature Extraction",
    subtitle: "Spatial-Temporal Feature Representation",
    status: "UPCOMING",
    badgeColor: "bg-slate-500/15 text-slate-400 border-slate-500/30",
    active: false
  },
  {
    id: 6,
    code: "MODULE 6",
    title: "BiLSTM + Neural Attention",
    subtitle: "Sequence Modeling & Temporal Weight Allocation",
    status: "UPCOMING",
    badgeColor: "bg-slate-500/15 text-slate-400 border-slate-500/30",
    active: false
  },
  {
    id: 7,
    code: "MODULE 7",
    title: "Classification & Evaluation",
    subtitle: "Sleep Apnea Stage Classification & Metric Assessment",
    status: "UPCOMING",
    badgeColor: "bg-slate-500/15 text-slate-400 border-slate-500/30",
    active: false
  }
];
