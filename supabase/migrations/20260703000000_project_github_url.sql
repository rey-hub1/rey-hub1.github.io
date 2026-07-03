-- Optional GitHub repo link for open source projects
alter table projects
  add column if not exists github_url text;
