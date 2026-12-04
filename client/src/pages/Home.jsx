import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CAMPAIGN, rewardRange } from '../lib/campaign.js';
import { currency, shortDate } from '../lib/format.js';
import { contactUrl, whatsappUrl } from '../lib/whatsapp.js';

const STEPS = [
  {
    title: 'Submit your order',
    text: 'Share your name, mobile number, Order ID and the marketplace where you shopped. Add a UPI ID at claim time if you want the reward paid directly.',
    tag: '01',
  },
  {
    title: 'Unlock your reward',
    text: 'Scratch the gold card or spin the wheel. Your amount is drawn once for your Order ID and revealed by the animation.',
    tag: '02',
  },
  {
    title: 'Send it on WhatsApp',
    text: 'The claim button opens WhatsApp with your details and reward already written. Attach your review screenshot and product photos in the chat.',
    tag: '03',
  },
  {
    title: 'Get paid',
    text: 'Our team checks the photos in the same chat and sends your reward to the UPI ID you shared. No account, no app install.',
    tag: '04',
  },
];

const FAQS = [
  {
    q: 'Do I need to give a 5-star rating?',
    a: 'No. We accept honest reviews of any rating. Rewards are for verified participation — never for a positive review. We will never ask you to edit or delete a review.',
  },
  {
    q: 'Which marketplaces are supported?',
    a: 'Amazon, Flipkart, Meesho, Myntra and other marketplaces. Choose "Other" for any other platform and keep your order confirmation handy.',
  },
  {
    q: 'What do I need to send?',
    a: 'One screenshot of your published product review, three clear photos of the product and one photo of the product as you received it. Send them as attachments in the WhatsApp chat after you claim.',
  },
  {
    q: 'Where is my data stored?',
    a: 'There is no account and no server. Your details stay in this browser on your phone, and they leave it only when you press send in WhatsApp. Our team keeps the WhatsApp chat as the record.',
  },
  {
    q: 'Can I submit the same order twice?',
    a: 'No. Each verified Order ID is eligible for exactly one reward, and this page blocks a duplicate Order ID on the same device. Our team also checks the order in the WhatsApp chat.',
  },
  {
    q: 'Will you ever ask for my marketplace password or OTP?',
    a: 'Never. We do not need marketplace logins, passwords, OTPs or payment details. If anyone asks for them in our name, please report it on WhatsApp immediately.',
  },
  {
    q: 'How is my reward decided?',
    a: 'A random draw happens the moment you submit: 70% of orders get ₹1–₹15 and 30% get ₹16–₹31. The draw is saved against your Order ID, so the scratch card and wheel only reveal it and refreshing never gives another chance.',
  },
  {
    q: 'Is this related to Amazon or Flipkart?',
    a: 'No. This is an independent loyalty programme run by M.B Optics & Eye Care and is not sponsored, endorsed or administered by any marketplace.',
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-orb hero-orb-1" aria-hidden="true" />
        <div className="hero-orb hero-orb-2" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">
              M.B Optics &amp; Eye Care · Customer Rewards
            </span>
            <h1>
              Your purchase deserves a <span className="text-gold">little surprise.</span>
            </h1>
            <p className="hero-sub">
              Share your honest product review, verify your order and unlock a guaranteed reward
              between {currency(rewardRange.min)} and {currency(rewardRange.max)} — on a gold
              scratch card or our prize wheel.
            </p>
            <div className="hero-cta">
              <Link to="/submit" className="btn btn-gold btn-lg">
                Submit your order
              </Link>
              <a href="#how-it-works" className="btn btn-outline-light btn-lg">
                How it works
              </a>
            </div>
            <ul className="hero-points">
              <li>Verified orders only</li>
              <li>One reward per order</li>
              <li>Any honest rating welcome</li>
            </ul>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-card">
              <div className="hero-card-top">
                <span>M.B OPTICS</span>
                <span className="hero-card-chip">REWARD</span>
              </div>
              <div className="hero-card-mid">
                <small>SCRATCH TO REVEAL</small>
                <strong>₹ ?</strong>
                <span>
                  Guaranteed reward · {currency(rewardRange.min)} – {currency(rewardRange.max)}
                </span>
              </div>
              <div className="hero-card-foot">
                <span>Verified purchase</span>
                <span>•••• 2219</span>
              </div>
              <div className="hero-card-shine" />
            </div>
            <span className="floating-chip chip-1">Instant unlock</span>
            <span className="floating-chip chip-2">WhatsApp claim</span>
            <span className="floating-chip chip-3">No sign-up</span>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div className="trust-item">
            <span className="trust-icon">🔒</span>
            <div>
              <strong>Private by design</strong>
              <small>Details stay on your phone until you send them</small>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon">✔</span>
            <div>
              <strong>Verified purchases</strong>
              <small>Every claim is checked in the WhatsApp chat</small>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon">🎲</span>
            <div>
              <strong>One draw per order</strong>
              <small>The amount is locked before you scratch</small>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon">💬</span>
            <div>
              <strong>People, not bots</strong>
              <small>Claims handled on WhatsApp at 83388 12219</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section container" id="how-it-works">
        <div className="section-head">
          <div>
            <span className="eyebrow">Simple, four steps</span>
            <h2>From checkout to reward in minutes</h2>
          </div>
          <p className="section-lede">
            No marketplace logins, no OTPs, no passwords, no account. Just your order details and
            the photos you send us on WhatsApp.
          </p>
        </div>
        <div className="steps">
          {STEPS.map((step) => (
            <article className="step-card" key={step.tag}>
              <span className="step-num">{step.tag}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container fairness-grid">
          <div className="fairness-copy">
            <span className="eyebrow">Transparent by default</span>
            <h2>Every reward is drawn before you scratch</h2>
            <p>
              When you submit, one amount is randomly drawn for your Order ID and saved against it.
              The scratch card and wheel are only a reveal — the animation can never change your
              amount, and refreshing the page will never give you another chance.
            </p>
            <ul className="check-list">
              <li>
                Rewards are always between {currency(rewardRange.min)} and{' '}
                {currency(rewardRange.max)}.
              </li>
              <li>70% of orders receive ₹1–₹15 and 30% receive ₹16–₹31.</li>
              <li>One Order ID is eligible for exactly one reward.</li>
              <li>Full allocation rules are published in our terms.</li>
            </ul>
            <Link to="/terms" className="btn btn-outline">
              Read the reward rules
            </Link>
          </div>

          <div className="fairness-card">
            <div className="mini-scratch" aria-hidden="true">
              <span className="mini-scratch-label">YOUR REWARD</span>
              <span className="mini-scratch-value">₹ ?</span>
              <span className="mini-scratch-hint">Scratch · Spin · Claim</span>
            </div>
            <div className="fairness-badges">
              <span>Random draw</span>
              <span>Locked to your order</span>
              <span>One reveal only</span>
            </div>
            <p className="fairness-note">
              Honest feedback matters more than stars. Negative reviews are welcome and will never
              be removed on our request.
            </p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Shop where you already shop</span>
            <h2>Works with your favourite marketplaces</h2>
          </div>
        </div>
        <div className="platform-row">
          {['Amazon', 'Flipkart', 'Meesho', 'Myntra', 'Other'].map((platform) => (
            <span className="platform-pill" key={platform}>
              {platform}
            </span>
          ))}
        </div>
        <p className="platform-note">
          Marketplace names are used only to identify where your order was placed. This programme
          is independently run by M.B Optics &amp; Eye Care.
        </p>
      </section>

      <section className="section section-tinted">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow">Good to know</span>
            <h2>Questions customers ask us</h2>
            <p className="muted">
              Still unsure about something? Message us on WhatsApp at{' '}
              <a href={contactUrl()} target="_blank" rel="noreferrer">
                83388 12219
              </a>
              .
            </p>
            <div className="campaign-note">
              <strong>{CAMPAIGN.campaignName}</strong>
              <span>
                {shortDate(CAMPAIGN.startDate)} – {shortDate(CAMPAIGN.endDate)}
              </span>
            </div>
          </div>

          <div className="faq-list">
            {FAQS.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div className={`faq-item ${open ? 'is-open' : ''}`} key={faq.q}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(open ? -1 : index)}
                    aria-expanded={open}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {open ? '−' : '+'}
                    </span>
                  </button>
                  {open ? <p className="faq-answer">{faq.a}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <h2>Your reward is one review away</h2>
            <p>
              Submit your verified order now and unlock a guaranteed reward between{' '}
              {currency(rewardRange.min)} and {currency(rewardRange.max)}.
            </p>
          </div>
          <div className="cta-band-actions">
            <Link to="/submit" className="btn btn-gold btn-lg">
              Start my submission
            </Link>
            <a
              href={whatsappUrl(
                'Hi M.B Optics & Eye Care! I would like to know more about the customer rewards programme.',
              )}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light btn-lg"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
