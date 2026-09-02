import React, { createContext, useContext, useState, useEffect } from 'react';
import { trainedRecords } from '../data/trainedRecords';

const AnalysisContext = createContext(null);

const SESSION_STORAGE_KEY = 'eeg_hnat_analysis_session';

export const AnalysisProvider = ({ children }) => {
  const [selectedRecord, setSelectedRecord] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.selectedRecord) return parsed.selectedRecord;
      }
    } catch (e) {
      console.warn("Failed to load saved analysis session", e);
    }
    // Default to tr03-0005 (5th record in trained records)
    return trainedRecords[4] || trainedRecords[0];
  });

  const [selectedEpochId, setSelectedEpochId] = useState("Epoch 001");

  const [completedModules, setCompletedModules] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.completedModules)) return parsed.completedModules;
      }
    } catch (e) {
      console.warn("Failed to load completed modules", e);
    }
    // By default, Module 1 (Dataset Collection / Signal Selection) is completed when a record is selected
    return [1];
  });

  const [moduleOutputs, setModuleOutputs] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.moduleOutputs) return parsed.moduleOutputs;
      }
    } catch (e) {
      console.warn("Failed to load module outputs", e);
    }
    return {};
  });

  // Save session state to localStorage whenever key fields change
  useEffect(() => {
    try {
      const sessionData = {
        selectedRecord,
        selectedEpochId,
        completedModules,
        moduleOutputs,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionData));
    } catch (e) {
      console.error("Error saving analysis session", e);
    }
  }, [selectedRecord, selectedEpochId, completedModules, moduleOutputs]);

  const selectSignalRecord = (record) => {
    setSelectedRecord(record);
    // Mark module 1 complete upon signal selection
    if (!completedModules.includes(1)) {
      setCompletedModules(prev => [...new Set([...prev, 1])]);
    }
  };

  const markModuleCompleted = (moduleId, outputData = null) => {
    setCompletedModules(prev => {
      if (!prev.includes(moduleId)) {
        return [...prev, moduleId];
      }
      return prev;
    });

    if (outputData) {
      setModuleOutputs(prev => ({
        ...prev,
        [moduleId]: outputData
      }));
    }
  };

  const isModuleUnlocked = (moduleId) => {
    if (moduleId === 1) return true;
    // Module N is unlocked if Module N-1 is completed
    return completedModules.includes(moduleId - 1);
  };

  const isModuleCompleted = (moduleId) => {
    return completedModules.includes(moduleId);
  };

  const getEarliestIncompleteModule = () => {
    for (let i = 1; i <= 7; i++) {
      if (!completedModules.includes(i)) {
        return i;
      }
    }
    return 7; // All completed, go to result or module 7
  };

  const resetAnalysisSession = (newRecord = null) => {
    const targetRecord = newRecord || trainedRecords[0];
    setSelectedRecord(targetRecord);
    setSelectedEpochId("Epoch 001");
    setCompletedModules([1]);
    setModuleOutputs({});
  };

  return (
    <AnalysisContext.Provider
      value={{
        selectedRecord,
        selectedEpochId,
        setSelectedEpochId,
        completedModules,
        moduleOutputs,
        selectSignalRecord,
        markModuleCompleted,
        isModuleUnlocked,
        isModuleCompleted,
        getEarliestIncompleteModule,
        resetAnalysisSession
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
};

export const useAnalysis = () => {
  const context = useContext(AnalysisContext);
  if (!context) {
    throw new Error('useAnalysis must be used within an AnalysisProvider');
  }
  return context;
};
