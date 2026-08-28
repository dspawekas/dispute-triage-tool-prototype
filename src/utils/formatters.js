export const formatCurrency = (amount, currency = 'IDR') => {
  if (currency === 'IDR') {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency || 'USD',
  }).format(amount);
};

export const formatDate = (dateString) => {
  if (!dateString) return '-';
  try {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-GB', options);
  } catch {
    return dateString;
  }
};

export const getCategoryBadgeStyle = (category) => {
  switch (category) {
    case 'Failed Payment':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    case 'Duplicate Charge':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Refund Not Received':
      return 'bg-orange-50 text-orange-700 border-orange-200';
    case 'Incorrect Amount':
      return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'Card Declined Incorrectly':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'Other':
    default:
      return 'bg-slate-50 text-slate-700 border-slate-200';
  }
};

export const getStatusBadgeStyle = (status) => {
  switch (status) {
    case 'Open':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'Investigating':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'Resolved':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    default:
      return 'bg-slate-100 text-slate-800 border-slate-200';
  }
};

export const getPriorityBadgeStyle = (priority) => {
  switch (priority) {
    case 'Critical':
      return 'bg-rose-600 text-white';
    case 'High':
      return 'bg-orange-500 text-white';
    case 'Medium':
      return 'bg-amber-500 text-white';
    case 'Low':
    default:
      return 'bg-slate-400 text-white';
  }
};
