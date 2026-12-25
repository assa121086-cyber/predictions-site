-- ملخص الجولة ستوري: لكل الأعضاء، أعداد مجمعة فقط.
-- يرجع نجم/نجوم الجولة (اسم+رمز+نادي مفضل+نقاط مجمعة) وتجميع كل مباراة
-- (عدد التوقعات وعدد/نسبة من أصابوها). لا يرجع أي توقع فردي أو أرقام
-- اختارها أي مشترك، وجدول predictions يبقى مغلقًا بـRLS كما هو.
-- نفس منطق round_summary دون قيد المشرف، لأن الستوري لكل الأعضاء.
drop function if exists public.round_story(text[]);
create function public.round_story(p_match_ids text[])
returns jsonb
language plpgsql security definer set search_path=public stable as $$
begin
  if auth.uid() is null then
    raise exception 'سجل دخولك أولًا';
  end if;

  return (
  with chosen as (
    select m.*
    from public.matches m
    where m.id = any(p_match_ids)
      and m.status='finished'
      and m.home_score is not null
      and m.away_score is not null
  ),
  scored as (
    select p.user_id, p.match_id,
      (case
         when p.home_goals=m.home_score and p.away_goals=m.away_score then 3
         when sign(p.home_goals-p.away_goals)=sign(m.home_score-m.away_score) then 1
         else 0 end) * (case when p.is_joker then 2 else 1 end) as pts,
      (p.home_goals=m.home_score and p.away_goals=m.away_score) as exact,
      (sign(p.home_goals-p.away_goals)=sign(m.home_score-m.away_score)) as correct
    from public.predictions p
    join chosen m on m.id=p.match_id
  ),
  user_points as (
    select pr.display_name, pr.avatar_type, pr.favorite_team,
      coalesce(sum(s.pts),0)::bigint as points,
      count(s.match_id)::bigint as predictions,
      count(s.match_id) filter (where s.exact)::bigint as exact_predictions
    from public.profiles pr
    left join scored s on s.user_id=pr.id
    where coalesce(pr.withdrawn,false)=false
    group by pr.id, pr.display_name, pr.avatar_type, pr.favorite_team
  ),
  match_agg as (
    select m.id as match_id,
      count(s.match_id)::bigint as total_predictions,
      count(s.match_id) filter (where s.correct)::bigint as correct_predictions,
      count(s.match_id) filter (where s.exact)::bigint as exact_predictions
    from chosen m
    left join scored s on s.match_id=m.id
    group by m.id
  )
  select jsonb_build_object(
    'stars', coalesce((
      select jsonb_agg(to_jsonb(u) order by u.points desc, u.exact_predictions desc, u.display_name)
      from user_points u
      where u.points = (select max(points) from user_points)
        and u.predictions > 0
    ), '[]'::jsonb),
    'matches', coalesce((
      select jsonb_agg(to_jsonb(a)) from match_agg a
    ), '[]'::jsonb),
    'exact_total', coalesce((select sum(exact_predictions) from match_agg),0)
  )
  );
end $$;
revoke execute on function public.round_story(text[]) from public, anon;
grant execute on function public.round_story(text[]) to authenticated;
