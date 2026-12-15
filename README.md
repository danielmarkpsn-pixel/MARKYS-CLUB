# MARKYS CLUB

Premium bilingual membership platform for exclusive digital content.

> EXCLUSIVE CONTENT. UNLIMITED POSSIBILITIES.

## Project status

The independent MVP foundation is in progress.

Implemented:
- Responsive premium public landing page with Portuguese/English switch.
- Dedicated Supabase project in São Paulo.
- PostgreSQL schema for member profiles, memberships, and editorial content.
- Row Level Security (RLS) policies for profile ownership, membership visibility, public previews, and member-only content.
- Supabase Auth integration scaffolding: sign-up, sign-in, email callback, password recovery, password update, protected member area, and sign-out.
- GitHub Actions CI for TypeScript, ESLint, and production build.

Not implemented yet:
- Content publishing/admin interface.
- Media Storage policies and signed delivery URLs.
- Payment provider, subscription checkout, and authenticated payment webhooks.
- Production hosting configuration and production environment variables.

## Product principles

- Portuguese (Brazil) and English from launch.
- International audience and premium midnight/navy visual identity with restrained gold accents.
- Public previews and member-only content, with access enforced by server-side authorization and RLS.
- Independent infrastructure. This project must not share databases, credentials, or application code with other projects.
- Never commit secrets. Use environment variables and keep real credentials out of Git.
- No payment provider or paid plan is activated until eligibility, fees, content rules, and onboarding are confirmed.

## Stack

- Next.js App Router, React, and TypeScript.
- Supabase PostgreSQL, Auth, and Storage.
- Supabase packages are pinned to exact versions; Node.js 22 is required by the current Supabase JS SDK.

## Database

The dedicated Supabase project is `markys-club` in `sa-east-1` (São Paulo).

Initial tables:
- `public.profiles`: member profile and trusted role.
- `public.memberships`: entitlement records; payment integration is not active.
- `public.content_items`: articles, videos, and resources with public/member visibility.

The initial schema migration is tracked in `supabase/migrations/`. RLS is enabled on every application table. Anonymous users cannot read profiles or memberships. Only a trusted database administrator can promote an account to the `admin` role; signup metadata is never used for authorization.

**Data API setup:** Supabase no longer automatically exposes new tables in the Data API. In the Supabase Dashboard, open Project Settings / Integrations / Data API and expose the `public` schema (or the specific application tables if the dashboard offers table-level selection). The SQL migration grants only the required table privileges, and RLS remains the row-level security boundary.

## Local development

Requirements: Node.js 22+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment

Set the following values in `.env.local` and in the hosting provider's environment configuration:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Use the publishable key only. Never place a Supabase secret/service-role key in a browser bundle or commit it to Git.

In Supabase Authentication URL Configuration, add the local callback `http://localhost:3000/auth/callback` and the eventual production callback URL after the hosting domain is selected.

## Security notes

Member-only content is protected by RLS and membership entitlements. Authorization must be enforced server-side; client-side UI state is never an authorization boundary. Media will use private Storage buckets and short-lived signed URLs. Payment webhooks must be authenticated and idempotent. User-editable metadata is not trusted for role or entitlement decisions.

## License

All rights reserved. This repository is an independent project; no open-source license has been granted.
