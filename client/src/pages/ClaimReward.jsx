import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import RewardLookup from '../components/RewardLookup.jsx';
import { Alert } from '../components/ui.jsx';
import { currency } from '../lib/format.js';
import { findSubmission, markClaimSent, setUpiId, WHATSAPP_NUMBER } from '../lib/store.js';
import { claimMessage, whatsappUrl } from '../lib/whatsapp.js';

export default function ClaimReward() {
  const { id } = useParams();
  const [submission, setSubmission] = useState(() => findSubmission(id));
  const [consent, setConsent] = useState(false);
  const [upiId, setUpiValue] = useState(() => submission?.upiId || '');
  const [note, setNote] = useState({ type: '', text: '' });

  if (!submission) {
    return (
      <div className="page">
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow eyebrow-light">Reward claim</span>
            <h1>Claim your reward</h1>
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
    return (
      <div className="page">
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow eyebrow-light">Reward claim</span>
            <h1>Reveal your reward first</h1>
            <p>Your claim button appears once your scratch card or wheel has been revealed.</p>
          </div>
        </section>
        <div className="container narrow">
          <div className="card center">
            <Link to={`/reward/${submission.id}`} className="btn btn-gold btn-lg">
              Go to my reward
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const message = claimMessage(submission);
  const claimed = Boolean(submission.claimSentAt);

  const handleSaveUpi = () => {
    setNote({ type: '', text: '' });
    try {
      const updated = setUpiId(submission.id, upiId);
      setSubmission(updated);
      setUpiValue(updated.upiId || '');
      setNote({
        type: 'success',
        text: updated.upiId ? 'UPI ID saved to this claim.' : 'UPI ID cleared from this claim.',
      });
    } catch (error) {
      setNote({ type: 'error', text: error.message });
    }
  };

  const handleClaimClick = () => {
    setSubmission(markClaimSent(submission.id));
  };

  return (
    <div className="page claim-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Reward claim</span>
          <h1>Claim {currency(submission.rewardAmount)} on WhatsApp</h1>
          <p>
            Your message is ready. Review it, tick the consent box and send it to our WhatsApp
            number.
          </p>
        </div>
      </section>

      <div className="container claim-layout">
        <div className="card claim-card">
          <div className="claim-head">
            <div>
              <small>Reward amount</small>
              <strong className="result-amount">{currency(submission.rewardAmount)}</strong>
            </div>
            <div className="claim-ref">
              <small>Claim reference</small>
              <strong>{submission.rewardReference}</strong>
            </div>
          </div>

          <div className="claim-message-wrap">
            <span className="claim-message-label">Your WhatsApp message</span>
            <div className="wa-bubble">
              <pre>{message}</pre>
              <span className="wa-time">M.B Optics &amp; Eye Care · 83388 12219</span>
            </div>
          </div>

          {claimed ? (
            <div className="claimed-note">
              <strong>Claim sent on WhatsApp</strong>
              <span>
                Our team has your message and will verify your photos in that chat. You can send it
                again below if the chat was not delivered.
              </span>
            </div>
          ) : null}

          {!claimed ? (
            <>
              <div className="upi-block">
                <label className="field">
                  <span>
                    UPI ID for your reward payment
                    <em className="field-lock">optional</em>
                  </span>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(event) => {
                      setUpiValue(event.target.value);
                      setNote({ type: '', text: '' });
                    }}
                    placeholder="yourname@bank"
                    autoComplete="off"
                    maxLength={80}
                  />
                  <small className="field-hint">
                    Add it now and it is included in your WhatsApp message so our team can send the
                    reward directly.
                  </small>
                </label>
                <div className="upi-actions">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={handleSaveUpi}
                    disabled={upiId.trim().toLowerCase() === (submission.upiId || '')}
                  >
                    {submission.upiId ? 'Update UPI ID' : 'Save UPI ID'}
                  </button>
                  {submission.upiId ? (
                    <span className="upi-saved">Saved: {submission.upiId}</span>
                  ) : null}
                </div>
                {note.text ? <Alert type={note.type}>{note.text}</Alert> : null}
              </div>

              <label className="checkbox-card consent-box">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                />
                <span>
                  <strong>I consent to share these details with M.B Optics on WhatsApp.</strong>
                  <small>
                    The message contains your name, mobile number, Order ID, platform and reward.
                    Nothing is sent until you press send inside WhatsApp.
                  </small>
                </span>
              </label>

              {consent ? (
                <a
                  href={whatsappUrl(message)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-wa btn-lg btn-block claim-button"
                  onClick={handleClaimClick}
                >
                  CLAIM YOUR REWARD ON WHATSAPP
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn-wa btn-lg btn-block claim-button is-disabled"
                  disabled
                >
                  CLAIM YOUR REWARD ON WHATSAPP
                </button>
              )}
            </>
          ) : (
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-wa btn-lg btn-block claim-button"
            >
              SEND THE MESSAGE AGAIN
            </a>
          )}

          <p className="fine center">
            WhatsApp number: 83388 12219 · Attach your review screenshot, 3 product photos and the
            received product photo in the chat. If the button does not open, message us and quote
            reference {submission.rewardReference}.
          </p>
        </div>

        <aside className="claim-aside">
          <div className="card">
            <h3>How your claim is processed</h3>
            <ol className="aside-steps">
              <li>Send the prefilled message on WhatsApp.</li>
              <li>Attach your photos in the same chat for verification.</li>
              <li>Our team matches the reference with your submission.</li>
              <li>Once verified, the reward is paid as agreed in the chat.</li>
            </ol>
          </div>

          <div className="card">
            <h3>Claim details</h3>
            <ul className="detail-list">
              <li>
                <span>Order ID</span>
                <strong>{submission.orderId}</strong>
              </li>
              <li>
                <span>Platform</span>
                <strong>{submission.platform}</strong>
              </li>
              <li>
                <span>Reference</span>
                <strong>{submission.rewardReference}</strong>
              </li>
              <li>
                <span>Sent to</span>
                <strong>+{WHATSAPP_NUMBER}</strong>
              </li>
            </ul>
            <Link to={`/result/${submission.id}`} className="btn btn-ghost btn-block">
              Back to reward summary
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
