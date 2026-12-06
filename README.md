# CloudStack Services

A Hostinger-inspired hosting services storefront and customer control-panel interface, built as an independent CloudStack brand.

## Storefront
- Product catalogue with category filters and search
- Ten independently purchasable service listings
- Individual service detail summaries and inclusions
- Cart with quantity controls
- Annual and one-time charges shown separately
- Checkout details form

## Customer control panel interface
- Overview
- Websites and deployments
- Domains, DNS, subdomains and redirects
- Emails and mailbox configuration
- Databases and database users
- File Manager and FTP/SFTP
- Backups and recovery
- SSL and security
- Performance and resource usage
- Analytics
- VPS and servers
- Billing, orders, subscriptions and invoices
- Team access
- Support
- Account settings

These are frontend control-panel sections. Live operations such as provisioning websites, editing DNS, creating databases, managing files, issuing invoices and activating subscriptions require the corresponding backend integrations and verified provider credentials.

## Service catalogue and user-supplied prices

| Service | Price | Billing |
|---|---:|---|
| Domain Registration & Renewal | ₹650 | Annual |
| Web Hosting & Server Subscription | ₹1,500 | Annual |
| Database Hosting & Management | ₹6,000 | Annual |
| Cloud Storage & Data Management | ₹1,000 | One-time |
| SSL & Security Configuration | ₹700 | One-time |
| Admin Dashboard & Analytics Configuration | ₹1,500 | One-time |
| API & Third-Party Integration | ₹1,500 | One-time |
| User Authentication & Access Control Setup | ₹1,000 | One-time |
| Backup & Recovery Configuration | ₹750 | One-time |
| System Testing & Deployment | ₹1,750 | One-time |

**Calculated total of all ten line items: ₹16,350** (₹8,150 annual + ₹8,200 one-time). The supplied price sheet also prints ₹12,500 as the grand total; that figure does not equal the sum of its listed line items and needs confirmation before live checkout.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase Auth + Postgres (backend integration pending)
- Vercel deployment

## Environment variables
Copy `.env.example` to `.env.local` and configure the Supabase project URL and anon key. Never expose a service-role key in browser code.

## Payments and orders
A payment provider and secure server-side order workflow have not yet been connected. Do not treat the current checkout details form as a completed order or payment.

## Setup
```bash
npm install
npm run dev
```
