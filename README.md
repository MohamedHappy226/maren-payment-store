# Maren — Clothing Brand Store (Demo)

A full-stack e-commerce demo for a fictional clothing brand, built with Next.js, Prisma (SQLite), Auth.js, and Stripe Checkout (test mode).

## Stack

- **Next.js** (App Router, TypeScript, Tailwind)
- **Prisma 7** + SQLite (file-based DB, `prisma/dev.db`)
- **Auth.js (NextAuth v5)** — email/password accounts, JWT sessions
- **Stripe Checkout** — real checkout flow in **test mode** (no live charges)
- **Zustand** — persisted client-side cart

## Getting started

```bash
npm install
npx prisma migrate dev   # creates/updates dev.db
npx prisma db seed       # loads 18 demo products
npm run dev
```

Open http://localhost:3000.

## Enabling checkout (Stripe test mode)

1. Create a free account at https://dashboard.stripe.com (no business verification needed for test mode).
2. Go to **Developers → API keys** and copy your **test** keys.
3. Fill in `.env`:
   ```
   STRIPE_SECRET_KEY="sk_test_..."
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
   ```
4. Restart `npm run dev`. Use Stripe's [test card `4242 4242 4242 4242`](https://docs.stripe.com/testing), any future expiry, any CVC.

Without keys set, the site still works fully (browsing, cart, accounts) — only the final "Checkout" click will show a message explaining the keys are missing.

## What's implemented

- Product catalog (Women / Men / Accessories) with category filters and sorting
- Product detail pages with size/color selection
- Persistent cart (localStorage)
- Email/password accounts (register, login, sessions)
- Stripe Checkout session creation with server-side price verification
- Order history per account, order confirmation page
- Shipping address collection via Stripe Checkout

## Product photos

Product images are free-license stock photography from Unsplash (`public/products/`), reused across products by category — they are not real photos of "Maren" products since Maren is a fictional demo brand. Swap in real product photography before using this for an actual store.

## Not implemented (out of scope for this demo)

- Admin panel for managing products/orders (products are seeded via `prisma/seed.ts`)
- Email delivery (order confirmations are shown on-screen only)
- Stripe webhooks (order status is confirmed by verifying the session on the success page instead)
