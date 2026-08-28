import React from 'react';
import { PlusCircle, RotateCcw, Download, ShieldAlert, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenNewModal, onResetData, onExportCSV, disputeCount }) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-paper-600 to-paper-800 flex items-center justify-center text-white shadow-md shadow-paper-500/20">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-lg tracking-tight">Paper.id Ops</span>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-paper-100 text-paper-700 border border-paper-200">
                  Prototype
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Transaction Dispute Triage & Root Cause Intelligence</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onResetData}
              title="Reset data back to initial sample state"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500" />
              <span className="hidden sm:inline">Reset Data</span>
            </button>

            <button
              onClick={onExportCSV}
              title="Export all disputes to CSV"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg shadow-sm transition-colors"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>

            <button
              onClick={onOpenNewModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-paper-600 hover:bg-paper-700 active:bg-paper-800 rounded-lg shadow-sm shadow-paper-600/30 transition-all transform active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Log Dispute</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
