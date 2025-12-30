create table public."User_Profiles" (
  created_at timestamp with time zone not null default now(),
  full_name text null,
  email character varying not null,
  user_id uuid not null,
  constraint User_Profiles_pkey primary key (user_id),
  constraint User_Profiles_user_id_key unique (user_id),
  constraint User_Profiles_user_id_fkey foreign KEY (user_id) references auth.users (id) on update CASCADE on delete CASCADE
) TABLESPACE pg_default;

-- Enable Row Level Security to ensure users can only access their own profile data
alter table public."User_Profiles"
  enable row level security;
-- Allow users to view only their own profile
create policy "Users can view own profile"
  on public."User_Profiles"
  for select
  using (auth.uid() = user_id);
-- Allow users to insert a profile row only for themselves
create policy "Users can insert own profile"
  on public."User_Profiles"
  for insert
  with check (auth.uid() = user_id);
-- Allow users to update only their own profile and keep user_id consistent
create policy "Users can update own profile"
  on public."User_Profiles"
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
-- Allow users to delete only their own profile
create policy "Users can delete own profile"
  on public."User_Profiles"
  for delete
  using (auth.uid() = user_id);