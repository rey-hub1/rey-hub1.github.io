-- Storage bucket for project images, uploaded via admin dashboard
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

create policy "Public read access for project images"
on storage.objects for select
using (bucket_id = 'project-images');

create policy "Authenticated upload access for project images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'project-images');

create policy "Authenticated update access for project images"
on storage.objects for update
to authenticated
using (bucket_id = 'project-images');

create policy "Authenticated delete access for project images"
on storage.objects for delete
to authenticated
using (bucket_id = 'project-images');
