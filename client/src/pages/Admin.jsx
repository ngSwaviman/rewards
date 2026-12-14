import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Spinner } from '../components/ui.jsx';
import { currency, dateTime } from '../lib/format.js';
import { apiConfigured } from '../lib/api.js';
import { clearAdminCode, fetchClaims, getAdminCode, setAdminCode } from '../lib/admin.js';

function statusOf(claim) {
  if (claim.claimSentAt) return 'Claim sent';
  if (claim.revealedAt) return 'Revealed';
  return 'Not revealed';
}

export default function Admin() {
  const [code, setCode] = useState(() => getAdminCode());
  const [typed, setTyped] = useState('');
  const [data, setData] = useState(null);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (useCode, search = '') => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchClaims(useCode, search);
      setData(result);
      setCode(useCode);
      setAdminCode(useCode);
    } catch (problem) {
      if (problem.status === 401) {
        clearAdminCode();
        setCode('');
        setData(null);
      }
      setError(problem.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (code) load(code);
  }, [code, load]);

  const unlock = (event) => {
    event.preventDefault();
    if (!typed.trim()) {
      setError('Enter the admin code');
      return;
    }
    load(typed.trim());
    setTyped('');
  };

  const logout = () => {
    clearAdminCode();
    setCode('');
    setData(null);
    setError('');
  };

  if (!apiConfigured) {
    return (
      <div className="page">
        <section className="page-hero">
          <div className="container page-hero-inner">
            <div>
              <span className="eyebrow eyebrow-light">Staff only</span>
              <h1>Rewards admin</h1>
              <p>The admin panel cannot load claims yet.</p>
            </div>
          </div>
        </section>
        <div className="container narrow">
          <div className="card form-card">
            <h2>Server not connected</h2>
            <p className="muted">
              Claims are saved in the MBReward database. This page cannot read them until the small
              rewards server is online.
            </p>
            <p className="muted">
              Ask the rewards manager to start the server, then open this page again.
            </p>
            <Link to="/" className="btn btn-primary btn-block">
              Go back to the rewards home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!code) {
    return (
      <div className="page">
        <section className="page-hero">
          <div className="container page-hero-inner">
            <div>
              <span className="eyebrow eyebrow-light">Staff only</span>
              <h1>Rewards admin</h1>
              <p>Enter the admin code to see every saved claim.</p>
            </div>
          </div>
        </section>
        <div className="container narrow">
          <form className="card form-card" onSubmit={unlock}>
            <h2>Admin code</h2>
            {error ? <Alert type="error">{error}</Alert> : null}
            <label className="field">
              <span>Admin code</span>
              <input
                type="password"
                value={typed}
                onChange={(event) => setTyped(event.target.value)}
                placeholder="Enter the admin code"
                autoComplete="off"
              />
            </label>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Checking…' : 'Open admin panel'}
            </button>
          </form>
          <p className="center muted small">
            Not staff? <Link to="/">Go back to the rewards home</Link>.
          </p>
        </div>
      </div>
    );
  }

  const summary = data?.summary || { total: 0, rewardTotal: 0, revealed: 0, claimed: 0 };
  const claims = data?.claims || [];

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <span className="eyebrow eyebrow-light">Staff only</span>
            <h1>Rewards admin</h1>
            <p>All claims saved in the MBReward database.</p>
          </div>
          <div className="page-hero-badges">
            <span>🔒 Code checked by the server</span>
          </div>
        </div>
      </section>

      <div className="container">
        {error ? <Alert type="error">{error}</Alert> : null}

        <div className="admin-stats">
          <div className="card admin-stat">
            <span>Total claims</span>
            <strong>{summary.total}</strong>
          </div>
          <div className="card admin-stat">
            <span>Reward value</span>
            <strong>{currency(summary.rewardTotal)}</strong>
          </div>
          <div className="card admin-stat">
            <span>Revealed</span>
            <strong>{summary.revealed}</strong>
          </div>
          <div className="card admin-stat">
            <span>Claim sent</span>
            <strong>{summary.claimed}</strong>
          </div>
        </div>

        <div className="card">
          <div className="admin-toolbar">
            <form
              className="admin-search"
              onSubmit={(event) => {
                event.preventDefault();
                load(code, query);
              }}
            >
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, order ID, mobile, reference or UPI"
                aria-label="Search claims"
              />
              <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>
                Search
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setQuery('');
                  load(code, '');
                }}
                disabled={loading}
              >
                Reset
              </button>
            </form>
            <button type="button" className="btn btn-ghost btn-sm" onClick={logout}>
              Lock panel
            </button>
          </div>

          {loading ? <Spinner label="Loading claims…" /> : null}

          {!loading && !claims.length ? (
            <p className="muted center">No claims saved yet.</p>
          ) : null}

          {!loading && claims.length ? (
            <div className="table-wrap">
              <table className="data-table compact">
                <thead>
                  <tr>
                    <th>Submitted</th>
                    <th>Customer</th>
                    <th>Mobile</th>
                    <th>Order ID</th>
                    <th>Platform</th>
                    <th>Reward</th>
                    <th>Reference</th>
                    <th>Reveal</th>
                    <th>UPI ID</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {claims.map((claim) => (
                    <tr key={claim.clientId}>
                      <td>{dateTime(claim.createdAt)}</td>
                      <td>{claim.fullName}</td>
                      <td>{claim.phone}</td>
                      <td>{claim.orderId}</td>
                      <td>{claim.platform}</td>
                      <td>
                        <strong>{currency(claim.rewardAmount)}</strong>
                      </td>
                      <td>{claim.rewardReference}</td>
                      <td>
                        {claim.revealedAt ? claim.mode || 'yes' : '—'}
                        {claim.revealedAt ? (
                          <span className="cell-sub">{dateTime(claim.revealedAt)}</span>
                        ) : null}
                      </td>
                      <td>{claim.upiId || '—'}</td>
                      <td>
                        {statusOf(claim)}
                        {claim.claimSentAt ? (
                          <span className="cell-sub">{dateTime(claim.claimSentAt)}</span>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          <p className="fine">
            Showing {claims.length} of {summary.total} claims. Newest change first.
          </p>
        </div>
      </div>
    </div>
  );
}
