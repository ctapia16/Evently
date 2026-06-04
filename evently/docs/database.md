# Database

## Tables

- `profiles`: application identity and role for each Supabase Auth user.
- `providers`: provider business profiles.
- `categories`: marketplace taxonomy.
- `services`: provider service listings.
- `events`: client events.
- `bookings`: requests connecting events, services, clients, and providers.
- `reviews`: verified booking reviews.
- `favorites`: client saved providers.
- `messages`: booking and provider communication.
- `notifications`: user alerts.
- `planner_requests`: AI planner inputs and generated output.
- `planner_checklists`: generated tasks.
- `planner_timelines`: generated schedule items.

## Security

All application tables have Row Level Security enabled. Public marketplace data is readable, while mutating policies use `auth.uid()`, provider ownership, or admin role checks. Storage policies keep private event files scoped to the owning client.

## Triggers

- `handle_new_user`: creates a profile when a Supabase Auth user is created.
- `set_updated_at`: keeps mutable records timestamped.

## Indexes

Indexes are added for role filtering, provider ownership, category/service lookup, bookings by participant, notifications by recipient, and planner requests by client.
