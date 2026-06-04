# Supabase

## Local Development

```bash
cd backend
supabase start
supabase db push
```

## Buckets

- `avatars`: public profile images.
- `providers`: public business gallery images.
- `services`: public service images.
- `events`: private event files.
- `reviews`: public review images.

## Edge Functions

Deploy functions from `backend`:

```bash
supabase functions deploy generate-event-plan
supabase functions deploy recommend-providers
supabase functions deploy booking-created
supabase functions deploy booking-accepted
supabase functions deploy booking-rejected
supabase functions deploy booking-completed
supabase functions deploy provider-verification
```

Set secrets:

```bash
supabase secrets set SUPABASE_URL=...
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=...
supabase secrets set ANTHROPIC_API_KEY=...
```
