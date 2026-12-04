# M.B Optics & Eye Care — Customer Rewards

A **static** React site (no backend, no database, no accounts). A customer submits their order
details, scratches a card or spins the wheel to unlock a reward between ₹1 and ₹31, and then sends
everything to the shop on WhatsApp. The WhatsApp message is the record; the shop replies and pays
in the same chat.

## How the data flows

1. The submit form keeps the details in the browser's `localStorage` (key `mb_rewards_v1`).
2. One reward amount is drawn at submit time (70% ₹1–₹15, 30% ₹16–₹31) and locked to the Order ID,
   so refreshing or reopening the reward never changes it.
3. The claim page adds an optional UPI ID and builds a prefilled message for
   **+91 83388 12219** with name, mobile, Order ID, platform, reward, reference and UPI ID.
4. The customer presses send in WhatsApp and attaches the review screenshot, 3 product photos and
   the received-product photo.
5. Nothing is uploaded to or stored on any server. There is no admin dashboard — the WhatsApp inbox
   is the dashboard.

## Run locally

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # static output in client/dist
npm run preview    # serves the production build
```

## Deploy on GitHub Pages

1. Create a repository on GitHub and push this folder to the `main` branch.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds the site and publishes
   `client/dist` on every push to `main`.
4. The site appears at `https://<user>.github.io/<repo>/`.

Routing uses a hash router and the build uses relative asset paths, so the project site works
without any extra 404 configuration.

## Things you can change

| What | Where |
| --- | --- |
| WhatsApp number | `client/src/lib/store.js` (`WHATSAPP_NUMBER`) |
| Campaign dates, name, reward range, scratch/wheel mode | `client/src/lib/campaign.js` |
| Claim message text | `client/src/lib/whatsapp.js` |
| Platform list | `PLATFORMS` in `client/src/pages/SubmitOrder.jsx` |

## Notes

- Because rewards live in the visitor's browser, someone who clears site data loses the local
  copy of their reward — the WhatsApp chat remains the source of truth. The "Find my reward" page
  only finds rewards created on that same device.
- If a customer submits from a different phone, ask them for their Order ID and reference on
  WhatsApp instead.
