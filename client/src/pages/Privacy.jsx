export default function Privacy() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Legal</span>
          <h1>Privacy policy</h1>
          <p>How M.B Optics &amp; Eye Care handles the information you share for rewards.</p>
        </div>
      </section>

      <section className="container legal-layout">
        <div className="card legal-card">
          <h2>What you share</h2>
          <ul className="legal-list">
            <li>Your full name and 10-digit mobile number.</li>
            <li>
              Reward-related order details: the marketplace and your Order ID, plus a UPI ID if you
              choose to add one on the claim page so we can send your reward.
            </li>
            <li>
              The photos you attach in the WhatsApp chat: one review screenshot, three product
              photos and one photo of the received product.
            </li>
          </ul>

          <h2>Where your data lives</h2>
          <p>
            This rewards page has no account, no database and no server of ours. Your name, mobile
            number, Order ID, platform, drawn reward and UPI ID are stored only in your own browser
            on your device, so you can reopen your reward later. They are removed when you clear
            your browser data. Nothing is transmitted anywhere until you press send inside WhatsApp.
          </p>
          <p>
            Once you send the message, the details and photos you attach live in the WhatsApp chat
            between you and M.B Optics &amp; Eye Care, and are handled under WhatsApp&apos;s own
            privacy terms as well as ours.
          </p>

          <h2>What we never collect</h2>
          <p>
            We do not ask for and do not want marketplace passwords, OTPs, login credentials, card
            numbers, UPI PINs or banking passwords. A UPI ID is only a payment address — we never
            ask for your PIN, password or any other credential. If somebody claiming to represent
            us asks for these, stop and report it on WhatsApp at 83388 12219.
          </p>

          <h2>Why we use it</h2>
          <ul className="legal-list">
            <li>To verify that the order belongs to you and was placed on a supported platform.</li>
            <li>To review the photos you send and approve or reject your reward.</li>
            <li>To process your claim and pay the reward.</li>
            <li>To detect duplicate or fraudulent claims.</li>
          </ul>

          <h2>What is shown publicly</h2>
          <p>
            Nothing that identifies you. Phone numbers, UPI IDs and the photos you send are never
            published on this website. Only the browser that created a reward can reopen it, using
            the Order ID together with the mobile number used at submission.
          </p>

          <h2>Third parties</h2>
          <p>
            We do not sell your data. This website is a static page: no analytics, advertising or
            tracking scripts are loaded. Claiming a reward opens WhatsApp with a message containing
            your name, mobile number, Order ID, platform, reward and UPI ID if you added one; that
            message is sent only when you tap send in WhatsApp.
          </p>

          <h2>Security</h2>
          <p>
            The site is served over HTTPS from GitHub Pages. Because your reward details are kept in
            your browser rather than on a server, anyone using the same browser profile on this
            device could reopen your reward page — treat your Order ID and reference as private.
          </p>

          <h2>Your choices</h2>
          <p>
            You can clear your reward data at any time by clearing this site&apos;s browsing data,
            and you can ask us to delete the WhatsApp conversation by messaging us at{' '}
            <a href="https://wa.me/918338812219" target="_blank" rel="noreferrer">
              83388 12219
            </a>
            . Deleting the conversation may end an in-progress claim. You may also withdraw from the
            programme at any time by not submitting further orders.
          </p>

          <h2>Contact</h2>
          <p>
            M.B Optics &amp; Eye Care, Rewards Programme · WhatsApp{' '}
            <a href="https://wa.me/918338812219" target="_blank" rel="noreferrer">
              83388 12219
            </a>
            .
          </p>
        </div>

        <aside className="legal-aside card">
          <h3>Privacy commitments</h3>
          <ul className="check-list">
            <li>No account, no database</li>
            <li>No marketplace credentials</li>
            <li>No analytics or trackers</li>
            <li>No public customer details</li>
            <li>No sale of personal data</li>
          </ul>
          <p className="fine">
            This page describes our standard practices. Campaign-specific details are shown in the
            rewards terms.
          </p>
        </aside>
      </section>
    </div>
  );
}
