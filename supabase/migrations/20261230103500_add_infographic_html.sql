-- Add infographic_html column to public.projects for custom HTML/SVG infographics
alter table public.projects
  add column if not exists infographic_html text;
