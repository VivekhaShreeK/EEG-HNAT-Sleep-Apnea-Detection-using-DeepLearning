import React, { useState, useMemo } from 'react';
import { Search, Eye, ArrowUpDown, ChevronLeft, ChevronRight, CheckCircle2, Filter, Database, RefreshCw } from 'lucide-react';

export default function DatasetTable({ records = [], onViewRecord }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [sortField, setSortField] = useState('id');
  const [sortDirection, setSortDirection] = useState('asc');

  // Filter logic: Search by Record ID or Dataset Path
  const filteredRecords = useMemo(() => {
    if (!searchTerm.trim()) return records;
    const query = searchTerm.toLowerCase().trim();
    return records.filter(rec => 
      rec.recordId.toLowerCase().includes(query) ||
      rec.datasetPath.toLowerCase().includes(query)
    );
  }, [records, searchTerm]);

  // Sort logic
  const sortedRecords = useMemo(() => {
    return [...filteredRecords].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredRecords, sortField, sortDirection]);

  // Pagination logic
  const totalPages = Math.ceil(sortedRecords.length / itemsPerPage) || 1;

  const paginatedRecords = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedRecords.slice(start, start + itemsPerPage);
  }, [sortedRecords, currentPage, itemsPerPage]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // reset to page 1 on search
  };

  const startRecord = sortedRecords.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endRecord = Math.min(currentPage * itemsPerPage, sortedRecords.length);

  return (
    <div className="bg-[#0b1021]/90 rounded-2xl border border-slate-800/80 shadow-2xl shadow-black/40 overflow-hidden">
      {/* Table Header Controls */}
      <div className="p-5 border-b border-slate-800/80 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Database className="w-5 h-5 text-cyan-400" />
              <h2 className="text-lg font-heading font-bold text-white tracking-tight">
                Trained EEG Records
              </h2>
              <span className="px-2 py-0.5 rounded-full text-xs font-mono font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800">
                Exact 2000 Datasets
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprehensive registry of EEG recordings used in the EEG-HNAT model training pipeline.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search EEG record..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono"
            />
            {searchTerm && (
              <button
                onClick={() => { setSearchTerm(''); setCurrentPage(1); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Status bar info */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/50">
          <div className="font-mono">
            Showing <span className="text-cyan-400 font-semibold">{startRecord}–{endRecord}</span> of <span className="text-white font-semibold">{sortedRecords.length}</span> records
            {searchTerm && <span className="text-slate-500 ml-2">(filtered from {records.length} total)</span>}
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[11px]">Rows per page:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="bg-slate-900 border border-slate-800 rounded px-2 py-0.5 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900/80 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
              <th 
                className="py-3 px-4 font-semibold cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('id')}
              >
                <div className="flex items-center space-x-1">
                  <span>#</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>

              <th 
                className="py-3 px-4 font-semibold cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('recordId')}
              >
                <div className="flex items-center space-x-1">
                  <span>Record ID</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>

              <th 
                className="py-3 px-4 font-semibold cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('datasetPath')}
              >
                <div className="flex items-center space-x-1">
                  <span>Dataset Path</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>

              <th className="py-3 px-4 font-semibold">
                File Format
              </th>

              <th className="py-3 px-4 font-semibold">
                Status
              </th>

              <th className="py-3 px-4 font-semibold text-right">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-800/60 text-xs">
            {paginatedRecords.length > 0 ? (
              paginatedRecords.map((row) => (
                <tr
                  key={row.recordId}
                  className="hover:bg-slate-800/40 transition-colors group"
                >
                  {/* # */}
                  <td className="py-3 px-4 font-mono text-slate-400 font-medium">
                    {row.id}
                  </td>

                  {/* Record ID */}
                  <td className="py-3 px-4 font-mono font-bold text-cyan-400 group-hover:text-cyan-300">
                    {row.recordId}
                  </td>

                  {/* Dataset Path */}
                  <td className="py-3 px-4 font-mono text-slate-300 group-hover:text-white">
                    {row.datasetPath}
                  </td>

                  {/* File Format */}
                  <td className="py-3 px-4 font-mono">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700/60 text-[11px]">
                      {row.fileFormat}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3 px-4 font-mono">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-400" />
                      {row.status}
                    </span>
                  </td>

                  {/* Action Button */}
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onViewRecord(row)}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-800/60 text-cyan-300 hover:text-white text-xs font-medium transition-all shadow-sm group-hover:border-cyan-500/50"
                    >
                      <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-12 text-center text-slate-400">
                  <div className="flex flex-col items-center space-y-2">
                    <Database className="w-8 h-8 text-slate-600 animate-bounce" />
                    <p className="font-semibold text-slate-300">No matching EEG records found</p>
                    <p className="text-xs text-slate-500">
                      Try searching with Record ID like <code className="text-cyan-400">tr03-0434</code> or path <code className="text-cyan-400">training/tr03-0434</code>
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-400 font-mono">
          Page <span className="text-white font-semibold">{currentPage}</span> of <span className="text-white font-semibold">{totalPages}</span>
        </div>

        {/* Page Buttons */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => setCurrentPage(pageNum)}
              className={`w-8 h-8 rounded-lg text-xs font-mono font-semibold transition-all ${
                currentPage === pageNum
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {pageNum}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
