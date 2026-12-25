-- روابط فيديو الأهداف (تغريدة X مباشرة لكل هدف).
-- قراءة للأعضاء المسجلين، وكتابة/حذف للمشرف وحده (أقدم مشترك، نفس آلية التطبيق).
create table if not exists public.goal_videos(
  match_id text not null references public.matches(id) on delete cascade,
  goal_key text not null,
  video_url text not null check (video_url ~ '^https://(x\.com|twitter\.com)/[A-Za-z0-9_]+/status/[0-9]+'),
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now(),
  primary key(match_id, goal_key)
);
alter table public.goal_videos enable row level security;

drop policy if exists goal_videos_read on public.goal_videos;
create policy goal_videos_read on public.goal_videos
  for select to authenticated using (true);

drop policy if exists goal_videos_admin_insert on public.goal_videos;
create policy goal_videos_admin_insert on public.goal_videos
  for insert to authenticated
  with check (auth.uid() = (select id from public.profiles order by created_at, id limit 1));

drop policy if exists goal_videos_admin_update on public.goal_videos;
create policy goal_videos_admin_update on public.goal_videos
  for update to authenticated
  using (auth.uid() = (select id from public.profiles order by created_at, id limit 1))
  with check (auth.uid() = (select id from public.profiles order by created_at, id limit 1));

drop policy if exists goal_videos_admin_delete on public.goal_videos;
create policy goal_videos_admin_delete on public.goal_videos
  for delete to authenticated
  using (auth.uid() = (select id from public.profiles order by created_at, id limit 1));

revoke all on public.goal_videos from public, anon;
grant select, insert, update, delete on public.goal_videos to authenticated;
