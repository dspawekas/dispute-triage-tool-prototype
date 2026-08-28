import React, { useMemo } from 'react';
import { 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  Wallet, 
  TrendingUp, 
  Sparkles, 
  Layers 
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export default function KPICards({ disputes }) {
  const stats = useMemo(() => {
    const total = disputes.length;
    const open = disputes.filter(d => d.status === 'Open').length;
    const investigating = disputes.filter(d => d.status === 'Investigating').length;
    const resolved = disputes.filter(d => d.status === 'Resolved').length;
    
    const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;
    
    // Total value at risk (open + investigating)
    const atRiskAmount = disputes
      .filter(d => d.status !== 'Resolved')
      .reduce((sum, d) => sum + (Number(d.amount) || 0), 0);

    const totalAmount = disputes.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);

    // Calculate category distribution for automated Ops insight
    const categoryCounts = {};
    const categoryAmounts = {};
    disputes.forEach(d => {
      categoryCounts[d.category] = (categoryCounts[d.category] || 0) + 1;
      categoryAmounts[d.category] = (categoryAmounts[d.category] || 0) + (Number(d.amount) || 0);
    });

    let topCategory = 'None';
    let topCategoryCount = 0;
    Object.entries(categoryCounts).forEach(([cat, count]) => {
      if (count > topCategoryCount) {
        topCategoryCount = count;
        topCategory = cat;
      }
    });

    const topCategoryPercent = total > 0 ? Math.round((topCategoryCount / total) * 100) : 0;
    const topCategoryAmount = categoryAmounts[topCategory] || 0;

    let rootCauseRecommendation = 'Maintain continuous monitoring across all payment channels.';
    if (topCategory === 'Failed Payment') {
      rootCauseRecommendation = 'High volume indicates potential webhook callback drops or bank switch timeout during peak/maintenance hours. Audit bank aggregator webhook SLA.';
    } else if (topCategory === 'Duplicate Charge') {
      rootCauseRecommendation = 'Recurring twin debits suggest checkout double-click idempotency issues or gateway retry lag. Enable idempotent request headers on checkout APIs.';
    } else if (topCategory === 'Refund Not Received') {
      rootCauseRecommendation = 'Refund backlog detected. Investigate outbound disbursement partner queues and automated reconciliation status.';
    } else if (topCategory === 'Card Declined Incorrectly') {
      rootCauseRecommendation = 'Excessive 3DS false declines detected. Coordinate with acquiring bank to calibrate 3DS velocity risk filters.';
    } else if (topCategory === 'Incorrect Amount') {
      rootCauseRecommendation = 'Admin fee or split payment rounding error found. Verify fee deduction formula in settlement microservice.';
    }

    return {
      total,
      open,
      investigating,
      resolved,
      resolutionRate,
      atRiskAmount,
      totalAmount,
      topCategory,
      topCategoryCount,
      topCategoryPercent,
      topCategoryAmount,
      rootCauseRecommendation
    };
  }, [disputes]);

  return (
    <div className="space-y-4">
      {/* Automated Root Cause Insight Banner */}
      <div className="bg-gradient-to-r from-amber-500/10 via-paper-500/10 to-indigo-500/10 border border-amber-200/80 rounded-2xl p-4 sm:p-5 text-slate-800 shadow-sm relative overflow-hidden">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Ops Root-Cause Intelligence
              </h2>
              <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-amber-300">
                Pattern Detected
              </span>
            </div>
            <p className="text-sm text-slate-700 mt-1">
              <strong className="text-slate-900 font-semibold">{stats.topCategory}</strong> represents{' '}
              <strong className="text-amber-700 font-bold">{stats.topCategoryPercent}%</strong> of all disputes (
              {stats.topCategoryCount} cases totaling{' '}
              <span className="font-semibold text-slate-900">{formatCurrency(stats.topCategoryAmount)}</span>).
            </p>
            <p className="text-xs text-slate-600 mt-1.5 flex items-center gap-1.5">
              <span className="font-semibold text-paper-700">💡 Ops Action Item:</span>
              <span>{stats.rootCauseRecommendation}</span>
            </p>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        
        {/* Total Disputes */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
            <span>Total Disputes</span>
            <Layers className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats.total}</div>
          <div className="text-xs text-slate-500 mt-1">
            Total volume: <span className="font-medium text-slate-700">{formatCurrency(stats.totalAmount)}</span>
          </div>
        </div>

        {/* Open (Urgent) */}
        <div className="bg-white rounded-xl p-4 border border-rose-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-rose-500"></div>
          <div className="flex items-center justify-between text-rose-600 text-xs font-medium mb-2">
            <span>Open (Pending)</span>
            <AlertCircle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-rose-700">{stats.open}</div>
          <div className="text-xs text-rose-600 mt-1 font-medium">
            Requires immediate triage
          </div>
        </div>

        {/* Investigating */}
        <div className="bg-white rounded-xl p-4 border border-amber-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-amber-500"></div>
          <div className="flex items-center justify-between text-amber-600 text-xs font-medium mb-2">
            <span>In Investigation</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-amber-700">{stats.investigating}</div>
          <div className="text-xs text-amber-600 mt-1 font-medium">
            Partner / Gateway follow-up
          </div>
        </div>

        {/* Resolved */}
        <div className="bg-white rounded-xl p-4 border border-emerald-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-emerald-500"></div>
          <div className="flex items-center justify-between text-emerald-600 text-xs font-medium mb-2">
            <span>Resolved</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-emerald-700">{stats.resolved}</div>
          <div className="text-xs text-emerald-600 mt-1 font-medium">
            {stats.resolutionRate}% resolution rate
          </div>
        </div>

        {/* Financial Value At Risk */}
        <div className="col-span-2 lg:col-span-1 bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
            <span>Value At Risk</span>
            <Wallet className="w-4 h-4 text-paper-500" />
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 truncate" title={formatCurrency(stats.atRiskAmount)}>
            {formatCurrency(stats.atRiskAmount)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Active unsettled disputes
          </div>
        </div>

      </div>
    </div>
  );
}
