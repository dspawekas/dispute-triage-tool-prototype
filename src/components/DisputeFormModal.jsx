import React, { useState } from 'react';
import { X, PlusCircle, AlertCircle, Wand2, ShieldCheck } from 'lucide-react';
import { DISPUTE_CATEGORIES, DISPUTE_STATUSES } from '../data/sampleDisputes';

export default function DisputeFormModal({ isOpen, onClose, onSubmit }) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    transactionId: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
    date: todayStr,
    customerName: '',
    category: 'Failed Payment',
    amount: '',
    currency: 'IDR',
    description: '',
    status: 'Open',
    priority: 'High',
    paymentMethod: 'BCA Virtual Account',
    assignedTo: 'Ops Lead'
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleGenerateId = () => {
    setFormData(prev => ({
      ...prev,
      transactionId: `TXN-${Math.floor(10000 + Math.random() * 90000)}`
    }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.transactionId.trim()) errs.transactionId = 'Transaction ID is required.';
    if (!formData.date) errs.date = 'Date is required.';
    if (!formData.category) errs.category = 'Category is required.';
    if (!formData.amount || Number(formData.amount) <= 0) errs.amount = 'Please enter a valid amount greater than 0.';
    if (!formData.description.trim()) errs.description = 'Description is required.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newDispute = {
      id: `DISP-${Math.floor(1000 + Math.random() * 9000)}`,
      transactionId: formData.transactionId.trim().toUpperCase(),
      date: formData.date,
      customerName: formData.customerName.trim() || 'Undisclosed Merchant / Customer',
      category: formData.category,
      amount: Number(formData.amount),
      currency: formData.currency,
      description: formData.description.trim(),
      status: formData.status,
      priority: formData.priority,
      paymentMethod: formData.paymentMethod,
      reportedBy: 'Ops Portal User',
      assignedTo: formData.assignedTo || 'Unassigned',
      timeline: [
        {
          timestamp: `${formData.date} ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`,
          author: 'Ops Portal User',
          note: `Dispute filed via Ops Portal. Status initialized to ${formData.status}.`
        }
      ]
    };

    onSubmit(newDispute);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-paper-600 flex items-center justify-center text-white">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">Log New Transaction Dispute</h3>
              <p className="text-xs text-slate-300">Triage operational friction & capture root cause details</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          
          {/* Transaction ID & Generate Button */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Transaction ID <span className="text-rose-500">*</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. TXN-00123"
                  value={formData.transactionId}
                  onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                  className={`w-full text-sm font-mono px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500 ${
                    errors.transactionId ? 'border-rose-400 bg-rose-50' : 'border-slate-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleGenerateId}
                  title="Generate random TXN ID"
                  className="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-medium shrink-0 flex items-center gap-1 border border-slate-200"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Random</span>
                </button>
              </div>
              {errors.transactionId && (
                <p className="text-xs text-rose-600 mt-1">{errors.transactionId}</p>
              )}
            </div>

            {/* Date Reported */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Date Reported <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500"
              />
              {errors.date && (
                <p className="text-xs text-rose-600 mt-1">{errors.date}</p>
              )}
            </div>
          </div>

          {/* Customer / Merchant Name & Payment Method */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Customer / Merchant Name
              </label>
              <input
                type="text"
                placeholder="e.g. PT Maju Bersama"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Payment Channel
              </label>
              <select
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500 bg-white"
              >
                <option value="BCA Virtual Account">BCA Virtual Account</option>
                <option value="Mandiri Bill Payment">Mandiri Bill Payment</option>
                <option value="BRI Virtual Account">BRI Virtual Account</option>
                <option value="Permata Virtual Account">Permata Virtual Account</option>
                <option value="Credit Card (Visa/Mastercard)">Credit Card (Visa/Mastercard)</option>
                <option value="QRIS Dynamic">QRIS Dynamic</option>
                <option value="BI-FAST">BI-FAST</option>
                <option value="Other">Other Gateway</option>
              </select>
            </div>
          </div>

          {/* Category & Amount */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Dispute Category <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500 bg-white font-medium text-slate-800"
              >
                {DISPUTE_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Amount Involved (IDR) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-400">Rp</span>
                <input
                  type="number"
                  placeholder="e.g. 5000000"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className={`w-full text-sm pl-9 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500 ${
                    errors.amount ? 'border-rose-400 bg-rose-50' : 'border-slate-300'
                  }`}
                />
              </div>
              {errors.amount && (
                <p className="text-xs text-rose-600 mt-1">{errors.amount}</p>
              )}
            </div>
          </div>

          {/* Status & Priority */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Initial Status <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500 bg-white font-medium text-slate-800"
              >
                {DISPUTE_STATUSES.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500 bg-white"
              >
                <option value="Critical">Critical (P0 - SLA &lt; 2h)</option>
                <option value="High">High (P1 - SLA &lt; 8h)</option>
                <option value="Medium">Medium (P2 - SLA &lt; 24h)</option>
                <option value="Low">Low (P3 - SLA &lt; 48h)</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Short Description & Evidence <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={3}
              placeholder="Describe the transaction issue, error code, bank response, or customer complaint..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className={`w-full text-sm px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500 ${
                errors.description ? 'border-rose-400 bg-rose-50' : 'border-slate-300'
              }`}
            ></textarea>
            {errors.description && (
              <p className="text-xs text-rose-600 mt-1">{errors.description}</p>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-paper-600 hover:bg-paper-700 rounded-lg shadow-sm shadow-paper-600/30 transition-colors"
            >
              Submit Dispute
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
