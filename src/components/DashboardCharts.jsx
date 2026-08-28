import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { formatCurrency } from '../utils/formatters';
import { DISPUTE_CATEGORIES } from '../data/sampleDisputes';
import { BarChart3, PieChart as PieIcon, DollarSign } from 'lucide-react';

const STATUS_COLORS = {
  Open: '#ef4444',
  Investigating: '#f59e0b',
  Resolved: '#10b981'
};

const CATEGORY_COLORS = [
  '#0284c7', // sky-600
  '#f59e0b', // amber-500
  '#ea580c', // orange-600
  '#8b5cf6', // violet-500
  '#06b6d4', // cyan-500
  '#64748b'  // slate-500
];

export default function DashboardCharts({ disputes, selectedCategory, onSelectCategory }) {
  const [metricMode, setMetricMode] = useState('count'); // 'count' or 'amount'

  // Prepare data for Category chart
  const categoryData = DISPUTE_CATEGORIES.map((category, index) => {
    const matching = disputes.filter(d => d.category === category);
    const count = matching.length;
    const totalAmount = matching.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
    const openCount = matching.filter(d => d.status === 'Open').length;
    const resolvedCount = matching.filter(d => d.status === 'Resolved').length;

    return {
      category,
      shortName: category.length > 15 ? category.slice(0, 13) + '...' : category,
      count,
      totalAmount,
      openCount,
      resolvedCount,
      color: CATEGORY_COLORS[index % CATEGORY_COLORS.length]
    };
  });

  // Prepare data for Status Pie chart
  const statusCounts = {
    Open: disputes.filter(d => d.status === 'Open').length,
    Investigating: disputes.filter(d => d.status === 'Investigating').length,
    Resolved: disputes.filter(d => d.status === 'Resolved').length
  };

  const statusData = [
    { name: 'Open', value: statusCounts.Open, color: STATUS_COLORS.Open },
    { name: 'Investigating', value: statusCounts.Investigating, color: STATUS_COLORS.Investigating },
    { name: 'Resolved', value: statusCounts.Resolved, color: STATUS_COLORS.Resolved }
  ].filter(item => item.value > 0);

  // Custom tooltip for category bar chart
  const CustomCategoryTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-3 rounded-lg shadow-xl text-xs space-y-1 border border-slate-700">
          <p className="font-semibold text-sm text-paper-300">{data.category}</p>
          <div className="flex justify-between gap-4 pt-1">
            <span className="text-slate-400">Total Disputes:</span>
            <span className="font-bold text-white">{data.count}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Total Value:</span>
            <span className="font-bold text-emerald-400">{formatCurrency(data.totalAmount)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Open Cases:</span>
            <span className="font-bold text-rose-400">{data.openCount}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Resolved:</span>
            <span className="font-bold text-emerald-400">{data.resolvedCount}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for status pie chart
  const CustomStatusTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const percent = disputes.length > 0 ? Math.round((data.value / disputes.length) * 100) : 0;
      return (
        <div className="bg-slate-900 text-white p-2.5 rounded-lg shadow-lg text-xs border border-slate-700">
          <p className="font-semibold" style={{ color: data.payload.color }}>{data.name}</p>
          <p className="text-slate-300 mt-0.5">
            <span className="font-bold text-white">{data.value}</span> disputes ({percent}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Category Breakdown (Main Chart - 2 Cols) */}
      <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-paper-600" />
                <h3 className="font-bold text-slate-800 text-base">Disputes by Category</h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Click any bar or category button to filter the table below
              </p>
            </div>

            {/* Toggle count vs amount view */}
            <div className="inline-flex bg-slate-100 p-1 rounded-lg self-start sm:self-auto border border-slate-200">
              <button
                onClick={() => setMetricMode('count')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
                  metricMode === 'count'
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Dispute Count
              </button>
              <button
                onClick={() => setMetricMode('amount')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all flex items-center gap-1 ${
                  metricMode === 'amount'
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <DollarSign className="w-3 h-3" />
                Financial Impact (IDR)
              </button>
            </div>
          </div>

          {/* Chart Container */}
          <div className="h-64 sm:h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                margin={{ top: 10, right: 10, left: 10, bottom: 25 }}
                onClick={(e) => {
                  if (e && e.activePayload && e.activePayload[0]) {
                    const cat = e.activePayload[0].payload.category;
                    onSelectCategory(selectedCategory === cat ? 'All' : cat);
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="category" 
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  tickFormatter={(val) => {
                    if (metricMode === 'amount') {
                      if (val >= 1000000000) return `${(val / 1000000000).toFixed(1)}B`;
                      if (val >= 1000000) return `${(val / 1000000).toFixed(0)}M`;
                      if (val >= 1000) return `${(val / 1000).toFixed(0)}K`;
                      return val;
                    }
                    return val;
                  }}
                />
                <Tooltip content={<CustomCategoryTooltip />} cursor={{ fill: 'rgba(241, 245, 249, 0.6)' }} />
                <Bar 
                  dataKey={metricMode === 'count' ? 'count' : 'totalAmount'} 
                  radius={[6, 6, 0, 0]}
                  maxBarSize={45}
                >
                  {categoryData.map((entry, index) => {
                    const isSelected = selectedCategory === entry.category;
                    const isAnySelected = selectedCategory !== 'All';
                    let fill = entry.color;
                    if (isAnySelected) {
                      fill = isSelected ? '#0284c7' : '#cbd5e1';
                    }
                    return <Cell key={`cell-${index}`} fill={fill} className="cursor-pointer hover:opacity-80 transition-opacity" />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Quick Tags */}
        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-100 text-xs">
          <span className="text-slate-400 font-medium mr-1">Quick Filter:</span>
          <button
            onClick={() => onSelectCategory('All')}
            className={`px-2 py-1 rounded-md text-xs font-medium transition-colors ${
              selectedCategory === 'All'
                ? 'bg-paper-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Categories ({disputes.length})
          </button>
          {categoryData.map(c => (
            <button
              key={c.category}
              onClick={() => onSelectCategory(selectedCategory === c.category ? 'All' : c.category)}
              className={`px-2 py-1 rounded-md text-xs font-medium transition-colors flex items-center gap-1 ${
                selectedCategory === c.category
                  ? 'bg-paper-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>{c.category}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                selectedCategory === c.category ? 'bg-paper-700 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {c.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Status Breakdown & Resolution Status (1 Col) */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <PieIcon className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-slate-800 text-base">Triage Status Mix</h3>
          </div>
          <p className="text-xs text-slate-500 mb-2">Live backlog vs resolved volume</p>

          {/* Pie Chart */}
          <div className="h-48 w-full flex items-center justify-center">
            {disputes.length === 0 ? (
              <p className="text-xs text-slate-400">No data to display</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-status-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomStatusTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Status Metrics List */}
        <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
          <div className="flex items-center justify-between p-2 rounded-lg bg-rose-50 border border-rose-100">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
              <span className="font-semibold text-rose-900">Open Disputes</span>
            </div>
            <div className="text-right">
              <span className="font-bold text-rose-700 text-sm">{statusCounts.Open}</span>
              <span className="text-rose-500 text-[11px] ml-1.5">
                ({disputes.length > 0 ? Math.round((statusCounts.Open / disputes.length) * 100) : 0}%)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between p-2 rounded-lg bg-amber-50 border border-amber-100">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span className="font-semibold text-amber-900">Investigating</span>
            </div>
            <div className="text-right">
              <span className="font-bold text-amber-700 text-sm">{statusCounts.Investigating}</span>
              <span className="text-amber-500 text-[11px] ml-1.5">
                ({disputes.length > 0 ? Math.round((statusCounts.Investigating / disputes.length) * 100) : 0}%)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-50 border border-emerald-100">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="font-semibold text-emerald-900">Resolved</span>
            </div>
            <div className="text-right">
              <span className="font-bold text-emerald-700 text-sm">{statusCounts.Resolved}</span>
              <span className="text-emerald-500 text-[11px] ml-1.5">
                ({disputes.length > 0 ? Math.round((statusCounts.Resolved / disputes.length) * 100) : 0}%)
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
