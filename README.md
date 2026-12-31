# TALANTA STADIUM

TALANTA STADIUM is a full-stack ticket booking and event management application for stadium events. It combines an Express API with a static front-end and Supabase for authentication, profiles, bookings, ticket issuance, and admin verification.

## Features

- Public event listings with ticket categories and availability
- Customer sign-up and sign-in with Supabase Auth
- Booking flow with ticket quantity and payment method selection
- Payment reference submission and admin review workflow
- Admin dashboard for reviewing pending payments and confirming bookings
- QR-based ticket validation and check-in workflow
- Event and ticket category management from the admin panel
- Video discovery page and matchday story collection
- Cloudflare deployment guidance for edge and origin protection

## Tech Stack

- Node.js + Express
- Supabase JavaScript client
- PostgreSQL-backed Supabase database
- Vanilla JavaScript front-end served from the public folder
- QR code generation for digital tickets

## Project Structure

```text
.
├── public/
│   ├── css/
│   ├── js/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── payment.html
│   ├── admin.html
│   ├── admin-scanner.html
│   ├── public-scanner.html
│   ├── videos.html
│   └── stories.html
├── server/
│   ├── middleware/
│   ├── routes/
│   └── supabase.js
├── .env.example
├── package.json
├── server.js
└── README.md
```

## Requirements

- Node.js 18+
- npm
- A Supabase project
- A configured `.env` file with your project values

## Environment Variables

Copy `.env.example` to `.env` in the project root and fill in the values. The local `.env` is ignored by Git:

```env
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5000
TRUST_PROXY_HOPS=0
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Never commit `.env` or put the Supabase service-role key in browser code. The `.gitignore` excludes local environment files and dependencies.

## Install

```bash
npm install
```

## Run Locally

```bash
npm start
```

The app will run on the port defined by `PORT` (default `5000`).

## Cloudflare deployment security

The app can run behind Cloudflare, but Cloudflare protection is not enabled until you configure your own zone and DNS. For an Express deployment:

1. Point your domain to the origin and enable the Cloudflare proxy (orange cloud) for public web records.
2. Set SSL/TLS to **Full (strict)** and install a valid origin certificate. Enable **Always Use HTTPS**.
3. Enable Cloudflare managed WAF rules and add rate-limiting rules for sensitive `/api/*` endpoints. Review rules in log mode first to avoid blocking legitimate bookings.
4. Configure a Cache Rule to **bypass cache for `/api/*`**. The Express app also marks API responses `Cache-Control: no-store`.
5. Prevent direct public access to the origin: allow inbound web traffic only from Cloudflare IP ranges, or use Cloudflare Tunnel. Keep SSH/admin access separately restricted.
6. Only after the origin is restricted to the trusted proxy, set `TRUST_PROXY_HOPS=1` for a single Cloudflare proxy in front of Express. Leave it at `0` for local development or deployments without a trusted reverse proxy. Never trust forwarded headers while clients can reach the origin directly; doing so can let clients spoof their IP and bypass IP-based limits.
7. Keep `.env` private, use a strong unique `SUPABASE_SERVICE_ROLE_KEY`, and apply Supabase row-level security policies. Cloudflare does not replace application authentication or database authorization.

The exact firewall, WAF, DNS, and TLS settings depend on your Cloudflare account and hosting provider; do not expose the origin before those controls are in place.

## Admin and Front-End Configuration

The front-end also expects real values in the browser config files before it can authenticate against Supabase.

For the browser, configure:

- `public/js/config.js`
- `public/js/payment-config.js`

`public/js/config.js` contains only the Supabase project URL, anon key, and API base URL. The anon key is intended for browser use and must be protected by correct Supabase RLS policies. Do not put service-role keys there.

Example:

```js
const TALANTA_CONFIG = {
  supabaseUrl: "https://your-project.supabase.co",
  supabaseAnonKey: "your-anon-key",
  apiBaseUrl: "http://localhost:5000"
};
```

Payment methods are disabled by default in `public/js/payment-config.js`. Only enable a method after setting verified merchant details. Card payments require a gateway integration and must not be enabled without one.

## API Overview

The server exposes the following main endpoints:

- `GET /api/health` — health check
- `GET /api/events` — get upcoming events and ticket types
- `GET /api/events/:id` — fetch a single event
- `GET /api/events/:id/ticket-types` — fetch ticket categories for an event
- `POST /api/bookings` — create a booking for an authenticated user
- `GET /api/bookings/my` — list the current user bookings
- `GET /api/bookings/:id/payment` — view payment details for a booking
- `POST /api/bookings/:id/payment-reference` — submit a payment reference
- `GET /api/tickets/my` — list the current user’s approved tickets
- `POST /api/admin/tickets/check-in` — validate and check in a QR ticket
- `GET /api/admin/events` — list events in the admin panel
- `POST /api/admin/events` — create an event
- `PUT /api/admin/events/:id` — update an event
- `POST /api/admin/bookings/:id/payment` — approve or reject booking payment

## Notes

- The app depends on configured Supabase tables and database functions such as profile roles, events, ticket types, bookings, and ticket verification logic.
- Real credentials and database structure must be present for the app to work end-to-end.
- This project is intended for local development and deployment with a configured Supabase backend.

## License

This project is provided as-is for internal/team use. Add your preferred license text if you plan to distribute it externally.

# talanda-stadium-page
# Talanta
