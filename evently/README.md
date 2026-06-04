# EVENTLY

Evently is an AI-powered event planning marketplace for discovering providers, comparing services, booking vendors, managing events, and generating complete plans with Claude.

## Stack

- PNPM workspaces
- React 19, Vite, TypeScript, TailwindCSS
- React Router, React Hook Form, TanStack Query, Zod, Axios, Framer Motion, Lucide React
- Supabase Auth, PostgreSQL, Storage, Row Level Security, Edge Functions
- Anthropic Claude API
- Vercel deployment

## Getting Started

```bash
pnpm install
pnpm dev
```

## Supabase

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

Copy `.env.example` to `.env` and fill in the Supabase and Anthropic values.

## Workspaces

- `frontend`: React customer, provider, and admin experience.
- `backend`: Supabase migrations, configuration, Edge Functions, and shared backend types.
- `docs`: Architecture, database, Supabase, deployment, and API documentation.
