import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAnalysis } from '../context/AnalysisContext';

export default function ModuleGuard({ targetModule, isResultPage = false, isResearchRoute = false, children }) {
  const { isModuleUnlocked, completedModules, getEarliestIncompleteModule } = useAnalysis();

  if (isResultPage || isResearchRoute) {
    return children;
  }

  // Check if targetModule is unlocked
  if (!isModuleUnlocked(targetModule)) {
    const earliest = getEarliestIncompleteModule();
    if (earliest === 1 && !completedModules.includes(1)) {
      return <Navigate to="/detect" replace />;
    }
    return <Navigate to={`/detection/module-${earliest}`} replace />;
  }

  return children;
}
