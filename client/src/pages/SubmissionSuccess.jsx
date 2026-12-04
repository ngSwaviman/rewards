import { Link, useParams } from 'react-router-dom';
import RewardLookup from '../components/RewardLookup.jsx';
import { shortDate } from '../lib/format.js';
import { findSubmission } from '../lib/store.js';
import { contactUrl } from '../lib/whatsapp.js';

export default function SubmissionSuccess() {
  const { id } = useParams();
  const submission = id ? findSubmission(id) : null;

  if (!submission) {
    return (
      <div className="page">
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow eyebrow-light">Reward status</span>
            <h1>Find your reward</h1>
            <p>Reopen the reward linked to your order.</p>
          </div>
        </section>
        <div className="container narrow">
          <div className="card">
            <RewardLookup />
          </div>
          <p className="center muted">
            Not submitted yet? <Link to="/submit">Start a submission</Link>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <section className="success-hero">
        <div className="container narrow">
          <div className="success-card card">
            <span className="success-check" aria-hidden="true">
              ✓
            </span>
            <h1>Submission ready!</h1>
            <p className="success-sub">
              Thank you, {submission.fullName.split(' ')[0]}. Your reward is locked to this Order
              ID on this device.
            </p>

            <div className="success-order">
              <div>
                <small>Order ID</small>
                <strong>{submission.orderId}</strong>
              </div>
              <div>
                <small>Platform</small>
                <strong>{submission.platform}</strong>
              </div>
              <div>
                <small>Submitted</small>
                <strong>{shortDate(submission.createdAt)}</strong>
              </div>
              <div>
                <small>Reference</small>
                <strong className="text-blue">{submission.rewardReference}</strong>
              </div>
            </div>

            <Link
              to={submission.revealedAt ? `/result/${submission.id}` : `/reward/${submission.id}`}
              className="btn btn-gold btn-lg btn-block"
            >
              {submission.revealedAt ? 'View my reward' : 'Unlock my reward'}
            </Link>

            <p className="fine">
              Nothing has been sent yet. Your details leave this device only when you press send in
              WhatsApp on the claim step.
            </p>
          </div>

          <div className="card next-steps">
            <h2>What happens now</h2>
            <ol className="timeline">
              <li className="done">
                <span className="timeline-dot" />
                <div>
                  <strong>Reward drawn</strong>
                  <small>One amount is locked to your Order ID — refreshing cannot change it.</small>
                </div>
              </li>
              <li>
                <span className="timeline-dot" />
                <div>
                  <strong>Reveal on the card or wheel</strong>
                  <small>Scratch the gold foil or spin the wheel to see your amount.</small>
                </div>
              </li>
              <li>
                <span className="timeline-dot" />
                <div>
                  <strong>Send on WhatsApp</strong>
                  <small>
                    The prefilled message carries your name, mobile, Order ID and reward. Attach
                    your photos in the chat.
                  </small>
                </div>
              </li>
            </ol>
            <div className="next-steps-actions">
              <a href={contactUrl()} target="_blank" rel="noreferrer" className="btn btn-wa">
                Questions? WhatsApp us
              </a>
              <Link to="/terms" className="btn btn-outline">
                Read the rules
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
