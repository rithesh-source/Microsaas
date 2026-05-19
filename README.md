# PestPilot

Pest control business management SaaS — customer records, job scheduling, chemical application compliance logs, invoicing, and appointment reminders.

## Tech Stack

- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend/DB:** Supabase (Postgres + Auth + Storage)
- **Payments:** Stripe
- **SMS/Email:** Twilio + Resend
- **Deployment:** Vercel

## Getting Started

### 1. Clone and install

```bash
git clone <repo-url>
cd pestpilot
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Then fill in each value in `.env.local`:

| Variable | Description | Where to find |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | [Supabase dashboard](https://app.supabase.com) → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key | Same as above |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (server-only) | Same as above |
| `NEXT_PUBLIC_APP_URL` | App base URL | `http://localhost:3000` for local dev |
| `STRIPE_SECRET_KEY` | Stripe secret key | [Stripe dashboard](https://dashboard.stripe.com/apikeys) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Same as above |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret | Stripe → Webhooks |
| `TWILIO_ACCOUNT_SID` | Twilio account SID | [Twilio console](https://console.twilio.com) |
| `TWILIO_AUTH_TOKEN` | Twilio auth token | Same as above |
| `TWILIO_PHONE_NUMBER` | Twilio phone number for SMS | Same as above |
| `RESEND_API_KEY` | Resend API key for email | [Resend dashboard](https://resend.com/api-keys) |

### 3. Start local Supabase (optional — for local dev)

```bash
npx supabase init
npx supabase start
```

This starts a local Postgres + Auth stack. Use the printed local URL and anon key in `.env.local`.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
/app          # Next.js App Router pages and layouts
/components   # Reusable UI components
/lib          # Utility functions and service clients
  /supabase   # Supabase client helpers (browser, server, middleware)
/types        # TypeScript domain types
```

## Deployment

The app is deployed to Vercel with CI/CD from the `main` branch.

1. Connect your GitHub repo in the [Vercel dashboard](https://vercel.com)
2. Add all environment variables from `.env.example` to Vercel → Settings → Environment Variables
3. Push to `main` to trigger a deployment
