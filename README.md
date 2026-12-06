# CloudStack Services

Premium website, hosting, database and deployment services storefront.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase Auth + Postgres
- Vercel deployment

## Services and pricing
| Service | Price | Billing |
|---|---:|---|
| Domain Registration & Renewal | ₹650 | Annual |
| Web Hosting & Server Subscription | ₹1,500 | Annual |
| Database Hosting & Management | ₹6,000 promotional / ₹8,500 regular | Annual |
| Cloud Storage & Data Management | ₹1,000 | One-time |
| SSL & Security Configuration | ₹700 | One-time |
| Admin Dashboard & Analytics Configuration | ₹1,500 | One-time |
| API & Third-Party Integration | ₹1,500 | One-time |
| User Authentication & Access Control Setup | ₹1,000 | One-time |
| Backup & Recovery Configuration | ₹750 | One-time |
| System Testing & Deployment | ₹1,750 | One-time |

The database promotion ends at 11:59 PM IST on 6 December 2026. From 7 December 2026 the annual price is ₹8,500.

## Environment variables
Copy `.env.example` to `.env.local` and enter the Supabase project URL and anon key.

## Demo payment mode
This project is configured as a demonstration storefront. It does not collect money or represent a real payment. Customers must manually confirm the clearly-labelled demo payment step; orders, subscriptions and invoices must remain marked DEMO.

## Setup
```bash
npm install
npm run dev
```

## Supabase
The database schema and seeded catalogue have already been applied to the separate Supabase project created for this build. Never place a service-role key in browser code.
