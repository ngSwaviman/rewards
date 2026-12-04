export function currency(amount) {
  const value = Number(amount || 0);
  return `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

export function shortDate(value, options = {}) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...options,
  });
}

export function dateTime(value) {
  return shortDate(value, { hour: '2-digit', minute: '2-digit' });
}

export function toInputDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export function statusLabel(status) {
  return (
    {
      pending: 'Pending verification',
      approved: 'Approved',
      rejected: 'Rejected',
      allocated: 'Allocated',
      revealed: 'Revealed',
      claimed: 'Claimed',
      cancelled: 'Cancelled',
    }[status] || status
  );
}
