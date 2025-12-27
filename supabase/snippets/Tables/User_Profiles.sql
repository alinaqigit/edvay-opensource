create table public."User_Profiles" (
  created_at timestamp with time zone not null default now(),
  full_name text null,
  email character varying not null,
  password character varying not null,
  user_id uuid not null,
  constraint User_Profiles_pkey primary key (user_id),
  constraint User_Profiles_user_id_key unique (user_id),
  constraint User_Profiles_user_id_fkey foreign KEY (user_id) references auth.users (id) on update CASCADE on delete CASCADE
) TABLESPACE pg_default;