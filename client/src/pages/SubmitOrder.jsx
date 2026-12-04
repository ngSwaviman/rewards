import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Alert } from '../components/ui.jsx';
import { CAMPAIGN, isCampaignOpen, rewardRange } from '../lib/campaign.js';
import { currency } from '../lib/format.js';
import { createSubmission } from '../lib/store.js';
import { contactUrl } from '../lib/whatsapp.js';

const PLATFORMS = ['Amazon', 'Flipkart', 'Meesho', 'Myntra', 'Other'];

const initialForm = {
  fullName: '',
  phone: '',
  orderId: '',
  platform: '',
  reviewConfirmed: false,
  consent: false,
};

export default function SubmitOrder() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const closed = !isCampaignOpen();

  const updateField = (key) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: '' }));
  };

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 3) next.fullName = 'Enter your full name';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, ''))) {
      next.phone = 'Enter a valid 10-digit Indian mobile number';
    }
    if (form.orderId.trim().length < 4) {
      next.orderId = 'Enter the Order ID from your confirmation';
    } else if (!/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(form.orderId.trim())) {
      next.orderId = 'Order ID contains invalid characters';
    }
    if (!form.platform) next.platform = 'Select where you placed the order';
    if (!form.reviewConfirmed) next.reviewConfirmed = 'Please confirm that you posted a review';
    if (!form.consent) next.consent = 'Please accept the rewards terms to participate';
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setServerError('');
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      const first = document.querySelector('.field-error');
      first?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    try {
      const submission = createSubmission({
        fullName: form.fullName,
        phone: form.phone,
        orderId: form.orderId,
        platform: form.platform,
      });
      navigate(`/submission-success/${submission.id}`);
    } catch (error) {
      setServerError(error.message);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <span className="eyebrow eyebrow-light">Submit an order</span>
            <h1>Claim your customer reward</h1>
            <p>
              One verified order, one guaranteed reward. It takes about two minutes — no passwords
              or OTPs required.
            </p>
          </div>
          <div className="page-hero-badges">
            <span>🔒 Details go straight to our WhatsApp</span>
            <span>✔ Manual verification</span>
            <span>🎁 Reward {currency(rewardRange.min)} – {currency(rewardRange.max)}</span>
          </div>
        </div>
      </section>

      <div className="container submit-layout">
        <form className="card form-card" onSubmit={handleSubmit} noValidate>
          {serverError ? <Alert type="error">{serverError}</Alert> : null}
          {closed ? (
            <Alert type="warning">
              The rewards campaign is not accepting submissions right now. Please message us on
              WhatsApp to check the current dates.
            </Alert>
          ) : null}

          <section className="form-section">
            <div className="form-section-head">
              <span className="form-step">1</span>
              <div>
                <h2>Your details</h2>
                <p>We use these only to contact you about this reward.</p>
              </div>
            </div>
            <div className="grid-2">
              <label className={`field ${errors.fullName ? 'has-error' : ''}`}>
                <span>Customer full name *</span>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={updateField('fullName')}
                  placeholder="As per your order"
                  autoComplete="name"
                  maxLength={80}
                />
                {errors.fullName ? <small className="field-error">{errors.fullName}</small> : null}
              </label>

              <label className={`field ${errors.phone ? 'has-error' : ''}`}>
                <span>Mobile number *</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={form.phone}
                  onChange={updateField('phone')}
                  placeholder="10-digit mobile number"
                  autoComplete="tel"
                  maxLength={14}
                />
                {errors.phone ? <small className="field-error">{errors.phone}</small> : null}
              </label>
            </div>
          </section>

          <section className="form-section">
            <div className="form-section-head">
              <span className="form-step">2</span>
              <div>
                <h2>Order details</h2>
                <p>Find your Order ID in the marketplace confirmation email or app.</p>
              </div>
            </div>
            <div className="grid-2">
              <label className={`field ${errors.orderId ? 'has-error' : ''}`}>
                <span>Order ID *</span>
                <input
                  type="text"
                  value={form.orderId}
                  onChange={updateField('orderId')}
                  placeholder="e.g. 402-1234567-1234567"
                  autoComplete="off"
                  maxLength={64}
                />
                {errors.orderId ? <small className="field-error">{errors.orderId}</small> : null}
              </label>

              <label className={`field ${errors.platform ? 'has-error' : ''}`}>
                <span>E-commerce platform *</span>
                <select value={form.platform} onChange={updateField('platform')}>
                  <option value="">Select platform</option>
                  {PLATFORMS.map((platform) => (
                    <option key={platform} value={platform}>
                      {platform}
                    </option>
                  ))}
                </select>
                {errors.platform ? <small className="field-error">{errors.platform}</small> : null}
              </label>
            </div>
          </section>

          <section className="form-section">
            <div className="form-section-head">
              <span className="form-step">3</span>
              <div>
                <h2>Review &amp; evidence</h2>
                <p>Photos are shared in the same WhatsApp chat — nothing is uploaded here.</p>
              </div>
            </div>

            <div className="terms-summary">
              <p>
                After unlocking your reward you will send one WhatsApp message. Attach these photos
                to that chat: your published review screenshot, three clear product photos and one
                photo of the product you received.
              </p>
              <a href={contactUrl()} target="_blank" rel="noreferrer">
                Message us on WhatsApp first if you have a question →
              </a>
            </div>

            <label className={`checkbox-card ${errors.reviewConfirmed ? 'has-error' : ''}`}>
              <input
                type="checkbox"
                checked={form.reviewConfirmed}
                onChange={updateField('reviewConfirmed')}
              />
              <span>
                <strong>I confirm I posted an honest product review.</strong>
                <small>
                  Any rating is welcome — 1 star to 5 stars. We never ask you to change or remove a
                  review.
                </small>
                {errors.reviewConfirmed ? (
                  <small className="field-error">{errors.reviewConfirmed}</small>
                ) : null}
              </span>
            </label>
          </section>

          <section className="form-section">
            <div className="form-section-head">
              <span className="form-step">4</span>
              <div>
                <h2>Consent &amp; submit</h2>
                <p>Please review the programme rules before submitting.</p>
              </div>
            </div>

            <div className="terms-summary">
              <p>
                Rewards are offered for verified participation in the loyalty programme, not for a
                particular rating. Your amount is drawn once for this Order ID between{' '}
                {currency(rewardRange.min)} and {currency(rewardRange.max)}, and each Order ID is
                eligible for exactly one reward.
              </p>
              <Link to="/terms" target="_blank">
                Read the full rewards terms &amp; conditions →
              </Link>
            </div>

            <label className={`checkbox-card ${errors.consent ? 'has-error' : ''}`}>
              <input type="checkbox" checked={form.consent} onChange={updateField('consent')} />
              <span>
                <strong>I accept the rewards terms &amp; conditions and privacy policy.</strong>
                <small>
                  I confirm the order and evidence belong to me and that I have not submitted this
                  Order ID before.
                </small>
                {errors.consent ? <small className="field-error">{errors.consent}</small> : null}
              </span>
            </label>

            <button
              type="submit"
              className="btn btn-primary btn-lg btn-block"
              disabled={submitting || closed}
            >
              {submitting ? 'Preparing your reward…' : 'Submit & unlock my reward'}
            </button>
            <p className="fine center">
              We never ask for marketplace passwords, OTPs or login credentials.
            </p>
          </section>
        </form>

        <aside className="submit-aside">
          <div className="card aside-card">
            <h3>What happens next</h3>
            <ol className="aside-steps">
              <li>Your details are checked for a duplicate Order ID on this device.</li>
              <li>One reward is drawn for your order and locked to it.</li>
              <li>Scratch the card or spin the wheel to reveal it.</li>
              <li>Send the prefilled WhatsApp message with your photos.</li>
            </ol>
            <div className="aside-divider" />
            <h3>Need help?</h3>
            <p className="muted small">
              Message us on WhatsApp and we will walk you through the submission.
            </p>
            <a
              href={contactUrl()}
              target="_blank"
              rel="noreferrer"
              className="btn btn-wa btn-block"
            >
              WhatsApp 83388 12219
            </a>
            <Link to="/submission-success" className="btn btn-ghost btn-block">
              Already submitted? Find my reward
            </Link>
          </div>

          <div className="card aside-card aside-note">
            <h3>Your privacy</h3>
            <ul className="check-list small">
              <li>Your details stay on your phone until you send them on WhatsApp</li>
              <li>Any UPI ID you add is used only for payout</li>
              <li>Phone numbers are never displayed publicly</li>
              <li>No marketplace login details are collected</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
