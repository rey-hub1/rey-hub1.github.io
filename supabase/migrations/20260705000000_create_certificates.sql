create table public.certificates (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  organization text,
  issue_date date,
  image_url text not null,
  order_index integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.certificates enable row level security;

-- Policies
create policy "Enable read access for all users on certificates"
  on public.certificates for select
  using (true);

create policy "Enable all access for authenticated users on certificates"
  on public.certificates for all
  using (auth.role() = 'authenticated');
