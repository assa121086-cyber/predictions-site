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
//  - السوبر وكأس الملك وكأس الخليج: بذرة مباريات مؤكدة أدناه (SEEDS) تُكتب كل
//    مزامنة، ونتائج TheSportsDB متى توفرت تُدمج عليها بنفس المعرف دون تكرار.
//    موعدا الخليج (الجولة 6): نيوم × الشباب العماني 2027-02-16 19:30 UTC
//    والاتفاق × أربيل 2027-02-17 18:30 UTC، باتفاق مصادر الجداول
//    (footybite.live وpinthedate.com وshutli.com) في 2026-12-19.
const ESPN = 'https://site.api.espn.com/apis/site/v2/sports/soccer';
const ESPN_STANDINGS = 'https://site.api.espn.com/apis/v2/sports/soccer';
// مطابقة دقيقة بالاسم الكامل فقط (بعد توحيد الشرطات والمسافات)، دون مطابقة
// جزئية: «Shabab Al Ahli» الإماراتي و«Al Shabab (Oman)» و«Al Nasr (UAE)»
// و«Al-Faisaly SC» الأردني و«Al Wahda FC» الإماراتي ليست سعودية.
const normSaudiName = n => (n||'').toLowerCase().replace(/[-_'’]/g,' ').replace(/\./g,'').replace(/\s+/g,' ').trim();
const SAUDI_TEAMS = new Set([
  'Al Hilal','Al Hilal Saudi','Al Nassr','Al Nassr Saudi','Al Ittihad','Al Ittihad Jeddah',
  'Al Ahli','Al Ahli Saudi','Al Ahli Jeddah','Al Qadsiah','Al Qadisiyah','Al Taawoun',
  'Al Ettifaq','Neom','Neom SC','Al Shabab','Al Khaleej','Al Fayha','Al Fateh','Al Riyadh',
  'Al Hazem','Al Kholood','Abha','Al Diriyah','Al Faisaly','Al Orubah','Al Orobah',
  'Al Akhdoud','Al Jabalain','Al Wehda','Al Ula',
].map(normSaudiName));
const isSaudi = n => SAUDI_TEAMS.has(normSaudiName(n));
const isTaawoun = n => ['al taawoun','al taawoun fc'].includes(normSaudiName(n));

const COMPS = [
  { key:'league',    espn:'ksa.1',         filter:null },
  { key:'acl_elite', espn:'afc.champions', filter:m => isSaudi(m.home)||isSaudi(m.away) },
  { key:'acl2',      espn:'afc.cup',       filter:m => isTaawoun(m.home)||isTaawoun(m.away) },
];
const TSDB = [ { key:'king', id:'5649' }, { key:'super', id:'5650' } ];


// بذرة مؤكدة: الأوقات بتوقيت الرياض (+03:00). النهائي لا يُضاف قبل معرفة طرفيه.
const seed = (id, competition, round_label, round_sort, home, away, kickoffRiyadh) => ({
  id, competition, round_label, round_sort,
  home_team: home, away_team: away, home_logo: null, away_logo: null,
  home_saudi: isSaudi(home), away_saudi: isSaudi(away), group_label: null,
  kickoff: new Date(kickoffRiyadh).toISOString(), status: 'scheduled',
  home_score: null, away_score: null, minute: null,
  updated_at: new Date().toISOString(),
});
const SEEDS = [
  seed('seed:super:sf1','super','نصف النهائي',1,'Al Qadsiah','Al Ahli','2026-12-19T19:00:00+03:00'),
  seed('seed:super:sf2','super','نصف النهائي',1,'Al Nassr','Al Kholood','2026-12-20T19:00:00+03:00'),
  seed('seed:king:r16:1','king','دور الـ16',16,'Al Orubah','Al Akhdoud','2027-01-11T16:50:00+03:00'),
  seed('seed:king:r16:2','king','دور الـ16',16,'Al Jabalain','Al Ittihad','2027-01-11T16:50:00+03:00'),
  seed('seed:king:r16:3','king','دور الـ16',16,'Al Riyadh','Al Fayha','2027-01-11T20:00:00+03:00'),
  seed('seed:king:r16:4','king','دور الـ16',16,'Al Hilal','Al Hazem','2027-01-11T20:00:00+03:00'),
  seed('seed:king:r16:5','king','دور الـ16',16,'Al Taawoun','Al Wehda','2027-01-12T16:50:00+03:00'),
  seed('seed:king:r16:6','king','دور الـ16',16,'Al Ahli','Al Ula','2027-01-12T17:05:00+03:00'),
  seed('seed:king:r16:7','king','دور الـ16',16,'Al Nassr','Al Kholood','2027-01-12T20:00:00+03:00'),
  seed('seed:king:r16:8','king','دور الـ16',16,'Al Qadsiah','Neom','2027-01-12T20:00:00+03:00'),
  seed('seed:gulf:r6:neom','gulf','الجولة 6',6,'Neom','Al Shabab (Oman)','2027-02-16T22:30:00+03:00'),
  seed('seed:gulf:r6:ettifaq','gulf','الجولة 6',6,'Al Ettifaq','Erbil','2027-02-17T21:30:00+03:00'),
];

// بذرة ترتيب كأس الخليج بعد الجولة 5 (لعب 5 لكل فريق): المجموعتان أ وج من لقطات
// عبدالله، والمجموعة ب والفوز/التعادل/الخسارة مؤكدة من GSA عبر ويكيبيديا
// وFlashscore وScoreHub (اتفقت كلها) في 2026-12-19.
const gulfRow=(group_label,position,team,won,drawn,lost,gf,ga,points)=>({
  competition:'gulf',group_label,position,team,logo:null,
  is_saudi:['Neom','Al Ettifaq'].includes(team),
  played:5,won,drawn,lost,gf,ga,points,updated_at:new Date().toISOString()});
const GULF_STANDINGS=[
  gulfRow('المجموعة أ',1,'Al Duhail',3,1,1,10,8,10),
  gulfRow('المجموعة أ',2,'Neom',3,0,2,11,6,9),
  gulfRow('المجموعة أ',3,'Al Shabab (Oman)',2,1,2,10,8,7),
  gulfRow('المجموعة أ',4,'Shaab Hadramaut',1,0,4,3,12,3),
  gulfRow('المجموعة ب',1,'Al Nasr (UAE)',4,0,1,11,4,12),
  gulfRow('المجموعة ب',2,'Al Riffa',2,1,2,10,9,7),
  gulfRow('المجموعة ب',3,'Qatar SC',2,1,2,6,9,7),
  gulfRow('المجموعة ب',4,'Al Zawraa',0,2,3,3,8,2),
  gulfRow('المجموعة ج',1,'Al Ettifaq',4,0,1,8,5,12),
  gulfRow('المجموعة ج',2,'Ajman',3,0,2,10,9,9),
  gulfRow('المجموعة ج',3,'Erbil',2,1,2,14,8,7),
  gulfRow('المجموعة ج',4,'Kazma',0,1,4,3,13,1),
];
const normTeam = n => (n||'').toLowerCase().replace(/[^a-z]/g,'');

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
async function supaGet(path){
  const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`, {
    headers:{ apikey:process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization:`Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}` } });
  if(!r.ok) throw new Error('supabase '+r.status+' '+(await r.text()).slice(0,200));
  return r.json();
}
async function supaDelete(path){
  const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`, {
    method:'DELETE', headers:{ apikey:process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization:`Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}` } });
  if(!r.ok) throw new Error('supabase '+r.status+' '+(await r.text()).slice(0,200));
}
const inList = ids => `in.(${ids.map(id=>'"'+String(id).replaceAll('"','')+'"').join(',')})`;
// تنظيف البطاقات الخاطئة القديمة: مباريات آسيا النخبة بلا طرف سعودي حقيقي،
// وآسيا 2 بلا التعاون. أي مباراة عليها توقعات تُتخطى ولا تُحذف أبدًا.
async function cleanupAcl(report){
  const rows = await supaGet('matches?select=id,competition,home_team,away_team&competition=in.(acl_elite,acl2)&limit=10000');
  const bad = rows.filter(m => m.competition==='acl_elite'
    ? !(isSaudi(m.home_team)||isSaudi(m.away_team))
    : !(isTaawoun(m.home_team)||isTaawoun(m.away_team)));
  report.cleaned_acl = 0; report.cleaned_acl_skipped_predictions = 0;
  if(!bad.length) return;
  const predicted = new Set();
  for(let i=0;i<bad.length;i+=50){
    const preds = await supaGet(`predictions?select=match_id&match_id=${inList(bad.slice(i,i+50).map(m=>m.id))}&limit=10000`);
    preds.forEach(p=>predicted.add(p.match_id));
  }
  const deletable = bad.filter(m=>!predicted.has(m.id)).map(m=>m.id);
  report.cleaned_acl_skipped_predictions = bad.length - deletable.length;
  for(let i=0;i<deletable.length;i+=50)
    await supaDelete(`matches?id=${inList(deletable.slice(i,i+50))}`);
  report.cleaned_acl = deletable.length;
}
// آسيا النخبة وآسيا 2: ESPN يسمّي المرحلة كلها league-stage/group-stage من
// سبتمبر إلى فبراير، فلو بقيت كما هي فتحت التوقعات كلها من أول الموسم.
// نقسّمها جولات زمنية: فاصل أكثر من 5 أيام بين مباراتين متتاليتين = جولة
// جديدة، مرقّمة من أول الموسم (النخبة 1..8 وآسيا 2 مجموعاتها 1..6)،
// فتفتح توقعات كل جولة قبل أول مباراة فيها بيوم مثل بقية البطولات.
// أدوار خروج المغلوب (الذهاب/الإياب إلخ) تبقى كما هي دون مساس.
// نفس المنطق مكرر في app.js (normalizeAsiaRounds) — حدّثهما معًا.
function assignAsiaRounds(rows){
  let round=0, prev=null;
  for(const m of rows){ // rows مرتبة زمنيًا ومفلترة أصلًا (سعودي/التعاون فقط)
    if(!/(league|group)[- ]stage$/i.test(m.round_label||'')) continue;
    if(prev===null || +new Date(m.kickoff)-prev > 5*86400e3) round++;
    prev=+new Date(m.kickoff);
    m.round_sort=round; m.round_label=`الجولة ${round}`;
  }
}
export default async function handler(req, res){
  if(!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)
    return res.status(500).json({ error:'متغيرات SUPABASE_URL وSUPABASE_SERVICE_ROLE_KEY غير مضبوطة بالخادم' });
  const report = {}; const logoMap = {};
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
      }else{ // آسيا النخبة وآسيا 2: تقسيم مرحلة الدوري/المجموعات إلى جولات مرقّمة
        assignAsiaRounds(rows);
      }
      rows = rows.map(({_home,_away,...m})=>m);
      for(const m of rows){ if(m.home_logo) logoMap[normTeam(m.home_team)]=m.home_logo;
        if(m.away_logo) logoMap[normTeam(m.away_team)]=m.away_logo; }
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
    await cleanupAcl(report);
    // حالة المباريات المبذورة الحالية: ما بدأ أو انتهى لا يُعاد إلى scheduled أبدًا
    const existing = await supaGet(`matches?select=id,status&id=in.(${SEEDS.map(x=>'"'+x.id+'"').join(',')})`);
    const started = new Set(existing.filter(x=>x.status==='live'||x.status==='finished').map(x=>x.id));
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
      // دمج نتيجة المصدر على البذرة نفسها إن طابقت مباراة مبذورة، منعًا للتكرار
      for(const r of rows){
        const sd = SEEDS.find(x=>x.competition===comp.key
          && normTeam(x.home_team)===normTeam(r.home_team)
          && normTeam(x.away_team)===normTeam(r.away_team)
          && Math.abs(+new Date(x.kickoff)-+new Date(r.kickoff)) < 3*86400e3);
        if(sd) Object.assign(r,{id:sd.id,round_label:sd.round_label,round_sort:sd.round_sort,
          home_team:sd.home_team,away_team:sd.away_team,kickoff:sd.kickoff});
      }
      const safe = rows.filter(r=>!(started.has(r.id)&&r.status==='scheduled'));
      if(safe.length) await supa('matches','POST',safe);
      report[comp.key]=safe.length;
    }
    // كتابة البذرة كل مزامنة دون مسح مباراة بدأت أو انتهت:
    // تُتخطى أي مباراة حالتها الحالية live/finished فلا تعود scheduled ولا تُصفّر نتيجتها.
    const seedRows = SEEDS.filter(x=>!started.has(x.id)).map(x=>({...x,
      home_logo: logoMap[normTeam(x.home_team)] || null,
      away_logo: logoMap[normTeam(x.away_team)] || null,
      updated_at: new Date().toISOString() }));
    if(seedRows.length) await supa('matches','POST',seedRows);
    report.seeds = seedRows.length; report.seeds_preserved = started.size;
    const gulfRows=GULF_STANDINGS.map(r=>({...r,logo:logoMap[normTeam(r.team)]||null,updated_at:new Date().toISOString()}));
    await supa('standings','POST',gulfRows);
    report.gulf_standings=gulfRows.length;
    res.status(200).json({ ok:true, report, at:new Date().toISOString() });
  }catch(e){ res.status(502).json({ ok:false, error:String(e.message||e), report }); }
}
