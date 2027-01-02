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


// بذرة مؤكدة: الأوقات بتوقيت الرياض (+03:00). نهائي السوبر يُضاف تلقائيًا
// بـensureSuperFinal بعد انتهاء نصفَي النهائي ومعرفة الفائزَين.
const seed = (id, competition, round_label, round_sort, home, away, kickoffRiyadh) => ({
  id, competition, round_label, round_sort,
  home_team: home, away_team: away, home_logo: null, away_logo: null,
  home_saudi: isSaudi(home), away_saudi: isSaudi(away), group_label: null,
  kickoff: new Date(kickoffRiyadh).toISOString(), status: 'scheduled',
  home_score: null, away_score: null, minute: null, venue: null, channel: null,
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
// شعارات كل الفرق لموسم 2026-2027 (92 فريقًا بالمباريات والترتيب)،
// جمعت وتحقق منها في 2026-12-19 من Sofascore (بحث كل فريق ببلده،
// واستبعاد النساء والفئات السنية وكرة الصالات والسلة واليد عند التشابه)،
// وكل رابط ردّ 200 بصورة فعلية. رُوجعت بصريًا شعارات روشن الـ18
// والمتشابهات: شباب الأهلي الإماراتي، الشباب العماني، النصر الإماراتي،
// الوحدة السعودي/الإماراتي، الفيصلي السعودي/الأردني، النهضة العماني.
// نفس الخريطة في app.js وapi/sync.js — حدّثهما معًا.
const TEAM_LOGOS={'Abha':'https://img.sofascore.com/api/v1/team/168090/image','Adelaide United FC':'https://img.sofascore.com/api/v1/team/2946/image','Ajman':'https://img.sofascore.com/api/v1/team/58687/image','Al Ahli':'https://img.sofascore.com/api/v1/team/34469/image','Al Ain':'https://img.sofascore.com/api/v1/team/37082/image','Al Akhdoud':'https://img.sofascore.com/api/v1/team/336456/image','Al Diriyah':'https://img.sofascore.com/api/v1/team/853574/image','Al Duhail':'https://img.sofascore.com/api/v1/team/44441/image','Al Ettifaq':'https://img.sofascore.com/api/v1/team/34318/image','Al Faisaly':'https://img.sofascore.com/api/v1/team/56035/image','Al Fateh':'https://img.sofascore.com/api/v1/team/56023/image','Al Fayha':'https://img.sofascore.com/api/v1/team/168094/image','Al Hazem':'https://img.sofascore.com/api/v1/team/168086/image','Al Hilal':'https://img.sofascore.com/api/v1/team/21895/image','Al Ittihad':'https://img.sofascore.com/api/v1/team/34315/image','Al Jabalain':'https://img.sofascore.com/api/v1/team/213003/image','Al Jazira Club':'https://img.sofascore.com/api/v1/team/8090/image','Al Khaleej':'https://img.sofascore.com/api/v1/team/167228/image','Al Kholood':'https://img.sofascore.com/api/v1/team/269199/image','Al Nasr (UAE)':'https://img.sofascore.com/api/v1/team/46332/image','Al Nassr':'https://img.sofascore.com/api/v1/team/23400/image','Al Orubah':'https://img.sofascore.com/api/v1/team/114259/image','Al Qadsiah':'https://img.sofascore.com/api/v1/team/56027/image','Al Riffa':'https://img.sofascore.com/api/v1/team/40659/image','Al Riyadh':'https://img.sofascore.com/api/v1/team/168088/image','Al Sadd':'https://img.sofascore.com/api/v1/team/39733/image','Al Shabab':'https://img.sofascore.com/api/v1/team/34313/image','Al Shabab (Oman)':'https://img.sofascore.com/api/v1/team/57449/image','Al Taawoun':'https://img.sofascore.com/api/v1/team/56021/image','Al Ula':'https://img.sofascore.com/api/v1/team/853576/image','Al Wahda FC':'https://img.sofascore.com/api/v1/team/264115/image','Al Wasl':'https://img.sofascore.com/api/v1/team/47674/image','Al Wehda':'https://img.sofascore.com/api/v1/team/32994/image','Al Zawraa':'https://img.sofascore.com/api/v1/team/35888/image','Al-Faisaly SC':'https://img.sofascore.com/api/v1/team/47482/image','Al-Gharafa':'https://img.sofascore.com/api/v1/team/34312/image','Al-Hussein SC':'https://img.sofascore.com/api/v1/team/530546/image','Al-Khaldiya SC':'https://img.sofascore.com/api/v1/team/371631/image','Al-Muharraq SC':'https://img.sofascore.com/api/v1/team/45474/image','Al-Nahda Club':'https://img.sofascore.com/api/v1/team/40648/image','Al-Quwa Al-Jawiya':'https://img.sofascore.com/api/v1/team/213877/image','Al-Rayyan SC':'https://img.sofascore.com/api/v1/team/40660/image','Al-Seeb Club':'https://img.sofascore.com/api/v1/team/71044/image','Al-Shamal':'https://img.sofascore.com/api/v1/team/247015/image','Al-Shorta SC':'https://img.sofascore.com/api/v1/team/61532/image','Arkadag FK':'https://img.sofascore.com/api/v1/team/469420/image','BG Pathum United':'https://img.sofascore.com/api/v1/team/35607/image','Beijing Guoan':'https://img.sofascore.com/api/v1/team/3376/image','Buriram United':'https://img.sofascore.com/api/v1/team/34218/image','Cong An Ha Noi':'https://img.sofascore.com/api/v1/team/193616/image','Daejeon Hana Citizen FC':'https://img.sofascore.com/api/v1/team/7645/image','East Bengal FC':'https://img.sofascore.com/api/v1/team/40655/image','Erbil':'https://img.sofascore.com/api/v1/team/35889/image','Esteghlal FC':'https://img.sofascore.com/api/v1/team/34316/image','FC Nasaf':'https://img.sofascore.com/api/v1/team/497449/image','FC Seoul':'https://img.sofascore.com/api/v1/team/7646/image','Gamba Osaka':'https://img.sofascore.com/api/v1/team/3138/image','Gangwon FC':'https://img.sofascore.com/api/v1/team/34220/image','Gol Gohar Sirjan FC':'https://img.sofascore.com/api/v1/team/275525/image','Jeonbuk Hyundai Motors':'https://img.sofascore.com/api/v1/team/6908/image','Johor Darul Ta\'zim':'https://img.sofascore.com/api/v1/team/3327/image','Kashima Antlers':'https://img.sofascore.com/api/v1/team/3134/image','Kashiwa Reysol':'https://img.sofascore.com/api/v1/team/3140/image','Kazma':'https://img.sofascore.com/api/v1/team/40654/image','Kitchee SC':'https://img.sofascore.com/api/v1/team/42199/image','Kuching City':'https://img.sofascore.com/api/v1/team/338334/image','Kuwait SC':'https://img.sofascore.com/api/v1/team/32525/image','Kyoto Sanga':'https://img.sofascore.com/api/v1/team/3149/image','Lion City Sailors FC':'https://img.sofascore.com/api/v1/team/551618/image','Machida Zelvia':'https://img.sofascore.com/api/v1/team/44409/image','Melbourne Victory':'https://img.sofascore.com/api/v1/team/5970/image','Neftchi Fergana':'https://img.sofascore.com/api/v1/team/36256/image','Neom':'https://img.sofascore.com/api/v1/team/530631/image','Neom SC':'https://img.sofascore.com/api/v1/team/530631/image','Newcastle Jets':'https://img.sofascore.com/api/v1/team/2934/image','PKR Svay Rieng':'https://img.sofascore.com/api/v1/team/153474/image','Pakhtakor':'https://img.sofascore.com/api/v1/team/34310/image','Persib Bandung':'https://img.sofascore.com/api/v1/team/64289/image','Phnom Penh Crown FC':'https://img.sofascore.com/api/v1/team/35605/image','Pohang Steelers':'https://img.sofascore.com/api/v1/team/7650/image','Port FC':'https://img.sofascore.com/api/v1/team/40661/image','Qatar SC':'https://img.sofascore.com/api/v1/team/25914/image','Ratchaburi FC':'https://img.sofascore.com/api/v1/team/85743/image','Shaab Hadramaut':'https://img.sofascore.com/api/v1/team/1260168/image','Shabab Al Ahli':'https://img.sofascore.com/api/v1/team/264111/image','Shanghai Port FC':'https://img.sofascore.com/api/v1/team/41537/image','Shanghai Shenhua FC':'https://img.sofascore.com/api/v1/team/3373/image','Tai Po FC':'https://img.sofascore.com/api/v1/team/40662/image','Tampines Rovers FC':'https://img.sofascore.com/api/v1/team/3043/image','The Cong-Viettel FC':'https://img.sofascore.com/api/v1/team/231270/image','Tractor':'https://img.sofascore.com/api/v1/team/53715/image','Vissel Kobe':'https://img.sofascore.com/api/v1/team/3146/image'};
const logoFor=n=>TEAM_LOGOS[n]||null;
const normTeam = n => (n||'').toLowerCase().replace(/[^a-z]/g,'');

function espnMatch(comp, ev){
  const c = ev.competitions?.[0] || {};
  const home = c.competitors?.find(x=>x.homeAway==='home') || {};
  const away = c.competitors?.find(x=>x.homeAway==='away') || {};
  const st = ev.status?.type || {};
  const postponed = /postpon|cancel|suspend/i.test((st.name||'')+' '+(st.description||''));
  const status = postponed ? 'postponed' : st.completed ? 'finished' : (st.state==='in' ? 'live' : 'scheduled');
  const note = (c.notes||[])[0]?.headline || '';
  const week = ev.week?.number;
  return {
    id:`espn:${comp.espn}:${ev.id}`, competition:comp.key,
    round_label: comp.key==='league' && week ? `الجولة ${week}` : (note || ev.season?.slug || 'المباريات'),
    round_sort: week || 0,
    home_team: home.team?.displayName || '؟', away_team: away.team?.displayName || '؟',
    home_logo: logoFor(home.team?.displayName) || home.team?.logo || null, away_logo: logoFor(away.team?.displayName) || away.team?.logo || null,
    home_saudi: isSaudi(home.team?.displayName), away_saudi: isSaudi(away.team?.displayName),
    group_label: null, kickoff: ev.date, status,
    home_score: status==='scheduled' ? null : Number(home.score ?? 0),
    away_score: status==='scheduled' ? null : Number(away.score ?? 0),
    venue: c.venue?.fullName || null,
    channel: (c.broadcasts||[]).map(b=>b.names?.join('، ')).filter(Boolean).join('، ')
      || (c.geoBroadcasts||[]).map(b=>b.media?.shortName).filter(Boolean).join('، ') || null,
    // استراحة الشوطين حالة واحدة صريحة من المصدر، لا دقيقة 45' تتعارض
    // مع «استراحة» من مصدر آخر بنفس اللحظة.
    minute: home.shootoutScore!=null&&away.shootoutScore!=null
      ? `ركلات الترجيح ${home.shootoutScore}-${away.shootoutScore}`
      : (status==='live'
        ? (/halftime|half.?time/i.test((st.name||'')+' '+(st.description||'')+' '+(st.detail||''))
          ? 'استراحة' : (ev.status?.displayClock || null))
        : null),
    updated_at: new Date().toISOString(),
    _home: home.team?.displayName, _away: away.team?.displayName,
  };
}
async function fetchJson(url){ const r = await fetch(url,{headers:{'User-Agent':'Mozilla/5.0','Accept':'application/json'}});
  if(!r.ok) throw new Error(url+' '+r.status); return r.json(); }
async function matchDays(slug){
  // ESPN يرفض نطاقات التواريخ الطويلة، لكنه ينشر تقويم أيام المباريات بالموسم.
  const d = await fetchJson(`${ESPN}/${slug}/scoreboard`);
  const cal = d.leagues?.[0]?.calendar || [];
  if(cal.length && typeof cal[0]==='string')
    return cal.map(x=>x.slice(0,10).replaceAll('-',''));
  // بطولتا آسيا: التقويم مراحل لا أيام. مبارياتهما الاثنين–الأربعاء غالبًا،
  // لكن المؤجلة قد تُلعب أي يوم (النصر × الوصل أُجّلت من الجولة 3 إلى الأحد
  // 2026-12-27 ففاتها حصر الاثنين–الأربعاء أصلًا ولم تدخل الموقع إلا يدويًا).
  // نجلب كل الأيام ضمن ±60 يومًا من اليوم (نافذة إعلان مواعيد المؤجلات
  // ولعبها) والاثنين–الأربعاء لبقية الموسم، حتى لا تتضخم المزامنة الكاملة
  // فوق مهلة الدالة. مؤجلة تُعلن أبعد من 60 يومًا تدخل النافذة قبل لعبها.
  const now=new Date(), y=now.getUTCMonth()>=6?now.getUTCFullYear():now.getUTCFullYear()-1, days=[];
  for(let t=Date.UTC(y,8,1); t<Date.UTC(y+1,5,1); t+=86400e3){
    const dow=new Date(t).getUTCDay();
    if((dow>=1&&dow<=3)||Math.abs(t-Date.now())<=60*86400e3)
      days.push(new Date(t).toISOString().slice(0,10).replaceAll('-',''));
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
    // مؤجلة مثبّتة بـASIA_FIXES لا تدخل العدّاد ولا تحدّث prev، وإلا
    // صارت جولة وهمية وأزاحت ترقيم كل الجولات بعدها (فبراير).
    if(ASIA_FIXES.some(f=>normTeam(f.home)===normTeam(m.home_team)
      && normTeam(f.away)===normTeam(m.away_team)
      && String(m.kickoff).slice(0,10)===f.date)) continue;
    if(prev===null || +new Date(m.kickoff)-prev > 5*86400e3) round++;
    prev=+new Date(m.kickoff);
    m.round_sort=round; m.round_label=`الجولة ${round}`;
  }
}
// مباراة آسيوية مؤجلة خارج نافذة جولتها الزمنية: الترقيم الزمني وحده
// يسمّيها جولة جديدة ويزيح ما بعدها. النصر × الوصل من الجولة 3 ولُعبت
// الأحد 2026-12-27 بعد الجولة 6، فتُثبَّت جولتها هنا صراحة.
const ASIA_FIXES=[
  {home:'Al Nassr',away:'Al Wasl',date:'2026-12-27',label:'الجولة 3',sort:3},
];
function applyAsiaFixes(rows){
  for(const m of rows){
    const fix=ASIA_FIXES.find(f=>normTeam(f.home)===normTeam(m.home_team)
      && normTeam(f.away)===normTeam(m.away_team)
      && String(m.kickoff).slice(0,10)===f.date);
    if(fix){ m.round_label=fix.label; m.round_sort=fix.sort; }
  }
}
// مطابقة طبيعية بين صف مصدر وصف مخزّن لنفس المباراة وإن اختلف المعرف:
// نفس البطولة والفريقين (بنفس الاتجاه أو معكوسًا) ووقت بداية متقارب.
// تُستخدم لدمج صف ESPN على صف أُضيف يدويًا (seed:...) بدل إنشاء نسخة
// ثانية بلا توقعات، ولتحديث ذلك الصف حيًا من ESPN لا من الاحتياطي فقط.
function fixtureMatch(a,b,maxDiffMs){
  if(!a||!b||a.competition!==b.competition) return null;
  if(Math.abs(+new Date(a.kickoff)-+new Date(b.kickoff))>maxDiffMs) return null;
  const same=sofaTeamEq(a.home_team,b.home_team)&&sofaTeamEq(a.away_team,b.away_team);
  const swapped=!same&&sofaTeamEq(a.home_team,b.away_team)&&sofaTeamEq(a.away_team,b.home_team);
  return same?{swapped:false}:swapped?{swapped:true}:null;
}
// مؤجلتا الجولة 9 (الاثنين 21 ديسمبر 2026: الرياض × الهلال والاتحاد × الشباب)
// كانتا تقعان بالترقيم الزمني كل 9 مباريات داخل «الجولة 16»، ومباراتا افتتاح
// الجولة 16 الحقيقية (15 ديسمبر: الحزم × القادسية والأهلي × الاتفاق) داخل
// «الجولة 15». نستثني الأربع تحديدًا بالفريقين والتاريخ، فيصير للجولة 16
// مبارياتها التسع الحقيقية، والمؤجلتان «الجولة 9 المؤجلة» تفتح توقعاتها
// قبل أولهما بيوم (20 ديسمبر 5:45 م) مثل قاعدة كل الجولات.
// نفس الاستثناء مكرر في app.js (normalizeLeagueRounds) — حدّثهما معًا.
const LEAGUE_FIXES=[
  {home:'Al Riyadh',away:'Al Hilal',date:'2026-12-21',label:'الجولة 9 المؤجلة',sort:9},
  {home:'Al Ittihad',away:'Al Shabab',date:'2026-12-21',label:'الجولة 9 المؤجلة',sort:9},
  {home:'Al Hazem',away:'Al Qadsiah',date:'2026-12-15',label:'الجولة 16',sort:16},
  {home:'Al Ahli',away:'Al Ettifaq',date:'2026-12-15',label:'الجولة 16',sort:16},
];
function applyLeagueFixes(rows){
  for(const m of rows){
    const fix=LEAGUE_FIXES.find(f=>normTeam(f.home)===normTeam(m.home_team)
      && normTeam(f.away)===normTeam(m.away_team)
      && String(m.kickoff).slice(0,10)===f.date);
    if(fix){ m.round_label=fix.label; m.round_sort=fix.sort; }
  }
}

// ---------- المزامنة الحية الخفيفة (?live=1) ----------
// تجلب فقط مباريات نافذة اليوم الحية: ESPN للدوري وآسيا النخبة وآسيا 2
// (scoreboard بتاريخ اليوم)، وSofascore للسوبر وكأس الملك وكأس الخليج
// (واحتياطيًا لأي مباراة لم يحدّثها ESPN). الدقيقة دائمًا من المصدر:
// ESPN displayClock، وSofascore من status.description و
// time.currentPeriodStartTimestamp + time.initial. إن غابت الدقيقة من
// المصدر تبقى null وتُعرض «مباشر» فقط — لا تُحسب من ساعة الجهاز أبدًا.
// النتائج النهائية لا ترجع: المرشحات تستثني finished أصلًا، ولا يُكتب
// scheduled فوق live. فشل أي مصدر يُسجَّل بالتقرير ولا يكسر الباقي.
const SOFA='https://www.sofascore.com/api/v1';
const SOFA_ALIAS={qadisiyah:'qadsiah',qadisiya:'qadsiah',khulood:'kholood',orobah:'orubah',wahda:'wehda',ittifaq:'ettifaq',jeddah:'',riyadh:'',taawon:'taawoun',taawun:'taawoun',fateh:'fateh'};
function sofaNorm(n){
  let s=normSaudiName(String(n||'').replace(/\([^)]*\)/g,' '));
  s=s.split(' ').filter(t=>!['al','fc','sc','club','the'].includes(t))
     .map(t=>t in SOFA_ALIAS?SOFA_ALIAS[t]:t).filter(Boolean).join(' ');
  return s;
}
const sofaTeamEq=(a,b)=>sofaNorm(a)===sofaNorm(b)&&sofaNorm(a)!=='';
function sofaMinute(ev,nowSec){
  const desc=ev.status?.description||'', t=ev.time||{};
  if(/halftime/i.test(desc)) return 'استراحة';
  if(/penalt/i.test(desc)){
    const hp=ev.homeScore?.penalties, ap=ev.awayScore?.penalties;
    return hp!=null&&ap!=null?`ركلات الترجيح ${hp}-${ap}`:'ركلات الترجيح';
  }
  if(!t.currentPeriodStartTimestamp) return null; // Started بلا وقت فعلي
  const base=t.initial ?? (/2nd extra/i.test(desc)?6300:/1st extra|extra time/i.test(desc)?5400:/2nd half/i.test(desc)?2700:0);
  const cap=/2nd extra/i.test(desc)?120:/1st extra|extra time/i.test(desc)?105:/2nd half/i.test(desc)?90:45;
  const m=Math.max(1,Math.floor((base+Math.max(0,nowSec-t.currentPeriodStartTimestamp))/60));
  return m>cap?`${cap}+${m-cap}`:String(m);
}
// يرجع تحديثًا {status,home_score,away_score,minute} أو null إن لا تغيير موثوق
function sofaUpdate(m,ev,swapped,nowSec){
  const type=ev.status?.type;
  if(type!=='inprogress'&&type!=='finished') return null;
  let hs=ev.homeScore?.current??ev.homeScore?.display, as=ev.awayScore?.current??ev.awayScore?.display;
  if(hs==null||as==null) return null;
  if(swapped)[hs,as]=[as,hs];
  let hp=ev.homeScore?.penalties, ap=ev.awayScore?.penalties;
  if(swapped)[hp,ap]=[ap,hp];
  return { status:type==='finished'?'finished':'live',
    home_score:Number(hs), away_score:Number(as),
    minute:type==='finished'
      ? (hp!=null&&ap!=null?`ركلات الترجيح ${hp}-${ap}`:null)
      : sofaMinute(ev,nowSec) };
}
function sofaMatchEvent(m,events){
  // مطابقة بالفريقين (بنفس الاتجاه أو معكوسًا) ووقت البداية ضمن 3 ساعات
  let best=null;
  for(const ev of events){
    if(Math.abs(ev.startTimestamp*1000-+new Date(m.kickoff))>3*3600e3) continue;
    const same=sofaTeamEq(m.home_team,ev.homeTeam?.name)&&sofaTeamEq(m.away_team,ev.awayTeam?.name);
    const swapped=!same&&sofaTeamEq(m.home_team,ev.awayTeam?.name)&&sofaTeamEq(m.away_team,ev.homeTeam?.name);
    if(same||swapped){ const diff=Math.abs(ev.startTimestamp*1000-+new Date(m.kickoff));
      if(!best||diff<best.diff) best={ev,swapped,diff}; }
  }
  return best;
}
async function liveSync(report){
  const now=Date.now(), nowSec=Math.floor(now/1000);
  const from=new Date(now-5*3600e3).toISOString(), to=new Date(now+20*60e3).toISOString();
  const candidates=await supaGet(`matches?select=*&status=neq.finished&and=(kickoff.gte.${from},kickoff.lte.${to})&order=kickoff&limit=100`);
  report.live_candidates=candidates.length; report.live_updated=0; report.live_details=[];
  if(!candidates.length) return;
  const updates=new Map();
  const apply=(m,u)=>{ if(!u) return;
    if(m.status===u.status&&m.home_score===u.home_score&&m.away_score===u.away_score
       &&(m.minute||null)===(u.minute||null)) { updates.set(m.id,null); return; }
    updates.set(m.id,{...m,...u,home_logo:logoFor(m.home_team)||m.home_logo||null,away_logo:logoFor(m.away_team)||m.away_logo||null,updated_at:new Date().toISOString()}); };
  const errors=[];
  // ESPN: الدوري وآسيا النخبة وآسيا 2 — scoreboard أيام النافذة فقط
  const espnComps=COMPS.filter(c=>candidates.some(m=>m.competition===c.key));
  for(const comp of espnComps){
    try{
      // يوم البداية UTC واليومان المجاوران: حد التاريخ عند ESPN قد يزيح
      // مباراة ليلية ليوم مجاور، والجلب الإضافي رخيص بنافذة حية صغيرة.
      const days=[...new Set(candidates.filter(m=>m.competition===comp.key)
        .flatMap(m=>[-86400e3,0,86400e3].map(off=>
          new Date(+new Date(m.kickoff)+off).toISOString().slice(0,10).replaceAll('-',''))))];
      for(const day of days){
        const d=await fetchJson(`${ESPN}/${comp.espn}/scoreboard?dates=${day}&limit=100`);
        for(const ev of (d.events||[])){
          const r=espnMatch(comp,ev);
          if(r.status==='scheduled') continue; // لا رجوع من live إلى scheduled
          // بالمعرف أولًا، وإلا بالمفتاح الطبيعي: صف أُضيف يدويًا
          // (seed:acl_elite:r3:nassr-wasl) لا يحمل معرف ESPN فكانت
          // المزامنة الحية تتخطاه ولا يحدّثه إلا احتياطي 365scores.
          let m=candidates.find(x=>x.id===r.id), swapped=false;
          if(!m) for(const x of candidates.filter(x=>x.competition===comp.key)){
            const hit=fixtureMatch(x,r,3*3600e3);
            if(hit){ m=x; swapped=hit.swapped; break; }
          }
          if(!m) continue;
          apply(m,{status:r.status,
            home_score:swapped?r.away_score:r.home_score,
            away_score:swapped?r.home_score:r.away_score,
            minute:r.minute?String(r.minute).replace(/'$/,''):null});
        }
      }
    }catch(e){ errors.push('espn:'+comp.key+' '+String(e.message||e)); }
  }

  // 365scores: مصدر حي للسوبر والملك والخليج (Sofascore يحجب خادم Vercel بـ403)
  const s365Cands=candidates.filter(m=>['super','king','gulf'].includes(m.competition)
    || (!updates.has(m.id)&&+new Date(m.kickoff)<=now));
  if(s365Cands.length){
    try{
      const fmtD=iso=>{const d=new Date(new Date(iso).getTime()+3*3600e3);
        return String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0')+'/'+d.getUTCFullYear();};
      const days=[...new Set(s365Cands.map(m=>fmtD(m.kickoff)))];
      let games=[];
      for(const day of days){
        const d=await fetchJson('https://webws.365scores.com/web/games/allscores/?appTypeId=5&langId=1&timezoneName=Asia/Riyadh&startDate='+day+'&endDate='+day);
        games=games.concat(d.games||[]);
      }
      for(const m of s365Cands){
        let best=null;
        for(const g of games){
          if(Math.abs(+new Date(g.startTime)-+new Date(m.kickoff))>3*3600e3) continue;
          const hn=g.homeCompetitor?.longName||g.homeCompetitor?.name, an=g.awayCompetitor?.longName||g.awayCompetitor?.name;
          const same=sofaTeamEq(m.home_team,hn)&&sofaTeamEq(m.away_team,an);
          const swapped=!same&&sofaTeamEq(m.home_team,an)&&sofaTeamEq(m.away_team,hn);
          if(same||swapped){const diff=Math.abs(+new Date(g.startTime)-+new Date(m.kickoff));
            if(!best||diff<best.diff) best={g,swapped,diff};}
        }
        if(!best) continue;
        const g=best.g, st=String(g.statusText||g.shortStatusText||'');
        let hs=g.homeCompetitor?.score, as=g.awayCompetitor?.score;
        if(hs==null||as==null||hs<0||as<0) continue;
        if(best.swapped)[hs,as]=[as,hs];
        const finished=/ended|finished|full ?time|after penalties|aet/i.test(st)||g.statusGroup===4;
        const live=!finished&&(/half|extra|penalt|live/i.test(st)||g.statusGroup===3);
        if(!finished&&!live) continue;
        let minute=null;
        if(live){
          if(/half ?time/i.test(st)) minute='استراحة';
          else if(/penalt/i.test(st)) minute='ركلات الترجيح';
          else minute=String(g.gameTimeDisplay||'').replace(/'$/,'')||(g.gameTime?String(g.gameTime):null);
        }
        apply(m,{status:finished?'finished':'live',home_score:Number(hs),away_score:Number(as),minute});
      }
    }catch(e){ errors.push('365scores '+String(e.message||e)); }
  }
  // Sofascore: احتياطي أخير، واحتياطي لمن لم يحدّثه ESPN وبدأت مباراته
  const sofaCands=candidates.filter(m=>!updates.has(m.id)&&+new Date(m.kickoff)<=now);
  if(sofaCands.length){
    let liveEvents=[];
    try{ liveEvents=(await fetchJson(`${SOFA}/sport/football/events/live`)).events||[]; }
    catch(e){ errors.push('sofascore-live '+String(e.message||e)); }
    for(const m of sofaCands){
      const hit=sofaMatchEvent(m,liveEvents);
      if(hit){ apply(m,sofaUpdate(m,hit.ev,hit.swapped,nowSec)); continue; }
      // ليست بالخلاصة الحية: إن بدأ وقتها فقد تكون انتهت (الخلاصة لا تضم
      // المنتهية) — نبحث عن الحدث نفسه ونجلب تفاصيله بنتيجته النهائية.
      if(+new Date(m.kickoff)>now) continue;
      try{
        const q=encodeURIComponent(`${m.home_team} ${m.away_team}`);
        const found=((await fetchJson(`${SOFA}/search/all?q=${q}`)).results||[])
          .filter(r=>r.type==='event').map(r=>r.entity);
        const hit2=sofaMatchEvent(m,found);
        if(hit2){
          const full=(await fetchJson(`${SOFA}/event/${hit2.ev.id}`)).event||hit2.ev;
          apply(m,sofaUpdate(m,full,hit2.swapped,nowSec));
        }
      }catch(e){ errors.push('sofascore-search:'+m.id+' '+String(e.message||e)); }
    }
  }
  const rows=[...updates.values()].filter(Boolean);
  if(rows.length) await supa('matches','POST',rows);
  report.live_updated=rows.length;
  report.live_details=rows.map(r=>({id:r.id,status:r.status,
    score:`${r.home_score}-${r.away_score}`,minute:r.minute}));
  if(errors.length) report.live_errors=errors;
}

// نهائي السوبر (الأربعاء 23 ديسمبر 2026، 7:00 مساءً الرياض): لا يُبذر قبل
// معرفة طرفيه، فيُنشأ هنا فور انتهاء نصفَي النهائي من الفائزَين (حتى لو
// حُسم نصف النهائي بركلات الترجيح المسجلة في minute)، حتى يفتح توقعه قبل
// النهائي بيوم مثل بقية الجولات. نهائي بدأ أو انتهى لا يُمس أبدًا.
function semiWinner(m){
  if(!m||m.status!=='finished'||m.home_score==null||m.away_score==null) return null;
  if(m.home_score!==m.away_score) return m.home_score>m.away_score?m.home_team:m.away_team;
  const pen=String(m.minute||'').match(/(\d+)\s*-\s*(\d+)/);
  if(!pen||pen[1]===pen[2]) return null;
  return Number(pen[1])>Number(pen[2])?m.home_team:m.away_team;
}
async function ensureSuperFinal(report){
  const rows=await supaGet('matches?select=*&id=in.("seed:super:sf1","seed:super:sf2","seed:super:final")');
  const byId=Object.fromEntries(rows.map(r=>[r.id,r]));
  const w1=semiWinner(byId['seed:super:sf1']), w2=semiWinner(byId['seed:super:sf2']);
  if(!w1||!w2){ report.super_final='waiting'; return; }
  const existing=byId['seed:super:final'];
  if(existing&&(existing.status==='live'||existing.status==='finished')){
    report.super_final='preserved'; return; }
  const row={...seed('seed:super:final','super','النهائي',2,w1,w2,'2026-12-23T19:00:00+03:00'),
    home_logo:logoFor(w1), away_logo:logoFor(w2)};
  await supa('matches','POST',[row]);
  report.super_final=`${w1} vs ${w2}`;
}

export default async function handler(req, res){
  if(!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)
    return res.status(500).json({ error:'متغيرات SUPABASE_URL وSUPABASE_SERVICE_ROLE_KEY غير مضبوطة بالخادم' });
  const report = {}; const logoMap = {};
  if(req.query?.live){ // مزامنة حية خفيفة فقط: نتيجة ودقيقة مباريات اليوم
    try{ await liveSync(report); await ensureSuperFinal(report);
      return res.status(200).json({ ok:true, live:true, report, at:new Date().toISOString() });
    }catch(e){ return res.status(502).json({ ok:false, live:true, error:String(e.message||e), report }); }
  }
  try{
    for(const comp of COMPS){
      let rows=[];
      const days = await matchDays(comp.espn);
      for(let i=0;i<days.length;i+=48){
        const batch = await Promise.all(days.slice(i,i+48).map(day =>
          fetchJson(`${ESPN}/${comp.espn}/scoreboard?dates=${day}&limit=100`).catch(()=>({events:[]}))));
        for(const d of batch) rows.push(...(d.events||[]).map(ev=>espnMatch(comp,ev)));
      }
      if(comp.filter) rows = rows.filter(m=>comp.filter({home:m._home,away:m._away}));
      rows = [...new Map(rows.map(m=>[m.id,m])).values()]
        .sort((a,b)=>new Date(a.kickoff)-new Date(b.kickoff));
      if(comp.key==='league'){ // ESPN لا ينشر رقم الجولة: 9 مباريات بكل جولة زمنيًا
        rows.forEach((m,i)=>{ m.round_sort=Math.floor(i/9)+1; m.round_label=`الجولة ${m.round_sort}`; });
        applyLeagueFixes(rows); // مؤجلتا الجولة 9 وافتتاح الجولة 16 الحقيقية
      }else{ // آسيا النخبة وآسيا 2: تقسيم مرحلة الدوري/المجموعات إلى جولات مرقّمة
        assignAsiaRounds(rows); applyAsiaFixes(rows);
      }
      rows = rows.map(({_home,_away,...m})=>m);
      // دمج على الصفوف المخزّنة بالمفتاح الطبيعي قبل الكتابة: مباراة
      // أُضيفت يدويًا بمعرف seed:... وعليها توقعات الأعضاء يجب أن يحدّثها
      // صف ESPN نفسه لا أن ينشئ نسخة ثانية بمعرف ESPN بلا توقعات (وهو ما
      // كان سيحدث للنصر × الوصل فور جلب يوم الأحد). نحتفظ بمعرف الصف
      // اليدوي وجولته وملعبه، ولا نرجع بمباراة بدأت/انتهت إلى scheduled.
      // وجولة أي صف مخزّن أصلًا تُحفظ كما هي حتى لا يزيحها الترقيم الزمني.
      try{
        const existing=await supaGet(`matches?select=*&competition=eq.${comp.key}&limit=10000`);
        const byId=new Map(existing.map(x=>[x.id,x]));
        const manual=existing.filter(x=>!/^(espn|tsdb):/.test(x.id));
        let merged=0;
        for(const r of rows){
          const sameId=byId.get(r.id);
          if(sameId&&!/league-stage|group-stage/i.test(sameId.round_label||'')){
            r.round_label=sameId.round_label; r.round_sort=sameId.round_sort;
          }
          // مؤجلة عندنا والمصدر لسا مجدولة بنفس الموعد: تبقى مؤجلة لين يتغير موعدها
          if(sameId&&sameId.status==='postponed'&&r.status==='scheduled'
             &&+new Date(sameId.kickoff)===+new Date(r.kickoff)){
            r.status='postponed'; r.minute=sameId.minute||'مؤجلة';
            r.home_score=null; r.away_score=null;
          }
          const hit=manual.map(x=>({x,hit:fixtureMatch(x,r,21*86400e3)}))
            .find(o=>o.hit&&!o.hit.swapped);
          if(hit){
            const x=hit.x; merged++;
            Object.assign(r,{id:x.id,round_label:x.round_label,round_sort:x.round_sort,
              home_team:x.home_team,away_team:x.away_team,
              home_logo:x.home_logo||r.home_logo,away_logo:x.away_logo||r.away_logo,
              venue:r.venue||x.venue,channel:r.channel||x.channel});
            if(((x.status==='live'||x.status==='finished')||(x.status==='postponed'&&x.kickoff===r.kickoff))&&r.status==='scheduled')
              Object.assign(r,{status:x.status,home_score:x.home_score,
                away_score:x.away_score,minute:x.minute,kickoff:x.kickoff});
          }
        }
        if(merged) report[comp.key+'_merged_manual']=merged;
      }catch(e){ report[comp.key+'_merge_error']=String(e.message||e); }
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
              logo:logoFor(e.team?.displayName)||e.team?.logos?.[0]?.href||null, is_saudi:isSaudi(e.team?.displayName),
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
        home_logo:logoFor(ev.strHomeTeam)||ev.strHomeTeamBadge||null, away_logo:logoFor(ev.strAwayTeam)||ev.strAwayTeamBadge||null,
        home_saudi:true, away_saudi:true, group_label:null,
        kickoff: ev.strTimestamp || `${ev.dateEvent}T${ev.strTime||'00:00:00'}Z`,
        status: ev.intHomeScore!=null ? 'finished':'scheduled',
        home_score: ev.intHomeScore!=null?Number(ev.intHomeScore):null,
        away_score: ev.intAwayScore!=null?Number(ev.intAwayScore):null,
        minute:null, venue:ev.strVenue||null, channel:ev.strChannel||null, updated_at:new Date().toISOString() }));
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
      home_logo: logoFor(x.home_team) || logoMap[normTeam(x.home_team)] || null,
      away_logo: logoFor(x.away_team) || logoMap[normTeam(x.away_team)] || null,
      updated_at: new Date().toISOString() }));
    if(seedRows.length) await supa('matches','POST',seedRows);
    report.seeds = seedRows.length; report.seeds_preserved = started.size;
    const gulfRows=GULF_STANDINGS.map(r=>({...r,logo:logoFor(r.team)||logoMap[normTeam(r.team)]||null,updated_at:new Date().toISOString()}));
    await supa('standings','POST',gulfRows);
    report.gulf_standings=gulfRows.length;
    // تحديث حي أخير حتى لا تمسح المزامنة الكاملة نتيجة/دقيقة مباراة جارية
    // (خصوصًا بذور السوبر والملك والخليج المحمية من الرجوع لـscheduled).
    try{ await liveSync(report); await ensureSuperFinal(report); }catch(e){ report.live_errors=[String(e.message||e)]; }
    res.status(200).json({ ok:true, report, at:new Date().toISOString() });
  }catch(e){ res.status(502).json({ ok:false, error:String(e.message||e), report }); }
}
