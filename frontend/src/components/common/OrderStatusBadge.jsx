import React from 'react';

const STATUS_STYLES = {
  Processing:  'bg-yellow-100 text-yellow-800 border border-yellow-200',
  Confirmed:   'bg-blue-100 text-blue-800 border border-blue-200',
  Shipped:     'bg-indigo-100 text-indigo-800 border border-indigo-200',
  Delivered:   'bg-green-100 text-green-800 border border-green-200',
  Cancelled:   'bg-red-100 text-red-800 border border-red-200',
  Pending:     'bg-gray-100 text-gray-700 border border-gray-200',
  Paid:        'bg-green-100 text-green-800 border border-green-200',
  Failed:      'bg-red-100 text-red-800 border border-red-200',
  Refunded:    'bg-purple-100 text-purple-800 border border-purple-200',
};

const STATUS_ICONS = {
  Processing: '⏳',
  Confirmed:  '✅',
  Shipped:    '🚚',
  Delivered:  '📦',
  Cancelled:  '❌',
  Pending:    '🕐',
  Paid:       '💳',
  Failed:     '🚫',
  Refunded:   '↩️',
};

export default function OrderStatusBadge({ status, showIcon = true }) {
  const style = STATUS_STYLES[status] || 'bg-gray-100 text-gray-700 border border-gray-200';
  const icon  = STATUS_ICONS[status] || '•';

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${style}`}>
      {showIcon && <span>{icon}</span>}
      {status}
    </span>
  );
}
