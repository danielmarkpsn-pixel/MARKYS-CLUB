# Cloudflare Workers deployment

This project uses the OpenNext adapter to run the existing Next.js 15 application on Cloudflare Workers.

## Local validation

1. Install Node.js 22 or newer.
2. Run `npm install`.
3. Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in a local `.env.local` file. Never commit this file or any service-role key.
4. Run `npm run cf:build`.
5. Run `npx wrangler login` and `npm run cf:preview` to test the Worker locally.

## First deployment

After the Cloudflare account is connected and the build has been validated, run `npm run cf:deploy`. Wrangler will request authorization if needed. Configure the two Supabase public environment variables as Worker secrets/vars in Cloudflare before testing authentication.

## Important

- The current configuration intentionally does not attach a custom domain or change DNS.
- Use the generated `workers.dev` preview URL first.
- Add a custom domain only after the owner confirms the exact hostname and the DNS/zone is ready.
- Supabase service-role keys must never be exposed as `NEXT_PUBLIC_*` variables or committed to Git.
- Cloudflare Free has usage and runtime limits; monitor them before treating this as a production subscription service.
