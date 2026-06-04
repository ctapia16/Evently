# Evently Architecture

Evently is a PNPM workspace with a React frontend and Supabase backend.

## Applications

- `frontend`: Vite React 19 app for public landing, authentication, marketplace, provider profiles, AI planning, and role dashboards.
- `backend`: Supabase migrations, local Supabase config, Edge Functions, and database types.

## Frontend Flow

Visitors enter through the landing page, browse marketplace providers, save favorites, and use the AI planner. Authenticated users are assigned one of three roles:

- `client`: manages events, favorites, bookings, messages, planner requests, timelines, and checklists.
- `provider`: manages provider profile, services, booking statuses, and reviews.
- `admin`: manages users, provider verification, moderation, categories, and analytics.

## Backend Flow

Supabase Auth creates `profiles` through a database trigger. RLS policies enforce ownership across events, bookings, planner records, messages, and notifications. Edge Functions use the service role key for trusted writes such as notification creation and booking status transitions.

## AI Planning

`generate-event-plan` receives event details, calls Claude through Anthropic's Messages API, stores the generated plan, then creates checklist and timeline rows for the user.
