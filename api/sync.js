// مزامنة المباريات والنتائج والترتيب من المصادر إلى Supabase.
// تُستدعى من المتصفح عند فتح الموقع إذا قدمت البيانات (مع خنق زمني)،
// وتكتب بمفتاح service_role الموجود بمتغيرات بيئة الخادم فقط.
//
// المصادر المتحقق منها فعليًا في 2026-12-19:
//  - ESPN (بدون مفتاح): دوري روشن ksa.1، آسيا النخبة afc.champions، آسيا 2 afc.cup
//    — نتيجة مباشرة ودقيقة من المصدر وترتيب.
//  - TheSportsDB (مفتاح مجاني 123): كأس الملك 5649 والسوبر 5650 معروفان عنده،
//    لكن مباريات الموسم الحالي رجعت فارغة بالمجاني وقت الفحص؛ تُجلب متى توفرت،
//    وبدون دقيقة مباشرة (النتيجة النهائية فقط متى نشرها).
//  - كأس الخليج: لا مصدر مجاني مباشر مؤكد وُجد؛ لا تُخترع مبارياته أو نتائجه.
const ESPN = 'https://site.api.espn.com/apis/site/v2/sports/soccer';
const ESPN_STANDINGS = 'https://site.api.espn.com/apis/v2/sports/soccer';
const SAUDI = ['Al Hilal','Al Nassr','Al Ittihad','Al Ahli','Al Qadsiah','Al Taawoun','Al Ettifaq','Neom','Al Shabab','Al Khaleej','Al Fayha','Al Fateh','Al Riyadh','Al Hazem','Al Kholood','Abha','Al Diriyah','Al Faisaly'];
const isSaudi = n => SAUDI.some(s => (n||'').toLowerCase().includes(s.toLowerCase().replace('Al ',''))) || /saudi|riyadh|jeddah/i.test(n||'');

const COMPS = [
  { key:'league',    espn:'ksa.1',         filter:null },
  { key:'acl_elite', espn:'afc.champions', filter:m => isSaudi(m.home)||isSaudi(m.away) },
  { key:'acl2',      espn:'afc.cup',       filter:m => /taawoun/i.test(m.home+' '+m.away) },
];
const TSDB = [ { key:'king', id:'5649' }, { key:'super', id:'5650' } ];

