import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AnalysisProvider } from './context/AnalysisContext';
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
    <AuthProvider>
      <AnalysisProvider>
        <div className="min-h-screen bg-[#050914] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />

            {/* Protected: Detection Start */}
            <Route
              path="/detect"
              element={
                <ProtectedRoute>
                  <DetectionStart />
                </ProtectedRoute>
              }
            />

            {/* Protected + Module-Gated: Pipeline Modules 1-7 */}
            <Route
              path="/detection/module-1"
              element={
                <ProtectedRoute>
                  <ModuleGuard targetModule={1}>
                    <DatasetCollection />
                  </ModuleGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/detection/module-2"
              element={
                <ProtectedRoute>
                  <ModuleGuard targetModule={2}>
                    <EEGPreprocessing />
                  </ModuleGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/detection/module-3"
              element={
                <ProtectedRoute>
                  <ModuleGuard targetModule={3}>
                    <HnatSignalEnhancement />
                  </ModuleGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/detection/module-4"
              element={
                <ProtectedRoute>
                  <ModuleGuard targetModule={4}>
                    <VmdDecomposition />
                  </ModuleGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/detection/module-5"
              element={
                <ProtectedRoute>
                  <ModuleGuard targetModule={5}>
                    <CnnFeatureExtraction />
                  </ModuleGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/detection/module-6"
              element={
                <ProtectedRoute>
                  <ModuleGuard targetModule={6}>
                    <BilstmAttention />
                  </ModuleGuard>
                </ProtectedRoute>
              }
            />
            <Route
              path="/detection/module-7"
              element={
                <ProtectedRoute>
                  <ModuleGuard targetModule={7}>
                    <ClassificationEvaluation />
                  </ModuleGuard>
                </ProtectedRoute>
              }
            />

            {/* Protected + Gated: Final Result */}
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

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AnalysisProvider>
    </AuthProvider>
  );
}
