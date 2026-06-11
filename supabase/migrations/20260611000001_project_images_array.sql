alter table projects add column if not exists images text[] not null default '{}';
