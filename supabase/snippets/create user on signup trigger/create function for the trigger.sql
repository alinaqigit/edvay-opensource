create function public.handle_new_user()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into public."User_Profiles" (id, Temail)
  values (new.id, new.email);
  return new;
end;
$$;