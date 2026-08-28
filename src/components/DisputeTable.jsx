import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown, 
  ChevronRight, 
  Eye, 
  CreditCard, 
  Layers, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  X
} from 'lucide-react';
import { 
  formatCurrency, 
  formatDate, 
  getCategoryBadgeStyle, 
  getStatusBadgeStyle, 
  getPriorityBadgeStyle 
} from '../utils/formatters';
import { DISPUTE_CATEGORIES, DISPUTE_STATUSES } from '../data/sampleDisputes';

export default function DisputeTable({ 
  disputes, 
  selectedCategory, 
  onSelectCategory,
  onStatusChange, 
  onViewDispute 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  // Handle column sorting
  const handleSort = (key) => {
    setSortConfig(prev => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'desc' };
    });
  };

  // Filtered & Sorted disputes
  const filteredDisputes = useMemo(() => {
    return disputes
      .filter(item => {
        // Category filter
        if (selectedCategory !== 'All' && item.category !== selectedCategory) {
          return false;
        }
        // Status filter
        if (statusFilter !== 'All' && item.status !== statusFilter) {
          return false;
        }
        // Priority filter
        if (priorityFilter !== 'All' && item.priority !== priorityFilter) {
          return false;
        }
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTxn = item.transactionId.toLowerCase().includes(q);
          const matchCust = item.customerName?.toLowerCase().includes(q);
          const matchDesc = item.description.toLowerCase().includes(q);
          const matchMethod = item.paymentMethod?.toLowerCase().includes(q);
          return matchTxn || matchCust || matchDesc || matchMethod;
        }
        return true;
      })
      .sort((a, b) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];

        if (sortConfig.key === 'amount') {
          aVal = Number(aVal) || 0;
          bVal = Number(bVal) || 0;
        }

        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
  }, [disputes, selectedCategory, statusFilter, priorityFilter, searchQuery, sortConfig]);

  const hasActiveFilters = selectedCategory !== 'All' || statusFilter !== 'All' || priorityFilter !== 'All' || searchQuery.trim() !== '';

  const clearFilters = () => {
    onSelectCategory('All');
    setStatusFilter('All');
    setPriorityFilter('All');
    setSearchQuery('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      
      {/* Table Controls Header */}
      <div className="p-4 sm:p-5 border-b border-slate-200 space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <span>Dispute Triage Queue</span>
              <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-slate-100 text-slate-700">
                {filteredDisputes.length} of {disputes.length} records
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Review, filter, and transition dispute ticket lifecycles
            </p>
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-xs text-paper-600 hover:text-paper-800 font-medium self-start sm:self-auto"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear active filters</span>
            </button>
          )}
        </div>

        {/* Search and Filters Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search TXN ID, merchant, keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs sm:text-sm pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => onSelectCategory(e.target.value)}
              className="w-full text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500 bg-white font-medium text-slate-700"
            >
              <option value="All">All Categories</option>
              {DISPUTE_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500 bg-white font-medium text-slate-700"
            >
              <option value="All">All Statuses</option>
              {DISPUTE_STATUSES.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full text-xs sm:text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-paper-500 bg-white font-medium text-slate-700"
            >
              <option value="All">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

        </div>

      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
              
              <th className="py-3 px-4">
                <button
                  onClick={() => handleSort('transactionId')}
                  className="flex items-center gap-1 hover:text-slate-900"
                >
                  <span>Txn ID & Date</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </button>
              </th>

              <th className="py-3 px-4">Merchant / Customer</th>

              <th className="py-3 px-4">
                <button
                  onClick={() => handleSort('category')}
                  className="flex items-center gap-1 hover:text-slate-900"
                >
                  <span>Category</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </button>
              </th>

              <th className="py-3 px-4">
                <button
                  onClick={() => handleSort('amount')}
                  className="flex items-center gap-1 hover:text-slate-900"
                >
                  <span>Amount Involved</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </button>
              </th>

              <th className="py-3 px-4">Description & Evidence</th>

              <th className="py-3 px-4">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center gap-1 hover:text-slate-900"
                >
                  <span>Status</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </button>
              </th>

              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {filteredDisputes.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center">
                    <Layers className="w-10 h-10 text-slate-300 mb-2" />
                    <p className="font-semibold text-slate-700">No matching disputes found</p>
                    <p className="text-xs text-slate-400 mt-0.5">Try relaxing your search query or filters</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredDisputes.map((dispute) => {
                return (
                  <tr 
                    key={dispute.id} 
                    className="hover:bg-slate-50/70 transition-colors group cursor-pointer"
                    onClick={() => onViewDispute(dispute)}
                  >
                    
                    {/* Txn ID & Date */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-paper-700 bg-paper-50 px-2 py-0.5 rounded border border-paper-200 text-xs">
                          {dispute.transactionId}
                        </span>
                        {dispute.priority && (
                          <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${getPriorityBadgeStyle(dispute.priority)}`}>
                            {dispute.priority}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        {formatDate(dispute.date)}
                      </div>
                    </td>

                    {/* Customer / Merchant */}
                    <td className="py-3.5 px-4 font-medium text-slate-800">
                      <div>{dispute.customerName || 'Anonymous Merchant'}</div>
                      <div className="text-xs text-slate-400 font-normal mt-0.5 flex items-center gap-1">
                        <CreditCard className="w-3 h-3" />
                        <span>{dispute.paymentMethod || 'Payment Gateway'}</span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold border ${getCategoryBadgeStyle(dispute.category)}`}>
                        {dispute.category}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">
                      {formatCurrency(dispute.amount, dispute.currency)}
                    </td>

                    {/* Description */}
                    <td className="py-3.5 px-4 max-w-xs text-slate-600">
                      <p className="line-clamp-2 text-xs" title={dispute.description}>
                        {dispute.description}
                      </p>
                    </td>

                    {/* Inline Status Transition */}
                    <td 
                      className="py-3.5 px-4 whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()} // Prevent row click when changing dropdown
                    >
                      <select
                        value={dispute.status}
                        onChange={(e) => onStatusChange(dispute.id, e.target.value)}
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg border focus:outline-none focus:ring-2 focus:ring-paper-500 cursor-pointer shadow-xs ${getStatusBadgeStyle(dispute.status)}`}
                      >
                        {DISPUTE_STATUSES.map(st => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </td>

                    {/* Action Button */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewDispute(dispute);
                        }}
                        className="p-1.5 text-slate-400 hover:text-paper-600 hover:bg-paper-50 rounded-lg transition-colors inline-flex items-center gap-1 text-xs font-medium"
                      >
                        <Eye className="w-4 h-4" />
                        <span className="hidden lg:inline">Inspect</span>
                      </button>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
