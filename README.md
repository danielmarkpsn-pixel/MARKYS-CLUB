# MARKYS CLUB

Premium bilingual membership platform for exclusive digital content.

> EXCLUSIVE CONTENT. UNLIMITED POSSIBILITIES.

## Project status

This repository is the independent foundation of the MARKYS CLUB MVP. The first implementation establishes the responsive public landing page, premium visual identity, and Portuguese/English language switch.

**Not implemented yet:** member authentication, protected content delivery, admin publishing workflows, database integration, subscriptions, payment processing, and production deployment.

## Product principles

- Portuguese (Brazil) and English from launch.
- International audience and premium midnight/navy visual identity with restrained gold accents.
- Public previews and member-only content, with access enforced server-side when membership features are added.
- Independent infrastructure. This project must not share databases, credentials, or application code with other projects.
- Never commit secrets. Use environment variables and keep real credentials out of Git.

## Planned stack

- Next.js App Router, React, and TypeScript.
- Supabase (PostgreSQL, Auth, and Storage) after a dedicated project is configured.
- Payment provider to be selected only after eligibility, fees, content rules, and merchant onboarding are verified.

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

Copy `.env.example` to `.env.local` when Supabase integration is ready. Do not put real keys in this repository.

## Security notes

Future member-only content must be authorized on the server, backed by restrictive database policies, and delivered through short-lived signed media URLs where appropriate. Payment webhooks must be authenticated and idempotent. Public client-side UI state is never an authorization boundary.

## License

All rights reserved. This repository is an independent project; no open-source license has been granted.
