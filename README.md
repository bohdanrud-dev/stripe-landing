# Focus Planner — landing page with Stripe Checkout

A conversion-focused landing page for a digital product: hero, features, three pricing plans, FAQ and a contact form. Buying a plan opens Stripe Checkout; a signed webhook confirms the payment before the order is fulfilled.

**Stack:** Next.js (App Router) · TypeScript · Stripe Checkout + webhooks · Zod · Vitest

## Highlights

- **Prices are server-side only.** The browser sends a plan id (`starter`, `pro`, `team`); the amount comes from `lib/plans.ts`, so it can't be changed from the client.
- **Webhook signature check** (`app/api/webhook`) — orders are fulfilled only for events verified with `STRIPE_WEBHOOK_SECRET`.
- **Success page** reads the Checkout Session from Stripe and shows the buyer's email only when the payment is confirmed.
- **Contact form** validated with Zod on the server, with a honeypot field against bots.
- No client-side Stripe.js needed: redirect to the hosted Checkout page (supports cards, Apple Pay, Google Pay, promo codes).

## Run locally

```bash
npm install
cp .env.example .env.local        # add Stripe test keys
npm run dev                        # http://localhost:3000
stripe listen --forward-to localhost:3000/api/webhook   # in another terminal
npm test
```

Use the test card `4242 4242 4242 4242`, any future date and any CVC.

## Structure

```
app/page.tsx               landing page
app/success/page.tsx       order confirmation
app/api/checkout/route.ts  creates a Checkout Session
app/api/webhook/route.ts   verifies and handles Stripe events
app/api/contact/route.ts   contact form endpoint
lib/plans.ts               plan catalog (single source of truth for prices)
lib/contact.ts             form validation schema
```

## License

MIT
