import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import PipelineSidebar from '../components/PipelineSidebar';
import DatasetTable from '../components/DatasetTable';
import RecordDetailsModal from '../components/RecordDetailsModal';
import DatasetOverview from '../components/DatasetOverview';
import FileUploadArea from '../components/FileUploadArea';
import PipelineStatusTimeline from '../components/PipelineStatusTimeline';
import { useAnalysis } from '../context/AnalysisContext';
import { trainedRecords } from '../data/trainedRecords';
import { ArrowRight } from 'lucide-react';

export default function DatasetCollection() {
  const { selectedRecord, selectSignalRecord, markModuleCompleted, isModuleCompleted } = useAnalysis();
  const navigate = useNavigate();

  const [allRecords, setAllRecords] = useState(trainedRecords);
  const [selectedDetailRecord, setSelectedDetailRecord] = useState(null);

  const handleViewRecord = (record) => {
    setSelectedDetailRecord(record);
    selectSignalRecord(record);
  };

  const handleCloseModal = () => {
    setSelectedDetailRecord(null);
  };

  const handleAddAdditionalRecord = (newRecord) => {
    selectSignalRecord(newRecord);
    setAllRecords(prev => [newRecord, ...prev]);
  };

  const handleContinueToModule2 = () => {
    markModuleCompleted(1);
    navigate('/detection/module-2');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] text-slate-900 dark:text-slate-100 font-sans pb-12 transition-colors duration-200">
      {/* Navbar / Dashboard Header */}
      <Header activeModule={1} />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Grid Layout: Sidebar & Main Workflow Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Project Pipeline Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3 sticky top-24">
            <PipelineSidebar activeModule={1} />
          </div>

          {/* Main Dashboard Panel */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-8">
            {/* Actual Dataset Table with 2000 Trained Records */}
            <DatasetTable
              records={allRecords}
              onViewRecord={handleViewRecord}
            />

            {/* Overview & Upload Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DatasetOverview />
              <FileUploadArea onAddAdditionalRecord={handleAddAdditionalRecord} />
            </div>

            {/* Module 1 Completion Status Timeline */}
            <PipelineStatusTimeline />

            {/* Continue to Module 2 Button */}
            <div className="flex justify-end pt-4 pb-8">
              <button
                onClick={handleContinueToModule2}
                className="group relative inline-flex items-center space-x-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 text-slate-950 font-heading font-extrabold text-sm tracking-wide shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>Continue to Preprocessing →</span>
                <ArrowRight className="w-4 h-4 text-slate-950 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Record Details Modal */}
      {selectedDetailRecord && (
        <RecordDetailsModal
          record={selectedDetailRecord}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

