-- لعبة تحدي الكرة الطائرة: أعلى رقم لكل مستخدم باليوم (للمتعة فقط)
create table if not exists public.mini_game_scores(
  user_id uuid references public.profiles(id) on delete cascade,
  day date not null,
  score int not null default 0,
  primary key(user_id,day));
alter table public.mini_game_scores enable row level security;
drop policy if exists "read game scores" on public.mini_game_scores;
create policy "read game scores" on public.mini_game_scores
  for select to authenticated using(true);
drop policy if exists "own game score" on public.mini_game_scores;
create policy "own game score" on public.mini_game_scores
  for all to authenticated using(auth.uid()=user_id) with check(auth.uid()=user_id);
grant select,insert,update on public.mini_game_scores to authenticated;