function espnMatch(comp, ev){
  const c = ev.competitions?.[0] || {};
  const home = c.competitors?.find(x=>x.homeAway==='home') || {};
  const away = c.competitors?.find(x=>x.homeAway==='away') || {};
  const st = ev.status?.type || {};
  const status = st.completed ? 'finished' : (st.state==='in' ? 'live' : 'scheduled');
  const note = (c.notes||[])[0]?.headline || '';
  const week = ev.week?.number;
  return {
    id:`espn:${comp.espn}:${ev.id}`, competition:comp.key,
    round_label: comp.key==='league' && week ? `الجولة ${week}` : (note || ev.season?.slug || 'المباريات'),
    round_sort: week || 0,
    home_team: home.team?.displayName || '؟', away_team: away.team?.displayName || '؟',
    home_logo: home.team?.logo || null, away_logo: away.team?.logo || null,
    home_saudi: isSaudi(home.team?.displayName), away_saudi: isSaudi(away.team?.displayName),
    group_label: null, kickoff: ev.date, status,
    home_score: status==='scheduled' ? null : Number(home.score ?? 0),
    away_score: status==='scheduled' ? null : Number(away.score ?? 0),
    minute: status==='live' ? (ev.status?.displayClock || null) : null,
    updated_at: new Date().toISOString(),
    _home: home.team?.displayName, _away: away.team?.displayName,
  };
}
async function fetchJson(url){ const r = await fetch(url); if(!r.ok) throw new Error(url+' '+r.status); return r.json(); }
async function matchDays(slug){
  // ESPN يرفض نطاقات التواريخ الطويلة، لكنه ينشر تقويم أيام المباريات بالموسم.
  const d = await fetchJson(`${ESPN}/${slug}/scoreboard`);
  const cal = d.leagues?.[0]?.calendar || [];
  if(cal.length && typeof cal[0]==='string')
    return cal.map(x=>x.slice(0,10).replaceAll('-',''));
  // بطولتا آسيا: التقويم مراحل لا أيام، ومبارياتهما الاثنين–الأربعاء غالبًا.
  const now=new Date(), y=now.getUTCMonth()>=6?now.getUTCFullYear():now.getUTCFullYear()-1, days=[];
  for(let t=Date.UTC(y,8,1); t<Date.UTC(y+1,5,1); t+=86400e3){
    const dow=new Date(t).getUTCDay();
    if(dow>=1&&dow<=3) days.push(new Date(t).toISOString().slice(0,10).replaceAll('-',''));
  }
  return days;
}
async function supa(path, method, body){
  const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`, {
    method, headers:{ apikey:process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization:`Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type':'application/json', Prefer:'resolution=merge-duplicates' },
    body: JSON.stringify(body) });
  if(!r.ok) throw new Error('supabase '+r.status+' '+(await r.text()).slice(0,200));
}
export default async function handler(req, res){
  if(!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)
    return res.status(500).json({ error:'متغيرات SUPABASE_URL وSUPABASE_SERVICE_ROLE_KEY غير مضبوطة بالخادم' });
  const report = {};
  try{
    for(const comp of COMPS){
      let rows=[];
      const days = await matchDays(comp.espn);
      for(let i=0;i<days.length;i+=16){
        const batch = await Promise.all(days.slice(i,i+16).map(day =>
          fetchJson(`${ESPN}/${comp.espn}/scoreboard?dates=${day}&limit=100`).catch(()=>({events:[]}))));
        for(const d of batch) rows.push(...(d.events||[]).map(ev=>espnMatch(comp,ev)));
      }
      if(comp.filter) rows = rows.filter(m=>comp.filter({home:m._home,away:m._away}));
      rows = [...new Map(rows.map(m=>[m.id,m])).values()]
        .sort((a,b)=>new Date(a.kickoff)-new Date(b.kickoff));
      if(comp.key==='league'){ // ESPN لا ينشر رقم الجولة: 9 مباريات بكل جولة زمنيًا
        rows.forEach((m,i)=>{ m.round_sort=Math.floor(i/9)+1; m.round_label=`الجولة ${m.round_sort}`; });
      }
      rows = rows.map(({_home,_away,...m})=>m);
      for(let i=0;i<rows.length;i+=200) await supa('matches','POST',rows.slice(i,i+200));
      report[comp.key]=rows.length;
      // الترتيب
      try{
        const s = await fetchJson(`${ESPN_STANDINGS}/${comp.espn}/standings`);
        const srows=[];
        for(const child of (s.children?.length?s.children:[s])){
          for(const e of (child.standings?.entries||[])){
            const stat=n=>Number(e.stats?.find(x=>x.name===n)?.value ?? 0);
            srows.push({ competition:comp.key, group_label:child.name||'',
              position:stat('rank')||srows.length+1, team:e.team?.displayName||'؟',
              logo:e.team?.logos?.[0]?.href||null, is_saudi:isSaudi(e.team?.displayName),
              played:stat('gamesPlayed'), won:stat('wins'), drawn:stat('ties'), lost:stat('losses'),
              gf:stat('pointsFor'), ga:stat('pointsAgainst'), points:stat('points'),
              updated_at:new Date().toISOString() });
          }
        }
        if(srows.length) await supa('standings','POST',srows);
        report[comp.key+'_standings']=srows.length;
      }catch(e){ report[comp.key+'_standings_error']=String(e.message||e); }
    }
    for(const comp of TSDB){
      const season = (()=>{const n=new Date();const y=n.getUTCMonth()>=6?n.getUTCFullYear():n.getUTCFullYear()-1;return `${y}-${y+1}`;})();
      const d = await fetchJson(`https://www.thesportsdb.com/api/v1/json/123/eventsseason.php?id=${comp.id}&s=${season}`);
      const rows=(d.events||[]).map(ev=>({
        id:`tsdb:${comp.id}:${ev.idEvent}`, competition:comp.key,
        round_label: ev.intRound ? `الدور ${ev.intRound}` : 'المباريات', round_sort:Number(ev.intRound||0),
        home_team:ev.strHomeTeam, away_team:ev.strAwayTeam,
        home_logo:ev.strHomeTeamBadge||null, away_logo:ev.strAwayTeamBadge||null,
        home_saudi:true, away_saudi:true, group_label:null,
        kickoff: ev.strTimestamp || `${ev.dateEvent}T${ev.strTime||'00:00:00'}Z`,
        status: ev.intHomeScore!=null ? 'finished':'scheduled',
        home_score: ev.intHomeScore!=null?Number(ev.intHomeScore):null,
        away_score: ev.intAwayScore!=null?Number(ev.intAwayScore):null,
        minute:null, updated_at:new Date().toISOString() }));
      if(rows.length) await supa('matches','POST',rows);
      report[comp.key]=rows.length;
    }
    report.gulf='لا مصدر مجاني مباشر مؤكد — لم تُجلب مباريات';
    res.status(200).json({ ok:true, report, at:new Date().toISOString() });
  }catch(e){ res.status(502).json({ ok:false, error:String(e.message||e), report }); }
}
