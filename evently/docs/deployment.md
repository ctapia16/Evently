# Deployment

## Frontend on Vercel

1. Import the repository into Vercel.
2. Set the root directory to `frontend`.
3. Use `pnpm install` as the install command.
4. Use `pnpm build` as the build command.
5. Set environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

## Supabase

From `backend`, push database migrations and deploy functions:

```bash
supabase db push
supabase functions deploy generate-event-plan
supabase functions deploy recommend-providers
supabase functions deploy booking-created
supabase functions deploy booking-accepted
supabase functions deploy booking-rejected
supabase functions deploy booking-completed
supabase functions deploy provider-verification
```

## Production Checklist

- Configure Auth redirect URLs.
- Set Supabase Edge Function secrets.
- Confirm storage bucket policies.
- Run frontend build.
- Run database migrations in a staging project before production.
