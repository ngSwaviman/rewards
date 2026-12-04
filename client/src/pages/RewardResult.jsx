import { Link, Navigate, useParams } from 'react-router-dom';
import Confetti from '../components/Confetti.jsx';
import RewardLookup from '../components/RewardLookup.jsx';
import { currency, dateTime } from '../lib/format.js';
import { findSubmission } from '../lib/store.js';
import { CAMPAIGN } from '../lib/campaign.js';

export default function RewardResult() {
  const { id } = useParams();
  const submission = findSubmission(id);

  if (!submission) {
    return (
      <div className="page">
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow eyebrow-light">Reward summary</span>
            <h1>Find your reward</h1>
          </div>
        </section>
        <div className="container narrow">
          <div className="card">
            <RewardLookup />
          </div>
        </div>
      </div>
    );
  }

  if (!submission.revealedAt) {
    return <Navigate to={`/reward/${submission.id}`} replace />;
  }

  return (
    <div className="page result-page">
      <Confetti active pieces={90} />
      <section className="result-hero">
        <div className="container narrow">
          <span className="eyebrow eyebrow-light">Reward summary</span>
          <h1>Congratulations, {submission.fullName.split(' ')[0]}!</h1>
          <p>Your reward has been unlocked. Claim it on WhatsApp with the reference below.</p>
        </div>
      </section>

      <div className="container narrow result-body">
        <div className="card result-card">
          <div className="result-card-top">
            <div>
              <small>Unlocked reward</small>
              <strong className="result-amount">{currency(submission.rewardAmount)}</strong>
            </div>
            <span className="badge badge-revealed">Revealed</span>
          </div>

          <div className="result-ref">
            <span>Reward claim reference</span>
            <strong>{submission.rewardReference}</strong>
          </div>

          <div className="result-grid">
            <div>
              <small>Customer</small>
              <strong>{submission.fullName}</strong>
            </div>
            <div>
              <small>Mobile</small>
              <strong>
                {submission.phone.slice(0, 2)}••••{submission.phone.slice(-3)}
              </strong>
            </div>
            <div>
              <small>Order ID</small>
              <strong>{submission.orderId}</strong>
            </div>
            <div>
              <small>Platform</small>
              <strong>{submission.platform}</strong>
            </div>
            <div>
              <small>Revealed on</small>
              <strong>{dateTime(submission.revealedAt)}</strong>
            </div>
            <div>
              <small>Claim status</small>
              <strong>{submission.claimSentAt ? 'Sent on WhatsApp' : 'Not sent yet'}</strong>
            </div>
          </div>

          {submission.claimSentAt ? (
            <div className="claimed-note">
              <strong>Claim sent</strong>
              <span>
                You sent this claim on WhatsApp on {dateTime(submission.claimSentAt)}. Our team
                replies in the same chat.
              </span>
            </div>
          ) : null}

          <div className="result-actions">
            <Link to={`/claim/${submission.id}`} className="btn btn-wa btn-lg">
              CLAIM YOUR REWARD ON WHATSAPP
            </Link>
            <Link to="/terms" className="btn btn-outline">
              Reward rules
            </Link>
          </div>
        </div>

        <div className="card timeline-card">
          <h2>Your reward journey</h2>
          <ol className="timeline">
            <li className="done">
              <span className="timeline-dot" />
              <div>
                <strong>Order submitted</strong>
                <small>{dateTime(submission.createdAt)}</small>
              </div>
            </li>
            <li className="done">
              <span className="timeline-dot" />
              <div>
                <strong>Reward revealed</strong>
                <small>{dateTime(submission.revealedAt)}</small>
              </div>
            </li>
            <li className={submission.claimSentAt ? 'done' : ''}>
              <span className="timeline-dot" />
              <div>
                <strong>WhatsApp claim</strong>
                <small>
                  {submission.claimSentAt
                    ? dateTime(submission.claimSentAt)
                    : 'Waiting for you to send the claim message'}
                </small>
              </div>
            </li>
            <li>
              <span className="timeline-dot" />
              <div>
                <strong>Verification &amp; payout</strong>
                <small>Our team verifies your photos and pays in the same chat</small>
              </div>
            </li>
          </ol>
        </div>

        <p className="fine center">
          {CAMPAIGN.campaignName} · Keep your reference safe. Your details stay on this device until
          you send them on WhatsApp.
        </p>
      </div>
    </div>
  );
}
