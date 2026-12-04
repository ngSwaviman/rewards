import { Link } from 'react-router-dom';
import { CAMPAIGN, rewardRange } from '../lib/campaign.js';
import { shortDate } from '../lib/format.js';
import { contactUrl } from '../lib/whatsapp.js';

export default function Terms() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Legal</span>
          <h1>Rewards terms &amp; conditions</h1>
          <p>
            Please read these rules before submitting an order. Participation means you accept
            them.
          </p>
        </div>
      </section>

      <section className="container legal-layout">
        <div className="card legal-card">
          <div className="legal-meta">
            <div>
              <small>Campaign</small>
              <strong>{CAMPAIGN.campaignName}</strong>
            </div>
            <div>
              <small>Campaign window</small>
              <strong>
                {shortDate(CAMPAIGN.startDate)} – {shortDate(CAMPAIGN.endDate)}
              </strong>
            </div>
            <div>
              <small>Reward range</small>
              <strong>
                ₹{rewardRange.min} – ₹{rewardRange.max}
              </strong>
            </div>
          </div>

          <h2>Participation rules in short</h2>
          <ul className="legal-list">
            <li>One reward per verified Order ID. Duplicate submissions are rejected.</li>
            <li>
              Rewards are allocated for participation in the programme and are not compensation for
              a particular review, rating or endorsement.
            </li>
            <li>
              Reviews of any rating are accepted. We do not require, request or reward the removal
              of negative reviews.
            </li>
            <li>
              We never ask for marketplace passwords, OTPs, payment credentials or account access.
            </li>
            <li>
              Evidence you send must be genuine and must relate to the order you submitted.
              Screenshots that are edited, reused or taken from another customer are rejected.
            </li>
            <li>
              M.B Optics &amp; Eye Care may request additional proof of purchase in the WhatsApp
              chat before approving a reward.
            </li>
          </ul>

          <h2>How your reward is drawn</h2>
          <p>
            When you submit an order, one amount is randomly drawn for that Order ID: 70% of orders
            receive between ₹1 and ₹15, and 30% receive between ₹16 and ₹31. The drawn amount is
            saved against your order on your device before the scratch card or wheel starts, so the
            animation only reveals it. Refreshing the page or reopening the reward always shows the
            same amount. Each Order ID is eligible for exactly one reward.
          </p>

          <h2>Marketplace policy note</h2>
          <p>
            Offers that ask shoppers to leave reviews in exchange for a benefit can conflict with
            marketplace policies. Before approving a claim, we check that the submission complies
            with the policies of Amazon, Flipkart, Meesho or Myntra. We use rewards only for eligible
            purchase verification, feedback and loyalty activities where those platforms permit it,
            and we do not condition any marketplace service on a specific rating.
          </p>

          <h2>Reward claim</h2>
          <p>
            After revealing your reward, send the prefilled WhatsApp message to{' '}
            <a href={contactUrl()} target="_blank" rel="noreferrer">
              83388 12219
            </a>{' '}
            with your reward claim reference, and attach your review screenshot, three product
            photos and one photo of the received product in the same chat. Claims must match the
            submitted name, mobile number and Order ID. Unclaimed rewards expire with the campaign.
          </p>

          <p className="legal-contact">
            Questions? <Link to="/privacy">Privacy policy</Link> ·{' '}
            <a href={contactUrl()} target="_blank" rel="noreferrer">
              Contact us on WhatsApp
            </a>
          </p>
        </div>

        <aside className="legal-aside card">
          <h3>Before you submit</h3>
          <ul className="check-list">
            <li>Order ID from your confirmation email or app</li>
            <li>10-digit mobile number you can be reached on</li>
            <li>Screenshot of your published review</li>
            <li>3 clear product photos</li>
            <li>1 photo of the product you received</li>
          </ul>
          <Link to="/submit" className="btn btn-primary btn-block">
            Submit an order
          </Link>
          <p className="fine">
            Never send identity documents, payment screenshots or anything containing your
            marketplace password or OTP in the WhatsApp chat.
          </p>
        </aside>
      </section>
    </div>
  );
}
