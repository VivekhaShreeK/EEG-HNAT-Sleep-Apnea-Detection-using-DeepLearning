import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AnalysisProvider } from './context/AnalysisContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import ModuleGuard from './components/ModuleGuard';

import Home from './pages/Home';
import About from './pages/About';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import DetectionStart from './pages/DetectionStart';
import DatasetCollection from './pages/DatasetCollection';
import EEGPreprocessing from './pages/EEGPreprocessing';
import HnatSignalEnhancement from './pages/HnatSignalEnhancement';
import VmdDecomposition from './pages/VmdDecomposition';
import CnnFeatureExtraction from './pages/CnnFeatureExtraction';
import BilstmAttention from './pages/BilstmAttention';
import ClassificationEvaluation from './pages/ClassificationEvaluation';
import ResultPage from './pages/ResultPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AnalysisProvider>
          <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 selection:bg-blue-100 dark:selection:bg-blue-900 selection:text-blue-900 dark:selection:text-blue-100 font-sans transition-colors duration-200">
            <Routes>
              {/* Public Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />

              {/* Protected User Workflow: Detection Upload & Analysis */}
              <Route
                path="/detect"
                element={
                  <ProtectedRoute>
                    <DetectionStart />
                  </ProtectedRoute>
                }
              />

              {/* Protected User Workflow: Diagnostic Result */}
              <Route
                path="/result"
                element={
                  <ProtectedRoute>
                    <ModuleGuard targetModule={7} isResultPage={true}>
                      <ResultPage />
                    </ModuleGuard>
                  </ProtectedRoute>
                }
              />

              {/* Preserved Research & Developer Routes (Modules 1-7) */}
              <Route
                path="/research/module-1"
                element={
                  <ProtectedRoute>
                    <ModuleGuard targetModule={1} isResearchRoute={true}>
                      <DatasetCollection />
                    </ModuleGuard>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/research/module-2"
                element={
                  <ProtectedRoute>
                    <ModuleGuard targetModule={2} isResearchRoute={true}>
                      <EEGPreprocessing />
                    </ModuleGuard>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/research/module-3"
                element={
                  <ProtectedRoute>
                    <ModuleGuard targetModule={3} isResearchRoute={true}>
                      <HnatSignalEnhancement />
                    </ModuleGuard>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/research/module-4"
                element={
                  <ProtectedRoute>
                    <ModuleGuard targetModule={4} isResearchRoute={true}>
                      <VmdDecomposition />
                    </ModuleGuard>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/research/module-5"
                element={
                  <ProtectedRoute>
                    <ModuleGuard targetModule={5} isResearchRoute={true}>
                      <CnnFeatureExtraction />
                    </ModuleGuard>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/research/module-6"
                element={
                  <ProtectedRoute>
                    <ModuleGuard targetModule={6} isResearchRoute={true}>
                      <BilstmAttention />
                    </ModuleGuard>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/research/module-7"
                element={
                  <ProtectedRoute>
                    <ModuleGuard targetModule={7} isResearchRoute={true}>
                      <ClassificationEvaluation />
                    </ModuleGuard>
                  </ProtectedRoute>
                }
              />

              {/* Legacy redirect alias */}
              <Route path="/detection/*" element={<Navigate to="/detect" replace />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </AnalysisProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
