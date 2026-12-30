-- Add product detail, media, and pricing columns to public.projects
alter table public.projects
  add column if not exists video_url text,
  add column if not exists setup_cost text not null default 'Quote pending',
  add column if not exists monthly_fee text not null default 'Quote pending',
  add column if not exists client_subscription_costs text[] not null default '{}',
  add column if not exists final_deliverables text[] not null default '{}';
