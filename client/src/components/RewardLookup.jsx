import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { lookupSubmission } from '../lib/store.js';
import { Alert } from './ui.jsx';

export default function RewardLookup({ compact = false, onSuccess }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ orderId: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    const found = lookupSubmission(form.orderId, form.phone);
    setLoading(false);
    if (!found) {
      setError(
        'No reward found on this device for that Order ID and mobile number. If you submitted from another phone, message us on WhatsApp with your Order ID.',
      );
      return;
    }
    if (onSuccess) onSuccess(found);
    else navigate(found.revealedAt ? `/result/${found.id}` : `/reward/${found.id}`);
  };

  return (
    <div className={compact ? 'lookup lookup-compact' : 'lookup'}>
      <h3>Find your reward</h3>
      <p className="muted">
        Enter the Order ID and the mobile number you used when submitting to reopen your reward on
        this device.
      </p>
      <form onSubmit={handleSubmit} className="lookup-form">
        <label className="field">
          <span>Order ID</span>
          <input
            type="text"
            value={form.orderId}
            onChange={(event) => setForm({ ...form, orderId: event.target.value })}
            placeholder="e.g. 402-1234567-1234567"
            required
            autoComplete="off"
          />
        </label>
        <label className="field">
          <span>Mobile number</span>
          <input
            type="tel"
            inputMode="numeric"
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
            placeholder="10-digit mobile number"
            required
            autoComplete="tel"
          />
        </label>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Looking up…' : 'Open my reward'}
        </button>
      </form>
      {error ? <Alert type="error">{error}</Alert> : null}
    </div>
  );
}
