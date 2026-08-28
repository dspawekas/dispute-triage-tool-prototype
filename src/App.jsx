import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import KPICards from './components/KPICards';
import DashboardCharts from './components/DashboardCharts';
import DisputeTable from './components/DisputeTable';
import DisputeFormModal from './components/DisputeFormModal';
import DisputeDetailModal from './components/DisputeDetailModal';
import { INITIAL_DISPUTES } from './data/sampleDisputes';
import { CheckCircle, AlertCircle, Info, Sparkles, ExternalLink } from 'lucide-react';

const STORAGE_KEY = 'paper_dispute_triage_data_v1';

export default function App() {
  const [disputes, setDisputes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load disputes from localStorage', e);
    }
    return INITIAL_DISPUTES;
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedDisputeForDetail, setSelectedDisputeForDetail] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(disputes));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [disputes]);

  const showToast = (text, type = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Add new dispute
  const handleAddDispute = (newDispute) => {
    setDisputes(prev => [newDispute, ...prev]);
    showToast(`Logged dispute ${newDispute.transactionId} successfully!`);
  };

  // Quick inline status change
  const handleStatusChange = (disputeId, newStatus) => {
    setDisputes(prev =>
      prev.map(d => {
        if (d.id === disputeId) {
          const updatedTimeline = [
            ...(d.timeline || []),
            {
              timestamp: `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`,
              author: 'Ops Triage User',
              note: `Status updated to ${newStatus}.`
            }
          ];
          return { ...d, status: newStatus, timeline: updatedTimeline };
        }
        return d;
      })
    );
    showToast(`Dispute status updated to ${newStatus}.`);
  };

  // Full dispute update (e.g. from detail modal)
  const handleUpdateDispute = (updatedDispute) => {
    setDisputes(prev => prev.map(d => d.id === updatedDispute.id ? updatedDispute : d));
    setSelectedDisputeForDetail(updatedDispute);
    showToast(`Dispute ${updatedDispute.transactionId} updated.`);
  };

  // Reset to initial sample dataset
  const handleResetData = () => {
    if (window.confirm('Reset all dispute records back to the initial sample dataset?')) {
      setDisputes(INITIAL_DISPUTES);
      setSelectedCategory('All');
      showToast('Data reset to initial prototype state.', 'info');
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (!disputes.length) return;

    const headers = [
      'Dispute ID',
      'Transaction ID',
      'Date Reported',
      'Customer/Merchant',
      'Category',
      'Amount',
      'Currency',
      'Status',
      'Priority',
      'Payment Method',
      'Description'
    ];

    const csvRows = [
      headers.join(','),
      ...disputes.map(d => [
        `"${d.id}"`,
        `"${d.transactionId}"`,
        `"${d.date}"`,
        `"${(d.customerName || '').replace(/"/g, '""')}"`,
        `"${d.category}"`,
        d.amount,
        `"${d.currency || 'IDR'}"`,
        `"${d.status}"`,
        `"${d.priority || 'Medium'}"`,
        `"${(d.paymentMethod || '').replace(/"/g, '""')}"`,
        `"${(d.description || '').replace(/"/g, '""')}"`
      ].join(','))
    ];

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `transaction_disputes_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Exported dispute dataset to CSV.');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-paper-500 selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 animate-bounce">
          <div className={`px-4 py-3 rounded-xl shadow-xl border flex items-center gap-2.5 text-xs sm:text-sm font-medium ${
            toastMessage.type === 'info'
              ? 'bg-slate-900 text-white border-slate-700'
              : 'bg-emerald-900 text-white border-emerald-700'
          }`}>
            {toastMessage.type === 'info' ? (
              <Info className="w-4 h-4 text-paper-400" />
            ) : (
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            )}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}

      {/* Top Navigation */}
      <Navbar
        onOpenNewModal={() => setIsFormModalOpen(true)}
        onResetData={handleResetData}
        onExportCSV={handleExportCSV}
        disputeCount={disputes.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        
        {/* KPI Metrics & Root Cause Insight */}
        <KPICards disputes={disputes} />

        {/* Visual Charts & Analytics */}
        <DashboardCharts
          disputes={disputes}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Dispute List / Data Queue */}
        <DisputeTable
          disputes={disputes}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onStatusChange={handleStatusChange}
          onViewDispute={(item) => setSelectedDisputeForDetail(item)}
        />

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-xs text-slate-500 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            <strong>Transaction Dispute Triage Tool</strong> — Built with Antigravity AI agent for Paper.id APM Prototype
          </p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>In-Memory / LocalStorage State</span>
            <span>•</span>
            <span>Ops & Issue Resolution</span>
          </div>
        </div>
      </footer>

      {/* Dispute Logging Modal */}
      <DisputeFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleAddDispute}
      />

      {/* Dispute Detailed Inspection Modal */}
      <DisputeDetailModal
        dispute={selectedDisputeForDetail}
        isOpen={Boolean(selectedDisputeForDetail)}
        onClose={() => setSelectedDisputeForDetail(null)}
        onUpdateDispute={handleUpdateDispute}
      />

    </div>
  );
}
