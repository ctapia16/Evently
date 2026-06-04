create extension if not exists "pgcrypto";

create type public.user_role as enum ('client', 'provider', 'admin');
create type public.booking_status as enum ('pending', 'accepted', 'rejected', 'completed', 'cancelled');
create type public.event_status as enum ('draft', 'planning', 'booked', 'completed', 'cancelled');
create type public.notification_type as enum ('booking', 'message', 'review', 'verification', 'planner');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.user_role not null default 'client',
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.providers (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  business_name text not null,
  slug text not null unique,
  description text not null,
  website_url text,
  phone text,
  email text,
  location text not null,
  service_area text[] not null default '{}',
  verified boolean not null default false,
  rating numeric(3,2) not null default 0 check (rating >= 0 and rating <= 5),
  review_count integer not null default 0 check (review_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null unique,
  description text not null,
  icon text not null,
  created_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.providers(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete restrict,
  title text not null,
  description text not null,
  base_price numeric(12,2) not null check (base_price >= 0),
  currency text not null default 'USD',
  active boolean not null default true,
  images text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  event_type text not null,
  event_date date,
  guest_count integer check (guest_count > 0),
  location text not null,
  budget numeric(12,2) check (budget >= 0),
  status public.event_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  service_id uuid not null references public.services(id) on delete cascade,
  client_id uuid not null references public.profiles(id) on delete cascade,
  provider_id uuid not null references public.providers(id) on delete cascade,
  status public.booking_status not null default 'pending',
  requested_date date not null,
  amount numeric(12,2) check (amount >= 0),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null unique references public.bookings(id) on delete cascade,
  client_id uuid not null references public.profiles(id) on delete cascade,
  provider_id uuid not null references public.providers(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  images text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table public.favorites (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  provider_id uuid not null references public.providers(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (client_id, provider_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references public.bookings(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  type public.notification_type not null,
  title text not null,
  body text not null,
  metadata jsonb not null default '{}',
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.planner_requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.profiles(id) on delete set null,
  event_type text not null,
  event_date date,
  guest_count integer not null check (guest_count > 0),
  location text not null,
  budget numeric(12,2) not null check (budget >= 0),
  preferences text not null,
  generated_plan jsonb not null,
  created_at timestamptz not null default now()
);

create table public.planner_checklists (
  id uuid primary key default gen_random_uuid(),
  planner_request_id uuid not null references public.planner_requests(id) on delete cascade,
  item text not null,
  completed boolean not null default false,
  due_date date,
  sort_order integer not null default 0
);

create table public.planner_timelines (
  id uuid primary key default gen_random_uuid(),
  planner_request_id uuid not null references public.planner_requests(id) on delete cascade,
  time_label text not null,
  task text not null,
  sort_order integer not null default 0
);

create index profiles_role_idx on public.profiles(role);
create index providers_profile_idx on public.providers(profile_id);
create index providers_verified_idx on public.providers(verified);
create index services_provider_idx on public.services(provider_id);
create index services_category_idx on public.services(category_id);
create index events_client_idx on public.events(client_id);
create index bookings_client_idx on public.bookings(client_id);
create index bookings_provider_idx on public.bookings(provider_id);
create index messages_participants_idx on public.messages(sender_id, recipient_id);
create index notifications_profile_idx on public.notifications(profile_id, read_at);
create index planner_requests_client_idx on public.planner_requests(client_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger providers_updated_at before update on public.providers for each row execute function public.set_updated_at();
create trigger services_updated_at before update on public.services for each row execute function public.set_updated_at();
create trigger events_updated_at before update on public.events for each row execute function public.set_updated_at();
create trigger bookings_updated_at before update on public.bookings for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, role, full_name, avatar_url)
  values (
    new.id,
    coalesce((new.raw_user_meta_data->>'role')::public.user_role, 'client'),
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.owns_provider(provider_uuid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.providers where id = provider_uuid and profile_id = auth.uid());
$$;

alter table public.profiles enable row level security;
alter table public.providers enable row level security;
alter table public.categories enable row level security;
alter table public.services enable row level security;
alter table public.events enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;
alter table public.favorites enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.planner_requests enable row level security;
alter table public.planner_checklists enable row level security;
alter table public.planner_timelines enable row level security;

create policy "Profiles are visible to authenticated users" on public.profiles for select to authenticated using (true);
create policy "Users update their profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "Admins manage profiles" on public.profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public providers are visible" on public.providers for select using (true);
create policy "Providers create own profile" on public.providers for insert to authenticated with check (profile_id = auth.uid());
create policy "Providers update own business" on public.providers for update to authenticated using (profile_id = auth.uid() or public.is_admin()) with check (profile_id = auth.uid() or public.is_admin());
create policy "Admins delete providers" on public.providers for delete to authenticated using (public.is_admin());

create policy "Categories are public" on public.categories for select using (true);
create policy "Admins manage categories" on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Active services are public" on public.services for select using (active or public.owns_provider(provider_id) or public.is_admin());
create policy "Providers manage services" on public.services for all to authenticated using (public.owns_provider(provider_id) or public.is_admin()) with check (public.owns_provider(provider_id) or public.is_admin());

create policy "Clients manage own events" on public.events for all to authenticated using (client_id = auth.uid() or public.is_admin()) with check (client_id = auth.uid() or public.is_admin());

create policy "Booking participants can read" on public.bookings for select to authenticated using (client_id = auth.uid() or public.owns_provider(provider_id) or public.is_admin());
create policy "Clients create bookings" on public.bookings for insert to authenticated with check (client_id = auth.uid());
create policy "Participants update bookings" on public.bookings for update to authenticated using (client_id = auth.uid() or public.owns_provider(provider_id) or public.is_admin()) with check (client_id = auth.uid() or public.owns_provider(provider_id) or public.is_admin());

create policy "Reviews are public" on public.reviews for select using (true);
create policy "Clients create own reviews" on public.reviews for insert to authenticated with check (client_id = auth.uid());
create policy "Admins moderate reviews" on public.reviews for delete to authenticated using (public.is_admin());

create policy "Clients manage favorites" on public.favorites for all to authenticated using (client_id = auth.uid()) with check (client_id = auth.uid());
create policy "Participants read messages" on public.messages for select to authenticated using (sender_id = auth.uid() or recipient_id = auth.uid() or public.is_admin());
create policy "Users send messages" on public.messages for insert to authenticated with check (sender_id = auth.uid());
create policy "Users read notifications" on public.notifications for select to authenticated using (profile_id = auth.uid() or public.is_admin());
create policy "Users update notifications" on public.notifications for update to authenticated using (profile_id = auth.uid()) with check (profile_id = auth.uid());

create policy "Users manage planner requests" on public.planner_requests for all to authenticated using (client_id = auth.uid() or public.is_admin()) with check (client_id = auth.uid() or public.is_admin());
create policy "Users manage planner checklist" on public.planner_checklists for all to authenticated using (
  exists (select 1 from public.planner_requests pr where pr.id = planner_request_id and (pr.client_id = auth.uid() or public.is_admin()))
) with check (
  exists (select 1 from public.planner_requests pr where pr.id = planner_request_id and (pr.client_id = auth.uid() or public.is_admin()))
);
create policy "Users manage planner timeline" on public.planner_timelines for all to authenticated using (
  exists (select 1 from public.planner_requests pr where pr.id = planner_request_id and (pr.client_id = auth.uid() or public.is_admin()))
) with check (
  exists (select 1 from public.planner_requests pr where pr.id = planner_request_id and (pr.client_id = auth.uid() or public.is_admin()))
);

insert into public.categories (slug, name, description, icon) values
('venues', 'Venues', 'Beach clubs, villas, gardens, and ballrooms.', 'MapPin'),
('catering', 'Catering', 'Chef-led menus, bars, tastings, and staff.', 'Utensils'),
('decoration', 'Decoration', 'Floral, lighting, tablescapes, and styling.', 'Sparkles'),
('djs', 'DJs', 'DJs, sound systems, and dance-floor energy.', 'Music'),
('live-music', 'Live Music', 'Bands, acoustic trios, and ceremony musicians.', 'Mic2'),
('photographers', 'Photographers', 'Editorial, documentary, and destination coverage.', 'Camera'),
('videographers', 'Videographers', 'Cinematic films, reels, and full event edits.', 'Video'),
('jump-houses', 'Jump Houses', 'Luxury inflatables and kids entertainment.', 'PartyPopper'),
('dress-rentals', 'Dress Rentals', 'Formalwear and resort-ready styling.', 'Shirt'),
('invitations', 'Invitations', 'Digital and print stationery suites.', 'Mail'),
('event-planning', 'Event Planning', 'Full-service coordinators and day-of teams.', 'CalendarCheck'),
('event-staff', 'Event Staff', 'Hosts, waitstaff, security, and production teams.', 'Users'),
('bartenders', 'Bartenders', 'Signature cocktails, mezcal bars, and service staff.', 'Wine'),
('sound-lighting', 'Sound & Lighting', 'Stages, ambient lighting, and AV production.', 'Lightbulb')
on conflict (slug) do update set name = excluded.name, description = excluded.description, icon = excluded.icon;
