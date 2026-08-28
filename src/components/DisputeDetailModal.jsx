import React, { useState } from 'react';
import { 
  X, 
  Clock, 
  Send, 
  CreditCard, 
  User, 
  Calendar, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck,
  Building2,
  FileText
} from 'lucide-react';
import { 
  formatCurrency, 
  formatDate, 
  getCategoryBadgeStyle, 
  getStatusBadgeStyle, 
  getPriorityBadgeStyle 
} from '../utils/formatters';
import { DISPUTE_STATUSES } from '../data/sampleDisputes';

export default function DisputeDetailModal({ dispute, isOpen, onClose, onUpdateDispute }) {
  const [newNote, setNewNote] = useState('');
  const [authorName, setAuthorName] = useState('Ops Specialist');

  if (!isOpen || !dispute) return null;

  const handleAddTimelineNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    const updatedTimeline = [
      ...(dispute.timeline || []),
      {
        timestamp: `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`,
        author: authorName.trim() || 'Ops Specialist',
        note: newNote.trim()
      }
    ];

    onUpdateDispute({
      ...dispute,
      timeline: updatedTimeline
    });

    setNewNote('');
  };

  const handleStatusChange = (newStatus) => {
    const updatedTimeline = [
      ...(dispute.timeline || []),
      {
        timestamp: `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`,
        author: 'Ops Portal',
        note: `Status transitioned from ${dispute.status} to ${newStatus}.`
      }
    ];

    onUpdateDispute({
      ...dispute,
      status: newStatus,
      timeline: updatedTimeline
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="font-mono text-sm font-bold bg-paper-600 px-3 py-1 rounded-lg text-white">
              {dispute.transactionId}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base text-white">{dispute.id}</span>
                {dispute.priority && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${getPriorityBadgeStyle(dispute.priority)}`}>
                    {dispute.priority} Priority
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300">Transaction Dispute Detail & Audit Trace</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          
          {/* Top Status & Amount Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <div className="text-xs text-slate-500 font-medium">Disputed Amount</div>
              <div className="text-2xl font-black text-slate-900">
                {formatCurrency(dispute.amount, dispute.currency)}
              </div>
            </div>

            {/* Quick Status Selector */}
            <div>
              <div className="text-xs text-slate-500 font-medium mb-1">Current Lifecycle Status</div>
              <div className="flex items-center gap-1.5">
                {DISPUTE_STATUSES.map(st => (
                  <button
                    key={st}
                    onClick={() => handleStatusChange(st)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all border ${
                      dispute.status === st
                        ? `${getStatusBadgeStyle(st)} shadow-sm scale-105`
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dispute Attributes Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <div className="text-slate-400 font-medium flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                <span>Merchant / Buyer</span>
              </div>
              <div className="font-semibold text-slate-800 text-sm mt-1">
                {dispute.customerName || 'N/A'}
              </div>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <div className="text-slate-400 font-medium flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" />
                <span>Dispute Category</span>
              </div>
              <div className="mt-1">
                <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold border ${getCategoryBadgeStyle(dispute.category)}`}>
                  {dispute.category}
                </span>
              </div>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <div className="text-slate-400 font-medium flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Date Reported</span>
              </div>
              <div className="font-semibold text-slate-800 text-sm mt-1">
                {formatDate(dispute.date)}
              </div>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <div className="text-slate-400 font-medium flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5" />
                <span>Payment Channel</span>
              </div>
              <div className="font-semibold text-slate-800 text-sm mt-1">
                {dispute.paymentMethod || 'Generic Gateway'}
              </div>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <div className="text-slate-400 font-medium flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                <span>Assigned Agent</span>
              </div>
              <div className="font-semibold text-slate-800 text-sm mt-1">
                {dispute.assignedTo || 'Unassigned'}
              </div>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <div className="text-slate-400 font-medium flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Source</span>
              </div>
              <div className="font-semibold text-slate-800 text-sm mt-1">
                {dispute.reportedBy || 'Internal'}
              </div>
            </div>
          </div>

          {/* Description Block */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              <span>Issue Description & Root Cause Context</span>
            </h4>
            <p className="text-sm text-slate-800 leading-relaxed">
              {dispute.description}
            </p>
          </div>

          {/* Timeline & Ops Investigation Log */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Investigation Timeline & Audit Trail</span>
            </h4>

            <div className="space-y-3 pl-2 border-l-2 border-slate-200 ml-2">
              {dispute.timeline && dispute.timeline.map((item, idx) => (
                <div key={idx} className="relative pl-4 text-xs">
                  <div className="absolute -left-[13px] top-1 w-2.5 h-2.5 rounded-full bg-paper-500 ring-4 ring-white"></div>
                  <div className="flex items-center gap-2 font-medium">
                    <span className="font-bold text-slate-900">{item.author}</span>
                    <span className="text-slate-400 text-[11px]">{item.timestamp}</span>
                  </div>
                  <p className="text-slate-600 mt-0.5">{item.note}</p>
                </div>
              ))}
            </div>

            {/* Add Note Form */}
            <form onSubmit={handleAddTimelineNote} className="mt-4 pt-3 border-t border-slate-200 flex gap-2">
              <input
                type="text"
                placeholder="Add an Ops note or gateway inquiry log..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                className="flex-1 text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500"
              />
              <button
                type="submit"
                disabled={!newNote.trim()}
                className="px-3.5 py-2 bg-paper-600 hover:bg-paper-700 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Add Note</span>
              </button>
            </form>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
