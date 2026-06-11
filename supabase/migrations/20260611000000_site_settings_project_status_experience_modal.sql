-- Site settings (single row), used for things like the CV download link
create table if not exists site_settings (
  id bigint primary key default 1,
  cv_url text,
  updated_at timestamptz default now(),
  constraint single_row check (id = 1)
);

insert into site_settings (id) values (1) on conflict (id) do nothing;

alter table site_settings enable row level security;

create policy "Public read access"
  on site_settings for select
  using (true);

create policy "Authenticated write access"
  on site_settings for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Storage bucket for site assets (CV, etc), uploaded via admin dashboard
insert into storage.buckets (id, name, public)
values ('site-assets', 'site-assets', true)
on conflict (id) do nothing;

create policy "Public read access for site assets"
on storage.objects for select
using (bucket_id = 'site-assets');

create policy "Authenticated upload access for site assets"
on storage.objects for insert
to authenticated
with check (bucket_id = 'site-assets');

create policy "Authenticated update access for site assets"
on storage.objects for update
to authenticated
using (bucket_id = 'site-assets');

create policy "Authenticated delete access for site assets"
on storage.objects for delete
to authenticated
using (bucket_id = 'site-assets');

-- Project status: normal | private | ongoing
alter table projects
  add column if not exists status text not null default 'normal';

alter table projects
  add constraint projects_status_check
  check (status in ('normal', 'private', 'ongoing'));

-- Optional modal for experience items
alter table experiences
  add column if not exists has_modal boolean not null default false;

alter table experiences
  add column if not exists modal_description text;
