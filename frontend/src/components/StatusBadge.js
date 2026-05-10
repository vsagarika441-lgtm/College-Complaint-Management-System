import React from 'react';

const statusConfig = {
  'pending': { label: '⏳ Pending', cls: 'badge-pending' },
  'in-progress': { label: '🔄 In Progress', cls: 'badge-in-progress' },
  'resolved': { label: '✅ Resolved', cls: 'badge-resolved' },
  'rejected': { label: '❌ Rejected', cls: 'badge-rejected' },
};

const priorityConfig = {
  'low': { label: '🟢 Low', cls: 'badge-low' },
  'medium': { label: '🟡 Medium', cls: 'badge-medium' },
  'high': { label: '🔴 High', cls: 'badge-high' },
};

export default function StatusBadge({ status, type = 'status' }) {
  const config = type === 'priority' ? priorityConfig[status] : statusConfig[status];
  if (!config) return <span className="badge">{status}</span>;
  return <span className={`badge ${config.cls}`}>{config.label}</span>;
}
