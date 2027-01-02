if(/Android/i.test(navigator.userAgent))document.documentElement.classList.add('no-pager');
const COMPS = {all:'الكل',league:'الدوري',super:'السوبر',king:'كأس الملك',acl_elite:'آسيا النخبة',acl2:'آسيا 2',gulf:'الخليج'};
const COMP_FULL = {league:'دوري روشن',super:'السوبر',king:'كأس الملك',acl_elite:'آسيا النخبة',acl2:'آسيا 2',gulf:'كأس الخليج'};
const COMP_SHORT = {league:'روشن',super:'السوبر',king:'الملك',acl_elite:'النخبة',acl2:'آسيا 2',gulf:'الخليج'};
const TEAM_AR = {'Al Hilal':'الهلال','Al Nassr':'النصر','Al Ittihad':'الاتحاد','Al Ahli':'الأهلي','Al Qadsiah':'القادسية','Al Taawoun':'التعاون','Al Ettifaq':'الاتفاق','Neom':'نيوم','NEOM':'نيوم','Neom SC':'نيوم','Al Shabab':'الشباب','Al Khaleej':'الخليج','Al Fayha':'الفيحاء','Al Fateh':'الفتح','Al Riyadh':'الرياض','Al Hazem':'الحزم','Al Kholood':'الخلود','Abha':'أبها','Al Diriyah':'الدرعية','Al Faisaly':'الفيصلي','Al Orubah':'العروبة','Al Orobah':'العروبة','Al Akhdoud':'الأخدود','Al Jabalain':'الجبلين','Al Wehda':'الوحدة','Al Ula':'العلا','Erbil':'أربيل','Al Shabab (Oman)':'الشباب العماني','Al Duhail':'الدحيل','Shaab Hadramaut':'الشعب حضرموت','Al Nasr (UAE)':'النصر الإماراتي','Al Riffa':'الرفاع','Qatar SC':'قطر','Al Zawraa':'الزوراء','Ajman':'عجمان','Kazma':'كاظمة','Al Ain':'العين','Al Sadd':'السد','Al Wasl':'الوصل','Al-Gharafa':'الغرافة','Al-Quwa Al-Jawiya':'القوة الجوية','Al-Shamal':'الشمال','Shabab Al Ahli':'شباب الأهلي','Esteghlal FC':'الاستقلال','Tractor':'تراكتور','Neftchi Fergana':'نفتشي فرغانة','Pakhtakor':'باختاكور','Beijing Guoan':'بكين غوان','Buriram United':'بوريرام يونايتد','Cong An Ha Noi':'كونغ آن هانوي','Daejeon Hana Citizen FC':'دايجون هانا سيتيزن','Gamba Osaka':'غامبا أوساكا','Jeonbuk Hyundai Motors':'تشونبوك هيونداي موتورز','Johor Darul Ta\'zim':'جوهور دار التعظيم','Kashima Antlers':'كاشيما أنتلرز','Kashiwa Reysol':'كاشيوا ريسول','Kyoto Sanga':'كيوتو سانغا','Machida Zelvia':'ماتشيدا زيلفيا','Newcastle Jets':'نيوكاسل جيتس','Pohang Steelers':'بوهانغ ستيلرز','Port FC':'بورت','Ratchaburi FC':'راتشابوري','Shanghai Port FC':'شنغهاي بورت','Vissel Kobe':'فيسيل كوبي','Adelaide United FC':'أديلايد يونايتد','Al Jazira Club':'الجزيرة','Al Wahda FC':'الوحدة الإماراتي','Al-Faisaly SC':'الفيصلي الأردني','Al-Hussein SC':'الحسين إربد','Al-Khaldiya SC':'الخالدية','Al-Muharraq SC':'المحرق','Al-Nahda Club':'النهضة العماني','Al-Rayyan SC':'الريان','Al-Seeb Club':'السيب','Al-Shorta SC':'الشرطة العراقي','Arkadag FK':'أركاداغ','BG Pathum United':'بي جي باثوم يونايتد','East Bengal FC':'إيست بنغال','FC Nasaf':'ناساف','FC Seoul':'إف سي سيول','Gangwon FC':'غانغوون','Gol Gohar Sirjan FC':'غل غهر سيرجان','Kitchee SC':'كيتشي','Kuching City':'كوتشينغ سيتي','Kuwait SC':'الكويت','Lion City Sailors FC':'لايون سيتي سيلورز','Melbourne Victory':'ملبورن فيكتوري','Persib Bandung':'بيرسيب باندونغ','Phnom Penh Crown FC':'بنوم بنه كراون','PKR Svay Rieng':'برياه خان ريتش سفاي رينغ','Shanghai Shenhua FC':'شنغهاي شينهوا','Tai Po FC':'تاي بو','Tampines Rovers FC':'تامبينز روفرز','The Cong-Viettel FC':'ذا كونغ فيتيل'};
const ROUND_AR = {'league-stage':'مرحلة الدوري','group-stage':'دور المجموعات','1st Leg':'الذهاب','2nd Leg':'الإياب','2nd Leg - Tied on aggregate':'الإياب','Round of 16':'دور الـ16','Quarterfinals':'ربع النهائي','Semifinals':'نصف النهائي','Final':'النهائي'};
const roundName = r => ROUND_AR[r] || r || '';
const GROUP_AR = {'Saudi Pro League':'دوري روشن','West Region':'منطقة الغرب','East Region':'منطقة الشرق','Group A':'المجموعة أ','Group B':'المجموعة ب','Group C':'المجموعة ج','Group D':'المجموعة د','Group E':'المجموعة هـ','Group F':'المجموعة و','Group G':'المجموعة ز','Group H':'المجموعة ح'};
const groupName = g => GROUP_AR[g] || g;
// بديل عربي لأي اسم غير معروف: تعريب صوتي تقريبي بدل عرض الإنجليزية
const TRANSLIT = {a:'ا',b:'ب',c:'ك',d:'د',e:'ي',f:'ف',g:'غ',h:'ه',i:'ي',j:'ج',k:'ك',l:'ل',m:'م',n:'ن',o:'و',p:'ب',q:'ق',r:'ر',s:'س',t:'ت',u:'و',v:'ف',w:'و',x:'كس',y:'ي',z:'ز'};
const stripDiacritics=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/ø/gi,'o').replace(/æ/gi,'ae').replace(/œ/gi,'oe').replace(/ß/g,'ss')
  .replace(/đ/gi,'d').replace(/ł/gi,'l').replace(/þ/gi,'th').replace(/ð/gi,'d');
function arabize(n){ if(!n) return ''; n=stripDiacritics(n); if(!/[A-Za-z]/.test(n)) return n;
  return n.replace(/\b(FC|SC|CF|Club|United|City)\b/gi,m=>({fc:'',sc:'',cf:'',club:'',united:'يونايتد',city:'سيتي'}[m.toLowerCase()]))
    .replace(/[A-Za-z]+/g,w=>{const l=w.toLowerCase(); if(l==='al')return 'ال'; if(l==='bin')return 'بن';
      return l.replace(/sh/g,'ش').replace(/kh/g,'خ').replace(/th/g,'ث').replace(/dh/g,'ذ').replace(/ch/g,'تش').replace(/ph/g,'ف').replace(/ee/g,'ي').replace(/oo/g,'و').split('').map(c=>TRANSLIT[c]||c).join('')})
    .replace(/\s+/g,' ').trim(); }
// شعارات كل الفرق لموسم 2026-2027 (92 فريقًا بالمباريات والترتيب)،
// جمعت وتحقق منها في 2026-12-19 من Sofascore (بحث كل فريق ببلده،
// واستبعاد النساء والفئات السنية وكرة الصالات والسلة واليد عند التشابه)،
// وكل رابط ردّ 200 بصورة فعلية. رُوجعت بصريًا شعارات روشن الـ18
// والمتشابهات: شباب الأهلي الإماراتي، الشباب العماني، النصر الإماراتي،
// الوحدة السعودي/الإماراتي، الفيصلي السعودي/الأردني، النهضة العماني.
// نفس الخريطة في app.js وapi/sync.js — حدّثهما معًا.
const TEAM_LOGOS={'Abha':'https://img.sofascore.com/api/v1/team/168090/image','Adelaide United FC':'https://img.sofascore.com/api/v1/team/2946/image','Ajman':'https://img.sofascore.com/api/v1/team/58687/image','Al Ahli':'https://img.sofascore.com/api/v1/team/34469/image','Al Ain':'https://img.sofascore.com/api/v1/team/37082/image','Al Akhdoud':'https://img.sofascore.com/api/v1/team/336456/image','Al Diriyah':'https://img.sofascore.com/api/v1/team/853574/image','Al Duhail':'https://img.sofascore.com/api/v1/team/44441/image','Al Ettifaq':'https://img.sofascore.com/api/v1/team/34318/image','Al Faisaly':'https://img.sofascore.com/api/v1/team/56035/image','Al Fateh':'https://img.sofascore.com/api/v1/team/56023/image','Al Fayha':'https://img.sofascore.com/api/v1/team/168094/image','Al Hazem':'https://img.sofascore.com/api/v1/team/168086/image','Al Hilal':'https://img.sofascore.com/api/v1/team/21895/image','Al Ittihad':'https://img.sofascore.com/api/v1/team/34315/image','Al Jabalain':'https://img.sofascore.com/api/v1/team/213003/image','Al Jazira Club':'https://img.sofascore.com/api/v1/team/8090/image','Al Khaleej':'https://img.sofascore.com/api/v1/team/167228/image','Al Kholood':'https://img.sofascore.com/api/v1/team/269199/image','Al Nasr (UAE)':'https://img.sofascore.com/api/v1/team/46332/image','Al Nassr':'https://img.sofascore.com/api/v1/team/23400/image','Al Orubah':'https://img.sofascore.com/api/v1/team/114259/image','Al Qadsiah':'https://img.sofascore.com/api/v1/team/56027/image','Al Riffa':'https://img.sofascore.com/api/v1/team/40659/image','Al Riyadh':'https://img.sofascore.com/api/v1/team/168088/image','Al Sadd':'https://img.sofascore.com/api/v1/team/39733/image','Al Shabab':'https://img.sofascore.com/api/v1/team/34313/image','Al Shabab (Oman)':'https://img.sofascore.com/api/v1/team/57449/image','Al Taawoun':'https://img.sofascore.com/api/v1/team/56021/image','Al Ula':'https://img.sofascore.com/api/v1/team/853576/image','Al Wahda FC':'https://img.sofascore.com/api/v1/team/264115/image','Al Wasl':'https://img.sofascore.com/api/v1/team/47674/image','Al Wehda':'https://img.sofascore.com/api/v1/team/32994/image','Al Zawraa':'https://img.sofascore.com/api/v1/team/35888/image','Al-Faisaly SC':'https://img.sofascore.com/api/v1/team/47482/image','Al-Gharafa':'https://img.sofascore.com/api/v1/team/34312/image','Al-Hussein SC':'https://img.sofascore.com/api/v1/team/530546/image','Al-Khaldiya SC':'https://img.sofascore.com/api/v1/team/371631/image','Al-Muharraq SC':'https://img.sofascore.com/api/v1/team/45474/image','Al-Nahda Club':'https://img.sofascore.com/api/v1/team/40648/image','Al-Quwa Al-Jawiya':'https://img.sofascore.com/api/v1/team/213877/image','Al-Rayyan SC':'https://img.sofascore.com/api/v1/team/40660/image','Al-Seeb Club':'https://img.sofascore.com/api/v1/team/71044/image','Al-Shamal':'https://img.sofascore.com/api/v1/team/247015/image','Al-Shorta SC':'https://img.sofascore.com/api/v1/team/61532/image','Arkadag FK':'https://img.sofascore.com/api/v1/team/469420/image','BG Pathum United':'https://img.sofascore.com/api/v1/team/35607/image','Beijing Guoan':'https://img.sofascore.com/api/v1/team/3376/image','Buriram United':'https://img.sofascore.com/api/v1/team/34218/image','Cong An Ha Noi':'https://img.sofascore.com/api/v1/team/193616/image','Daejeon Hana Citizen FC':'https://img.sofascore.com/api/v1/team/7645/image','East Bengal FC':'https://img.sofascore.com/api/v1/team/40655/image','Erbil':'https://img.sofascore.com/api/v1/team/35889/image','Esteghlal FC':'https://img.sofascore.com/api/v1/team/34316/image','FC Nasaf':'https://img.sofascore.com/api/v1/team/497449/image','FC Seoul':'https://img.sofascore.com/api/v1/team/7646/image','Gamba Osaka':'https://img.sofascore.com/api/v1/team/3138/image','Gangwon FC':'https://img.sofascore.com/api/v1/team/34220/image','Gol Gohar Sirjan FC':'https://img.sofascore.com/api/v1/team/275525/image','Jeonbuk Hyundai Motors':'https://img.sofascore.com/api/v1/team/6908/image','Johor Darul Ta\'zim':'https://img.sofascore.com/api/v1/team/3327/image','Kashima Antlers':'https://img.sofascore.com/api/v1/team/3134/image','Kashiwa Reysol':'https://img.sofascore.com/api/v1/team/3140/image','Kazma':'https://img.sofascore.com/api/v1/team/40654/image','Kitchee SC':'https://img.sofascore.com/api/v1/team/42199/image','Kuching City':'https://img.sofascore.com/api/v1/team/338334/image','Kuwait SC':'https://img.sofascore.com/api/v1/team/32525/image','Kyoto Sanga':'https://img.sofascore.com/api/v1/team/3149/image','Lion City Sailors FC':'https://img.sofascore.com/api/v1/team/551618/image','Machida Zelvia':'https://img.sofascore.com/api/v1/team/44409/image','Melbourne Victory':'https://img.sofascore.com/api/v1/team/5970/image','Neftchi Fergana':'https://img.sofascore.com/api/v1/team/36256/image','Neom':'https://img.sofascore.com/api/v1/team/530631/image','Neom SC':'https://img.sofascore.com/api/v1/team/530631/image','Newcastle Jets':'https://img.sofascore.com/api/v1/team/2934/image','PKR Svay Rieng':'https://img.sofascore.com/api/v1/team/153474/image','Pakhtakor':'https://img.sofascore.com/api/v1/team/34310/image','Persib Bandung':'https://img.sofascore.com/api/v1/team/64289/image','Phnom Penh Crown FC':'https://img.sofascore.com/api/v1/team/35605/image','Pohang Steelers':'https://img.sofascore.com/api/v1/team/7650/image','Port FC':'https://img.sofascore.com/api/v1/team/40661/image','Qatar SC':'https://img.sofascore.com/api/v1/team/25914/image','Ratchaburi FC':'https://img.sofascore.com/api/v1/team/85743/image','Shaab Hadramaut':'https://img.sofascore.com/api/v1/team/1260168/image','Shabab Al Ahli':'https://img.sofascore.com/api/v1/team/264111/image','Shanghai Port FC':'https://img.sofascore.com/api/v1/team/41537/image','Shanghai Shenhua FC':'https://img.sofascore.com/api/v1/team/3373/image','Tai Po FC':'https://img.sofascore.com/api/v1/team/40662/image','Tampines Rovers FC':'https://img.sofascore.com/api/v1/team/3043/image','The Cong-Viettel FC':'https://img.sofascore.com/api/v1/team/231270/image','Tractor':'https://img.sofascore.com/api/v1/team/53715/image','Vissel Kobe':'https://img.sofascore.com/api/v1/team/3146/image','الهلال':'https://img.sofascore.com/api/v1/team/21895/image','النصر':'https://img.sofascore.com/api/v1/team/23400/image','القادسية':'https://img.sofascore.com/api/v1/team/56027/image','الأهلي':'https://img.sofascore.com/api/v1/team/34469/image'};
const logoFor=n=>TEAM_LOGOS[n]||null;

// ---------- إيموجي المتسابق: رجل / امرأة / ولد / بنت / ولد صغير ----------
// الأندية السعودية بالموقع: روشن الـ18 + أندية كأس الملك السعودية.
// [المفتاح كما في TEAM_LOGOS/TEAM_AR، لون النادي الأساسي، لون الأطراف، مخطط؟]
const FAV_TEAMS=[
  ['Al Hilal','#0a4ea6','#ffffff'],['Al Nassr','#ffd21f','#0a2a6b'],
  ['Al Ittihad','#ffcf00','#151515',1],['Al Ahli','#007a3d','#ffffff'],
  ['Al Qadsiah','#c8102e','#ffffff'],['Al Taawoun','#f7b500','#003da5'],
  ['Al Ettifaq','#009444','#d22630'],['Neom','#ffffff','#0a4ea6'],
  ['Al Shabab','#f5f5f5','#222222'],['Al Khaleej','#0a7a42','#ffd21f'],
  ['Al Fayha','#f26522','#ffffff'],['Al Fateh','#0072bc','#00a651'],
  ['Al Riyadh','#c8102e','#151515'],['Al Hazem','#d22630','#ffd21f'],
  ['Al Kholood','#8a0f1d','#ffffff'],['Abha','#d22630','#0a2a6b'],
  ['Al Diriyah','#c8a165','#14532d'],['Al Faisaly','#6e1423','#ffffff'],
  ['Al Orubah','#0b6e2f','#ffd21f'],['Al Akhdoud','#123c8c','#ffffff'],
  ['Al Jabalain','#7a4a21','#ffffff'],['Al Wehda','#c8102e','#ffffff'],
  ['Al Ula','#0a1f44','#c9a227'],
];
const FAV_MAP=Object.fromEntries(FAV_TEAMS.map(([k,c,t,st])=>[k,{shirt:c,trim:t,stripes:!!st}]));
// ثيم لون النادي المفضل: اللون الثانوي فقط، والخلفية الداكنة ثابتة.
const OFFICIAL_THEME={color:'#e8b93e',light:'#f5c542',text:'#241a00',
  soft:'rgba(232,185,62,.16)',themeColor:'#04170f'};
const CLUB_THEMES={
  'Al Hilal':['#2563eb','#60a5fa','#fff','#071a3d'],
  'Al Nassr':['#facc15','#fde047','#241a00','#2a2103'],
  'Al Ittihad':['#f59e0b','#fbbf24','#241a00','#2a1c03'],
  'Al Ahli':['#16a34a','#4ade80','#fff','#052e16'],
  'Al Qadsiah':['#dc2626','#f87171','#fff','#2b0707'],
  'Al Taawoun':['#f7b500','#fbbf24','#241a00','#2a1e03'],
  'Al Ettifaq':['#009444','#34d399','#fff','#04291a'],
  'Neom':['#06b6d4','#22d3ee','#04222b','#04222b'],
  'Al Shabab':['#e2e8f0','#f8fafc','#1e293b','#111827'],
  'Al Khaleej':['#0a7a42','#34d399','#fff','#052e1b'],
  'Al Fayha':['#f26522','#fb923c','#fff','#2b1204'],
  'Al Fateh':['#0072bc','#38bdf8','#fff','#041e33'],
  'Al Riyadh':['#c8102e','#fb7185','#fff','#2b070d'],
  'Al Hazem':['#d22630','#f87171','#fff','#2b0709'],
  'Al Kholood':['#b91c1c','#f87171','#fff','#2b0707'],
  'Abha':['#2563eb','#60a5fa','#fff','#071a3d'],
  'Al Diriyah':['#c8a165','#e7c98a','#241a00','#241a0c'],
  'Al Faisaly':['#9f1239','#fb7185','#fff','#2b0712'],
  'Al Orubah':['#0b6e2f','#4ade80','#fff','#052e16'],
  'Al Akhdoud':['#1d4ed8','#60a5fa','#fff','#071a3d'],
  'Al Jabalain':['#b45309','#f59e0b','#fff','#2a1603'],
  'Al Wehda':['#c8102e','#fb7185','#fff','#2b070d'],
  'Al Ula':['#c9a227','#e7c98a','#241a00','#171203'],
};
function clubTheme(team){
  const t=CLUB_THEMES[team];
  if(!t) return OFFICIAL_THEME;
  const [color,light,text,themeColor]=t;
  const n=parseInt(color.slice(1),16);
  const soft=`rgba(${n>>16&255},${n>>8&255},${n&255},.16)`;
  return {color,light,text,soft,themeColor};
}
let themeMode='official';
try{ themeMode=JSON.parse(localStorage.getItem('clubAccentTheme')||'null')?.mode==='club'?'club':'official'; }catch{}
function applyTheme(mode,team){
  themeMode=mode==='club'?'club':'official';
  const th=themeMode==='club'&&team?clubTheme(team):OFFICIAL_THEME;
  const r=document.documentElement.style;
  r.setProperty('--accent-color',th.color);
  r.setProperty('--accent-light',th.light);
  r.setProperty('--accent-text',th.text);
  r.setProperty('--accent-soft',th.soft);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',th.themeColor);
  localStorage.setItem('clubAccentTheme',JSON.stringify({mode:themeMode,team:team||null,...th}));
  paintThemePicker(team);
}
function paintThemePicker(team){
  const official=$('#themeOfficial'), club=$('#themeClub');
  if(!official||!club) return;
  official.classList.toggle('on',themeMode==='official');
  club.classList.toggle('on',themeMode==='club');
  const th=team?clubTheme(team):OFFICIAL_THEME;
  $('#themeClubDot').style.background=th.color;
  $('#themeClubName').textContent=team?teamName(team):'اختر ناديك أولًا';
}
const AVATAR_TYPES=[['man','رجل','👨'],['woman','امرأة','👩'],['boy','ولد','👦'],['girl','بنت','👧'],['kid','ولد صغير','🧒']];
const AVATAR_EMOJI=Object.fromEntries(AVATAR_TYPES.map(([t,,e])=>[t,e]));
const AVATAR_IMG={man:'/avatar-man.webp?v=82',woman:'/avatar-woman.webp?v=82',boy:'/avatar-boy.webp?v=82',girl:'/avatar-girl.webp?v=82',kid:'/avatar-kid.webp?v=82'};
const normAvatarType=t=>AVATAR_IMG[t]?t:'boy';
const avatarImgSrc=t=>AVATAR_IMG[normAvatarType(t)];
const avatarImgTag=(t,cls='avatar-img')=>`<img class="${cls}" src="${avatarImgSrc(t)}" alt="" loading="lazy" decoding="async">`;
const avatarImgCache={};
function loadAvatarImage(t){ t=normAvatarType(t);
  if(!avatarImgCache[t]) avatarImgCache[t]=new Promise(resolve=>{
    const img=new Image(); const timer=setTimeout(()=>resolve(null),3500);
    img.onload=()=>{clearTimeout(timer);resolve(img);};
    img.onerror=()=>{clearTimeout(timer);resolve(null);};
    img.src=avatarImgSrc(t); });
  return avatarImgCache[t]; }
function drawAvatarCircle(ctx,img,cx,cy,r){
  if(!img) return false;
  ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.clip();
  ctx.drawImage(img,cx-r,cy-r,r*2,r*2); ctx.restore(); return true; }
const normFavTeam=t=>FAV_MAP[t]?t:null;
// الإيموجي داخل دائرة بلون النادي المفضل، وشعار النادي بادج صغير أسفل
// الدائرة حتى يبين نادي المتسابق. بدون نادي: دائرة خضراء بلا بادج.
// القيم المحفوظة (man/woman/boy/girl/kid) كما هي دون تغيير قاعدة البيانات.
function avatarHTML(type,team,cls=''){
  type=normAvatarType(type); team=normFavTeam(team);
  const kit=team?FAV_MAP[team]:{shirt:'#0a7a42',trim:'#f5c542',stripes:false};
  const bg=kit.stripes
    ?`repeating-linear-gradient(90deg,${kit.shirt} 0 9px,${kit.trim} 9px 18px)`
    :kit.shirt;
  const crest=team&&logoFor(team)
    ?`<img class="avatar-crest" src="${esc(logoFor(team))}" alt="" loading="lazy" referrerpolicy="no-referrer">`:'';
  const label=AVATAR_TYPES.find(([t])=>t===type)?.[1]||'';
  return `<span class="avatar ${cls}" style="background:${bg};border-color:${kit.trim}" role="img" aria-label="شخصية ${label}${team?' وناديه '+esc(teamName(team)):''}">${avatarImgTag(type)}${crest}</span>`;
}
const avatarOf=(r,cls='')=>avatarHTML(r?.avatar_type,r?.favorite_team,cls);
const teamName = n => TEAM_AR[n] || arabize(n);
// مطابقة دقيقة بالاسم الكامل فقط: «Shabab Al Ahli» الإماراتي ليس الأهلي السعودي،
// و«Al Shabab (Oman)» و«Al Nasr (UAE)» و«Al-Faisaly SC» ليست أندية سعودية.
const normSaudiName = n => (n||'').toLowerCase().replace(/[-_'’]/g,' ').replace(/\./g,'').replace(/\s+/g,' ').trim();
const SAUDI_TEAMS = new Set([
  'Al Hilal','Al Hilal Saudi','Al Nassr','Al Nassr Saudi','Al Ittihad','Al Ittihad Jeddah',
  'Al Ahli','Al Ahli Saudi','Al Ahli Jeddah','Al Qadsiah','Al Qadisiyah','Al Taawoun',
  'Al Ettifaq','Neom','Neom SC','Al Shabab','Al Khaleej','Al Fayha','Al Fateh','Al Riyadh',
  'Al Hazem','Al Kholood','Abha','Al Diriyah','Al Faisaly','Al Orubah','Al Orobah',
  'Al Akhdoud','Al Jabalain','Al Wehda','Al Ula',
  // أسماء عربية (الوضع التجريبي المحلي)
  'الهلال','النصر','الاتحاد','الأهلي','القادسية','التعاون','الاتفاق','نيوم','الشباب',
  'الخليج','الفيحاء','الفتح','الرياض','الحزم','الخلود','أبها','الدرعية','الفيصلي',
].map(normSaudiName));
const isSaudiTeam = n => SAUDI_TEAMS.has(normSaudiName(n));
const isTaawounTeam = n => ['al taawoun','al taawoun fc','التعاون'].includes(normSaudiName(n));
// آسيا النخبة للأندية السعودية فقط، وآسيا 2 للتعاون فقط — حتى لو بقيت
// بطاقات خاطئة قديمة بقاعدة البيانات قبل تنظيف المزامنة.
const visibleMatch = m => m.competition==='acl_elite' ? (isSaudiTeam(m.home_team)||isSaudiTeam(m.away_team))
  : m.competition==='acl2' ? (isTaawounTeam(m.home_team)||isTaawounTeam(m.away_team)) : true;
const $ = s => document.querySelector(s);
const cfg = window.SITE_CONFIG || {};
const demo = !cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY;
const sb = demo ? null : window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
let firstMemberId=null; // أول مشترك مسجل بالموقع (عبدالله) — يُعرف عند جلب المشتركين
const isAdmin=()=>!!user&&!!firstMemberId&&user.id===firstMemberId; // عبدالله وحده: أول مشترك مسجل
let user=null, profile=null, matches=[], standings=[], myPreds={}, predCounts={}, predTotal=0, comp='all', standComp='league', starMode='month', matchTab='upcoming', selRound=null, centeredRound=null;
// كاش فوري Stale-While-Revalidate: مباريات وترتيب فقط (بيانات عامة)،
// بلا أي توقعات. وملف المستخدم نفسه (اسمه وإيموجيه وناديه) لرسم
// الترحيب فورًا، ويُمسح الكاشان عند الخروج أو الانسحاب.
const SWR_KEY='swrCacheV1', OWN_PROFILE_KEY='ownProfileCacheV1';
function saveSWR(){ if(!user) return; try{
  const from=Date.now()-7*86400e3;
  localStorage.setItem(SWR_KEY,JSON.stringify({at:Date.now(),
    matches:matches.filter(m=>+new Date(m.kickoff)>=from),standings}));
}catch{} }
function clearOwnCaches(){ try{
  localStorage.removeItem(SWR_KEY); localStorage.removeItem(OWN_PROFILE_KEY);
  localStorage.removeItem('avatarPref');
}catch{} }
function paintFromCache(){
  let painted=false;
  try{ const c=JSON.parse(localStorage.getItem(SWR_KEY)||'null');
    if(c&&Array.isArray(c.matches)&&c.matches.length){
      matches=c.matches; normalizeAsiaRounds(); normalizeLeagueRounds();
      standings=Array.isArray(c.standings)?c.standings:[];
      renderMatches(); renderStandings(); painted=true;
    } }catch{}
  try{ const p=JSON.parse(localStorage.getItem(OWN_PROFILE_KEY)||'null');
    if(p&&user&&p.id===user.id){ profile=p; renderHello();
      const an=$('#accName'); if(an) an.value=p.display_name||''; } }catch{}
  return painted;
}
let archiveLoaded=false, archiveLoading=null, archiveAt=0;
async function loadArchive(){
  if(demo||!user||archiveLoaded) return archiveLoading;
  if(archiveLoading) return archiveLoading;
  archiveLoading=(async()=>{ try{
    const {data,error}=await sb.from('matches').select('*').order('kickoff').limit(2000);
    if(error||!data) return;
    const before=matches.length;
    const byId=new Map(matches.map(m=>[m.id,m]));
    data.forEach(m=>byId.set(m.id,m));
    matches=[...byId.values()].sort((a,b)=>+new Date(a.kickoff)-+new Date(b.kickoff));
    normalizeAsiaRounds(); normalizeLeagueRounds();
    archiveLoaded=true; archiveAt=Date.now(); saveSWR();
    if(matches.length!==before||matchTab==='results') renderMatches();
    if(!$('#page-standings').hidden) renderStandings();
    if(!$('#page-stars').hidden) renderStars();
  }catch{} finally{ archiveLoading=null; } })();
  return archiveLoading;
}
const ensureArchive=()=>{ loadArchive(); };

// وضع تجريبي محلي فقط قبل ربط Supabase: حسابات وتوقعات بـlocalStorage للاختبار.
const demoDB = {
  get(){ try{return JSON.parse(localStorage.getItem('demoDB'))||{users:{},preds:{}}}catch{return{users:{},preds:{}}} },
  set(d){ localStorage.setItem('demoDB',JSON.stringify(d)) }
};
const DEMO_MATCHES = [
  {id:'demo1',competition:'league',round_label:'الجولة 17',round_sort:17,home_team:'النصر',away_team:'الهلال',home_logo:'',away_logo:'',home_saudi:true,away_saudi:true,kickoff:new Date(Date.now()+20*3600e3).toISOString(),status:'scheduled',home_score:null,away_score:null,minute:null},
  {id:'demo2',competition:'super',round_label:'نصف النهائي',round_sort:1,home_team:'القادسية',away_team:'الأهلي',home_logo:'',away_logo:'',home_saudi:true,away_saudi:true,kickoff:new Date(Date.now()-3600e3).toISOString(),status:'finished',home_score:2,away_score:1,minute:null},
];

function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function fmtDate(iso){return new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}).format(new Date(iso))}
function fmtTime(iso){return new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',hour:'numeric',minute:'2-digit'}).format(new Date(iso))}
// توقع محفوظ فعليًا: رقمان غير فارغين، لا مجرد صف/جوكر
const hasSavedPred=m=>{const p=myPreds[m.id];return !!p&&p.home_goals!=null&&p.home_goals!==''&&p.away_goals!=null&&p.away_goals!=='';};
// بداية اليوم بتوقيت الرياض (UTC+3): لا تُعرض أي مباراة قبل اليوم
function todayStart(){ const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const o=Object.fromEntries(parts.map(x=>[x.type,+x.value])); return Date.UTC(o.year,o.month-1,o.day)-3*3600e3; }
const fromToday = m => +new Date(m.kickoff) >= todayStart();
const upcomingList = () => matches.filter(m=>visibleMatch(m)&&fromToday(m)&&m.status!=='finished');
function riyadhYM(iso){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit'}).formatToParts(new Date(iso));const o=Object.fromEntries(p.map(x=>[x.type,x.value]));return o.year+'-'+o.month;}
function dayKey(iso){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(iso))}
function dayLabel(iso){ const k=dayKey(iso), t=dayKey(new Date().toISOString()), tm=dayKey(new Date(Date.now()+86400e3).toISOString());
  const d=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long'}).format(new Date(iso));
  return (k===t?'اليوم · ':k===tm?'غدًا · ':'')+d; }
// آسيا النخبة وآسيا 2: لو وصلت مباريات المرحلة من القاعدة بتسمية واحدة
// (league-stage/group-stage) قبل أن تحدّثها المزامنة، نقسّمها هنا جولات
// زمنية بنفس منطق api/sync.js (assignAsiaRounds): فاصل أكثر من 5 أيام =
// جولة جديدة مرقّمة من أول الموسم، فلا تفتح توقعات فبراير من سبتمبر.
function normalizeAsiaRounds(){
  for(const compKey of ['acl_elite','acl2']){
    let round=0, prev=null;
    matches.filter(m=>m.competition===compKey&&visibleMatch(m)&&/(league|group)[- ]stage$/i.test(m.round_label||''))
      .sort((a,b)=>+new Date(a.kickoff)-+new Date(b.kickoff))
      .forEach(m=>{ if(prev===null||+new Date(m.kickoff)-prev>5*86400e3) round++;
        prev=+new Date(m.kickoff); m.round_sort=round; m.round_label=`الجولة ${round}`; });
  }
}
// مؤجلتا الجولة 9 (الاثنين 21 ديسمبر 2026: الرياض × الهلال والاتحاد × الشباب)
// ومباراتا افتتاح الجولة 16 الحقيقية (15 ديسمبر) — نفس استثناء api/sync.js
// (applyLeagueFixes) حتى تظهر التسمية الصحيحة قبل أن تحدّثها المزامنة،
// وتفتح توقعات المؤجلتين قبل أولهما بيوم (20 ديسمبر 5:45 م).
const LEAGUE_FIXES=[
  {home:'Al Riyadh',away:'Al Hilal',date:'2026-12-21',label:'الجولة 9 المؤجلة',sort:9},
  {home:'Al Ittihad',away:'Al Shabab',date:'2026-12-21',label:'الجولة 9 المؤجلة',sort:9},
  {home:'Al Hazem',away:'Al Qadsiah',date:'2026-12-15',label:'الجولة 16',sort:16},
  {home:'Al Ahli',away:'Al Ettifaq',date:'2026-12-15',label:'الجولة 16',sort:16},
];
function normalizeLeagueRounds(){
  const norm=n=>(n||'').toLowerCase().replace(/[^a-z]/g,'');
  for(const m of matches){
    if(m.competition!=='league') continue;
    const fix=LEAGUE_FIXES.find(f=>norm(f.home)===norm(m.home_team)
      &&norm(f.away)===norm(m.away_team)&&String(m.kickoff).slice(0,10)===f.date);
    if(fix){ m.round_label=fix.label; m.round_sort=fix.sort; }
  }
}
function opensAt(m){ const same=matches.filter(x=>visibleMatch(x)&&x.competition===m.competition&&x.round_label===m.round_label);
  const first=Math.min(...same.map(x=>+new Date(x.kickoff)));
  // الجولة إذا فتحت تبقى مبارياتها مفتوحة؛ المؤجلة بعيدًا عن جولتها تفتح قبل موعدها هي بيوم
  const farFromRound=+new Date(m.kickoff)-first>7*86400e3;
  return (farFromRound ? +new Date(m.kickoff) : first) - 86400e3; }
// ينتهي تسجيل التوقع قبل بداية المباراة بدقيقة، في كل البطولات نفس الشيء.
const closesAt = m => +new Date(m.kickoff) - 60e3;
function predState(m){ const now=Date.now();
  if(now>=closesAt(m)||m.status!=='scheduled') return 'locked';
  if(now<opensAt(m)) return 'notyet'; return 'open'; }
// موعد فتح التوقع مختصرًا بتوقيت الرياض للسطر السفلي بالبطاقة المغلقة
function opensLabel(m){ const at=opensAt(m), iso=new Date(at).toISOString();
  const dayNum=k=>{const p=k.split('-').map(Number);return Date.UTC(p[0],p[1]-1,p[2])/86400e3;};
  const diff=dayNum(dayKey(iso))-dayNum(dayKey(new Date().toISOString()));
  const time=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',hour:'numeric',minute:'2-digit'}).format(new Date(at));
  const when=diff<=0?'اليوم':diff===1?'غداً':diff<=6
    ?new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',weekday:'long'}).format(new Date(at))
    :new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',day:'numeric',month:'long'}).format(new Date(at));
  return `🔒 يفتح ${when}، ${time}`; }
// «بقي 6 س 53 د على الإغلاق» — محسوبًا لوقت الإغلاق (قبل البداية بدقيقة)
function closesIn(m){ let sec=Math.max(0,Math.floor((closesAt(m)-Date.now())/1000));
  const d=Math.floor(sec/86400); sec%=86400;
  const h=Math.floor(sec/3600), mi=Math.floor(sec%3600/60), ss=sec%60;
  const parts=[d?d+' يوم':'',h?h+' س':'',mi?mi+' د':'',(!d&&!h)?ss+' ث':''].filter(Boolean);
  return '⏳ يغلق بعد '+(parts.join(' ')||'0 ث'); }
// مباريات خروج المغلوب: السوبر وكأس الملك كلها، وأدوار خروج المغلوب
// بآسيا النخبة وآسيا 2 (لا مرحلة الدوري/المجموعات/الجولات). الدوري والخليج لا.
const KNOCKOUT_RE=/(دور الـ|ربع النهائي|نصف النهائي|النهائي|الذهاب|الإياب|round of|quarter|semi|final|leg|playoff|knockout)/i;
const isKnockout=m=>['super','king'].includes(m.competition)
  ||(['acl_elite','acl2'].includes(m.competition)&&KNOCKOUT_RE.test(roundName(m.round_label)||'')
     &&!/(الجولة|مرحلة الدوري|دور المجموعات)/.test(roundName(m.round_label)||''));
function points(p,m){ if(!p||m.status!=='finished'||m.home_score==null) return null;
  let pts = (p.home_goals===m.home_score&&p.away_goals===m.away_score)?3
    : (Math.sign(p.home_goals-p.away_goals)===Math.sign(m.home_score-m.away_score)?1:0);
  return p.is_joker?pts*2:pts; }
function livePoints(p,m){ if(!p||m.home_score==null) return null;
  let pts=(p.home_goals===m.home_score&&p.away_goals===m.away_score)?3
    :(Math.sign(p.home_goals-p.away_goals)===Math.sign(m.home_score-m.away_score)?1:0);
  return p.is_joker?pts*2:pts; }
// نقاط التوقع على النتيجة الحالية أثناء اللعب (تتغير مع كل هدف)
function livePoints(p,m){ if(!p||m.status!=='live'||m.home_score==null) return null;
  let pts = (p.home_goals===m.home_score&&p.away_goals===m.away_score)?3
    : (Math.sign(p.home_goals-p.away_goals)===Math.sign(m.home_score-m.away_score)?1:0);
  return p.is_joker?pts*2:pts; }
// «🔴 مباشر · الدقيقة 67'» — الدقيقة من المصدر؛ إن غابت أو كانت استراحة/
// ركلات ترجيح تُعرض كما هي دون اختراع رقم.
// حالة حية واحدة فقط من المصدر الفعلي: استراحة الشوطين حالة مستقلة لا
// تُعرض مع «مباشر · الدقيقة» أبدًا، وكل المواضع (بطاقة/قمة/نافذة أهداف)
// تقرأ من هذه الدالة نفسها فلا تتعارض.
const isHalftime=m=>m.status==='live'&&/استراحة|half/i.test(String(m.minute||''));
function liveLabel(m){ if(m.status!=='live') return '';
  if(isHalftime(m)) return '⏸ استراحة بين الشوطين';
  const min=m.minute?String(m.minute).replace(/'$/,''):'';
  return '🔴 مباشر'+(min?(/^\d/.test(min)?` · الدقيقة ${min}'`:` · ${min}`):''); }
// عرض النتيجة بين فريقين صاحب الأرض يمين والضيف يسار (تخطيط RTL):
// داخل عزل dir="ltr" يُكتب رقم الضيف أولًا فيظهر يسارًا بجانب الضيف،
// ورقم صاحب الأرض أخيرًا فيظهر يمينًا بجانبه. كتابة home-away داخل
// LTR تعكسها بصريًا (هدف الوصل 0-1 ظهر فوزًا للنصر 2026-12-27).
// البيانات والنقاط تبقى home/away كما هي؛ هذا ترتيب عرض فقط.
const scorePair=(home,away)=>`${away??0} - ${home??0}`;

// ---------- الحسابات ----------
let signup=false;
$('#authToggle').onclick=()=>{ signup=!signup;
  $('#authTitle').textContent=signup?'إنشاء حساب جديد':'تسجيل الدخول';
  $('#authBtn').textContent=signup?'إنشاء الحساب':'دخول ⚽';
  $('#nameRow').hidden=!signup;
  $('#authToggle').textContent=signup?'عندك حساب؟ سجل دخولك':'ما عندك حساب؟ أنشئ حساب جديد'; };
const normName=n=>n.trim().replace(/\s+/g,' ');
async function nameTaken(name,exceptId){
  const {data}=await sb.from('profiles').select('id,display_name');
  return (data||[]).some(r=>r.id!==exceptId&&normName(r.display_name).toLowerCase()===normName(name).toLowerCase());
}
$('#authBtn').onclick=async()=>{
  const email=$('#email').value.trim(), password=$('#password').value, name=normName($('#name').value);
  $('#authMsg').textContent='';
  try{
    if(demo){
      const d=demoDB.get();
      if(signup){ if(!name) throw new Error('اكتب اسمك'); if(d.users[email]) throw new Error('الحساب موجود، سجل دخولك');
        if(Object.values(d.users).some(u=>normName(u.name).toLowerCase()===name.toLowerCase())) throw new Error('هذا الاسم مستخدم، اختر اسم ثاني');
        d.users[email]={name,password}; demoDB.set(d); }
      else if(!d.users[email]||d.users[email].password!==password) throw new Error('البريد الإلكتروني أو الرقم السري غير صحيح');
      user={id:email,email}; profile={display_name:d.users[email].name,avatar_type:d.users[email].avatar_type,favorite_team:d.users[email].favorite_team};
      localStorage.setItem('demoUser',email);
    }else if(signup){
      if(!name) throw new Error('اكتب اسمك');
      if(await nameTaken(name)) throw new Error('هذا الاسم مستخدم، اختر اسم ثاني');
      const {data,error}=await sb.auth.signUp({email,password,options:{data:{display_name:name}}});
      if(error) throw error;
      if(!data.session){ $('#authMsg').textContent='تم إنشاء الحساب، أكد بريدك من الرسالة اللي وصلتك ثم سجل دخولك.'; return; }
      user=data.user;
      const {error:perr}=await sb.from('profiles').upsert({id:user.id,display_name:name});
      if(perr){ await sb.auth.signOut(); throw new Error('هذا الاسم مستخدم، اختر اسم ثاني'); }
    }else{
      const {data,error}=await sb.auth.signInWithPassword({email,password});
      if(error) throw error; user=data.user;
    }
    await enter();
  }catch(e){ $('#authMsg').textContent=e.message||'صار خطأ، حاول مرة ثانية'; }
};
$('#logout').onclick=async()=>{ clearOwnCaches(); if(demo){localStorage.removeItem('demoUser')}else{await sb.auth.signOut()} location.reload(); };
// الانسحاب: حذف التوقعات وتصفير النقاط وإخفاء الاسم، مع عودة ممكنة من الصفر
const withdrawModal=$('#withdrawModal');
function closeWithdraw(){ withdrawModal.hidden=true; }
$('#withdrawBtn').onclick=()=>{ $('#withdrawMsg').textContent=''; withdrawModal.hidden=false; };
$('#withdrawCancel').onclick=closeWithdraw;
$('#withdrawClose').onclick=closeWithdraw;
withdrawModal.addEventListener('click',e=>{ if(e.target===withdrawModal) closeWithdraw(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!withdrawModal.hidden) closeWithdraw(); });
$('#withdrawConfirm').onclick=async()=>{
  const btn=$('#withdrawConfirm'), msg=$('#withdrawMsg');
  btn.disabled=true; btn.textContent='جاري الانسحاب…';
  try{
    clearOwnCaches();
    if(demo){ const d=demoDB.get(); delete d.preds[user.id]; demoDB.set(d); localStorage.removeItem('demoUser'); }
    else{
      const {error}=await sb.rpc('withdraw_me');
      if(error) throw error;
      await sb.auth.signOut();
    }
    location.reload();
  }catch(e){
    btn.disabled=false; btn.textContent='تأكيد الانسحاب';
    msg.textContent='تعذّر الانسحاب الحين، جرّب مرة ثانية.';
  }
};
$('#saveName').onclick=async()=>{
  const name=normName($('#accName').value); if(!name) return;
  if(demo){ const d=demoDB.get();
    if(Object.entries(d.users).some(([e,u])=>e!==user.id&&normName(u.name).toLowerCase()===name.toLowerCase())) return alert('هذا الاسم مستخدم، اختر اسم ثاني');
    d.users[user.id].name=name; demoDB.set(d); }
  else { if(await nameTaken(name,user.id)) return alert('هذا الاسم مستخدم، اختر اسم ثاني');
    const {error}=await sb.from('profiles').update({display_name:name}).eq('id',user.id);
    if(error) return alert(error.code==='23505'?'هذا الاسم مستخدم، اختر اسم ثاني':error.message); }
  profile.display_name=name; renderHello(); alert('انحفظ اسمك ✅');
};


// ---------- اختيار الصورة والنادي المفضل بقسم الحساب ----------
let selAvatar='boy', selFav=null;
function renderHello(){
  if(!profile) return;
  $('#hello').innerHTML=avatarOf(profile,'avatar-sm')+
    `<span>أهلًا ${esc(profile.display_name)} 👋</span>
     <button id="onlineBadge" class="online-badge" type="button" hidden></button>`;
  const ob=$('#onlineBadge'); if(ob) ob.onclick=()=>{ renderOnlineList();
    document.getElementById('onlineModal').hidden=false; };
  paintOnlineBadge();
}
function renderAvatarPicker(){
  const typeLabel=AVATAR_TYPES.find(([t])=>t===selAvatar)?.[1]||'';
  $('#avatarPreview').innerHTML=avatarHTML(selAvatar,selFav,'avatar-lg')+
    `<div class="avatar-preview-label">${typeLabel}${selFav?' · نادي '+esc(teamName(selFav)):''}</div>`;
  $('#avatarTypes').innerHTML=AVATAR_TYPES.map(([t,label])=>
    `<button type="button" class="avatar-type ${t===selAvatar?'on':''}" data-avatar-type="${t}">
       ${avatarHTML(t,selFav,'avatar-full')}<span>${label}</span></button>`).join('');
  document.querySelectorAll('[data-avatar-type]').forEach(b=>b.onclick=()=>{
    selAvatar=b.dataset.avatarType; renderAvatarPicker(); });
  $('#favTeams').innerHTML=
    `<button type="button" class="fav-team ${!selFav?'on':''}" data-fav-team="">
       <span class="fav-none">—</span><span>بدون نادي</span></button>`+
    FAV_TEAMS.map(([k])=>
    `<button type="button" class="fav-team ${k===selFav?'on':''}" data-fav-team="${esc(k)}">
       <img src="${esc(logoFor(k))}" alt="" loading="lazy" referrerpolicy="no-referrer">
       <span>${esc(teamName(k))}</span></button>`).join('');
  document.querySelectorAll('[data-fav-team]').forEach(b=>b.onclick=()=>{
    selFav=b.dataset.favTeam||null; renderAvatarPicker();
    if(themeMode==='club') applyTheme('club',selFav); else paintThemePicker(selFav); });
}
function initAvatarPicker(){
  selAvatar=normAvatarType(profile?.avatar_type);
  selFav=normFavTeam(profile?.favorite_team);
  renderAvatarPicker();
  applyTheme(themeMode,selFav);
}
$('#themeOfficial').onclick=()=>{ applyTheme('official',selFav);
  $('#themeMsg').textContent='انحفظ الثيم الرسمي لدوري روشن ✅'; };
$('#themeClub').onclick=()=>{
  if(!selFav){ $('#themeMsg').textContent='اختر ناديك المفضل من فوق أولًا، وبعدها فعّل لونه 🎨'; return; }
  applyTheme('club',selFav);
  $('#themeMsg').textContent='انحفظ لون '+teamName(selFav)+' لمظهر التطبيق ✅'; };
// إشعارات الجوال: تذكير قبل المباراة بساعة لمن لم يتوقع بعد.
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent);
const isStandalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const pushSupported='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
function paintPush(on,msg){
  const t=$('#pushToggle'); if(!t) return;
  t.classList.toggle('on',!!on); t.setAttribute('aria-checked',on?'true':'false');
  const tb=$('#pushTest'); if(tb) tb.hidden=!on;
  if(msg!=null) $('#pushMsg').textContent=msg;
}
// زر تجريبي مستقل: يجدد اشتراك هذا الجهاز ثم يرسل له وحده، ولا يطفي الإشعارات
async function sendPushTest(){
  const btn=$('#pushTest'); if(btn) btn.disabled=true;
  try{
    if(!pushSupported){ paintPush(false,'الإشعارات غير مدعومة على هذا المتصفح.'); return; }
    const permission=await Notification.requestPermission();
    if(permission!=='granted'){
      paintPush(false,'ما انعطى إذن الإشعارات، فعّله من إعدادات الجهاز ثم جرّب مرة ثانية.'); return;
    }
    paintPush(true,'جاري تجديد اشتراك هذا الجهاز وإرسال إشعار تجريبي…');
    const reg=await navigator.serviceWorker.ready;
    const old=await reg.pushManager.getSubscription();
    if(old){
      await sb.from('push_subscriptions').delete().eq('endpoint',old.endpoint);
      await old.unsubscribe().catch(()=>{});
    }
    const sub=await reg.pushManager.subscribe({
      userVisibleOnly:true, applicationServerKey:vapidKeyBytes()});
    const json=sub.toJSON();
    const {error}=await sb.from('push_subscriptions').upsert({
      user_id:user.id, endpoint:json.endpoint,
      p256dh:json.keys.p256dh, auth:json.keys.auth,
    },{onConflict:'endpoint'});
    if(error) throw error;
    const {data:{session}}=await sb.auth.getSession();
    const r=await fetch('/api/push',{method:'POST',
      headers:{'Content-Type':'application/json',
        Authorization:'Bearer '+(session?.access_token||'')},
      body:JSON.stringify({test:true,endpoint:json.endpoint})});
    const out=await r.json().catch(()=>null);
    const mine=(out?.results||[])[0];
    paintPush(true, mine?.ok
      ?'أرسلنا إشعارًا تجريبيًا لهذا الجهاز الحين، شيّك جوالك 🔔'
      :'ما قدرنا نوصل الإشعار لهذا الجهاز'+(mine?.status?' (رمز '+mine.status+')':'')+'، علّمنا بهالرسالة.');
  }catch(e){
    paintPush(true,'ما قدرنا نرسل التجريبي، جرّب مرة ثانية وعلّمنا وش طلع لك.');
  }finally{ if(btn) btn.disabled=false; }
}
async function currentPushSub(){
  if(!pushSupported) return null;
  const reg=await navigator.serviceWorker.ready;
  return reg.pushManager.getSubscription();
}
async function initPushToggle(){
  if(!pushSupported){
    paintPush(false,isIOS&&!isStandalone
      ?'لتفعيل الإشعارات على الآيفون، ثبّت التطبيق أولاً على الشاشة الرئيسية ثم فعّل الإشعارات من داخله'
      :'الإشعارات غير مدعومة على هذا المتصفح.');
    return;
  }
  const sub=await currentPushSub().catch(()=>null);
  paintPush(!!sub&&Notification.permission==='granted',
    sub?'الإشعارات مفعّلة على هذا الجهاز ✅':'');
}
function vapidKeyBytes(){
  const key=window.SITE_CONFIG?.VAPID_PUBLIC_KEY||'';
  const pad='='.repeat((4-key.length%4)%4);
  const raw=atob((key+pad).replace(/-/g,'+').replace(/_/g,'/'));
  return Uint8Array.from(raw,c=>c.charCodeAt(0));
}
$('#pushToggle').onclick=async()=>{
  const btn=$('#pushToggle'); btn.disabled=true;
  try{
    if(isIOS&&!isStandalone){
      paintPush(false,'لتفعيل الإشعارات على الآيفون، ثبّت التطبيق أولاً على الشاشة الرئيسية ثم فعّل الإشعارات من داخله');
      return;
    }
    if(!pushSupported){ paintPush(false,'الإشعارات غير مدعومة على هذا المتصفح.'); return; }
    const existing=await currentPushSub();
    if(existing&&Notification.permission==='granted'){
      // إلغاء التفعيل: حذف الاشتراك من الجهاز وقاعدة البيانات
      await sb.from('push_subscriptions').delete().eq('endpoint',existing.endpoint);
      await existing.unsubscribe();
      paintPush(false,'أُلغي تفعيل الإشعارات على هذا الجهاز.');
      return;
    }
    const permission=await Notification.requestPermission();
    if(permission!=='granted'){
      paintPush(false,'ما انعطى إذن الإشعارات، فعّله من إعدادات الجهاز ثم جرّب مرة ثانية.');
      return;
    }
    const reg=await navigator.serviceWorker.ready;
    const sub=await reg.pushManager.subscribe({
      userVisibleOnly:true, applicationServerKey:vapidKeyBytes()});
    const json=sub.toJSON();
    const {error}=await sb.from('push_subscriptions').upsert({
      user_id:user.id, endpoint:json.endpoint,
      p256dh:json.keys.p256dh, auth:json.keys.auth,
    },{onConflict:'endpoint'});
    if(error) throw error;
    paintPush(true,'الإشعارات مفعّلة على هذا الجهاز ✅ جاري إرسال إشعار تجريبي…');
    // إشعار تجريبي فوري للتأكد أن الإشعارات توصل فعلًا
    try{
      const {data:{session}}=await sb.auth.getSession();
      const r=await fetch('/api/push',{method:'POST',
        headers:{'Content-Type':'application/json',
          Authorization:'Bearer '+(session?.access_token||'')},
        body:JSON.stringify({test:true})});
      const out=await r.json().catch(()=>null);
      paintPush(true,out?.sent
        ?'الإشعارات مفعّلة ✅ أرسلنا لك إشعارًا تجريبيًا الحين، شيّك جوالك 🔔'
        :'الإشعارات مفعّلة ✅ بيوصلك تذكير قبل كل مباراة بساعة.');
    }catch{ paintPush(true,'الإشعارات مفعّلة ✅ بيوصلك تذكير قبل كل مباراة بساعة.'); }
  }catch(e){
    paintPush(false,'ما قدرنا نفعّل الإشعارات، جرّب مرة ثانية.');
  }finally{ btn.disabled=false; }
};
const pushTestBtn=$('#pushTest'); if(pushTestBtn) pushTestBtn.onclick=sendPushTest;
$('#saveAvatar').onclick=async()=>{
  const msg=$('#avatarMsg'); msg.textContent='';
  profile.avatar_type=selAvatar; profile.favorite_team=selFav;
  applyTheme(themeMode,selFav);
  renderHello(); renderStandings(); // ينتقل تمييز «ناديك» بالترتيب فورًا
  if(demo){
    const d=demoDB.get(); d.users[user.id].avatar_type=selAvatar;
    d.users[user.id].favorite_team=selFav; demoDB.set(d);
    msg.textContent='انحفظت شخصيتك وناديك ✅'; return;
  }
  localStorage.setItem('avatarPref',JSON.stringify({avatar_type:selAvatar,favorite_team:selFav}));
  const {error}=await sb.from('profiles')
    .update({avatar_type:selAvatar,favorite_team:selFav}).eq('id',user.id);
  avatarCache=null; // عشان يظهر الإيموجي الجديد بالنجوم والمشتركين فورًا
  if(error){
    // الأعمدة غير موجودة بعد: الاختيار محفوظ على الجهاز ولا ينكسر الموقع
    msg.textContent='انحفظت شخصيتك على جهازك ✅ وبتثبت بحسابك بعد تحديث بسيط، جرّب الحفظ بعد شوي';
  }else{
    msg.textContent='انحفظت شخصيتك وناديك بحسابك ✅';
  }
};
// أسماء المشتركين وصورهم فقط، دون توقعات أو بريد. لو أعمدة الصورة
// غير موجودة بعد نرجع للأسماء وحدها وتظهر الصورة الافتراضية.
let avatarCache=null, avatarCacheAt=0;
async function fetchProfiles(){
  if(avatarCache && Date.now()-avatarCacheAt<15000) return avatarCache;
  let {data,error}=await sb.from('profiles')
    .select('id,display_name,avatar_type,favorite_team,withdrawn')
    .order('created_at',{ascending:true}).order('id',{ascending:true});
  if(error){
    ({data,error}=await sb.from('profiles').select('id,display_name')
      .order('created_at',{ascending:true}).order('id',{ascending:true}));
    if(error) throw error;
  }
  avatarCache=data||[]; avatarCacheAt=Date.now();
  return avatarCache;
}

let enteredOnce=false;
async function enter(){
  // رسم فوري: المباريات مباشرة (كاش أو Skeleton) دون انتظار الشبكة،
  // وشاشة الدخول لا تظهر لمن جلسته صالحة.
  myPreds={}; predCounts={}; predTotal=0;
  $('#auth').hidden=true; $('#bottom').hidden=false;
  showPage('matches');
  document.documentElement.classList.remove('boot-session');
  document.body.classList.add('data-loading');
  if(!paintFromCache()) showSkeleton('matches'); else hideSkeleton();
  initPushToggle(); initHapticToggle();
  const profileP=(async()=>{
    if(!demo){
      let {data}=await sb.from('profiles').select('*').eq('id',user.id).single();
      if(!data){ const name=user.user_metadata?.display_name||user.email.split('@')[0];
        await sb.from('profiles').insert({id:user.id,display_name:name}); data={display_name:name}; }
      profile=data;
      if(profile.withdrawn){
        await sb.rpc('reactivate_me');
        profile.withdrawn=false;
        setTimeout(()=>alert('أهلًا بعودتك 👋 تبدأ من الصفر، توقّع للمباريات القادمة'),600);
      }
      if(profile.avatar_type==null && profile.favorite_team==null){
        try{ const pref=JSON.parse(localStorage.getItem('avatarPref')||'null');
          if(pref){ profile.avatar_type=pref.avatar_type; profile.favorite_team=pref.favorite_team; } }catch{}
      }
      try{ localStorage.setItem(OWN_PROFILE_KEY,JSON.stringify(
        {id:user.id,display_name:profile.display_name,
         avatar_type:profile.avatar_type,favorite_team:profile.favorite_team})); }catch{}
    }
    renderHello();
    $('#accName').value=profile.display_name;
    initAvatarPicker();
    // Presence بعد أول رسم وبعد جاهزية الملف، لا يعيق الدخول
    const defer=window.requestIdleCallback
      ?cb=>requestIdleCallback(cb,{timeout:1500})
      :cb=>setTimeout(cb,600);
    defer(()=>startPresence());
  })().catch(()=>{});
  const dataP=loadData({scoped:true}).catch(()=>{});
  await Promise.race([Promise.allSettled([profileP,dataP]),
    new Promise(r=>setTimeout(r,15000))]);
  hideSkeleton();
  document.body.classList.remove('data-loading');
  refreshAdminUI(); checkExactCelebration();
  // الأرشيف الكامل (الجولات السابقة) بالخلفية بعد أول رسم،
  // أو فورًا عند تبديل تبويب/فلتر يحتاجه
  setTimeout(()=>loadArchive(),2500);
  if(!enteredOnce){ enteredOnce=true;
    setInterval(async()=>{ await loadData({scoped:true}); checkExactCelebration(); }, 30000); }
}

async function loadData(opts={}){
  if(demo){
    matches=DEMO_MATCHES; standings=[];
    const d=demoDB.get(); myPreds=d.preds[user.id]||{};
    predTotal=Object.keys(d.users).length; predCounts={};
    Object.values(d.preds).forEach(ps=>Object.keys(ps).forEach(mid=>predCounts[mid]=(predCounts[mid]||0)+1));
    $('#syncInfo').textContent='وضع تجريبي محلي — اربط Supabase من config.js عشان تنحفظ الحسابات والتوقعات فعليًا.';
  }else{
    // مزامنة المصدر بالخلفية دون حجب الرسم: أثناء مباراة حية أو قبلها
    // بقليل مزامنة حية خفيفة، وبعدها إعادة تحميل هادئة للنطاق القريب.
    const now=Date.now();
    const liveSoon=!matches.length||matches.some(m=>m.status!=='finished'
      &&+new Date(m.kickoff)<=now+15*60e3&&+new Date(m.kickoff)>=now-5*3600e3);
    const lastLive=+localStorage.getItem('lastLiveSync')||0;
    if(liveSoon&&now-lastLive>25e3&&!opts.afterSync){ localStorage.setItem('lastLiveSync',now);
      fetch('/api/sync?live=1').then(()=>loadData({scoped:true,afterSync:true})).catch(()=>{}); }
    const last=+localStorage.getItem('lastSync')||0;
    if(Date.now()-last>600e3){ localStorage.setItem('lastSync',Date.now());
      fetch('/api/sync').catch(()=>{}); }
    // أول جلب: الجولة الحالية/المفتوحة والقريبة فقط (من قبل يومين
    // حتى لا تنقص مباريات جولة بدأت)، والأرشيف يأتي بالخلفية.
    const scopedFrom=new Date(todayStart()-2*86400e3).toISOString();
    const matchesQ=opts.scoped
      ? sb.from('matches').select('*').gte('kickoff',scopedFrom).order('kickoff').limit(600)
      : sb.from('matches').select('*').order('kickoff').limit(2000);
    const [m,s,p,c]=await Promise.all([
      matchesQ,
      sb.from('standings').select('*').order('position'),
      sb.from('predictions').select('*').eq('user_id',user.id),
      // عدّاد المتوقعين: استعلام مجمع واحد يرجع أعدادًا فقط، بلا أسماء أو توقعات
      sb.rpc('prediction_counts')]);
    if(!user) return; // خرج أثناء الجلب: لا رسم ولا كاش بعد الخروج
    if(opts.scoped&&m.data){
      // دمج لا استبدال، حتى لا يضيع الأرشيف المحمّل بالخلفية
      const byId=new Map(matches.map(x=>[x.id,x]));
      m.data.forEach(x=>byId.set(x.id,x));
      matches=[...byId.values()].sort((a,b)=>+new Date(a.kickoff)-+new Date(b.kickoff));
    }else matches=m.data||matches;
    normalizeAsiaRounds(); normalizeLeagueRounds(); standings=s.data||standings;
    myPreds=Object.fromEntries((p.data||[]).map(x=>[x.match_id,x]));
    predCounts={}; predTotal=0;
    (c.data||[]).forEach(r=>{ predTotal=+r.total||predTotal;
      if(r.match_id) predCounts[r.match_id]=+r.predicted||0; });
    $('#syncInfo').textContent='تم التحديث '+new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date());
    saveSWR();
    if(archiveLoaded&&Date.now()-archiveAt>600e3) loadArchive();
  }
  renderMatches(); renderStandings(); refreshGoalsSheetHead();
  // إحصائيات الحساب تُجلب عند فتح قسم الحساب فقط، لا مع كل تحديث
  if(!$('#page-account').hidden) renderAccount();
}

// اهتزاز اللمس: آمن على كل المتصفحات، ومفعّل افتراضيًا ويُحفظ اختيار المستخدم.
function hapticEnabled(){ try{ return localStorage.getItem('hapticEnabled')!=='0'; }catch{ return true; } }
function triggerHaptic(type='light'){
  if(!hapticEnabled()) return;
  try{
    if(!navigator.vibrate) return;
    const patterns={light:10,success:[15,30,15],warning:[20,40,20]};
    navigator.vibrate(patterns[type]??10);
  }catch{}
}
// آيفون: Safari لا يدعم navigator.vibrate، والاهتزاز يطلع فقط إذا لمس
// الإصبع فعليًا label مربوطًا بمفتاح switch مخفي فوق الزر.
const IS_IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)
  ||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const HAPTIC_OVERLAY='';
function paintHapticSetting(){ document.body.classList.toggle('haptic-off',!hapticEnabled()); }
document.addEventListener('click',e=>{
  const label=e.target.closest?.('.haptic-overlay'); if(!label) return;
  e.stopPropagation();
  if(e.target===label) label.parentElement?.click();
},true);
function initHapticToggle(){
  paintHapticSetting();
  
// ---------- سحب الشاشة للتحديث ----------
let ptrStartY=null, ptrPull=0, ptrBusy=false, ptrLast=0, ptrArmed=false;
const ptrEl=()=>$('#ptr');
function ptrPaint(){
  const el=ptrEl(); if(!el) return;
  el.style.transform=`translate(-50%,${Math.min(ptrPull,90)-70}px)`;
  el.style.opacity=ptrPull>4||ptrBusy?'1':'0';
  $('#ptrBall').style.transform=`rotate(${ptrPull*4}deg)`;
  el.classList.toggle('armed',ptrPull>=60||ptrBusy);
  $('#ptrText').textContent=ptrBusy?'جاري التحديث...':ptrPull>=60?'اترك للتحديث':'اسحب للتحديث';
}
async function ptrRefresh(){
  if(ptrBusy||Date.now()-ptrLast<3000) return;
  ptrBusy=true; ptrLast=Date.now(); ptrPull=64;
  $('#ptrBall').classList.add('ptr-spin'); ptrPaint();
  const started=Date.now();
  try{
    if(!demo) await fetch('/api/sync?live=1').catch(()=>{});
    await loadData({scoped:true});
    if(!$('#page-stars').hidden) renderStars(); else renderMatches();
    checkExactCelebration();
  }catch{}
  const wait=500-(Date.now()-started);
  if(wait>0) await new Promise(r=>setTimeout(r,wait));
  ptrBusy=false; ptrPull=0;
  $('#ptrBall').classList.remove('ptr-spin'); ptrPaint();
  triggerHaptic('success');
}
document.addEventListener('touchstart',e=>{
  if(ptrBusy||window.scrollY>0) return;
  if($('#page-matches').hidden&&$('#page-stars').hidden) return;
  ptrStartY=e.touches[0].clientY; ptrPull=0; ptrArmed=false;
},{passive:true});
document.addEventListener('touchmove',e=>{
  if(ptrStartY==null||ptrBusy) return;
  const dy=e.touches[0].clientY-ptrStartY;
  if(dy<=0||window.scrollY>0){ ptrPull=0; ptrPaint(); return; }
  ptrPull=Math.min(90,dy*0.45); // مقاومة مرنة
  if(ptrPull>=60&&!ptrArmed){ ptrArmed=true; triggerHaptic('light'); }
  if(ptrPull<60) ptrArmed=false;
  ptrPaint();
},{passive:true});
document.addEventListener('touchend',()=>{
  if(ptrStartY==null) return;
  const go=ptrPull>=60; ptrStartY=null;
  if(go) ptrRefresh(); else { ptrPull=0; ptrPaint(); }
});
document.querySelectorAll('#bottom button').forEach(b=>{
    if(IS_IOS&&!b.querySelector('.haptic-overlay'))
      b.insertAdjacentHTML('beforeend',HAPTIC_OVERLAY);
  });
  const t=$('#hapticToggle'); if(!t) return;
  const paint=()=>{ const on=hapticEnabled(); paintHapticSetting();
    t.classList.toggle('on',on); t.setAttribute('aria-checked',String(on)); };
  paint();
  t.onclick=()=>{ const on=!hapticEnabled();
    try{ localStorage.setItem('hapticEnabled',on?'1':'0'); }catch{}
    paint(); if(on) triggerHaptic('success'); };
}

// ---------- التنقل ----------
// بدء كل صفحة من الأعلى فورًا عند التنقل (تبويب/بطولة/جولة)
function scrollTopReset(){
  try{ window.scrollTo({top:0,behavior:'instant'}); }catch{ window.scrollTo(0,0); }
  if(document.documentElement) document.documentElement.scrollTop=0;
  if(document.body) document.body.scrollTop=0;
  document.querySelectorAll('.page,main,.modal-card,.story-modal').forEach(el=>{ el.scrollTop=0; });
  requestAnimationFrame(()=>{ try{ window.scrollTo({top:0,behavior:'instant'}); }catch{ window.scrollTo(0,0); } });
}
function showPage(p){ scrollTopReset(); document.querySelectorAll('.page').forEach(x=>x.hidden=x.id!=='page-'+p);
  
document.querySelectorAll('#bottom button').forEach(b=>b.classList.toggle('on',b.dataset.page===p));
  if(p==='stars'){ ensureArchive(); renderStars(); }
  if(p==='standings') ensureArchive();
  if(p==='account') renderAccount();
  const hello=document.getElementById('hello'); if(hello) hello.style.display=p==='matches'?'':'none'; }
let lastTabTap={page:null,t:0}, lastRefresh=0;
document.querySelectorAll('#bottom button').forEach(b=>b.onclick=async()=>{
  const page=b.dataset.page, now=Date.now();
  const active=!document.getElementById('page-'+page)?.hidden;
  if(active&&['matches','standings','stars'].includes(page)&&now-lastTabTap.t<400&&lastTabTap.page===page){
    if(now-lastRefresh<2000) return; lastRefresh=now;
    scrollTopReset();
    try{navigator.vibrate?.(10)}catch{}
    b.classList.add('tab-spin'); showSkeleton(page);
    await loadData({scoped:true}); hideSkeleton();
    if(page==='stars') renderStars(); if(page==='standings') renderStandings();
    b.classList.remove('tab-spin');
    const t=document.getElementById('gameToast'); if(t){t.textContent='تم التحديث ✓';t.hidden=false;setTimeout(()=>t.hidden=true,1000);}
    return;
  }
  lastTabTap={page,t:now};
  triggerHaptic('light'); showPage(page);
});
document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&user) loadData({scoped:true}); });
// نافذة القوانين: تُفتح من الهيدر وتُغلق بـ✕ أو الضغط خارجها أو Escape
const rulesModal=$('#rulesModal');
$('#rulesBtn').onclick=()=>{ rulesModal.hidden=false; $('#rulesClose').focus(); };
$('#rulesClose').onclick=()=>{ rulesModal.hidden=true; };
rulesModal.onclick=e=>{ if(e.target===rulesModal) rulesModal.hidden=true; };
document.addEventListener('keydown',e=>{ if(e.key==='Escape') rulesModal.hidden=true; });
$('#tabUpcoming').onclick=()=>{matchTab='upcoming';selRound=null;renderMatches();scrollTopReset();};
$('#tabResults').onclick=()=>{matchTab='results';selRound=null;ensureArchive();renderMatches();scrollTopReset();};

function buildChips(){
  const up=upcomingList();
  const cnt=k=>k==='all'?up.length:up.filter(m=>m.competition===k).length;
  $('#compFilter').innerHTML=Object.entries(COMPS).map(([k,v])=>
    `<button class="chip ${k===comp?'on':''}" data-comp="${k}">${v}${HAPTIC_OVERLAY}${cnt(k)?`<span class="count">${cnt(k)}</span>`:''}</button>`).join('');
  $('#standFilter').innerHTML=Object.entries(COMPS).filter(([k])=>k!=='all').map(([k,v])=>
    `<button class="chip ${k===standComp?'on':''}" data-scomp="${k}">${v}${HAPTIC_OVERLAY}</button>`).join('');
  
  // عدّاد الشريط السفلي: المباريات المفتوحة للتوقع الآن ولم يتوقعها بعد فقط
  const openNoPred=matches.filter(m=>visibleMatch(m)&&!myPreds[m.id]&&predState(m)==='open').length;
  const nb=$('#navCount'); nb.hidden=!openNoPred; nb.textContent=openNoPred;
  document.querySelectorAll('[data-comp]').forEach(b=>b.onclick=()=>{triggerHaptic('light');comp=b.dataset.comp;selRound=null;buildChips();renderMatches();scrollTopReset();});
  document.querySelectorAll('[data-scomp]').forEach(b=>b.onclick=()=>{standComp=b.dataset.scomp;buildChips();renderStandings();scrollTopReset();});
}

// ---------- المباريات والتوقع ----------

// ---------- بطاقة «حالتك الآن» ----------
const arCount=(n,one,two,many,single)=>n===1?one:n===2?two:n+' '+(n<=10?many:(single||many));
function relTime(ms){
  const min=Math.round(ms/60000);
  if(min<60) return arCount(Math.max(min,1),'دقيقة واحدة','دقيقتين','دقائق','دقيقة');
  const hrs=Math.round(min/60);
  if(hrs<24) return arCount(hrs,'ساعة واحدة','ساعتين','ساعات','ساعة');
  return arCount(Math.round(hrs/24),'يوم واحد','يومين','أيام','يومًا');
}
function renderSmartBanner(){
  const el=$('#smartBanner'); if(!el) return;
  const now=Date.now();
  const visible=matches.filter(m=>visibleMatch(m));
  const openMissing=visible.filter(m=>predState(m)==='open'&&!myPreds[m.id])
    .sort((x,y)=>+new Date(x.kickoff)-+new Date(y.kickoff));
  const live=visible.filter(m=>m.status==='live');
  const next=visible.filter(m=>m.status==='scheduled'&&+new Date(m.kickoff)>now)
    .sort((x,y)=>+new Date(x.kickoff)-+new Date(y.kickoff))[0];
  const near=next&&+new Date(next.kickoff)-now<=24*3600e3;
  let cls='', html='';
  if(openMissing.length){
    const n=openMissing.length;
    const today=openMissing.some(m=>dayKey(m.kickoff)===dayKey(new Date().toISOString()));
    cls='warn';
    html=`<span class="smart-ico">⚠️</span><span class="smart-text">عندك <b>${arCount(n,'مباراة واحدة','مباراتين','مباريات','مباراة')}</b> ${today?'اليوم':'بالجولة المفتوحة'} باقي ما توقّعتها</span>
      <button type="button" class="smart-btn" id="smartGo">توقّع الآن ‹</button>`;
  }else if(live.length){
    cls='live';
    html=`<span class="live-dot"></span><span class="smart-text">فيه مباراة جارية الآن — تابع النقاط لايف 🔴</span>
      <button type="button" class="smart-btn" id="smartStars">جدول النجوم ‹</button>`;
  }else if(near&&myPreds[next.id]){
    cls='done';
    html=`<span class="smart-ico">✅</span><span class="smart-text">أقرب مباراة بعد <b>${relTime(+new Date(next.kickoff)-now)}</b> — توقعك محفوظ</span>
      <span class="smart-badge">مكتمل</span>`;
  }else if(near){
    cls='done';
    html=`<span class="smart-ico">✅</span><span class="smart-text">أقرب مباراة بعد <b>${relTime(+new Date(next.kickoff)-now)}</b> — التوقع يفتح قبل الجولة بيوم</span>`;
  }
  el.hidden=!html;
  el.className='smart-banner '+cls;
  el.innerHTML=html;
  const go=$('#smartGo');
  if(go) go.onclick=()=>{ triggerHaptic('light');
    const m=openMissing[0];
    comp='all'; matchTab='upcoming'; selRound=null; renderMatches();
    requestAnimationFrame(()=>{
      let card=document.querySelector(`#matches [data-match-card="${CSS.escape(m.id)}"]`);
      if(!card){ comp=m.competition; selRound=null; renderMatches();
        card=document.querySelector(`#matches [data-match-card="${CSS.escape(m.id)}"]`); }
      if(card){ card.scrollIntoView({behavior:'smooth',block:'center'});
        card.classList.add('smart-flash'); setTimeout(()=>card.classList.remove('smart-flash'),1600); }
    }); };
  const st=$('#smartStars');
  if(st) st.onclick=()=>{ triggerHaptic('light'); showPage('stars'); };
}
function renderMatches(){
  renderSmartBanner();
  buildChips();
  $('#tabUpcoming').classList.toggle('on',matchTab==='upcoming');
  $('#tabResults').classList.toggle('on',matchTab==='results');
  // جوكر الشهر الحالي
  const monthName=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',month:'long'}).format(new Date());
  const ym=riyadhYM(new Date().toISOString());
  const jokerUsed=Object.entries(myPreds).some(([mid,p])=>p.is_joker&&riyadhYM(matches.find(x=>x.id===mid)?.kickoff||0)===ym);
  const jb=$('#jokerBanner'); jb.hidden=jokerUsed; // يختفي إذا استخدم جوكر الشهر
  jb.textContent=`🃏 جوكر ${monthName} متاح – ضاعف نقاط مباراة وحدة`;
  let list=matches.filter(m=>visibleMatch(m)&&(matchTab==='results'||fromToday(m))&&(comp==='all'||m.competition===comp)); // النتائج تشمل الجولات السابقة كلها
  list=list.filter(m=>matchTab==='results'?m.status==='finished':m.status!=='finished')
           .sort((a,b)=>+new Date(a.kickoff)-+new Date(b.kickoff));
  const hero=matchTab==='upcoming'?heroMatch():null;
  const topHTML=(matchTab==='upcoming'?radarHTML():'')+storyIconHTML()+(hero?heroHTML(hero):'');
  if(!list.length){ $('#matches').innerHTML=topHTML+(hero?'':'<p class="empty">'+(matchTab==='results'?'ما فيه نتائج بعد.':'ما فيه مباريات قادمة من اليوم وبعده لهذي البطولة.')+
   +'</p>'); bindTopWidgets(); return; }
  // ترتيب الجولات نفس الصورة: جولة واحدة كل مرة، أسهم وحبوب أرقام، ومبارياتها مجمعة باليوم
  const groups=[]; const byKey={};
  list.forEach(m=>{ const rn=roundName(m.round_label);
    let g=byKey[m.competition+'|'+rn];
    // مرحلة طويلة (آسيا النخبة) تنقسم إذا تباعدت المباريات أكثر من خمسة أيام
    if(g && +new Date(m.kickoff)-+new Date(g.ms[g.ms.length-1].kickoff)>5*86400e3) g=null;
    if(!g){ g={key:m.competition+'|'+rn+'|'+m.kickoff,comp:m.competition,round:rn,ms:[]};
      byKey[m.competition+'|'+rn]=g; groups.push(g); }
    g.ms.push(m); });
  for(let i=groups.length-1;i>=0;i--){ const n=(groups[i].round.match(/\d+/)||[])[0]; if(n==='0') groups.splice(i,1); }
  groups.sort((a,b)=>+new Date(a.ms[0].kickoff)-+new Date(b.ms[0].kickoff));
  let idx=groups.findIndex(g=>g.key===selRound); if(idx<0) idx=matchTab==='results'?groups.length-1:0; // النتائج تفتح على آخر جولة منتهية
  const g=groups[idx]; selRound=g.key;
  const pill=g2=>{ const num=(g2.round.match(/\d+/)||[])[0];
    if(/مؤجلة/.test(g2.round)) return comp==='all'?`روشن ${num} مؤجلة`:`الجولة ${num} مؤجلة`;
    if(comp!=='all') return num?`الجولة ${num}`:g2.round;
    const short=COMP_SHORT[g2.comp]||COMP_FULL[g2.comp];
    if(g2.comp==='super') return g2.round==='النهائي'?'نهائي السوبر':'السوبر';
    if(g2.comp==='acl2'&&(g2.round==='الذهاب'||g2.round==='الإياب')) return 'آسيا 2 '+g2.round.slice(2);
    if(num) return short+' '+num;
    return g2.round&&g2.round!=='نصف النهائي'?short+' · '+g2.round:short; };
  const pillSub=g2=>{ const total=g2.ms.length;
    const done=g2.ms.filter(hasSavedPred).length;
    const full=total>0&&done===total;
    return `<span class="pill-sub ${full?'full':''}">${done}/${total} متوقع${full?' ✓':''}</span>`; };
  let html=topHTML+`    <div class="round-pills">${groups.map((g2,i)=>`<button class="round-pill ${i===idx?'on':''}" data-round="${esc(g2.key)}"><span class="pill-title">${esc(pill(g2))}</span>${pillSub(g2)}${HAPTIC_OVERLAY}</button>`).join('')}</div>`;
  const pageHTML=gg=>{ const days={}; gg.ms.forEach(m=>{(days[dayKey(m.kickoff)]=days[dayKey(m.kickoff)]||[]).push(m)});
    return Object.values(days).map(ms=>ms.filter(m=>!hero||m.id!==hero.id)).filter(ms=>ms.length)
      .map(ms=>`<h3 class="day">${esc(dayLabel(ms[0].kickoff))}</h3>`+ms.map(m=>matchCard(m)).join('')).join(''); };
  const pagerIdx=[idx];
  html+=`<div class="round-pager" id="roundPager">${pagerIdx.map(i=>`<div class="round-page ${i===idx?'current':''}" data-pager-idx="${i}">${pageHTML(groups[i])}</div>`).join('')}</div><button id="gameBtn" class="game-entry" type="button">⚽ استراحة بين الشوطين</button>`;
  // التحديث الدوري كل 30 ثانية لا يمسح أرقام توقع كتبها المستخدم ولم يحفظها
  const typed={};
  document.querySelectorAll('#matches input[id^="h-"],#matches input[id^="a-"]')
    .forEach(inp=>{ if(inp.value!=='') typed[inp.id]=inp.value; });
  const jokersOn=new Set([...document.querySelectorAll('#matches [data-joker].on')].map(b=>b.dataset.joker));
  const winnerOn={}; document.querySelectorAll('#matches [data-winner].on')
    .forEach(b=>{ const i=b.dataset.winner.lastIndexOf(':');
      winnerOn[b.dataset.winner.slice(0,i)]=b.dataset.winner.slice(i+1); });
  $('#matches').innerHTML=html;
  { const pager=$('#roundPager');
    if(pager){ const cur=pagerIdx.indexOf(idx);
      requestAnimationFrame(()=>{ pager.scrollLeft=-(cur*pager.clientWidth);
 });
      let pagerTimer=null;
      pager.addEventListener('scroll',()=>{ const posNow=Math.round(Math.abs(pager.scrollLeft)/pager.clientWidth);
          const tNow=pagerIdx[Math.max(0,Math.min(pagerIdx.length-1,posNow))];
          if(tNow!=null){ document.querySelectorAll('.round-pill').forEach((p,i)=>p.classList.toggle('on',i===tNow));
            const onPill=document.querySelectorAll('.round-pill')[tNow];
            onPill?.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}); }
          clearTimeout(pagerTimer);
        pagerTimer=setTimeout(()=>{ const pos=Math.round(Math.abs(pager.scrollLeft)/pager.clientWidth);
          const target=pagerIdx[Math.max(0,Math.min(pagerIdx.length-1,pos))];
          if(target!=null&&target!==idx&&groups[target]){ selRound=groups[target].key; triggerHaptic('light'); renderMatches(); scrollTopReset(); }
        },140); },{passive:true});
    } }
  for(const [id,v] of Object.entries(typed)){ const inp=document.getElementById(id); if(inp) inp.value=v; }
  document.querySelectorAll('#matches [data-step]').forEach(b=>paintStepper(b.dataset.step.slice(0,b.dataset.step.lastIndexOf(':',b.dataset.step.lastIndexOf(':')-1))));
  jokersOn.forEach(id=>{ const b=document.querySelector(`#matches [data-joker="${CSS.escape(id)}"]`);
    if(b&&!b.classList.contains('on')){ b.classList.add('on'); b.textContent='🃏 الجوكر مفعّل'; }
    if(b) paintJokerCard(id,true); });
  // إعادة اختيار «من يتأهل؟» الذي اختاره ولم يحفظه بعد، وإظهار الخانة
  // أو إخفاؤها بحسب الرقمين المكتوبين حاليًا
  for(const [mid,side] of Object.entries(winnerOn)){
    document.querySelectorAll(`#matches [data-winner^="${CSS.escape(mid)}:"]`)
      .forEach(b=>b.classList.toggle('on',b.dataset.winner===mid+':'+side)); }
  document.querySelectorAll('#matches [data-winner-box]').forEach(box=>syncWinnerBox(box.dataset.winnerBox));
  // مركّز زر الجولة المختارة في سطر الأزرار عند الفتح أو التنقل فقط، لا مع كل تحديث
  const centerKey=comp+'|'+matchTab+'|'+selRound;
  if(centeredRound!==centerKey){ centeredRound=centerKey;
    const box=document.querySelector('.round-pills'), on=box&&box.querySelector('.round-pill.on');
    if(box&&on) requestAnimationFrame(()=>{ const b=box.getBoundingClientRect(), p=on.getBoundingClientRect();
      box.scrollBy({left:(p.left+p.width/2)-(b.left+b.width/2),behavior:'smooth'}); }); }
  document.querySelectorAll('[data-round]').forEach(b=>b.onclick=()=>{triggerHaptic('light');selRound=b.dataset.round;renderMatches();scrollTopReset();});
  document.querySelectorAll('[data-round-nav]').forEach(b=>b.onclick=()=>{const n=idx+ +b.dataset.roundNav;
    if(groups[n]){selRound=groups[n].key;renderMatches();scrollTopReset();}});
  document.querySelectorAll('[data-joker]').forEach(b=>b.onclick=()=>{
    b.classList.toggle('on'); b.innerHTML=(b.classList.contains('on')?'🃏 الجوكر مفعّل':'🃏 جوكر الشهر')+HAPTIC_OVERLAY;
    paintJokerCard(b.dataset.joker,b.classList.contains('on'));
    triggerHaptic(b.classList.contains('on')?'success':'light');
    scheduleAutoSave(b.dataset.joker); });
  document.querySelectorAll('[data-winner]').forEach(b=>b.onclick=()=>{
    const mid=b.dataset.winner.slice(0,b.dataset.winner.lastIndexOf(':')); const was=b.classList.contains('on');
    document.querySelectorAll(`#matches [data-winner^="${CSS.escape(mid)}:"]`)
      .forEach(x=>x.classList.remove('on'));
    if(!was) b.classList.add('on'); scheduleAutoSave(mid); });
  document.querySelectorAll('#matches [data-step]').forEach(b=>b.onclick=()=>{
    const i=b.dataset.step.lastIndexOf(':'), j=b.dataset.step.lastIndexOf(':',i-1);
    stepPrediction(b.dataset.step.slice(0,j),b.dataset.step.slice(j+1,i),+b.dataset.step.slice(i+1)); });
  bindTopWidgets();
}

// توهّج بطاقة الجوكر: خاص بتوقع المستخدم نفسه فقط، ينتقل فورًا عند
// التفعيل/النقل وترجع البطاقة السابقة طبيعية عند إلغائه.
function paintJokerCard(id,on){
  const card=document.querySelector(`#matches [data-match-card="${CSS.escape(id)}"]`);
  if(!card) return;
  card.classList.toggle('joker-on',!!on);
  let badge=card.querySelector('.joker-badge');
  if(on&&!badge){ badge=document.createElement('span'); badge.className='joker-badge';
    badge.textContent='🃏 جوكر 2X'; card.prepend(badge); }
  if(!on&&badge) badge.remove();
}
// خانة «من يتأهل؟» تظهر فقط إذا كتب تعادلًا بمباراة خروج مغلوب
function syncWinnerBox(mid){ const box=document.querySelector(`#matches [data-winner-box="${CSS.escape(mid)}"]`);
  if(!box) return;
  const h=document.getElementById('h-'+mid)?.value, a=document.getElementById('a-'+mid)?.value;
  box.hidden=!(h!==''&&a!==''&&h!=null&&a!=null&&+h===+a); }
// أزرار التوقع السريع (+ / −): القيمة محفوظة في حقل مخفي بنفس
// معرفات المربعات السابقة، فلا يتغير منطق الحفظ أو القفل أو «من يتأهل؟».
const STEP_MAX=15;
function stepper(m,side,value,team){
  const v=value==null||value===''?'':+value;
  return `<div class="stepper" role="group" aria-label="توقع ${esc(teamName(team))}">
    <button type="button" class="step-btn plus ${v!==''&&v>=STEP_MAX?'dim':''}" data-step="${m.id}:${side}:1"
      aria-label="زيادة توقع ${esc(teamName(team))}" aria-disabled="${v!==''&&v>=STEP_MAX}">+${HAPTIC_OVERLAY}</button>
    <output class="step-value" id="sv-${side==='home'?'h':'a'}-${m.id}"
      aria-label="توقع ${esc(teamName(team))}">${v===''?'—':v}</output>
    <button type="button" class="step-btn minus ${v===''||v<=0?'dim':''}" data-step="${m.id}:${side}:-1"
      aria-label="إنقاص توقع ${esc(teamName(team))}" aria-disabled="${v===''||v<=0}">−${HAPTIC_OVERLAY}</button>
    <input type="hidden" id="${side==='home'?'h':'a'}-${m.id}" value="${v}">
  </div>`;
}
function paintStepper(mid){
  for(const side of ['home','away']){
    const inp=document.getElementById((side==='home'?'h-':'a-')+mid);
    const out=document.getElementById('sv-'+(side==='home'?'h-':'a-')+mid);
    if(!inp||!out) continue;
    const v=inp.value===''?'':+inp.value;
    out.textContent=v===''?'—':v;
    const plus=document.querySelector(`#matches [data-step="${CSS.escape(mid+':'+side+':1')}"]`);
    const minus=document.querySelector(`#matches [data-step="${CSS.escape(mid+':'+side+':-1')}"]`);
    if(plus){ plus.classList.toggle('dim',v!==''&&v>=STEP_MAX);
      plus.setAttribute('aria-disabled',String(v!==''&&v>=STEP_MAX)); }
    if(minus){ minus.classList.toggle('dim',v===''||v<=0);
      minus.setAttribute('aria-disabled',String(v===''||v<=0)); }
  }
}
function stepPrediction(mid,side,delta){
  const h=document.getElementById('h-'+mid), a=document.getElementById('a-'+mid);
  if(!h||!a) return;
  if(h.value===''&&a.value===''){
    // أول ضغطة (+): الفريق المضغوط 1 والآخر 0 تلقائيًا
    if(delta<0){ triggerHaptic('warning'); return; }
    triggerHaptic('light');
    h.value=side==='home'?1:0; a.value=side==='away'?1:0;
  }else{
    if(h.value==='') h.value=0;
    if(a.value==='') a.value=0;
    const inp=side==='home'?h:a;
    const next=+inp.value+delta;
    if(next<0||next>STEP_MAX){ triggerHaptic('warning'); return; }
    triggerHaptic('light');
    inp.value=next;
  }
  paintStepper(mid); syncWinnerBox(mid); scheduleAutoSave(mid);
}
// شارة عدّاد المتوقعين: عدد إجمالي فقط، بلا أسماء أو توقعات أحد.
const USERS_SVG='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
function predCountBadge(m){
  if(!predTotal) return '';
  if(m.status==='scheduled'&&Date.now()<opensAt(m)) return '';
  const n=predCounts[m.id]||0;
  if(n===0) return `<span class="pred-count first" data-pred-count="${m.id}">⚡ كن أول من يتوقّع</span>`;
  if(n>=predTotal) return `<span class="pred-count all" data-pred-count="${m.id}">🔥 الكل توقّع (${predTotal}/${predTotal})</span>`;
  return `<span class="pred-count" data-pred-count="${m.id}">${USERS_SVG} ${n} من ${predTotal} توقّعوا</span>`;
}
function paintPredCount(id){
  const el=document.querySelector(`#matches [data-pred-count="${CSS.escape(id)}"]`);
  const m=matches.find(x=>x.id===id);
  if(el&&m) el.outerHTML=predCountBadge(m);
}

// سطر الملعب والقناة أسفل بطاقة المباراة: من قاعدة البيانات إن توفر،
// وإلا ملعب المستضيف الرسمي وقناة البطولة الافتراضية.
const HOME_VENUES={
 'Al Hilal':'المملكة أرينا','Al Nassr':'الأول بارك','Al Ittihad':'ملعب الإنماء',
 'Al Ahli':'ملعب الإنماء','Al Shabab':'ملعب الشباب','Al Qadsiah':'ملعب الأمير محمد بن فهد',
 'Al Ettifaq':'ملعب نادي الاتفاق','Al Taawoun':'ملعب مدينة الملك عبدالله الرياضية',
 'Al Khaleej':'ملعب الأمير نايف بن عبدالعزيز','Al Fateh':'ملعب نادي الفتح',
 'Al Fayha':'مدينة الملك سلمان الرياضية','Al Riyadh':'ملعب الأمير فيصل بن فهد',
 'Al Hazem':'ملعب نادي الحزم','Al Kholood':'ملعب مدينة الملك عبدالله الرياضية',
 'Neom':'ملعب مدينة الملك خالد الرياضية','Neom SC':'ملعب مدينة الملك خالد الرياضية',
 'Al Diriyah':'ملعب نادي الدرعية','Al Faisaly':'ملعب مدينة المجمعة الرياضية',
 'Abha':'ملعب مدينة الأمير سلطان بن عبدالعزيز الرياضية',
 'Al Akhdoud':'ملعب مدينة الأمير هذلول بن عبدالعزيز الرياضية',
 'Al Orubah':'ملعب نادي العروبة','Al Jabalain':'ملعب الأمير عبدالعزيز بن مساعد',
 'Al Ula':'ملعب نادي العلا','Al Wehda':'ملعب الملك عبدالعزيز'};
const VENUE_AR={
 'Kingdom Arena':'المملكة أرينا','Al-Awwal Park':'الأول بارك','Alinma Stadium':'ملعب الإنماء',
 'King Abdullah Sports City':'ملعب الإنماء','Prince Faisal bin Fahd Stadium':'ملعب الأمير فيصل بن فهد',
 'Prince Abdullah Al-Faisal Stadium':'ملعب الأمير عبدالله الفيصل',
 'Prince Mohammed Bin Fahd Stadium':'ملعب الأمير محمد بن فهد',
 'King Abdullah Sport City Stadium':'ملعب مدينة الملك عبدالله الرياضية',
 'King Fahd International Stadium':'استاد الملك فهد الدولي',
 'Lusail Stadium':'استاد لوسيل','Jassim Bin Hamad Stadium':'استاد جاسم بن حمد',
 'Ahmad Bin Ali Stadium':'استاد أحمد بن علي','Khalifa International Stadium':'استاد خليفة الدولي',
 'Al Thumama Stadium':'استاد الثمامة','Education City Stadium':'استاد المدينة التعليمية',
 'Hazza Bin Zayed Stadium':'استاد هزاع بن زايد','Mohammed Bin Zayed Stadium':'استاد محمد بن زايد',
 'Al Maktoum Stadium':'استاد آل مكتوم','Zabeel Stadium':'استاد زعبيل',
 'Sharjah Stadium':'استاد الشارقة','Rashid Stadium':'استاد راشد',
 'Azadi Stadium':'استاد آزادي','Jaber Al-Ahmad International Stadium':'استاد جابر الأحمد الدولي'};
const COMP_CHANNEL={league:'ثمانية',super:'ثمانية',king:'ثمانية',
  acl_elite:'beIN SPORTS',acl2:'beIN SPORTS',gulf:'أبوظبي الرياضية'};
const STADIUM_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="10" ry="6"/><ellipse cx="12" cy="12" rx="4.5" ry="2.4"/></svg>';
const TV_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="m17 2-5 5-5-5"/></svg>';
function venueChannelParts(m){
  const venue=(m.venue&&(VENUE_AR[m.venue]||(/[\u0600-\u06FF]/.test(m.venue)?m.venue:null)))
    ||HOME_VENUES[m.home_team]||null;
  const channel=m.channel||COMP_CHANNEL[m.competition]||null;
  const parts=[];
  if(venue) parts.push(`<span class="vc-item">📍<span class="vc-text">${esc(venue)}</span></span>`);
  if(channel) parts.push(`<span class="vc-item">📺<span class="vc-text">${esc(channel)}</span></span>`);
  return parts;
}
function venueChannelLine(m){
  const parts=venueChannelParts(m);
  return parts.length?`<div class="venue-channel">${parts.join('<span class="vc-dot">•</span>')}</div>`:'';
}
function matchCard(m,hero=false){
  const p=myPreds[m.id], st=predState(m), pts=points(p,m), lpts=livePoints(p,m);
  const live=m.status==='live'?`<div class="live">${esc(liveLabel(m))}</div>`:'';
  const logo=(url,name)=>{const src=logoFor(name)||url;return src?`<img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="no-logo">${esc(teamName(name).slice(0,1))}</span>`;};
  let center='', below='';
  if(st==='open'){
    center=`<div class="boxes steppers">
      ${stepper(m,'home',p?p.home_goals:'',m.home_team)}
      <span class="dash">-</span>
      ${stepper(m,'away',p?p.away_goals:'',m.away_team)}</div>`;
    const wpick=isKnockout(m)?`<div class="winner-pick" data-winner-box="${m.id}" ${p&&p.home_goals===p.away_goals?'':'hidden'}>
      <span class="winner-q">من يتأهل؟</span>
      <button type="button" class="winner-btn ${p?.winner_pick==='home'?'on':''}" data-winner="${m.id}:home">${logo(m.home_logo,m.home_team)}${esc(teamName(m.home_team))}</button>
      <button type="button" class="winner-btn ${p?.winner_pick==='away'?'on':''}" data-winner="${m.id}:away">${logo(m.away_logo,m.away_team)}${esc(teamName(m.away_team))}</button>
    </div>`:'';
    below=wpick+`<div class="predict-actions">
      <button class="joker ${p?.is_joker?'on':''}" data-joker="${m.id}">${p?.is_joker?'🃏 الجوكر مفعّل':'🃏 جوكر الشهر'}${HAPTIC_OVERLAY}</button>
      <button type="button" class="save-status ${p?'saved':''}" id="save-status-${m.id}"
        data-save-status="${m.id}" ${p?'':'hidden'}>${p?'✅ تم الحفظ':''}</button></div>`;
  }else if(m.status==='postponed'){
    center=`<div class="boxes static-boxes" aria-label="مباراة مؤجلة">
      <span class="static-score">${p?p.home_goals:'—'}</span><span class="dash">-</span><span class="static-score">${p?p.away_goals:'—'}</span></div>`;
    below=p?`<p class="when">توقعك محفوظ: ${p.home_goals} - ${p.away_goals}${p.is_joker?' 🃏 جوكر':''}، ويرجع يفتح للتعديل إذا تحدد الموعد الجديد</p>`:'';
  }else if(st==='notyet'){
    center=`<div class="boxes static-boxes" aria-label="التوقع لم يفتح بعد">
      <span class="static-score">—</span><span class="dash">-</span><span class="static-score">—</span></div>`;
    below='';
  }else if(m.status==='scheduled'){
    // أُقفل قبل البداية بدقيقة والمباراة لم تبدأ بعد: لا نتيجة مخترعة
    center=`<div class="boxes static-boxes" aria-label="التوقع مقفل">
      <span class="static-score">${p?p.home_goals:'—'}</span><span class="dash">-</span><span class="static-score">${p?p.away_goals:'—'}</span></div>`;
    below='';
  }else{
    center=`<div class="score"><span dir="ltr" class="tabular-nums">${scorePair(m.home_score,m.away_score)}</span>${live}</div>`;
    const pens=/ركلات الترجيح\s*\d+\s*-\s*\d+/.exec(m.minute||'');
    below=`<p class="when">${p?`توقعك: ${p.home_goals} - ${p.away_goals}${p.is_joker?' 🃏':''}${p.winner_pick?` · المتأهل عندي: ${esc(teamName(p.winner_pick==='home'?m.home_team:m.away_team))}`:''}`:'ما توقعت هذي المباراة'}${pts!=null?` • نقاطك: <b>${pts}</b>`:lpts!=null?` • نقاطك الحالية: <b>${lpts}</b>`:''}${m.status==='finished'&&pens?` • ${esc(pens[0])}`:''}</p>`;
  }
  const stateTxt=m.status==='postponed'?'⏸️ مؤجلة، بانتظار الموعد الجديد':m.status==='live'?liveLabel(m):m.status==='finished'?'✅ انتهت'
    :st==='open'?'🟢 توقّع الآن':st==='notyet'?opensLabel(m)
    :`🔒 مقفل${p?` • توقعك: ${p.home_goals} - ${p.away_goals}${p.is_joker?' 🃏':''}${p.winner_pick?` • المتأهل عندي: ${esc(teamName(p.winner_pick==='home'?m.home_team:m.away_team))}`:''}`:' • ما توقعت هذي المباراة'}`;
  const goalsBtn=(m.status==='live'||m.status==='finished')?`<button type="button" class="goals-link" data-goals="${m.id}">⚽ الأهداف والأحداث</button>`:'';
  const footParts=[...venueChannelParts(m),`<span class="vc-item vc-state">${stateTxt}</span>`,goalsBtn,predCountBadge(m)].filter(Boolean);
  const foot=`<div class="match-foot">${footParts.join('<span class="vc-dot">•</span>')}</div>`;
  return `<div class="match ${hero?'hero-match ':''}${st==='open'&&p?'saved':''}${p?.is_joker?' joker-on':''}" data-match-card="${m.id}">${p?.is_joker?'<span class="joker-badge">🃏 جوكر 2X</span>':''}
    <div class="teams">
      <div class="team">${logo(m.home_logo,m.home_team)}<div>${esc(teamName(m.home_team))}</div></div>
      <div class="hero-center">${center}<div class="hero-time">${hero?fmtDate(m.kickoff):fmtTime(m.kickoff)}</div></div>
      <div class="team">${logo(m.away_logo,m.away_team)}<div>${esc(teamName(m.away_team))}</div></div>
    </div>${below}${foot}</div>`;
}
// الحفظ التلقائي: بعد 600 مللي ثانية من آخر تعديل، دون زر حفظ.
// يتحقق من القفل قبل الإرسال، وقاعدة البيانات تفرضه أيضًا.
const autoSaveTimers={};
function setSaveStatus(id,state,text){
  const el=document.getElementById('save-status-'+id);
  const card=document.querySelector(`#matches [data-match-card="${CSS.escape(id)}"]`);
  if(card) card.classList.toggle('saved',state==='saved');
  if(!el) return;
  el.hidden=!text;
  el.className='save-status '+state;
  el.innerHTML=state==='saving'?'<span class="save-spinner"></span>'+esc(text):esc(text);
  el.onclick=state==='error'?()=>savePred(id):null;
}
function scheduleAutoSave(id){
  const h=document.getElementById('h-'+id), a=document.getElementById('a-'+id);
  if(!h||!a||h.value===''||a.value==='') return; // جوكر وحده قبل أي نتيجة
  const m=matches.find(x=>x.id===id);
  if(m&&isKnockout(m)&&+h.value===+a.value
    &&!document.querySelector(`#matches [data-winner^="${CSS.escape(id)}:"].on`)){
    clearTimeout(autoSaveTimers[id]);
    setSaveStatus(id,'warn','اختر من يتأهل عشان ينحفظ');
    return;
  }
  setSaveStatus(id,'saving','جاري الحفظ…');
  clearTimeout(autoSaveTimers[id]);
  autoSaveTimers[id]=setTimeout(()=>savePred(id),600);
}
async function savePred(id){
  const hEl=document.getElementById('h-'+id), aEl=document.getElementById('a-'+id);
  if(!hEl||!aEl) return;
  if(hEl.value===''&&aEl.value!=='') hEl.value=0;
  if(aEl.value===''&&hEl.value!=='') aEl.value=0;
  if(hEl.value===''||aEl.value==='') return;
  paintStepper(id);
  const h=hEl.value, a=aEl.value;
  const m=matches.find(x=>x.id===id);
  if(!m||predState(m)!=='open'){
    triggerHaptic('warning');
    setSaveStatus(id,'error','انتهى وقت التوقع لهذه المباراة');
    return;
  }
  const joker=document.querySelector(`[data-joker="${CSS.escape(id)}"]`)?.classList.contains('on')||false;
  const winner=document.querySelector(`#matches [data-winner^="${CSS.escape(id)}:"].on`)
    ?.dataset.winner.split(':').pop()||null;
  if(isKnockout(m)&&+h===+a&&!winner){
    setSaveStatus(id,'warn','اختر من يتأهل عشان ينحفظ');
    return;
  }
  const row={match_id:id,home_goals:+h,away_goals:+a,is_joker:joker,
    winner_pick:isKnockout(m)&&+h===+a?winner:null};
  setSaveStatus(id,'saving','جاري الحفظ…');
  try{
    if(demo){
      const d=demoDB.get(); d.preds[user.id]=d.preds[user.id]||{};
      if(joker && Object.entries(d.preds[user.id]).some(([mid,p])=>p.is_joker&&mid!==id))
        throw new Error('الجوكر مستخدم هذا الشهر');
      d.preds[user.id][id]=row; demoDB.set(d);
    }else{
      const {error}=await sb.from('predictions').upsert({user_id:user.id,...row},{onConflict:'user_id,match_id'});
      if(error) throw error; // قفل الجولة والجوكر تفرضهما قاعدة البيانات
    }
    const firstSave=!myPreds[id];
    myPreds[id]=row;
    if(firstSave&&predTotal){ predCounts[id]=(predCounts[id]||0)+1; paintPredCount(id); }
    if(firstSave) triggerHaptic('success');
    setSaveStatus(id,'saved','✅ تم الحفظ');
    buildChips(); renderAccount(); renderSmartBanner();
  }catch(e){
    const msg=/جوكر/.test(e.message||'')?e.message:'تعذّر الحفظ، اضغط لإعادة المحاولة';
    setSaveStatus(id,'error',msg);
  }
}

// ---------- الترتيب ----------
// النادي المفضل للمستخدم داخل أي جدول: مقارنة بالاسم العربي الموحد حتى
// تنجح مع صيغ المصدر المختلفة (Neom/NEOM SC مثلًا)، دون خلط المتشابهات
// مثل الفيصلي السعودي والأردني لأن اسميهما العربيين مختلفان.
const isFavTeamRow = team => !!profile?.favorite_team
  && teamName(team)===teamName(profile.favorite_team);
// مناطق دوري روشن 2026-2027: 1-3 آسيا النخبة مباشرة، 4-5 ملحق النخبة،
// 6 آسيا 2 إذا كان بطل كأس الملك من الخمسة الأوائل، و16-18 الهبوط.
function leagueZone(pos,total){
  if(pos<=3) return 'zone-elite';
  if(pos<=5) return 'zone-playoff';
  if(pos===6) return 'zone-acl2';
  if(pos>total-3) return 'zone-drop';
  return '';
}
function renderStandings(){
  { const fav=profile?.favorite_team;
    const row=fav?standings.find(r=>r.competition==='league'&&isFavTeamRow(r.team)):null;
    const fb=document.getElementById('favBanner');
    if(fb) fb.innerHTML=row?`<div class="fav-banner">⭐ ناديك: ${esc(teamName(row.team))} (المركز ${row.position}${row.position===1?' 🥇':''} • ${row.points} ن)</div>`:'';
    const sub=document.getElementById('standSub');
    const live=matches.some(m=>m.status==='live');
    if(sub) sub.innerHTML='جدول الترتيب'+(live?' · <span class="live-stand-badge">🔴 الترتيب مباشر الآن • تحديث فوري</span>':''); }
  const rows=standings.filter(s=>s.competition===standComp);
  if(['super','king'].includes(standComp)){
    const ms=matches.filter(m=>m.competition===standComp).sort((a,b)=>+new Date(a.kickoff)-+new Date(b.kickoff));
    $('#standings').innerHTML=ms.length?ms.map((m,i)=>`${i===0||ms[i-1].round_label!==m.round_label?`<h3 class="round">${esc(COMP_FULL[standComp])} · ${esc(roundName(m.round_label))}</h3>`:''}<div class="match"><div class="when">${esc(roundName(m.round_label))}</div>
      <div class="teams"><div class="team ${isFavTeamRow(m.home_team)?'fav-team-card':''}">${(logoFor(m.home_team)||m.home_logo)?`<img src="${esc(logoFor(m.home_team)||m.home_logo)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}${esc(teamName(m.home_team))}</div>
      <div class="score">${m.status==='scheduled'?'ضد':`<span dir="ltr" class="tabular-nums">${scorePair(m.home_score,m.away_score)}</span>`}${m.status==='live'?`<div class="live">${esc(liveLabel(m))}</div>`:''}</div>
      <div class="team ${isFavTeamRow(m.away_team)?'fav-team-card':''}">${(logoFor(m.away_team)||m.away_logo)?`<img src="${esc(logoFor(m.away_team)||m.away_logo)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}${esc(teamName(m.away_team))}</div></div><div class="when">${fmtDate(m.kickoff)}</div></div>`).join('')
      :'<p class="empty">مسار البطولة يظهر أول ما تنشر مبارياتها من المصدر.</p>';
    return;
  }
  if(!rows.length){ $('#standings').innerHTML='<p class="empty">الترتيب ما وصل من المصدر بعد.</p>'; return; }
  const liveMs=matches.filter(m=>m.competition===standComp&&m.status==='live');
  const liveTeams=new Map();
  const adjRows=rows.map(r=>({...r,_orig:r.position}));
  liveMs.forEach(m=>{ const H=adjRows.find(r=>r.team===m.home_team), A=adjRows.find(r=>r.team===m.away_team);
    if(!H||!A) return;
    const hs=m.home_score??0, as=m.away_score??0;
    [H,A].forEach(r=>r.played++);
    H.gf+=hs; H.ga+=as; A.gf+=as; A.ga+=hs;
    if(hs>as){H.won++;H.points+=3;A.lost++;} else if(as>hs){A.won++;A.points+=3;H.lost++;}
    else{H.drawn++;A.drawn++;H.points++;A.points++;}
    liveTeams.set(m.home_team,`${hs}-${as}`); liveTeams.set(m.away_team,`${as}-${hs}`); });
  const groups={}; adjRows.forEach(r=>{(groups[r.group_label||'الترتيب']=groups[r.group_label||'الترتيب']||[]).push(r)});
  $('#standings').innerHTML=Object.entries(groups).sort((a,b)=>a[0].localeCompare(b[0],'ar')).map(([g,rs])=>{
    const sorted=[...rs].sort((a,b)=>b.points-a.points||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a._orig-b._orig);
    sorted.forEach((r,i)=>r.position=i+1);
    return `${liveTeams.size?`<p class="live-stand-badge">🔴 الترتيب مباشر الآن · آخر تحديث ${new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',hour:'numeric',minute:'2-digit'}).format(new Date())}</p>`:''}<h3 class="round">${esc(groupName(g))}</h3>
    <div class="table-wrap"><table class="stand-table"><tr><th>#</th><th>الفريق</th><th>لعب</th><th>ف</th><th>ت</th><th>خ</th><th>+/-</th><th>نقاط</th></tr>
    ${sorted.map(r=>{ const fav=isFavTeamRow(r.team);
      const zone=standComp==='league'?leagueZone(r.position,sorted.length):'';
      const mv=r._orig-r.position;
      return `<tr class="${isSaudiTeam(r.team)?'saudi':''} ${fav?'fav-row':''} ${liveTeams.has(r.team)?'live-row':''}"><td class="pos ${zone}"><span>${r.position}${liveTeams.size&&mv>0?' <i class="mv-up">▲</i>':liveTeams.size&&mv<0?' <i class="mv-down">▼</i>':''}</span></td>
      <td class="teamcell">${(logoFor(r.team)||r.logo)?`<img src="${esc(logoFor(r.team)||r.logo)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}${esc(teamName(r.team))}${fav?' <span class="fav-badge">⭐ ناديك</span>':''}${liveTeams.has(r.team)?` <span class="live-dot"></span><b class="live-score">${liveTeams.get(r.team)}</b>`:''}</td>
      <td>${r.played}</td><td>${r.won}</td><td>${r.drawn}</td><td>${r.lost}</td>
      <td class="${r.gf-r.ga>0?'gd-pos':r.gf-r.ga<0?'gd-neg':''}">${r.gf-r.ga>0?'+':''}${r.gf-r.ga}</td><td><span class="pts-cap">${r.points}</span></td></tr>`; }).join('')}</table></div>
    ${standComp==='league'?`<div class="zone-legend" aria-label="دليل ألوان المراكز">
      <span><i class="zone-dot zone-elite"></i>آسيا النخبة</span>
      <span><i class="zone-dot zone-playoff"></i>ملحق النخبة</span>
      <span><i class="zone-dot zone-acl2"></i>آسيا 2*</span>
      <span><i class="zone-dot zone-drop"></i>الهبوط</span>
    </div><p class="zone-note">* المركز السادس يتأهل لآسيا 2 إذا كان بطل كأس الملك من الخمسة الأوائل.</p>`:''}`;
  }).join('');
}

// ---------- النجوم والحساب ----------

// ---------- قاعة المشاهير وقرعة فك التعادل ----------
let hallRows=[], hallEditId=null, drawWinner=null, drawPool=[];
const monthTitle=ym=> 'نجم شهر '+new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',
  {timeZone:'Asia/Riyadh',month:'long',year:'numeric'})
  .format(new Date(ym+'-15T12:00:00+03:00'));
function hallCard(r,big){
  return `<div class="hall-card ${big?'hall-big':''}">
    <div class="hall-card-title">${big?'👑':'🌟'} ${esc(r.title)}</div>
    <div class="hall-winner">${avatarOf(r)}<b>${esc(r.display_name)}</b></div>
    <div class="hall-points">${r.points} نقطة</div>
    <span class="hall-prize">${big?'👑':'🎁'} الجائزة: ${esc(r.prize_text)}</span>
    ${r.won_by_draw?'<span class="hall-drawn">🎲 حُسمت بالقرعة</span>':''}
  </div>`;
}
async function renderHall(){
  const sec=$('#hallSection'); if(!sec||sec.hidden) return;
  let profiles=[];
  try{ profiles=await fetchProfiles(); }catch{}
  const byId=Object.fromEntries(profiles.map(p=>[p.id,p]));
  if(demo){ hallRows=JSON.parse(localStorage.getItem('hallOfFame')||'[]'); }
  else{
    const {data,error}=await sb.from('hall_of_fame').select('*').order('crowned_at',{ascending:true});
    hallRows=error?[]:(data||[]);
  }
  hallRows=hallRows.map(r=>({...r,display_name:byId[r.winner_id]?.display_name||r.display_name||'—',
    avatar_type:byId[r.winner_id]?.avatar_type,favorite_team:byId[r.winner_id]?.favorite_team}));
  const season=hallRows.filter(r=>r.type==='season').at(-1);
  $('#hallSeason').innerHTML=season?hallCard(season,true)
    :`<div class="hall-card hall-big hall-teaser">
        <div class="hall-card-title">👑 بطل الموسم</div>
        <p>يُتوّج تلقائيًا بنهاية الموسم حسب أعلى مجموع نقاط — الجائزة 500 ريال</p>
      </div>`;
  const monthly=hallRows.filter(r=>r.type==='monthly');
  $('#hallMonthly').innerHTML=monthly.length?monthly.map(r=>hallCard(r,false)).join('')
    :'<p class="empty">يُضاف بطل كل شهر تلقائيًا بعد انتهاء مبارياته — الجائزة 100 ريال / بطاقة ستور</p>';
  // لوحة المشرف
  const admin=isAdmin();
  $('#hallAdmin').hidden=!admin;
  if(admin){
    const sel=$('#hallWinner'), cur=sel.value;
    sel.innerHTML=profiles.filter(p=>!p.withdrawn)
      .map(p=>`<option value="${p.id}">${esc(p.display_name)}</option>`).join('');
    if(cur) sel.value=cur;
    $('#hallCandidates').innerHTML=profiles.filter(p=>!p.withdrawn)
      .map(p=>`<label><input type="checkbox" value="${p.id}" data-draw-cand> ${esc(p.display_name)}</label>`).join('');
    $('#hallRecords').innerHTML=hallRows.length?'<h4>سجلات القاعة</h4>'+hallRows.map(r=>
      `<div class="hall-record"><span>${esc(r.title)} — ${esc(r.display_name)} (${r.points} نقطة)</span>
       <button type="button" data-hall-edit="${r.id}">تعديل</button>
       <button type="button" data-hall-del="${r.id}">حذف</button></div>`).join(''):'';
    document.querySelectorAll('[data-hall-edit]').forEach(b=>b.onclick=()=>{
      const r=hallRows.find(x=>x.id===b.dataset.hallEdit); if(!r) return;
      hallEditId=r.id; $('#hallType').value=r.type; $('#hallTitle').value=r.title;
      $('#hallWinner').value=r.winner_id; $('#hallPoints').value=r.points;
      $('#hallPrize').value=r.prize_text; $('#hallDrawn').checked=!!r.won_by_draw;
      $('#hallSave').textContent='حفظ التعديل 🏆'; });
    document.querySelectorAll('[data-hall-del]').forEach(b=>b.onclick=async()=>{
      const r=hallRows.find(x=>x.id===b.dataset.hallDel);
      if(!confirm(`تحذف سجل «${r?.title}» من قاعة المشاهير؟`)) return;
      if(demo){ hallRows=hallRows.filter(x=>x.id!==b.dataset.hallDel);
        localStorage.setItem('hallOfFame',JSON.stringify(hallRows)); }
      else{ const {error}=await sb.rpc('hall_delete',{p_id:b.dataset.hallDel});
        if(error){ $('#hallMsg').textContent=error.message; return; } }
      renderHall(); });
  }
}
function hallAutoFill(){
  const type=$('#hallType').value;
  $('#hallPrize').value=type==='season'?'500 ريال':'100 ريال / بطاقة ستور';
  $('#hallTitle').value=type==='season'?'بطل موسم 2026/2027'
    :monthTitle($('#starMonth').value||riyadhYM(new Date().toISOString()));
  hallPointsFromWinner();
}
function hallPointsFromWinner(){
  const name=$('#hallWinner').selectedOptions[0]?.textContent;
  const row=lastStarRows.find(r=>r.display_name===name);
  if(row) $('#hallPoints').value=row.points;
}
$('#hallToggle').onclick=()=>{ triggerHaptic('light');
  const sec=$('#hallSection'); sec.hidden=!sec.hidden;
  $('#hallToggle').classList.toggle('on',!sec.hidden);
  if(!sec.hidden){ hallAutoFill(); renderHall(); } };
$('#hallType').onchange=hallAutoFill;
$('#hallWinner').onchange=hallPointsFromWinner;
$('#hallSave').onclick=async()=>{
  const msg=$('#hallMsg');
  const row={type:$('#hallType').value,title:$('#hallTitle').value.trim(),
    winner_id:$('#hallWinner').value,points:+$('#hallPoints').value||0,
    prize_text:$('#hallPrize').value.trim()||'100 ريال / بطاقة ستور',
    won_by_draw:$('#hallDrawn').checked};
  if(!row.title||!row.winner_id){ msg.textContent='عبّ عنوان اللقب واختر الفائز.'; return; }
  try{
    if(demo){
      const name=$('#hallWinner').selectedOptions[0]?.textContent;
      if(hallEditId) hallRows=hallRows.map(r=>r.id===hallEditId?{...r,...row,display_name:name}:r);
      else hallRows.push({id:String(Date.now()),...row,display_name:name});
      localStorage.setItem('hallOfFame',JSON.stringify(hallRows));
    }else{
      const {error}=await sb.rpc('hall_save',{p_id:hallEditId,p_type:row.type,
        p_title:row.title,p_winner:row.winner_id,p_points:row.points,
        p_prize:row.prize_text,p_draw:row.won_by_draw});
      if(error) throw error;
    }
    hallEditId=null; $('#hallSave').textContent='تثبيت البطل في قاعة المشاهير 🏆';
    msg.textContent='انثبت البطل في قاعة المشاهير ✅'; triggerHaptic('success');
    renderHall();
  }catch(e){ msg.textContent=e.message||'تعذّر الحفظ.'; }
};
// القرعة: المتعادلون بالمركز الأول تلقائيًا أو المختارون يدويًا
$('#hallDrawBtn').onclick=async()=>{
  const profiles=(await fetchProfiles()).filter(p=>!p.withdrawn);
  const byName=Object.fromEntries(profiles.map(p=>[p.display_name,p]));
  const manual=[...document.querySelectorAll('[data-draw-cand]:checked')]
    .map(c=>profiles.find(p=>p.id===c.value)).filter(Boolean);
  let pool=manual;
  if(pool.length<2){
    const top=lastStarRows[0]?.points;
    pool=lastStarRows.filter(r=>r.points===top).map(r=>byName[r.display_name]).filter(Boolean);
  }
  if(pool.length<2){ $('#hallMsg').textContent='ما فيه تعادل بالمركز الأول، اختر متسابقين يدويًا للقرعة.'; return; }
  drawPool=pool; drawWinner=null;
  $('#drawNames').innerHTML=pool.map(p=>
    `<span class="draw-name" data-draw-id="${p.id}">${avatarOf(p)}${esc(p.display_name)}</span>`).join('');
  $('#drawStage').textContent='جاهزين؟ 🎲';
  $('#drawStart').hidden=false; $('#drawApprove').hidden=true;
  $('#drawModal').hidden=false;
};
$('#drawClose').onclick=()=>{ $('#drawModal').hidden=true; };
$('#drawModal').addEventListener('click',e=>{ if(e.target.id==='drawModal') e.target.hidden=true; });
$('#drawStart').onclick=()=>{
  $('#drawStart').hidden=true;
  const stage=$('#drawStage'), chips=[...document.querySelectorAll('.draw-name')];
  const started=Date.now(); let delay=70;
  const spin=()=>{
    const p=drawPool[Math.floor(Math.random()*drawPool.length)];
    drawWinner=p;
    stage.innerHTML=avatarOf(p)+'<b>'+esc(p.display_name)+'</b>';
    chips.forEach(c=>c.classList.toggle('on',c.dataset.drawId===p.id));
    triggerHaptic('light');
    const elapsed=Date.now()-started;
    if(elapsed<3400){ delay=70+elapsed/3400*320; setTimeout(spin,delay); }
    else{
      stage.innerHTML='🏆 الفائز: '+avatarOf(p)+'<b>'+esc(p.display_name)+'</b>';
      triggerHaptic('success'); launchConfetti();
      $('#drawApprove').hidden=false;
    }
  };
  spin();
};
$('#drawApprove').onclick=()=>{
  if(!drawWinner) return;
  $('#hallWinner').value=drawWinner.id;
  $('#hallDrawn').checked=true;
  hallPointsFromWinner();
  $('#drawModal').hidden=true;
  $('#hallMsg').textContent='فاز '+drawWinner.display_name+' بالقرعة 🎲 اضغط «تثبيت البطل» لاعتماده.';
};

document.querySelectorAll('[data-star]').forEach(b=>b.onclick=()=>{
  starMode=b.dataset.star;
  document.querySelectorAll('[data-star]').forEach(x=>x.classList.toggle('on',x===b)); renderStars(); });
// الشهر الافتراضي بنجوم الشهر: الشهر الحالي، فإذا انتهت كل مبارياته
// وفيه مباريات بالشهر اللي بعده ينتقل له مباشرة (يناير بعد حسم ديسمبر)
// دون انتظار منتصف الليل. اختيار المستخدم اليدوي لا يُمس.
let starMonthTouched=false;
function defaultStarMonth(){
  const cur=riyadhYM(new Date().toISOString());
  const curMatches=matches.filter(m=>riyadhYM(m.kickoff)===cur);
  if(curMatches.length&&curMatches.every(m=>m.status==='finished')){
    const [y,mo]=cur.split('-').map(Number);
    const next=mo===12?(y+1)+'-01':y+'-'+String(mo+1).padStart(2,'0');
    if(matches.some(m=>riyadhYM(m.kickoff)===next)) return next;
  }
  return cur;
}
$('#starMonth').value=defaultStarMonth();
$('#starMonth').onchange=()=>{ starMonthTouched=true; renderStars(); };
// المشتركون: أسماء من سجّل بالموقع وعددها فقط، دون توقعات أو بريد أحد.
// زر «طرد» يظهر لعبدالله وحده: إما ببريده المعروف بجلسته، أو لأنه أول
// مشترك مسجل بالموقع (أقدم profiles.created_at)، ولا يظهر بجانب اسمه.
// الإخفاء بالواجهة للعرض فقط: دالة remove_member بقاعدة البيانات تتحقق
// بنفسها من بريد المنادي أو كونه أقدم مشترك، وترفض غيره وترفض طرد النفس.
async function renderMembers(){
  const box=$('#members'); if(!box) return;
  let names=[];
  try{
    if(demo){
      names=Object.entries(demoDB.get().users).map(([email,u])=>({id:email,display_name:u.name,avatar_type:u.avatar_type,favorite_team:u.favorite_team,self:email===user.id}))
        .sort((a,b)=>a.display_name.localeCompare(b.display_name,'ar'));
    }else{
      const data=await fetchProfiles();
      names=data.map(r=>({...r,self:r.id===user.id}));
      firstMemberId=names[0]?.id||null;
      names=names.filter(r=>!r.withdrawn);
    }
  }catch(e){ box.innerHTML='<p class="empty">ما قدرنا نجلب أسماء المشتركين الحين.</p>'; return; }
  if(demo) firstMemberId=null; // أقدم مشترك = عبدالله، وبه تُعرف صلاحيته فيُعاد رسم القسم بزر الطرد
  const admin=isAdmin();
  box.innerHTML=names.length?`<div class="table-wrap"><table class="members-table"><tr><th>#</th><th>الاسم</th>${admin?'<th></th>':''}</tr>
    ${names.map((r,i)=>`<tr><td>${i+1}</td><td class="teamcell">${avatarOf(r)}${esc(r.display_name)}${r.self?' <span class="me-badge">أنت</span>':''}</td>${admin?`<td>${(r.self||r.id===firstMemberId)?'':`<button class="kick-btn" data-kick="${esc(r.id)}" data-name="${esc(r.display_name)}">طرد</button>`}</td>`:''}</tr>`).join('')}</table></div>`
    :'<p class="empty">لسا ما فيه مشتركون.</p>';
  const cnt=$('#membersCount'); if(cnt) cnt.textContent=names.length;
  const shb=$('#shareStars'); if(shb) shb.hidden=!isAdmin();
  const rb=$('#groupReminderBtn'); if(rb) rb.hidden=!isAdmin();
  const sb2=$('#roundSummaryBtn'); if(sb2) sb2.hidden=!isAdmin();
  box.querySelectorAll('[data-kick]').forEach(b=>b.onclick=()=>kickMember(b));
}
async function kickMember(btn){
  const id=btn.dataset.kick, name=btn.dataset.name;
  if(!confirm(`تطرد «${name}» من الموقع؟\nبينحذف حسابه وتوقعاته ونقاطه نهائيًا، وما يقدر يدخل بنفس الحساب.`)) return;
  btn.disabled=true; btn.textContent='جاري الطرد…';
  try{
    if(demo){
      const d=demoDB.get(); delete d.users[id]; delete d.preds[id]; demoDB.set(d);
    }else{
      const {error}=await sb.rpc('remove_member',{target:id});
      if(error) throw error;
    }
    alert(`انطرد «${name}» وانحذف حسابه وتوقعاته ونقاطه ✅`);
    renderStars(); // تحديث المشتركون والنجوم فورًا
  }catch(e){
    btn.disabled=false; btn.textContent='طرد';
    alert('ما قدرنا نطرد «'+name+'»: '+(e.message||'صار خطأ، حاول مرة ثانية'));
  }
}
// مؤشرات النجوم: 🎯 عدد النتائج الدقيقة، 🔥 سلسلة صحيحة متتالية من
// 3 فأكثر (آخر توقعات محسوبة)، 🃏 فعّل جوكر الشهر المعروض (أو الحالي
// بترتيب الموسم). كلها أعداد مجمعة من دالة leaderboard، بلا توقعات أحد.
let lastStarRows=[], lastStarTitle='';
const starBadges=r=>{
  const exact=+r.exact_predictions||0, streak=+r.streak||0;
  return `<span class="star-badges">
    ${r.joker_used?'<span class="micro-chip joker-chip" data-tip title="فعّل جوكر الشهر">🃏 1</span>':''}
    <span class="micro-chip" data-tip title="توقعات دقيقة بالنتيجة بالضبط">🎯 ${exact}</span>
    ${streak>=3?`<span class="micro-chip" data-tip title="سلسلة توقعات صحيحة متتالية">🔥 ${streak}</span>`:''}
  </span>`;
};
const starBadgesText=r=>{
  const exact=+r.exact_predictions||0, streak=+r.streak||0;
  return `🎯 ${exact}${streak>=3?` · 🔥×${streak}`:''}${r.joker_used?' · 🃏':''}`;
};
const rankMovement=r=>{
  if(r.rank_change==null) return '';
  const change=+r.rank_change;
  if(!change) return '<span class="rank-move same" data-tip title="نفس المركز قبل آخر يوم مباريات" aria-label="نفس المركز">—</span>';
  const up=change>0, n=Math.abs(change);
  const arrow=up
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5l7 10H5z"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19L5 9h14z"/></svg>';
  return `<span class="rank-move ${up?'up':'down'}" data-tip title="${up?'صعد':'نزل'} ${n} ${n===1?'مركز':'مراكز'} عن قبل آخر يوم مباريات" aria-label="${up?'صعد':'نزل'} ${n}">${arrow}<b>${n}</b></span>`;
};
function podiumHTML(rows){
  const medals=['🥇','🥈','🥉'], cls=['gold','silver','bronze'];
  // بترتيب RTL: الثاني يمينًا، الأول بالمنتصف وأعلى، الثالث يسارًا
  const order=[1,0,2];
  return `<div class="podium" aria-label="منصة تتويج المراكز الثلاثة الأولى">${order.map(i=>{
    const r=rows[i];
    if(!r) return '<div class="podium-slot empty-slot"></div>';
    const me=profile&&r.display_name===profile.display_name;
    return `<div class="podium-slot podium-${cls[i]} ${me?'me':''}">
      ${i===0?'<div class="crown" aria-hidden="true">👑</div>':''}
      <div class="podium-medal" aria-hidden="true">${medals[i]}</div>
      ${avatarOf(r,'avatar-podium')}
      <div class="podium-name"><span class="podium-nm">${esc(r.display_name)}</span></div>
      <div class="podium-points"><b class="${liveStars?'live-pts':''}">${r.points===1?'نقطة واحدة':r.points===2?'نقطتان':r.points+' نقاط'}</b>${rankMovement(r)}</div>
      ${me?'<div><span class="me-badge">أنت</span></div>':''}
      ${starBadges(r)}
      <div class="podium-block"><span>${i+1}</span></div>
    </div>`; }).join('')}</div>`;
}
let liveStars=false, liveStarsTimer=null;
const hasLiveMatch=()=>matches.some(m=>m.status==='live');
function syncLiveToggle(){
  const btn=$('#liveTableToggle'); if(!btn) return;
  const live=hasLiveMatch();
  btn.hidden=!live;
  if(!live&&liveStars) setLiveStars(false);
  btn.classList.toggle('on',liveStars);
  $('#liveTableBanner').hidden=!liveStars;
  $('#liveTableRefresh').hidden=!liveStars;
}
function setLiveStars(on){
  liveStars=on; triggerHaptic('light');
  clearInterval(liveStarsTimer); liveStarsTimer=null;
  if(on) liveStarsTimer=setInterval(()=>{
    if(!liveStars||$('#page-stars').hidden){ clearInterval(liveStarsTimer); return; }
    renderStars();
  },60000);
  syncLiveToggle(); renderStars();
}
$('#liveTableToggle').onclick=()=>setLiveStars(!liveStars);
$('#liveTableRefresh').onclick=()=>{ triggerHaptic('light'); renderStars(); };
// الشهور اللي راحت مع ترتيبها الكامل تحت ترتيب الشهر الحالي
const pastMonthsCache={};
async function renderPastMonths(){
  const box=$('#pastMonths'); if(!box||demo||starMode!=='month') return;
  const sel=$('#starMonth').value;
  const byMonth={};
  matches.forEach(m=>{ const ym=riyadhYM(m.kickoff); (byMonth[ym]=byMonth[ym]||[]).push(m); });
  const months=Object.keys(byMonth)
    .filter(ym=>ym<sel&&byMonth[ym].every(m=>m.status==='finished'))
    .sort().reverse().slice(0,12);
  if(!months.length){ box.innerHTML=''; return; }
  const cards=await Promise.all(months.map(async ym=>{
    if(!pastMonthsCache[ym]){
      const {data,error}=await sb.rpc('leaderboard',{p_month:ym});
      pastMonthsCache[ym]=error?[]:(data||[]);
    }
    const rows=pastMonthsCache[ym];
    if(!rows.length||!(+rows[0].points>0)) return ''; // شهر بلا نقاط محسوبة لا يظهر
    const title=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',
      {timeZone:'Asia/Riyadh',month:'long',year:'numeric'})
      .format(new Date(ym+'-15T12:00:00+03:00'));
    const medals=['🥇','🥈','🥉'];
    return `<div class="past-month-card">
      <div class="past-month-head"><b>🌟 ${esc(title)}</b>
        <span>البطل: ${esc(rows[0].display_name)} 👑</span></div>
      <div class="table-wrap"><table class="stars-table past-month-table">
        <tr><th>المركز</th><th>المشترك</th><th>🎯 دقيقة</th><th>النقاط</th></tr>
        ${rows.map((r,i)=>`<tr class="${profile&&r.display_name===profile.display_name?'me-row':''}">
          <td><b>${medals[i]||(i+1)}</b></td>
          <td class="teamcell">${esc(r.display_name)}</td>
          <td>${+r.exact_predictions||0}</td>
          <td><b>${r.points}</b></td></tr>`).join('')}
      </table></div></div>`;
  }));
  if($('#pastMonths')===box) box.innerHTML=
    '<h3 class="round">🗓️ الشهور اللي راحت</h3>'+cards.join('');
}
// الشهور جنب بعض من ديسمبر 2026: الأحدث أولًا، والضغط يعرض ترتيب الشهر
function renderMonthChips(){
  const box=$('#monthChips'); if(!box) return;
  box.hidden=starMode!=='month';
  if(starMode!=='month') return;
  const start='2026-12', end=defaultStarMonth();
  const months=[]; let [y,mo]=start.split('-').map(Number);
  while(true){
    const ym=y+'-'+String(mo).padStart(2,'0');
    months.push(ym);
    if(ym>=end) break;
    mo++; if(mo>12){ mo=1; y++; }
  }
  months.reverse();
  const sel=$('#starMonth').value;
  box.innerHTML=months.map(ym=>{
    const label=new Intl.DateTimeFormat('ar-SA-u-ca-gregory',
      {timeZone:'Asia/Riyadh',month:'long',year:'numeric'})
      .format(new Date(ym+'-15T12:00:00+03:00'));
    return `<button type="button" class="chip month-chip ${ym===sel?'on':''}" data-month="${ym}">${esc(label)}</button>`;
  }).join('');
  box.querySelectorAll('[data-month]').forEach(b=>b.onclick=()=>{
    starMonthTouched=true; $('#starMonth').value=b.dataset.month;
    triggerHaptic('light'); renderStars();
  });
}
async function renderStars(){
  if(!starMonthTouched) $('#starMonth').value=defaultStarMonth();
  renderMonthChips();
  syncLiveToggle();
  renderMembers();
  let rows=[];
  if(demo){
    const d=demoDB.get();
    const jokerMonth=starMode==='month'?$('#starMonth').value:riyadhYM(new Date().toISOString());
    const demoDays=Object.entries(d.preds).flatMap(([email,preds])=>
      Object.keys(preds).map(mid=>matches.find(x=>x.id===mid)).filter(m=>m&&m.status==='finished'
        &&(starMode!=='month'||riyadhYM(m.kickoff)===$('#starMonth').value))
        .map(m=>dayKey(m.kickoff)));
    const demoLastDay=demoDays.sort().at(-1);
    rows=Object.entries(d.users).map(([email,u])=>{
      let pts=0,n=0,exact=0,joker=false,prevPts=0,prevN=0,prevExact=0; const settled=[];
      for(const [mid,p] of Object.entries(d.preds[email]||{})){
        const m=matches.find(x=>x.id===mid); if(!m) continue;
        if(p.is_joker&&riyadhYM(m.kickoff)===jokerMonth) joker=true;
        if(starMode==='month' && riyadhYM(m.kickoff)!==$('#starMonth').value) continue;
        const v=points(p,m)??(liveStars&&m.status==='live'&&m.home_score!=null?livePoints(p,m):null); if(v!=null){pts+=v;n++;
          const isExact=p.home_goals===m.home_score&&p.away_goals===m.away_score;
          if(isExact) exact++;
          if(dayKey(m.kickoff)<demoLastDay){prevPts+=v;prevN++;if(isExact)prevExact++;}
          settled.push({kickoff:m.kickoff,correct:v>0}); } }
      settled.sort((a,b)=>+new Date(b.kickoff)-+new Date(a.kickoff));
      let streak=0; for(const s of settled){ if(!s.correct) break; streak++; }
      return {display_name:u.name,avatar_type:u.avatar_type,favorite_team:u.favorite_team,
        points:pts,predictions:n,exact_predictions:exact,streak,joker_used:joker,
        _prevPts:prevPts,_prevN:prevN,_prevExact:prevExact};
    }).sort((a,b)=>b.points-a.points||b.exact_predictions-a.exact_predictions
      ||a.display_name.localeCompare(b.display_name));
    const demoPrev=[...rows].sort((a,b)=>b._prevPts-a._prevPts||b._prevExact-a._prevExact
      ||a.display_name.localeCompare(b.display_name));
    rows.forEach((r,i)=>{ r.rank_change=r._prevN>0?demoPrev.indexOf(r)-i:null; });
  }else{
    const {data,error}=await sb.rpc(liveStars?'leaderboard_live':'leaderboard',{p_month:starMode==='month'?$('#starMonth').value:null});
    if(error){ $('#stars').innerHTML='<p class="empty">'+esc(error.message)+'</p>'; return; }
    rows=data||[];
    // الصورة جنب الاسم: الأسماء ما تتكرر، فنربطها من profiles
    try{ const byName=Object.fromEntries((await fetchProfiles()).map(r=>[r.display_name,r]));
      rows=rows.map(r=>({...r,avatar_type:byName[r.display_name]?.avatar_type,
        favorite_team:byName[r.display_name]?.favorite_team})); }catch{}
  }
  lastStarRows=rows;
  checkCrown(rows);
  lastStarTitle=starMode==='month'
    ? 'نجم الشهر · '+new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',month:'long',year:'numeric'}).format(new Date($('#starMonth').value+'-15T12:00:00+03:00'))
    : 'نجم الموسم كامل';
  const shareBtn=$('#shareStars'); if(shareBtn){ shareBtn.hidden=!isAdmin(); shareBtn.disabled=!rows.length; }
  if(!rows.length){ $('#stars').innerHTML='<p class="empty">لسا ما فيه نقاط محسوبة.</p>'; return; }
  const rest=rows.slice(3);
  $('#stars').innerHTML=podiumHTML(rows)+(rest.length?`<div class="table-wrap"><table class="stars-table">
    <tr><th>المركز</th><th>المشترك</th><th>🎯 دقيقة</th><th>النقاط</th><th>توقعات</th></tr>
    ${rest.map((r,j)=>{ const i=j+3, me=profile&&r.display_name===profile.display_name;
      const extra=[+r.streak>=3?`<span class="micro-chip" data-tip title="سلسلة توقعات صحيحة متتالية">🔥 ${r.streak}</span>`:'',
        r.joker_used?'<span class="micro-chip joker-chip" data-tip title="فعّل جوكر الشهر">🃏 1</span>':''].join('');
      return `<tr class="${me?'me-row':''}"><td><span class="rank-cell"><b>${i+1}</b>${rankMovement(r)}</span></td>
      <td class="teamcell"><span class="star-name">${avatarOf(r)}<span>${esc(r.display_name)}${me?' <span class="me-badge">أنت</span>':''}</span>${extra}</span></td>
      <td><span class="micro-chip">🎯 ${+r.exact_predictions||0}</span></td>
      <td><b class="${liveStars?'live-pts':''}">${r.points}</b>${liveStars&&r.live_points?` <span class="live-delta">(+${r.live_points})</span>`:''}</td>
      <td>${r.predictions}</td></tr>`; }).join('')}</table></div>`:'')
    +`<div class="legend-chips">
      <span class="legend-chip">🎯 نتيجة دقيقة</span>
      <span class="legend-chip">🃏 جوكر الشهر</span>
      <span class="legend-chip">🔥 سلسلة +3</span>
      <span class="legend-chip">▲▼ فارق المراكز</span>
    </div>
    <p class="stars-legend">${liveStars?'أسهم المركز مقارنة بالترتيب الرسمي قبل المباريات الجارية':'أسهم المركز مقارنة بقبل آخر يوم مباريات'}</p>
`;
}

// صورة مشاركة الترتيب: تُرسم مباشرة على Canvas بنفس الهوية الخضراء
// والذهبية بدل html2canvas، حتى لا تتعطل بشعارات خارجية محجوبة CORS
// ولا تنكسر العربية RTL. على الجوال تفتح قائمة المشاركة (واتساب منها)،
// وإن لم تدعمها المتصفحات تُنزَّل الصورة PNG جاهزة للإرفاق.
function roundRect(ctx,x,y,w,h,r){ ctx.beginPath();
  ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
function fitText(ctx,text,maxW){ let t=String(text||'');
  if(ctx.measureText(t).width<=maxW) return t;
  while(t.length>1&&ctx.measureText(t+'…').width>maxW) t=t.slice(0,-1);
  return t+'…'; }
async function shareStarsImage(){
  if(!isAdmin()) return; // مشاركة الترتيب للمشرف فقط
  const btn=$('#shareStars'), msg=$('#shareStarsMsg');
  if(!lastStarRows.length) return;
  btn.disabled=true; const old=btn.textContent; btn.textContent='جاري تجهيز الصورة…'; msg.textContent='';
  try{
    try{ await Promise.all([document.fonts.load('700 40px "IBM Plex Sans Arabic"'),
      document.fonts.load('400 30px "IBM Plex Sans Arabic"'),document.fonts.ready]); }catch{}
    const rows=lastStarRows;
    const rowAvatars=await Promise.all(rows.map(r=>loadAvatarImage(r.avatar_type)));
    const W=1080,H=1350,cv=document.createElement('canvas'); cv.width=W; cv.height=H;
    const ctx=cv.getContext('2d'); ctx.direction='rtl';
    const F=(w,px)=>`${w} ${px}px "IBM Plex Sans Arabic", Tahoma, sans-serif`;
    const grad=ctx.createLinearGradient(0,0,W,H);
    grad.addColorStop(0,'#0a1711'); grad.addColorStop(.55,'#040a07'); grad.addColorStop(1,'#08130e');
    ctx.fillStyle=grad; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='#d4af37'; ctx.lineWidth=4; roundRect(ctx,28,28,W-56,H-56,40); ctx.stroke();
    ctx.textAlign='center';
    ctx.font='72px sans-serif'; ctx.fillText('🏆',W/2,128);
    ctx.fillStyle='#f5c542'; ctx.font=F(700,56);
    ctx.fillText(starMode==='month'?'🏆 ترتيب نجوم الشهر':'🏆 ترتيب نجوم الموسم',W/2,208);
    ctx.fillStyle='#b9c9bf'; ctx.font=F(500,32);
    const dateTxt=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
    ctx.fillText(fitText(ctx,lastStarTitle+' · '+dateTxt,W-160),W/2,262);
    // 3 كبسولات إحصائيات
    const topPts=Math.max(...rows.map(r=>+r.points||0));
    const totalPts=rows.reduce((s2,r)=>s2+(+r.points||0),0);
    const caps=[['أعلى نقاط',topPts],['إجمالي نقاط القروب',totalPts],['المشاركون',rows.length]];
    caps.forEach((c,i)=>{ const x=64+i*328;
      ctx.fillStyle='rgba(212,175,55,.10)'; roundRect(ctx,x,296,296,104,26); ctx.fill();
      ctx.strokeStyle='rgba(212,175,55,.45)'; ctx.lineWidth=2; roundRect(ctx,x,296,296,104,26); ctx.stroke();
      ctx.fillStyle='#f5c542'; ctx.font=F(700,44); ctx.fillText(String(c[1]),x+148,348);
      ctx.fillStyle='#b9c9bf'; ctx.font=F(500,26); ctx.fillText(c[0],x+148,384); });
    // نسبة المشاركة: توقعات محسوبة من مباريات الفترة المنتهية
    const finished=matches.filter(m=>m.status==='finished'
      &&(starMode!=='month'||riyadhYM(m.kickoff)===$('#starMonth').value)).length;
    const part=r=>finished?Math.min(100,Math.round((+r.predictions||0)/finished*100))+'%':'—';
    // جدول كل الأعضاء
    const tx=64,tw=W-128,ty=436;
    const rowH=Math.min(72,Math.max(44,Math.floor((H-ty-250)/(rows.length+1))));
    ctx.fillStyle='rgba(255,255,255,.06)'; roundRect(ctx,tx,ty,tw,rowH,16); ctx.fill();
    ctx.fillStyle='#f5c542'; ctx.font=F(700,28);
    const cols=[['المركز',tx+tw-70],['العضو',tx+tw-250],['دقيق',tx+330],['متوقع',tx+205],['النقاط',tx+80]];
    cols.forEach(c=>ctx.fillText(c[0],c[1],ty+rowH/2+10));
    const medals=['🥇','🥈','🥉'], medalC=['#f5c542','#c0c8ce','#cd7f32'];
    rows.forEach((r,i)=>{ const y=ty+rowH*(i+1);
      if(i<3){ ctx.fillStyle='rgba(212,175,55,.08)'; roundRect(ctx,tx,y+3,tw,rowH-6,16); ctx.fill(); }
      else if(i%2){ ctx.fillStyle='rgba(255,255,255,.035)'; roundRect(ctx,tx,y+3,tw,rowH-6,16); ctx.fill(); }
      const cy=y+rowH/2+11;
      ctx.font=F(700,32); ctx.fillStyle=i<3?medalC[i]:'#e8e4d8';
      ctx.fillText(i<3?medals[i]+' '+(i+1):String(i+1),tx+tw-70,cy);
      const avR=Math.min(24,rowH/2-5), avCx=tx+tw-132, avCy=y+rowH/2;
      if(!drawAvatarCircle(ctx,rowAvatars[i],avCx,avCy,avR)){
        ctx.font='30px sans-serif'; ctx.fillText(AVATAR_EMOJI[normAvatarType(r.avatar_type)],avCx,cy); }
      ctx.strokeStyle='rgba(245,197,66,.75)'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.arc(avCx,avCy,avR,0,Math.PI*2); ctx.stroke();
      ctx.textAlign='right'; ctx.fillStyle='#f7f5ec'; ctx.font=F(600,32);
      ctx.fillText(fitText(ctx,r.display_name,330),tx+tw-168,cy);
      ctx.textAlign='center'; ctx.fillStyle='#b9c9bf'; ctx.font=F(500,30);
      ctx.fillText(String(+r.exact_predictions||0),tx+330,cy);
      ctx.fillText(part(r),tx+205,cy);
      ctx.fillStyle='#f5c542'; ctx.font=F(700,36); ctx.fillText(String(r.points),tx+80,cy);
    });
    // كبسولتا التميّز (من بيانات مجمعة فقط، بلا توقعات أو جوكر أحد)
    const by=ty+rowH*(rows.length+1)+26;
    const climb=rows.filter(r=>+r.rank_change>0).sort((x,y)=>y.rank_change-x.rank_change)[0];
    const badges=[`🎯 نجم ${starMode==='month'?'الشهر':'الموسم'}: ${rows[0].display_name} (${rows[0].points})`];
    if(climb) badges.push(`🚀 الصعود الأكبر: ${climb.display_name} (+${climb.rank_change})`);
    badges.forEach((t,i)=>{ const bw=badges.length===1?tw:tw/2-10, x=tx+(badges.length===1?0:i*(bw+20));
      ctx.fillStyle='rgba(212,175,55,.12)'; roundRect(ctx,x,by,bw,64,32); ctx.fill();
      ctx.strokeStyle='rgba(212,175,55,.5)'; ctx.lineWidth=2; roundRect(ctx,x,by,bw,64,32); ctx.stroke();
      ctx.fillStyle='#f5c542'; ctx.font=F(600,28); ctx.fillText(fitText(ctx,t,bw-36),x+bw/2,by+42); });
    ctx.fillStyle='#8fae9c'; ctx.font=F(500,27);
    ctx.fillText('🔒 جميع التوقعات سرية • تم احتساب النقاط فقط',W/2,H-66);
    const blob=await new Promise(res=>cv.toBlob(res,'image/png'));
    if(!blob) throw new Error('ما تجهزت الصورة');
    const file=new File([blob],'ترتيب-النجوم.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      await navigator.share({files:[file],title:'مشاركة الترتيب',text:'🏆 '+lastStarTitle});
      msg.textContent='انفتحت قائمة المشاركة، اختر واتساب ✅';
    }else{
      const a2=document.createElement('a'); a2.href=URL.createObjectURL(blob);
      a2.download='ترتيب-النجوم.png'; a2.click();
      setTimeout(()=>URL.revokeObjectURL(a2.href),4000);
      msg.textContent='نزّلت صورة الترتيب ✅ أرفقها بالواتساب.';
    }
  }catch(e){
    if(e&&e.name==='AbortError') msg.textContent='';
    else msg.textContent='ما قدرنا نجهز الصورة، جرّب مرة ثانية.';
  }finally{ btn.disabled=!lastStarRows.length; btn.textContent=old; }
}
$('#shareStars').onclick=shareStarsImage;
// بطاقة «إحصائياتي»: أعلى مركز تراكمي بالموسم، نسبة التوقعات الصحيحة
// (فائز/تعادل أو نتيجة دقيقة) من التوقعات المحسوبة، عدد الدقيقة، والجوكر.
let myStatsCache=null, myStatsAt=0;
function localMyStats(){
  const month=riyadhYM(new Date().toISOString());
  let season=0,mon=0,count=0,settled=0,correct=0,exact=0,jokerUsed=false;
  for(const [mid,p] of Object.entries(myPreds)){
    count++; const m=matches.find(x=>x.id===mid); if(!m) continue;
    if(p.is_joker && riyadhYM(m.kickoff)===month) jokerUsed=true;
    const v=points(p,m);
    if(v!=null){ season+=v; settled++;
      if(riyadhYM(m.kickoff)===month) mon+=v;
      if(v>0) correct++;
      if(p.home_goals===m.home_score&&p.away_goals===m.away_score) exact++; }
  }
  return {season,mon,count,settled,correct,exact,jokerUsed,
    accuracy:settled?Math.round(correct/settled*1000)/10:0,bestRank:null};
}
function paintMyStats(s){
  $('#statBestRank').textContent=s.bestRank?('#'+s.bestRank):'—';
  $('#statAccuracy').textContent=s.settled?((+s.accuracy||0).toLocaleString('ar-SA-u-nu-latn',{maximumFractionDigits:1})+'٪'):'—';
  $('#statExact').textContent=s.exact??0;
  const j=$('#statJoker');
  j.textContent=s.jokerUsed?'مستخدم':'متاح';
  j.className=s.jokerUsed?'joker-used':'joker-free';
  $('#accStats').textContent=`نقاط الموسم ${s.season} · نقاط الشهر ${s.mon} · عدد توقعاتك ${s.count}`;
  paintTeamLuck();
}
// أكثر فريق يبيض الوجه / يوهّقك: تُحسب محليًا من توقعات
// المستخدم المسجل وحده (myPreds المحملة بمعرفه فقط) والمباريات
// المنتهية، وتُعرض بصفحته الخاصة. لا استعلام عن توقعات أي مشترك آخر.
let teamLuck=null;
function computeTeamLuck(){
  const byTeam=new Map(); let settled=0;
  for(const [mid,p] of Object.entries(myPreds)){
    const m=matches.find(x=>x.id===mid); if(!m) continue;
    const v=points(p,m); if(v==null) continue;
    settled++;
    for(const [name,logo] of [[m.home_team,m.home_logo],[m.away_team,m.away_logo]]){
      const key=teamName(name);
      const row=byTeam.get(key)||{name,logo,points:0,zeros:0,matches:0};
      row.points+=v; row.matches++;
      if(v===0) row.zeros++;
      if(!row.logo) row.logo=logo;
      byTeam.set(key,row);
    }
  }
  const rows=[...byTeam.values()];
  const best=[...rows].sort((a,b)=>b.points-a.points||a.zeros-b.zeros
    ||teamName(a.name).localeCompare(teamName(b.name)))[0]||null;
  const worst=[...rows].sort((a,b)=>b.zeros-a.zeros||a.points-b.points
    ||teamName(a.name).localeCompare(teamName(b.name)))[0]||null;
  return {settled,best,worst};
}
function paintTeamLuck(){
  teamLuck=computeTeamLuck();
  const enough=teamLuck.settled>=3&&teamLuck.best&&teamLuck.worst;
  $('#teamLuckEmpty').hidden=enough;
  $('#teamLuckCards').hidden=!enough;
  $('#shareTeamLuck').hidden=!enough;
  if(!enough) return;
  const paint=(prefix,row,text)=>{
    const img=$(prefix+'Logo'), src=logoFor(row.name)||row.logo;
    img.hidden=!src; if(src) img.src=src;
    $(prefix+'Name').textContent=teamName(row.name);
    $(prefix+'Text').textContent=text;
  };
  paint('#luckGood',teamLuck.best,`جاب لك ${teamLuck.best.points} نقطة`);
  paint('#luckBad',teamLuck.worst,`وهّقك في ${teamLuck.worst.zeros} ${teamLuck.worst.zeros===1?'مباراة':'مباريات'}`);
}
async function shareTeamLuckImage(){
  if(!teamLuck?.best||!teamLuck?.worst) return;
  const btn=$('#shareTeamLuck'),msg=$('#shareTeamLuckMsg');
  btn.disabled=true;msg.textContent='';
  try{
    const W=1080,H=1080,cv=document.createElement('canvas');
    cv.width=W;cv.height=H;
    const ctx=cv.getContext('2d');ctx.direction='rtl';ctx.textAlign='center';
    const grad=ctx.createLinearGradient(0,0,0,H);
    grad.addColorStop(0,'#0a3d26');grad.addColorStop(.5,'#06281c');grad.addColorStop(1,'#04170f');
    ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='#e8b93e';ctx.lineWidth=6;roundRect(ctx,24,24,W-48,H-48,42);ctx.stroke();
    ctx.fillStyle='#f5c542';ctx.font='900 52px system-ui, Tahoma, sans-serif';
    ctx.fillText('توقعات دوري روشن السعودي',W/2,108);
    ctx.fillStyle='#f7f5ec';ctx.font='900 42px system-ui, Tahoma, sans-serif';
    ctx.fillText('أكثر فريق يبيض الوجه وأكثر فريق يوهّقك',W/2,176);
    const drawCard=async(x,title,row,text,color)=>{
      ctx.fillStyle='rgba(255,255,255,.055)';
      roundRect(ctx,x,230,452,690,34);ctx.fill();
      ctx.strokeStyle=color;ctx.lineWidth=3;ctx.stroke();
      ctx.fillStyle=color;ctx.font='900 35px system-ui, Tahoma, sans-serif';
      ctx.fillText(title,x+226,302);
      const logo=await loadSummaryImage(logoFor(row.name)||row.logo);
      if(logo){
        const size=300,ratio=Math.min(size/logo.width,size/logo.height);
        ctx.drawImage(logo,x+226-logo.width*ratio/2,350,logo.width*ratio,logo.height*ratio);
      }else{
        ctx.beginPath();ctx.arc(x+226,500,130,0,Math.PI*2);
        ctx.fillStyle='#0a7a42';ctx.fill();ctx.strokeStyle=color;ctx.stroke();
        ctx.fillStyle='#fff';ctx.font='900 110px system-ui, Tahoma, sans-serif';
        ctx.fillText(teamName(row.name).slice(0,1),x+226,540);
      }
      ctx.fillStyle='#f7f5ec';ctx.font='900 48px system-ui, Tahoma, sans-serif';
      ctx.fillText(fitText(ctx,teamName(row.name),400),x+226,742);
      ctx.fillStyle=color;ctx.font='900 38px system-ui, Tahoma, sans-serif';
      ctx.fillText(text,x+226,812);
    };
    await drawCard(564,'يبيض الوجه 🌟',teamLuck.best,
      `جاب لك ${teamLuck.best.points} نقطة`,'#63e6a4');
    await drawCard(64,'يوهّقك 😅',teamLuck.worst,
      `وهّقك في ${teamLuck.worst.zeros} ${teamLuck.worst.zeros===1?'مباراة':'مباريات'}`,'#ff8f8f');
    ctx.fillStyle='#b9c9bf';ctx.font='600 28px system-ui, Tahoma, sans-serif';
    ctx.fillText('predictions-site-six.vercel.app',W/2,1006);
    const blob=await new Promise(resolve=>cv.toBlob(resolve,'image/png'));
    if(!blob) throw new Error('ما تجهزت الصورة');
    const file=new File([blob],'إحصائيتي.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      await navigator.share({files:[file],title:'إحصائيتي',
        text:'🌟 أكثر فريق يبيض الوجه وأكثر فريق يوهّقك 😅'});
      msg.textContent='انفتحت قائمة المشاركة، اختر واتساب ✅';
    }else{
      const a=document.createElement('a');a.href=URL.createObjectURL(blob);
      a.download='إحصائيتي.png';a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      msg.textContent='نزّلت صورة إحصائيتك ✅ أرفقها بالواتساب.';
    }
  }catch(e){
    if(e.name!=='AbortError') msg.textContent='ما قدرنا نجهز الصورة، جرّب مرة ثانية.';
  }finally{ btn.disabled=false; }
}
$('#shareTeamLuck').onclick=shareTeamLuckImage;
async function renderAccount(){
  const local=localMyStats();
  paintMyStats(myStatsCache?{...local,...myStatsCache}:local);
  if(demo){
    // أعلى مركز محليًا: ترتيب النقاط التراكمي بعد كل مباراة محسوبة
    const d=demoDB.get(); let best=null;
    const events=[...new Set(matches.filter(m=>m.status==='finished').map(m=>m.kickoff))].sort();
    for(const at of events){
      const totals=Object.keys(d.users).map(email=>{
        let pts=0,has=false;
        for(const [mid,p] of Object.entries(d.preds[email]||{})){
          const m=matches.find(x=>x.id===mid);
          if(m&&m.kickoff<=at){ const v=points(p,m); if(v!=null){pts+=v; if(email===user.id) has=true;} } }
        return {email,pts,has}; });
      const mine=totals.find(t=>t.email===user.id);
      if(mine?.has){ const rank=1+totals.filter(t=>t.pts>mine.pts).length;
        best=best==null?rank:Math.min(best,rank); }
    }
    paintMyStats({...local,bestRank:best}); return;
  }
  if(myStatsCache&&Date.now()-myStatsAt<60000) return;
  try{
    const {data,error}=await sb.rpc('my_stats');
    if(error) throw error;
    const r=(data||[])[0]; if(!r) return;
    myStatsCache={bestRank:r.best_rank,accuracy:+r.accuracy||0,
      exact:+r.exact_predictions||0,settled:+r.settled_predictions||0,
      jokerUsed:!!r.joker_used};
    myStatsAt=Date.now();
    paintMyStats({...localMyStats(),...myStatsCache});
  }catch{ /* تبقى الأرقام المحلية، وأعلى مركز يظهر بعد تشغيل SQL */ }
}

// استئناف الجلسة فوريًا: جلسة محلية صالحة تدخل المباريات مباشرة،
// وشاشة الدخول تظهر فقط بانتهاء فعلي أو فشل تحقق الخادم.
// مهلة التحقق 3 ثوانٍ حتى لا يعلّق الفتح عند ضعف الشبكة.
function localSessionUser(){
  try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i);
    if(!/^sb-.*-auth-token$/.test(k||'')) continue;
    const v=JSON.parse(localStorage.getItem(k)||'null');
    const s=v?.currentSession||v;
    if(s?.user?.id&&(s.refresh_token||(s.expires_at&&s.expires_at*1000>Date.now())))
      return s.user;
  } }catch{}
  return null;
}
function showAuth(){ document.documentElement.classList.remove('boot-session');
  document.body.classList.remove('data-loading');
  $('#auth').hidden=false; $('#bottom').hidden=true;
  document.querySelectorAll('.page').forEach(x=>x.hidden=true); }
(async()=>{
  if(demo){ const email=localStorage.getItem('demoUser');
    if(email){ const d=demoDB.get(); if(d.users[email]){ user={id:email,email}; profile={display_name:d.users[email].name,avatar_type:d.users[email].avatar_type,favorite_team:d.users[email].favorite_team}; enter(); return; } }
    showAuth(); return;
  }
  sb.auth.onAuthStateChange((event,session)=>{
    if(event==='SIGNED_OUT'&&user){ clearOwnCaches(); user=null; profile=null;
      myPreds={}; predCounts={}; predTotal=0; showAuth(); }
    if(event==='TOKEN_REFRESHED'&&session?.user) user=session.user;
  });
  const sessionP=sb.auth.getSession().catch(()=>({data:{}}));
  const raced=await Promise.race([sessionP,
    new Promise(r=>setTimeout(()=>r(null),3000))]);
  if(raced===null){
    // انتهت المهلة: إن فيه جلسة محلية ندخل بها فورًا والتحقق يكمل
    // بالخلفية، وإن أثبت الخادم انتهاءها نرجع لشاشة الدخول.
    const lu=localSessionUser();
    if(lu){ user=lu; enter();
      sessionP.then(({data})=>{ if(!data?.session){ clearOwnCaches(); user=null; showAuth(); } });
    }else showAuth();
    return;
  }
  if(raced.data?.session){ user=raced.data.session.user; enter(); }
  else { clearOwnCaches(); showAuth(); }
})();

// ---------- احتفالية النتيجة الدقيقة ----------
// مرة واحدة لكل مباراة لكل حساب، وتُجمع النتائج الدقيقة الجديدة
// منذ آخر زيارة في نافذة واحدة. القصاصات مرسومة محليًا بخفة
// دون مكتبة خارجية حتى تبقى سريعة على الجوال وPWA.
let exactCelebrationOpen=false;
function celebratedKey(){ return 'celebrated_exact_matches:'+(user?.id||'guest'); }
function celebratedIds(){
  try{ return new Set(JSON.parse(localStorage.getItem(celebratedKey())||'[]')); }
  catch{ return new Set(); }
}
function saveCelebrated(ids){
  try{ localStorage.setItem(celebratedKey(),JSON.stringify([...ids].slice(-300))); }catch{}
}
function launchConfetti(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas=document.createElement('canvas');
  canvas.className='confetti-canvas';
  canvas.setAttribute('aria-hidden','true');
  document.body.appendChild(canvas);
  const ctx=canvas.getContext('2d');
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const resize=()=>{
    canvas.width=innerWidth*dpr; canvas.height=innerHeight*dpr;
    canvas.style.width=innerWidth+'px'; canvas.style.height=innerHeight+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
  };
  resize();
  const colors=['#f5c542','#e8b93e','#2fbf71','#8ff5b7','#ffffff'];
  const pieces=Array.from({length:95},(_,i)=>({
    x:innerWidth*(0.08+0.84*Math.random()),
    y:-30-Math.random()*innerHeight*0.35,
    w:6+Math.random()*7, h:9+Math.random()*10,
    vy:2.2+Math.random()*3.2, vx:-1.4+Math.random()*2.8,
    angle:Math.random()*Math.PI, spin:-0.16+Math.random()*0.32,
    color:colors[i%colors.length], circle:Math.random()<0.28
  }));
  const started=performance.now();
  const frame=now=>{
    const elapsed=now-started;
    ctx.clearRect(0,0,innerWidth,innerHeight);
    for(const p of pieces){
      p.x+=p.vx+Math.sin(elapsed/280+p.angle)*0.7;
      p.y+=p.vy; p.angle+=p.spin;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.angle);
      ctx.globalAlpha=Math.max(0,Math.min(1,(2700-elapsed)/650));
      ctx.fillStyle=p.color;
      if(p.circle){ ctx.beginPath(); ctx.arc(0,0,p.w/2,0,Math.PI*2); ctx.fill(); }
      else ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
      ctx.restore();
    }
    if(elapsed<2700) requestAnimationFrame(frame);
    else canvas.remove();
  };
  requestAnimationFrame(frame);
}
function checkExactCelebration(){
  if(!user||exactCelebrationOpen||!$('#exactModal').hidden) return;
  const seen=celebratedIds();
  const cutoff=Date.now()-14*86400e3;
  const wins=matches.filter(m=>{
    const p=myPreds[m.id];
    return m.status==='finished'&&p
      &&+new Date(m.kickoff)>=cutoff
      &&m.home_score!=null&&m.away_score!=null
      &&+p.home_goals===+m.home_score&&+p.away_goals===+m.away_score
      &&!seen.has(m.id);
  }).sort((a,b)=>+new Date(b.kickoff)-+new Date(a.kickoff));
  if(!wins.length) return;
  wins.forEach(m=>seen.add(m.id));
  saveCelebrated(seen);
  exactCelebrationOpen=true;
  const total=wins.reduce((sum,m)=>sum+(myPreds[m.id]?.is_joker?6:3),0);
  $('#exactIntro').textContent=wins.length===1
    ?`توقعت النتيجة بالضبط وكسبت ${total} نقاط${myPreds[wins[0].id]?.is_joker?' بالجوكر 🃏':''}!`
    :`جبت ${wins.length} نتائج بالضبط وكسبت ${total} نقاط!`;
  $('#exactList').innerHTML=wins.map(m=>{
    const joker=!!myPreds[m.id]?.is_joker;
    return `<div class="exact-match">
      <div class="exact-team">${(logoFor(m.home_team)||m.home_logo)?`<img src="${esc(logoFor(m.home_team)||m.home_logo)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}<span>${esc(teamName(m.home_team))}</span></div>
      <div class="exact-score" dir="ltr">${scorePair(m.home_score,m.away_score)}</div>
      <div class="exact-team">${(logoFor(m.away_team)||m.away_logo)?`<img src="${esc(logoFor(m.away_team)||m.away_logo)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}<span>${esc(teamName(m.away_team))}</span></div>
      <div class="exact-points">+${joker?6:3} نقاط${joker?' · ضاعفتها بالجوكر 🃏':''}</div>
    </div>`;
  }).join('');
  $('#exactModal').hidden=false;
  launchConfetti();
}
function closeExactCelebration(){
  $('#exactModal').hidden=true;
  exactCelebrationOpen=false;
}
$('#exactClose').onclick=closeExactCelebration;
$('#exactModal').onclick=e=>{ if(e.target===$('#exactModal')) closeExactCelebration(); };
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('#exactModal').hidden) closeExactCelebration();
});

// ---------- تذكير القروب: للمشرف وحده ----------
// الزر يظهر لأقدم مشترك فقط، وقاعدة البيانات تتحقق بنفسها في
// admin_today_missing وترفض غيره. لا تظهر توقعات أحد، أسماء
// المتأخرين وعدد مباريات اليوم الناقصة فقط.
async function refreshAdminUI(){
  try{
    if(!demo){
      const profiles=await fetchProfiles();
      firstMemberId=profiles[0]?.id||null;
    }
  }catch{}
  const btn=$('#groupReminderBtn');
  if(btn) btn.hidden=!isAdmin();
  const summaryBtn=$('#roundSummaryBtn');
  if(summaryBtn) summaryBtn.hidden=!isAdmin();
}
function remainingText(iso){
  let sec=Math.max(0,Math.floor((+new Date(iso)-Date.now())/1000));
  const h=Math.floor(sec/3600); sec%=3600;
  const m=Math.floor(sec/60);
  if(h&&m) return `${h} ساعة و${m} دقيقة`;
  if(h) return `${h} ساعة`;
  if(m) return `${m} دقيقة`;
  return 'أقل من دقيقة';
}
function updateReminderWhatsApp(){
  const text=$('#reminderText').value.trim();
  const a=$('#reminderWhatsApp');
  a.href='https://wa.me/?text='+encodeURIComponent(text);
  a.classList.toggle('disabled',!text);
  a.setAttribute('aria-disabled',String(!text));
}
async function openGroupReminder(){
  if(!isAdmin()) return;
  const modal=$('#reminderModal'), status=$('#reminderStatus'),
    textBox=$('#reminderText'), msg=$('#reminderMsg');
  modal.hidden=false; msg.textContent='';
  status.textContent='جاري حساب اللي باقي ما توقّعوا…';
  textBox.value=''; updateReminderWhatsApp();
  try{
    let rows=[];
    if(demo){
      const today=dayKey(new Date().toISOString());
      const todays=matches.filter(m=>visibleMatch(m)&&m.status==='scheduled'
        &&dayKey(m.kickoff)===today&&+new Date(m.kickoff)>Date.now()+60e3);
      const d=demoDB.get();
      rows=Object.entries(d.users).map(([email,u])=>{
        const missing=todays.filter(m=>!d.preds[email]?.[m.id]).length;
        return {display_name:u.name,missing_count:missing,
          total_today:todays.length,
          next_kickoff:todays.sort((a,b)=>+new Date(a.kickoff)-+new Date(b.kickoff))[0]?.kickoff||null};
      }).filter(r=>r.missing_count>0);
      if(!rows.length) rows=[{display_name:null,missing_count:0,
        total_today:todays.length,next_kickoff:todays[0]?.kickoff||null}];
    }else{
      const {data,error}=await sb.rpc('admin_today_missing');
      if(error) throw error;
      rows=data||[];
    }
    const total=+rows[0]?.total_today||0;
    const next=rows[0]?.next_kickoff;
    const missing=rows.filter(r=>r.display_name&&+r.missing_count>0);
    const openNow=matches.filter(m=>m.status==='scheduled'&&opensAt(m)<=new Date()&&new Date(m.kickoff)>new Date());
    if(!total&&!openNow.length){
      status.textContent='لا توجد مباريات قادمة اليوم';
      textBox.value='لا توجد مباريات قادمة اليوم';
    }else if(!missing.length&&!openNow.length){
      status.textContent='الجميع توقّع لمباريات اليوم ✅';
      textBox.value='ما شاء الله، الجميع توقّع لمباريات اليوم! 🔥';
    }else{
      try{ const ids=matches.filter(m=>m.status==='scheduled'&&opensAt(m)<=new Date()&&new Date(m.kickoff)>new Date()).map(m=>String(m.id));
        const {data:om}=await sb.rpc('admin_open_missing',{p_match_ids:ids});
        window._openMissing=(om||[]).map(r=>r.display_name); }catch(e){ window._openMissing=null; }
      const openMs=matches.filter(m=>m.status==='scheduled'&&opensAt(m)<=new Date()&&new Date(m.kickoff)>new Date());
      status.textContent=openMs.length===1?'مباراة واحدة مفتوحة للتوقع':openMs.length+' مباريات مفتوحة للتوقع';
      textBox.value=[
        '🔔 فتحت التوقعات يا أبطال! 🔥',
        ...openMs.map(m=>`⚽ ${(TEAM_AR[m.home_team]||m.home_team)} 🆚 ${(TEAM_AR[m.away_team]||m.away_team)} — ${COMPS[m.competition]||''}`),
        '',
        (window._openMissing&&window._openMissing.length)?'👀 ننتظر توقعات: '+window._openMissing.join('، '):(predTotal>0&&openMs.every(m=>(predCounts[m.id]||0)>=predTotal)?'✅ ما شاء الله الكل توقّع!':'👀 ننتظر توقعاتكم يا أبطال'),
        '🃏 لا يفوتكم جوكر الشهر',
        location.origin+'/'
      ].join('\n');
    }
  }catch(e){
    status.textContent='ما قدرنا نحسب المتأخرين الحين';
    textBox.value='';
    msg.textContent=e.message||'صار خطأ، حاول مرة ثانية';
  }
  updateReminderWhatsApp();
  textBox.focus();
}
$('#groupReminderBtn').onclick=openGroupReminder;
$('#reminderClose').onclick=()=>{ $('#reminderModal').hidden=true; };
$('#reminderModal').onclick=e=>{ if(e.target===$('#reminderModal')) $('#reminderModal').hidden=true; };
$('#reminderText').addEventListener('input',updateReminderWhatsApp);
$('#reminderCopy').onclick=async()=>{
  const text=$('#reminderText').value.trim(); if(!text) return;
  try{
    await navigator.clipboard.writeText(text);
  }catch{
    const box=$('#reminderText'); box.select();
    document.execCommand('copy');
  }
  $('#reminderMsg').textContent='تم النسخ ✅';
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') $('#reminderModal').hidden=true;
});

// ---------- PWA: تثبيت التطبيق على الشاشة الرئيسية ----------
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('/sw.js').catch(()=>{});
  });
}
const isStandaloneApp=()=>window.matchMedia('(display-mode: standalone)').matches
  ||window.navigator.standalone===true;
const isIOSDevice=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)
  ||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isMobileDevice=()=>isIOSDevice()||/android/i.test(navigator.userAgent);
let deferredInstallPrompt=null;
function installDismissed(){
  try{ return Date.now()-(+localStorage.getItem('installBannerDismissedAt')||0)<14*86400e3; }
  catch{ return false; }
}
function showInstallBanner(){
  const banner=$('#installBanner'); if(!banner) return;
  if(isStandaloneApp()||installDismissed()||!isMobileDevice()){ banner.hidden=true; return; }
  if(!isIOSDevice()&&!deferredInstallPrompt){ banner.hidden=true; return; }
  $('#installHint').textContent=isIOSDevice()
    ?'اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية»'
    :'افتحه بملء الشاشة مثل التطبيقات الرسمية';
  $('#installBtn').textContent=isIOSDevice()?'كيف؟':'تثبيت';
  banner.hidden=false;
}
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();
  deferredInstallPrompt=event;
  showInstallBanner();
});
window.addEventListener('appinstalled',()=>{
  deferredInstallPrompt=null;
  const banner=$('#installBanner'); if(banner) banner.hidden=true;
  try{ localStorage.setItem('installBannerDismissedAt',String(Date.now())); }catch{}
});
$('#installClose').onclick=()=>{
  $('#installBanner').hidden=true;
  try{ localStorage.setItem('installBannerDismissedAt',String(Date.now())); }catch{}
};
$('#installBtn').onclick=async()=>{
  if(isIOSDevice()){
    $('#installHint').innerHTML='من Safari: اضغط <b>المشاركة ⬆️</b> أسفل الشاشة، ثم <b>إضافة إلى الشاشة الرئيسية</b>، ثم <b>إضافة</b>.';
    $('#installBtn').textContent='تمام';
    $('#installBtn').onclick=()=>{ $('#installBanner').hidden=true; };
    return;
  }
  if(!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  const choice=await deferredInstallPrompt.userChoice.catch(()=>null);
  deferredInstallPrompt=null;
  $('#installBanner').hidden=true;
  if(choice?.outcome!=='accepted'){
    try{ localStorage.setItem('installBannerDismissedAt',String(Date.now())); }catch{}
  }
};
showInstallBanner();

// ---------- بطاقة ملخص الجولة للواتساب ----------
// تُرسم مباشرة على Canvas بأبعاد 1080×1350 (4:5) عالية الجودة،
// بدل html2canvas حتى لا تنكسر العربية RTL ولا تتعطل الصورة
// بشعارات خارجية محجوبة CORS؛ الشعار الذي لا يُحمّل يظهر بحرف النادي.
let summaryGroups=[], summaryBlob=null, summaryFileName='round-summary.png';
function finishedRoundGroups(){
  const finished=matches.filter(m=>visibleMatch(m)&&m.status==='finished'
    &&m.home_score!=null&&m.away_score!=null)
    .sort((a,b)=>+new Date(a.kickoff)-+new Date(b.kickoff));
  const groups=[], byKey={};
  for(const m of finished){
    const rn=roundName(m.round_label);
    let g=byKey[m.competition+'|'+rn];
    if(g&&+new Date(m.kickoff)-+new Date(g.ms[g.ms.length-1].kickoff)>5*86400e3) g=null;
    if(!g){
      g={key:m.competition+'|'+rn+'|'+m.kickoff,comp:m.competition,round:rn,ms:[]};
      byKey[m.competition+'|'+rn]=g; groups.push(g);
    }
    g.ms.push(m);
  }
  return groups.sort((a,b)=>+new Date(b.ms.at(-1).kickoff)-+new Date(a.ms.at(-1).kickoff));
}
function summaryDemoData(group){
  const d=demoDB.get(), ids=new Set(group.ms.map(m=>m.id));
  const matchAgg=Object.fromEntries(group.ms.map(m=>[m.id,
    {match_id:m.id,total_predictions:0,correct_predictions:0,exact_predictions:0}]));
  const users=Object.entries(d.users).map(([email,u])=>{
    let pts=0,n=0,exact=0;
    for(const [mid,p] of Object.entries(d.preds[email]||{})){
      if(!ids.has(mid)) continue;
      const m=group.ms.find(x=>x.id===mid), v=points(p,m); if(v==null) continue;
      const isExact=p.home_goals===m.home_score&&p.away_goals===m.away_score;
      const correct=Math.sign(p.home_goals-p.away_goals)===Math.sign(m.home_score-m.away_score);
      pts+=v;n++;if(isExact)exact++;
      matchAgg[mid].total_predictions++;
      if(correct)matchAgg[mid].correct_predictions++;
      if(isExact)matchAgg[mid].exact_predictions++;
    }
    return {display_name:u.name,avatar_type:u.avatar_type,favorite_team:u.favorite_team,
      points:pts,predictions:n,exact_predictions:exact};
  });
  const max=Math.max(0,...users.map(u=>u.points));
  return {stars:users.filter(u=>u.points===max),
    matches:Object.values(matchAgg),
    exact_total:Object.values(matchAgg).reduce((s,a)=>s+a.exact_predictions,0)};
}
function loadSummaryImage(src){
  return new Promise(resolve=>{
    if(!src){ resolve(null); return; }
    const img=new Image();
    const timer=setTimeout(()=>resolve(null),3500);
    img.crossOrigin='anonymous';
    img.referrerPolicy='no-referrer';
    img.onload=()=>{ clearTimeout(timer); resolve(img); };
    img.onerror=()=>{ clearTimeout(timer); resolve(null); };
    img.src=src;
  });
}
async function drawSummaryCard(group,data){
  const W=1080,H=1350,cv=document.createElement('canvas');
  cv.width=W;cv.height=H;
  const ctx=cv.getContext('2d');ctx.direction='rtl';
  const grad=ctx.createLinearGradient(0,0,0,H);
  grad.addColorStop(0,'#0a3d26');grad.addColorStop(.48,'#06281c');grad.addColorStop(1,'#04170f');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='#e8b93e';ctx.lineWidth=6;roundRect(ctx,24,24,W-48,H-48,42);ctx.stroke();
  ctx.textAlign='center';
  ctx.fillStyle='#f5c542';ctx.font='900 54px system-ui, Tahoma, sans-serif';
  ctx.fillText('توقعات دوري روشن السعودي',W/2,104);
  ctx.fillStyle='#f7f5ec';ctx.font='900 46px system-ui, Tahoma, sans-serif';
  const roundLabel=(COMPS[group.comp]||group.comp)+' · '+group.round;
  ctx.fillText(fitText(ctx,'📸 ملخص '+roundLabel,W-160),W/2,170);
  ctx.fillStyle='#b9c9bf';ctx.font='600 29px system-ui, Tahoma, sans-serif';
  ctx.fillText(group.ms.length+' مباراة منتهية · موسم \u20662026–2027\u2069',W/2,218);

  const stats=Object.fromEntries((data.matches||[]).map(a=>[a.match_id,a]));
  const withPreds=group.ms.map(m=>({...m,agg:stats[m.id]||{total_predictions:0,correct_predictions:0,exact_predictions:0}}))
    .filter(m=>+m.agg.total_predictions>0)
    .map(m=>({...m,pct:Math.round(100*+m.agg.correct_predictions/+m.agg.total_predictions)}));
  const easy=[...withPreds].sort((a,b)=>b.pct-a.pct||b.agg.total_predictions-a.agg.total_predictions)[0];
  const surprise=[...withPreds].sort((a,b)=>a.pct-b.pct||b.agg.total_predictions-a.agg.total_predictions)[0];
  const stars=data.stars||[];
  const starPoints=stars[0]?.points??0;

  const section=(y,h,title)=>{
    ctx.fillStyle='rgba(255,255,255,.055)';
    roundRect(ctx,64,y,W-128,h,30);ctx.fill();
    ctx.strokeStyle='rgba(232,185,62,.42)';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#ffd95e';ctx.font='900 38px system-ui, Tahoma, sans-serif';
    ctx.fillText(title,W/2,y+56);
  };

  // نجم الجولة
  section(252,300,'🏆 نجم الجولة');
  const shownStars=stars.slice(0,4);
  const starAvatars=await Promise.all(shownStars.map(s=>loadAvatarImage(s.avatar_type)));
  const starW=Math.min(220,(W-220)/Math.max(1,shownStars.length));
  const startX=W/2+(shownStars.length-1)*starW/2;
  shownStars.forEach((s,i)=>{
    const cx=startX-i*starW, cy=392;
    const team=normFavTeam(s.favorite_team);
    ctx.beginPath();ctx.arc(cx,cy,58,0,Math.PI*2);
    ctx.fillStyle=team?FAV_MAP[team].shirt:'#0a7a42';ctx.fill();
    ctx.lineWidth=5;ctx.strokeStyle='#f5c542';ctx.stroke();
    if(!drawAvatarCircle(ctx,starAvatars[i],cx,cy,55)){
      ctx.font='66px system-ui, sans-serif';
      ctx.fillText(AVATAR_EMOJI[normAvatarType(s.avatar_type)],cx,cy+24); }
    ctx.lineWidth=5;ctx.strokeStyle='#f5c542';
    ctx.beginPath();ctx.arc(cx,cy,58,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle='#f7f5ec';ctx.font='900 31px system-ui, Tahoma, sans-serif';
    ctx.fillText(fitText(ctx,s.display_name,starW-14),cx,cy+104);
  });
  ctx.fillStyle='#8ff5b7';ctx.font='900 34px system-ui, Tahoma, sans-serif';
  ctx.fillText(starPoints+' نقطة في الجولة'+(stars.length>4?' · و'+(stars.length-4)+' متعادلين آخرين':''),W/2,532);

  const drawMatchSection=async(y,title,m,emptyText)=>{
    section(y,292,title);
    if(!m){
      ctx.fillStyle='#b9c9bf';ctx.font='700 32px system-ui, Tahoma, sans-serif';
      ctx.fillText(emptyText,W/2,y+170);return;
    }
    const [homeLogo,awayLogo]=await Promise.all([
      loadSummaryImage(logoFor(m.home_team)||m.home_logo),
      loadSummaryImage(logoFor(m.away_team)||m.away_logo)
    ]);
    const drawTeam=(cx,name,logo)=>{
      if(logo){
        const size=104,ratio=Math.min(size/logo.width,size/logo.height);
        ctx.drawImage(logo,cx-logo.width*ratio/2,y+82,logo.width*ratio,logo.height*ratio);
      }else{
        ctx.beginPath();ctx.arc(cx,y+134,50,0,Math.PI*2);
        ctx.fillStyle='#0a7a42';ctx.fill();
        ctx.strokeStyle='#f5c542';ctx.lineWidth=4;ctx.stroke();
        ctx.fillStyle='#fff';ctx.font='900 42px system-ui, Tahoma, sans-serif';
        ctx.fillText(teamName(name).slice(0,1),cx,y+150);
      }
      ctx.fillStyle='#f7f5ec';ctx.font='900 32px system-ui, Tahoma, sans-serif';
      ctx.fillText(fitText(ctx,teamName(name),300),cx,y+226);
    };
    drawTeam(W/2+300,m.home_team,homeLogo);
    drawTeam(W/2-300,m.away_team,awayLogo);
    ctx.fillStyle='#ffd95e';ctx.font='1000 62px system-ui, Tahoma, sans-serif';
    ctx.direction='ltr';ctx.fillText(m.away_score+' - '+m.home_score,W/2,y+158);ctx.direction='rtl';
    ctx.fillStyle='#8ff5b7';ctx.font='900 34px system-ui, Tahoma, sans-serif';
    ctx.fillText(m.pct+'% توقّعوها صح',W/2,y+262);
  };
  await drawMatchSection(580,'✅ المباراة السهلة',easy,'ما فيه توقعات محسوبة بهذه الجولة');
  await drawMatchSection(900,'😱 مفاجأة الجولة',surprise,'ما فيه توقعات محسوبة بهذه الجولة');

  ctx.fillStyle='#f5c542';ctx.font='900 38px system-ui, Tahoma, sans-serif';
  ctx.fillText('📊 النتائج الدقيقة في الجولة: '+(data.exact_total||0),W/2,1252);
  ctx.fillStyle='#b9c9bf';ctx.font='600 27px system-ui, Tahoma, sans-serif';
  ctx.fillText('predictions-site-six.vercel.app',W/2,1300);
  return cv;
}
async function renderSummary(){
  const group=summaryGroups[+$('#summaryRound').value];
  const status=$('#summaryStatus'),msg=$('#summaryMsg'),img=$('#summaryPreview');
  msg.textContent='';summaryBlob=null;
  if(!group){ status.textContent='لا توجد جولات منتهية بعد';img.hidden=true;return; }
  status.textContent='جاري تجهيز بطاقة الملخص…';
  $('#summaryShare').disabled=true;$('#summarySave').disabled=true;
  try{
    let data;
    if(demo) data=summaryDemoData(group);
    else{
      const {data:rpcData,error}=await sb.rpc('round_summary',
        {p_match_ids:group.ms.map(m=>m.id)});
      if(error) throw error;
      data=rpcData;
    }
    const canvas=await drawSummaryCard(group,data);
    summaryBlob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if(!summaryBlob) throw new Error('ما قدرنا نجهز الصورة');
    summaryFileName='round-summary-'+group.comp+'-'+group.round.replace(/\s+/g,'-')+'.png';
    img.src=URL.createObjectURL(summaryBlob);img.hidden=false;
    status.textContent='بطاقة جاهزة للمشاركة 📸';
    $('#summaryShare').disabled=false;$('#summarySave').disabled=false;
  }catch(e){
    status.textContent='ما قدرنا نجهز ملخص الجولة';
    msg.textContent=e.message||'صار خطأ، حاول مرة ثانية';
  }
}
function openSummary(){
  if(!isAdmin()) return;
  summaryGroups=finishedRoundGroups();
  const select=$('#summaryRound');
  select.innerHTML=summaryGroups.map((g,i)=>
    `<option value="${i}">${esc(COMPS[g.comp]||g.comp)} · ${esc(g.round)}</option>`).join('');
  $('#summaryModal').hidden=false;
  renderSummary();
}
function saveSummary(){
  if(!summaryBlob) return;
  const a=document.createElement('a');
  a.href=URL.createObjectURL(summaryBlob);a.download=summaryFileName;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  $('#summaryMsg').textContent='تم حفظ الصورة ✅';
}
$('#roundSummaryBtn').onclick=openSummary;
$('#summaryRound').onchange=renderSummary;
$('#summaryClose').onclick=()=>{ $('#summaryModal').hidden=true; };
$('#summaryModal').onclick=e=>{ if(e.target===$('#summaryModal')) $('#summaryModal').hidden=true; };
$('#summarySave').onclick=saveSummary;
$('#summaryShare').onclick=async()=>{
  if(!summaryBlob) return;
  const file=new File([summaryBlob],summaryFileName,{type:'image/png'});
  try{
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      await navigator.share({files:[file],title:'ملخص الجولة',
        text:'📸 ملخص الجولة من توقعات دوري روشن السعودي'});
      $('#summaryMsg').textContent='تمت المشاركة ✅';
    }else{
      saveSummary();
      $('#summaryMsg').textContent='حفظنا الصورة، ارفعها للواتساب من جهازك ✅';
    }
  }catch(e){
    if(e.name!=='AbortError') $('#summaryMsg').textContent='ما تمت المشاركة، جرّب حفظ الصورة';
  }
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') $('#summaryModal').hidden=true;
});

// تلميح سريع عند الضغط على الشارات الصغيرة
const tipEl=document.createElement('div'); tipEl.className='tap-tip'; tipEl.hidden=true; document.body.appendChild(tipEl);
let tipTimer=null;
document.addEventListener('click',e=>{ const t=e.target.closest('[data-tip]'); if(!t) return;
  tipEl.textContent=t.title; tipEl.hidden=false;
  const r=t.getBoundingClientRect();
  tipEl.style.left=Math.max(8,Math.min(innerWidth-tipEl.offsetWidth-8,r.left+r.width/2-tipEl.offsetWidth/2))+'px';
  tipEl.style.top=Math.max(8,r.top-tipEl.offsetHeight-8)+'px';
  clearTimeout(tipTimer); tipTimer=setTimeout(()=>tipEl.hidden=true,2200); });

// السحب من طرف الشاشة للتنقل بين الأقسام الأربعة
(function(){ const order=['matches','standings','stars','account']; let sx=null,sy=null;
  document.addEventListener('touchstart',e=>{ const t=e.touches[0];
    sx=(t.clientX<26||t.clientX>innerWidth-26)&&!e.target.closest('button,input,select,a,.round-pager,.chips-scroll,.round-pills')?t.clientX:null;
    sy=t.clientY; },{passive:true});
  document.addEventListener('touchend',e=>{ if(sx==null) return;
    const t=e.changedTouches[0], dx=t.clientX-sx, dy=t.clientY-sy; sx=null;
    if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.5) return;
    const cur=order.findIndex(p=>!document.getElementById('page-'+p).hidden);
    const next=cur+(dx<0?1:-1);
    if(order[next]){ triggerHaptic('light'); showPage(order[next]); window.scrollTo(0,0); } },{passive:true});
})();

// ---------- لعبة استراحة بين الشوطين (للترفيه فقط، منفصلة عن النقاط) ----------
const game={on:false,raf:0,score:0,best:0,board:[],pipes:[],bonus:null,floats:[],sparks:[],wing:0,extraTime:false,started:false,dead:false,paused:false,sound:localStorage.getItem('gameSound')!=='0',last:0,ball:{y:0,v:0},broke:false};
const gcv=document.getElementById('gameCanvas'), gctx=gcv&&gcv.getContext('2d');
const gameDay=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh'}).format(new Date());

// أصوات Web Audio API: شوتة الكرة، هزّة الشبك، البريق الذهبي، صفارة الحكم، وهتاف الجمهور
function gameTone(type,f0,f1,t0,dur,vol){ const ctx=game.audio; if(!ctx) return;
  const o=ctx.createOscillator(),g=ctx.createGain(); o.type=type;
  o.frequency.setValueAtTime(f0,ctx.currentTime+t0);
  if(f1) o.frequency.exponentialRampToValueAtTime(f1,ctx.currentTime+t0+dur);
  g.gain.setValueAtTime(vol,ctx.currentTime+t0);
  g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+t0+dur);
  o.connect(g).connect(ctx.destination); o.start(ctx.currentTime+t0); o.stop(ctx.currentTime+t0+dur+.02); }
function gameNoiseBuf(ctx,dur){
  const len=Math.max(1,Math.floor(ctx.sampleRate*dur));
  const buf=ctx.createBuffer(1,len,ctx.sampleRate), ch=buf.getChannelData(0);
  for(let i=0;i<len;i++) ch[i]=Math.random()*2-1;
  return buf; }
function gameBeep(kind){ if(!game.sound) return; try{
  const ctx=game.audio||(game.audio=new (window.AudioContext||window.webkitAudioContext)());
  if(ctx.state==='suspended') ctx.resume();
  const now=ctx.currentTime;
  if(kind==='flap'){
    // صوت شوتة كرة قدم مكتومة وخفيفة
    const src=ctx.createBufferSource(); src.buffer=gameNoiseBuf(ctx,.03);
    const flt=ctx.createBiquadFilter(); flt.type='lowpass'; flt.frequency.setValueAtTime(400,now);
    const g=ctx.createGain(); g.gain.setValueAtTime(.14,now); g.gain.exponentialRampToValueAtTime(.0001,now+.028);
    src.connect(flt).connect(g).connect(ctx.destination); src.start(now); src.stop(now+.03);
    gameTone('sine',160,40,0,.065,.22);
  }else if(kind==='score'){
    // هزّة الشبك (Net Swish): ناعم وهادي ولا يزعج مع التكرار
    const src=ctx.createBufferSource(); src.buffer=gameNoiseBuf(ctx,.15);
    const flt=ctx.createBiquadFilter(); flt.type='bandpass'; flt.Q.setValueAtTime(1.8,now);
    flt.frequency.setValueAtTime(2400,now); flt.frequency.exponentialRampToValueAtTime(900,now+.14);
    const g=ctx.createGain();
    g.gain.setValueAtTime(.0001,now);
    g.gain.linearRampToValueAtTime(.18,now+.015);
    g.gain.exponentialRampToValueAtTime(.0001,now+.14);
    src.connect(flt).connect(g).connect(ctx.destination); src.start(now); src.stop(now+.15);
  }else if(kind==='bonus'){
    // بريق ذهبي متلألئ (Golden Sparkle)
    [1318,1567,2093,2637].forEach((f,i)=>{
      gameTone('sine',f,null,i*.035,.22,.085);
      gameTone('triangle',f*2,null,i*.035,.14,.022);
    });
  }else if(kind==='record'){
    // هتاف جمهور ملعب + نغمة احتفال عند كسر الرقم القياسي
    const src=ctx.createBufferSource(); src.buffer=gameNoiseBuf(ctx,.92);
    const flt=ctx.createBiquadFilter(); flt.type='bandpass'; flt.Q.setValueAtTime(1.2,now);
    flt.frequency.setValueAtTime(420,now); flt.frequency.exponentialRampToValueAtTime(1200,now+.45);
    flt.frequency.exponentialRampToValueAtTime(700,now+.9);
    const g=ctx.createGain();
    g.gain.setValueAtTime(.0001,now); g.gain.linearRampToValueAtTime(.14,now+.18);
    g.gain.exponentialRampToValueAtTime(.0001,now+.9);
    src.connect(flt).connect(g).connect(ctx.destination); src.start(now); src.stop(now+.92);
    [523,659,784,1046].forEach((f,i)=>gameTone('triangle',f,null,i*.085,.32,.09));
  }else if(kind==='death'){
    // صفارة حكم واضحة مع اهتزاز LFO
    const lfo=ctx.createOscillator(), lfoG=ctx.createGain();
    lfo.frequency.setValueAtTime(38,now); lfoG.gain.setValueAtTime(55,now);
    lfo.connect(lfoG);
    const g=ctx.createGain();
    g.gain.setValueAtTime(.0001,now); g.gain.linearRampToValueAtTime(.09,now+.02);
    g.gain.setValueAtTime(.085,now+.3); g.gain.exponentialRampToValueAtTime(.0001,now+.42);
    g.connect(ctx.destination);
    [2750,2820].forEach(f=>{
      const o=ctx.createOscillator(); o.type='sine'; o.frequency.setValueAtTime(f,now);
      lfoG.connect(o.frequency); o.connect(g); o.start(now); o.stop(now+.43);
    });
    lfo.start(now); lfo.stop(now+.43);
  }else gameTone('sine',900,null,0,.025,.03);
}catch{} }

async function gameLoadBoard(){ try{ const {data}=await sb.from('mini_game_scores').select('score,profiles(display_name,avatar_type)').eq('day',gameDay()).order('score',{ascending:false}).limit(3);
  game.board=data||[]; }catch{ game.board=[]; }
  // إخفاء صندوق "أبطال الاستراحة" المقصوص من شاشة البداية نهائياً
  const el=document.getElementById('gameBoard');
  if(el){ el.innerHTML=''; el.hidden=true; el.style.display='none'; } }
async function gameSave(){ const prev=+localStorage.getItem('gameBest:'+gameDay())||0;
  if(game.score>prev){ localStorage.setItem('gameBest:'+gameDay(),game.score);
    try{ await sb.from('mini_game_scores').upsert({user_id:user.id,day:gameDay(),score:game.score}); }catch{} } }
function gameResize(){ const dpr=Math.min(devicePixelRatio||1,2);
  gcv.width=gcv.clientWidth*dpr; gcv.height=gcv.clientHeight*dpr; game.dpr=dpr; }
function gameReset(){ game.score=0; game.pipes=[]; game.bonus=null; game.started=false; game.dead=false; game.paused=false; game.broke=false;
  game.ball={y:gcv.height/2,v:0}; game.floats=[]; game.sparks=[]; game.extraTime=false;
  const go=document.getElementById('gameOver'); if(go) go.hidden=true;
  const gs=document.getElementById('gameStart'); if(gs) gs.hidden=true;
  const gb=document.getElementById('gameBoard'); if(gb){ gb.hidden=true; gb.style.display='none'; }
  const at=document.getElementById('gameAllTimeList'); if(at){ at.hidden=true; at.style.display='none'; } }
function gameStep(ts){ if(!game.on||game.paused) return;
  const dpr=game.dpr||1, W=gcv.width, H=gcv.height;
  const dt=Math.min((ts-game.last)/1000||0,.033); game.last=ts;
  if(game.started&&!game.dead){ const speed=(game.score<=10?138:game.score<=25?138+(game.score-10)*4:198)*dpr;
    if(game.score>=25&&!game.extraTime){ game.extraTime=true; const t=document.getElementById('gameToast'); t.textContent='الوقت الإضافي!'; t.hidden=false; setTimeout(()=>t.hidden=true,2000); }
    game.ball.v+=1020*dpr*dt; game.ball.v=Math.min(game.ball.v,620*dpr); game.ball.y+=game.ball.v*dt;
    if(!game.pipes.length||game.pipes[game.pipes.length-1].x<W-240*dpr){
      const prevY=game.pipes.length?game.pipes[game.pipes.length-1].gapY:H/2;
      const range=game.score<=10?.16:game.score<=25?.26:.34;
      const gapY=Math.max(H*.22,Math.min(H*.78,prevY+(Math.random()-.5)*2*range*H));
      const gap=(game.score<=10?205:game.score<=25?205-(game.score-10)*1.6:181)*dpr;
      game.pipes.push({x:W,gapY,gap,passed:false,vy:game.score>25&&Math.random()<.5?(Math.random()-.5)*36*dpr:0});
      if(!game.bonus&&Math.random()<.45) game.bonus={x:W+120*dpr,y:gapY,baseY:gapY,t:0}; }
    const bx=W*.28, br=16*dpr;
    for(const p of game.pipes){ p.x-=speed*dt; p.gapY+=p.vy*dt;
      if(p.gapY<120*dpr||p.gapY>H-120*dpr) p.vy*=-1;
      if(!p.passed&&p.x+72*dpr<bx){ p.passed=true; game.score++; gameBeep('score'); triggerHaptic('light');
        const top=game.board[0];
        if(top&&!game.broke&&game.score>top.score){ game.broke=true; gameBeep('record');
          const t=document.getElementById('gameToast'); t.textContent=`كفو! كسرت رقم ${top.profiles?.display_name||'المتصدر'}`;
          t.hidden=false; setTimeout(()=>t.hidden=true,2200); } }
      if(bx+br>p.x&&bx-br<p.x+72*dpr&&(game.ball.y-br<p.gapY-p.gap/2||game.ball.y+br>p.gapY+p.gap/2)) return gameDie(); }
    game.pipes=game.pipes.filter(p=>p.x>-80*dpr);
    if(game.bonus){ game.bonus.x-=speed*dt;
      if(Math.hypot(game.bonus.x-bx,game.bonus.y-game.ball.y)<34*dpr){ game.score+=3; game.sparks=game.sparks.slice(-0); game.sparks.push(...Array.from({length:14},()=>({x:game.bonus.x,y:game.bonus.y,vx:(Math.random()-.5)*260*(game.dpr||1),vy:(Math.random()-.5)*260*(game.dpr||1),t:0}))); game.floats.push({x:game.bonus.x,y:game.bonus.y,t:0}); game.bonus=null; gameBeep('bonus'); triggerHaptic('success'); }
      else if(game.bonus.x<-30*dpr) game.bonus=null; }
    if(game.ball.y+br>H||game.ball.y-br<0) return gameDie(); }
  // ملعب ليلي: سماء ونجوم وكشافات ومدرجات وعشب مع Parallax
  const grd=gctx.createLinearGradient(0,0,0,H); grd.addColorStop(0,'#06182e'); grd.addColorStop(.55,'#0a2e1c'); grd.addColorStop(1,'#0d4d2a');
  gctx.fillStyle=grd; gctx.fillRect(0,0,W,H);
  gctx.fillStyle='rgba(255,255,255,.85)';
  for(let i=0;i<50;i++){ const sx=(i*97)%W, sy=(i*53)%(H*.35);
    gctx.globalAlpha=.35+((i*7)%10)/16; gctx.fillRect(sx,sy,2*dpr,2*dpr); }
  gctx.globalAlpha=1;
  for(const fx of [W*.12,W*.88]){ const fg=gctx.createRadialGradient(fx,40*dpr,4,fx,40*dpr,150*dpr);
    fg.addColorStop(0,'rgba(255,240,180,.75)'); fg.addColorStop(1,'rgba(255,240,180,0)');
    gctx.fillStyle=fg; gctx.fillRect(fx-150*dpr,0,300*dpr,220*dpr);
    gctx.fillStyle='#fff8d6'; gctx.beginPath(); gctx.arc(fx,40*dpr,10*dpr,0,6.29); gctx.fill(); }
  gctx.fillStyle='rgba(10,40,26,.75)'; gctx.fillRect(0,H*.62,W,H*.1);
  gctx.fillStyle='rgba(255,255,255,.16)';
  for(let i=0;i<130;i++){ const sx=(i*61)%W, sy=H*.63+((i*29)%(H*.08));
    gctx.fillRect(sx,sy,3*dpr,3*dpr); }
  gctx.fillStyle='rgba(212,175,55,.22)'; gctx.fillRect(0,H*.685,W,H*.035);
  gctx.fillStyle='rgba(255,255,255,.75)'; gctx.font=`800 ${13*dpr}px system-ui`; gctx.textAlign='center';
  for(let i=0;i<4;i++) gctx.fillText('⚽ توقعات روشن',((i*W/3-game.score*10)%(W+W/3)+W+W/3)%(W+W/3)-W/6,H*.71);
  for(let i=0;i<8;i++){ gctx.fillStyle=i%2?'#0e5a30':'#0a4a28';
    gctx.fillRect(i*W/8,H*.72,W/8,H*.28); }
  gctx.strokeStyle='rgba(255,255,255,.35)'; gctx.lineWidth=2*dpr;
  gctx.beginPath(); gctx.arc(W/2,H*.9,80*dpr,0,6.29); gctx.stroke();
  gctx.beginPath(); gctx.moveTo(0,H*.72); gctx.lineTo(W,H*.72); gctx.stroke();
  const top=game.board[0]?.score||0;
  if(top&&game.score<top){ const lx=W*.28+(top-game.score)*230*dpr;
    if(lx<W){ gctx.strokeStyle='#f5c542'; gctx.setLineDash([8*dpr,8*dpr]);
      gctx.beginPath(); gctx.moveTo(lx,0); gctx.lineTo(lx,H); gctx.stroke(); gctx.setLineDash([]); } }
  // قوائم مرمى بيضاء بزوايا ذهبية وشباك
  const drawGoal=(x,y,hh,flip)=>{ gctx.fillStyle='rgba(255,255,255,.14)'; gctx.fillRect(x,y,72*dpr,hh);
    gctx.strokeStyle='rgba(255,255,255,.45)'; gctx.lineWidth=1*dpr;
    for(let nx=0;nx<=72;nx+=9){ gctx.beginPath(); gctx.moveTo(x+nx*dpr,y); gctx.lineTo(x+nx*dpr,y+hh); gctx.stroke(); }
    for(let ny=0;ny<hh;ny+=16*dpr){ gctx.beginPath(); gctx.moveTo(x,y+ny); gctx.lineTo(x+72*dpr,y+ny); gctx.stroke(); }
    gctx.fillStyle='#ffffff'; gctx.fillRect(x,y,9*dpr,hh); gctx.fillRect(x+63*dpr,y,9*dpr,hh);
    gctx.fillRect(x,flip?y+hh-11*dpr:y,72*dpr,11*dpr);
    gctx.fillStyle='#f5c542'; gctx.fillRect(x-3*dpr,flip?y+hh-16*dpr:y,78*dpr,6*dpr); };
  for(const p of game.pipes){ drawGoal(p.x,0,p.gapY-p.gap/2,true);
    drawGoal(p.x,p.gapY+p.gap/2,H-(p.gapY+p.gap/2),false); }
  if(game.bonus){ game.bonus.t=(game.bonus.t||0)+dt; game.bonus.y=game.bonus.baseY+Math.sin(game.bonus.t*3)*10*dpr;
    const gx=game.bonus.x, gy=game.bonus.y, gr=17*dpr;
    gctx.save(); gctx.translate(gx,gy);
    const gg=gctx.createRadialGradient(-6*dpr,-6*dpr,2,0,0,gr);
    gg.addColorStop(0,'#fff3b0'); gg.addColorStop(.55,'#f5c542'); gg.addColorStop(1,'#b8860b');
    gctx.beginPath(); gctx.arc(0,0,gr,0,6.29); gctx.fillStyle=gg; gctx.fill();
    gctx.lineWidth=2*dpr; gctx.strokeStyle='#8a6508'; gctx.stroke();
    gctx.fillStyle='#8a6508'; gctx.beginPath();
    for(let i=0;i<5;i++){ const ang=-Math.PI/2+i*2*Math.PI/5;
      const px=Math.cos(ang)*gr*.42, py=Math.sin(ang)*gr*.42;
      i?gctx.lineTo(px,py):gctx.moveTo(px,py); }
    gctx.closePath(); gctx.fill();
    gctx.fillStyle='#fff8d6';
    for(let i=0;i<6;i++){ const ang=game.bonus.t*2.4+i*Math.PI/3;
      gctx.beginPath(); gctx.arc(Math.cos(ang)*gr*1.45,Math.sin(ang)*gr*1.45,2.2*dpr,0,6.29); gctx.fill(); }
    gctx.restore(); }
  game.sparks=(game.sparks||[]).filter(s=>s.t<.6);
  for(const s of game.sparks){ s.t+=dt; s.x+=s.vx*dt; s.y+=s.vy*dt;
    gctx.globalAlpha=1-s.t/.6; gctx.fillStyle='#f5c542';
    gctx.beginPath(); gctx.arc(s.x,s.y,3*dpr,0,6.29); gctx.fill(); gctx.globalAlpha=1; }

  // أفاتار اللاعب بجناحين أبيضين متحركين (بديل الكرة البيضاء القديمة)
  const bx=W*.28, br=23*dpr;
  game.wing=Math.max(0,(game.wing||0)-dt*4);
  const flap=Math.sin(game.wing*Math.PI)*15*dpr;
  const tilt=Math.max(-.42,Math.min(.75,game.ball.v/(900*dpr)));
  gctx.save();
  gctx.translate(bx,game.ball.y);
  gctx.rotate(tilt);
  // الجناحان الأبيضان على الجانبين
  gctx.shadowColor='rgba(0,0,0,.35)'; gctx.shadowBlur=6*dpr; gctx.shadowOffsetY=2*dpr;
  for(const s of [-1,1]){
    gctx.fillStyle='#ffffff';
    gctx.beginPath();
    gctx.ellipse(s*(br+10*dpr),-4*dpr-flap,16*dpr,7.5*dpr,s*(-.45-flap*.018),0,Math.PI*2);
    gctx.fill();
    gctx.fillStyle='rgba(240,248,255,.92)';
    gctx.beginPath();
    gctx.ellipse(s*(br+7*dpr),3*dpr-flap*.6,12*dpr,5.5*dpr,s*(-.22-flap*.012),0,Math.PI*2);
    gctx.fill();
  }
  // دائرة الأفاتار بإطار ذهبي وخلفية خضراء داكنة
  gctx.shadowColor='rgba(245,197,66,.45)'; gctx.shadowBlur=12*dpr; gctx.shadowOffsetY=0;
  gctx.beginPath(); gctx.arc(0,0,br,0,Math.PI*2);
  gctx.fillStyle='#0f2e22'; gctx.fill();
  gctx.lineWidth=3.2*dpr; gctx.strokeStyle='#f5c542'; gctx.stroke();
  // رسم شخصية اللاعب بالمنتصف
  gctx.shadowColor='transparent'; gctx.shadowBlur=0;
  if(game.avatarImg&&game.avatarImg.complete&&game.avatarImg.naturalWidth){
    drawAvatarCircle(gctx,game.avatarImg,0,0,br-2*dpr);
    gctx.lineWidth=3.2*dpr; gctx.strokeStyle='#f5c542';
    gctx.beginPath(); gctx.arc(0,0,br,0,Math.PI*2); gctx.stroke();
  }else{
    const playerEmoji=AVATAR_EMOJI[normAvatarType(profile?.avatar_type)]||'👦';
    gctx.font=`${Math.round(br*1.25)}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    gctx.textAlign='center'; gctx.textBaseline='middle';
    gctx.fillText(playerEmoji,0,1.5*dpr); }
  gctx.restore();
  gctx.textBaseline='alphabetic';

  // نصوص عائمة +3
  game.floats=(game.floats||[]).filter(f=>f.t<1);
  for(const f of game.floats){ f.t+=dt; f.y-=45*dpr*dt;
    gctx.globalAlpha=1-f.t; gctx.fillStyle='#f5c542';
    gctx.font=`900 ${26*dpr}px system-ui`; gctx.fillText('+3',f.x,f.y); gctx.globalAlpha=1; }
  gctx.shadowColor='rgba(0,0,0,.6)'; gctx.shadowBlur=10*dpr; gctx.shadowOffsetY=3*dpr;
  gctx.fillStyle='#ffffff'; gctx.font=`900 ${56*dpr}px system-ui`;
  gctx.fillText(game.score,W/2,58*dpr);
  if(!game.started&&!game.dead){ gctx.fillStyle='#fff'; gctx.font=`700 ${20*dpr}px system-ui`;
    gctx.fillText('انقر لتطير باللاعب!',W/2,H/2+80*dpr); }
  gctx.shadowColor='transparent'; gctx.shadowBlur=0; gctx.shadowOffsetY=0;
  game.raf=requestAnimationFrame(gameStep); }

async function gameDie(){ if(game.dead) return; game.dead=true; cancelAnimationFrame(game.raf);
  triggerHaptic('warning'); gameBeep('death');
  await gameSave(); await gameLoadBoard();
  const fall=document.getElementById('gameFall'); if(fall){ fall.innerHTML='';
    for(let i=0;i<16;i++){ const sp=document.createElement('span'); sp.textContent=i%2?'🏆':'⚽';
      sp.style.left=(Math.random()*92)+'%'; sp.style.animationDelay=(Math.random()*.5)+'s';
      sp.style.transform=`rotate(${Math.random()*360}deg)`; fall.appendChild(sp); } }
  document.getElementById('gameResult').textContent=`سجّلت ${game.score} نقطة! ⚽`;
  const lead=game.board[0];
  document.getElementById('gameLeaderName').textContent=lead?(lead.profiles?.display_name||'المتصدر')+' · '+lead.score:'لسا ما فيه متصدر';
  document.getElementById('gameLeaderEmoji').innerHTML=lead?avatarImgTag(lead.profiles?.avatar_type,'game-ava-img'):'👑';
  document.getElementById('gameMyEmoji').innerHTML=avatarImgTag(profile?.avatar_type,'game-ava-img');
  const at=document.getElementById('gameAllTimeList'); if(at){ at.hidden=true; at.style.display='none'; }
  document.getElementById('gameOver').hidden=false; }
function gameOpen(){ document.getElementById('gameOverlay').hidden=false; game.on=true;
  loadAvatarImage(profile?.avatar_type).then(img=>{ game.avatarImg=img; });
  document.getElementById('gameSound').textContent=game.sound?'🔊':'🔇';
  gameResize(); gameReset(); gameLoadBoard();
  game.last=performance.now(); cancelAnimationFrame(game.raf);
  game.raf=requestAnimationFrame(gameStep); }
function gameClose(){ game.on=false; cancelAnimationFrame(game.raf);
  const lb=document.getElementById('gameLbModal'); if(lb) lb.hidden=true;
  document.getElementById('gameOverlay').hidden=true; }
document.getElementById('gameHeaderBtn')?.addEventListener('click',gameOpen);
document.addEventListener('click',e=>{ if(e.target.closest('#gameBtn')) gameOpen(); });
document.getElementById('gameBack')?.addEventListener('click',gameClose);
document.getElementById('gameExit')?.addEventListener('click',gameClose);
document.getElementById('gameRetry')?.addEventListener('click',()=>{ gameReset(); game.last=performance.now();
  cancelAnimationFrame(game.raf); game.raf=requestAnimationFrame(gameStep); });
document.getElementById('gamePause')?.addEventListener('click',e=>{ game.paused=!game.paused;
  e.currentTarget.textContent=game.paused?'▶️':'⏸';
  if(game.paused) cancelAnimationFrame(game.raf);
  else{ game.last=performance.now(); game.raf=requestAnimationFrame(gameStep); } });
document.getElementById('gameSound')?.addEventListener('click',e=>{ game.sound=!game.sound;
  localStorage.setItem('gameSound',game.sound?'1':'0'); e.currentTarget.textContent=game.sound?'🔊':'🔇'; });
gcv?.addEventListener('pointerdown',e=>{ e.preventDefault();
  if(game.paused||game.dead) return;
  const gs=document.getElementById('gameStart'); if(gs) gs.hidden=true;
  game.started=true; game.wing=1; game.ball.v=-425*(game.dpr||1); gameBeep('flap'); },{passive:false});

// شاشة "لوحة المتصدرين طوال الوقت" الكاملة بتصميم حديث ومنع تكرار الأسماء
function ordinalRank(n){
  if(!n) return '—';
  const s=['th','st','nd','rd'], v=n%100;
  return n+(s[(v-20)%10]||s[v]||s[0]);
}
function ensureGameLbModal(){
  let m=document.getElementById('gameLbModal');
  if(m) return m;
  m=document.createElement('div');
  m.id='gameLbModal';
  m.hidden=true;
  m.dir='rtl';
  m.style.cssText='position:fixed;inset:0;z-index:10000;width:100vw;height:100dvh;display:flex;flex-direction:column;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 14px) 18px calc(env(safe-area-inset-bottom,0px) + 20px);background:linear-gradient(180deg,rgba(8,29,21,.96) 0%,rgba(4,16,11,.98) 100%);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fff;font-family:system-ui,Tahoma,sans-serif;box-sizing:border-box;overflow:hidden;';
  m.innerHTML=`
    <div style="width:100%;max-width:440px;display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
      <button id="gameLbClose" type="button" aria-label="رجوع" style="background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);color:#fff;width:42px;height:42px;border-radius:14px;font-size:22px;font-weight:800;display:flex;align-items:center;justify-content:center;cursor:pointer;">&#8250;</button>
      <div style="font-size:17px;font-weight:800;color:#f5c542;">لوحة المتصدرين طوال الوقت</div>
      <div style="width:42px;"></div>
    </div>
    <div id="gameLbHero" style="display:flex;flex-direction:column;align-items:center;margin:8px 0 18px;"></div>
    <div id="gameLbCard" style="width:100%;max-width:440px;flex:1;min-height:0;overflow-y:auto;border-radius:28px;background:rgba(255,255,255,.08);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.14);padding:10px;box-sizing:border-box;"></div>`;
  document.body.appendChild(m);
  m.querySelector('#gameLbClose').onclick=()=>{ m.hidden=true; };
  return m;
}
document.getElementById('gameAllTime')?.addEventListener('click',async()=>{
  const inlineEl=document.getElementById('gameAllTimeList');
  if(inlineEl){ inlineEl.hidden=true; inlineEl.style.display='none'; }
  const modal=ensureGameLbModal();
  const hero=modal.querySelector('#gameLbHero');
  const card=modal.querySelector('#gameLbCard');
  modal.hidden=false;
  hero.innerHTML='';
  card.innerHTML='<div style="text-align:center;padding:36px 12px;color:rgba(255,255,255,.7);font-weight:700;">جاري تحميل المتصدرين…</div>';
  try{
    const {data}=await sb.from('mini_game_scores')
      .select('user_id,score,profiles(display_name,avatar_type)')
      .order('score',{ascending:false})
      .limit(200);
    // منع تكرار نفس اللاعب: أخذ أعلى نتيجة فقط لكل لاعب
    const bestByPlayer=new Map();
    for(const r of (data||[])){
      const name=r.profiles?.display_name||'لاعب';
      const key=r.user_id||name;
      const prev=bestByPlayer.get(key);
      if(!prev||r.score>prev.score){
        bestByPlayer.set(key,{user_id:r.user_id,name,avatar_type:r.profiles?.avatar_type,score:+r.score||0});
      }
    }
    const list=[...bestByPlayer.values()].sort((a,b)=>b.score-a.score);
    const myIdx=list.findIndex(r=>(user?.id&&r.user_id===user.id)||(profile?.display_name&&r.name===profile.display_name));
    const myRank=myIdx>=0?myIdx+1:null;
    const myBest=myIdx>=0?list[myIdx].score:game.score;
    const myEmo=avatarImgTag(profile?.avatar_type,'game-hero-img');
    hero.innerHTML=`
      <div style="position:relative;display:flex;align-items:center;justify-content:center;margin-bottom:10px;">
        <span style="font-size:32px;margin-left:-8px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.4));">🪽</span>
        <div style="position:relative;width:98px;height:98px;border-radius:50%;background:#0f2e22;border:4px solid #f5c542;box-shadow:0 8px 26px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;font-size:52px;">
          ${myEmo}
          ${myRank?`<span style="position:absolute;top:-10px;left:-14px;background:#f5c542;color:#111;border:3px solid #111;border-radius:14px;padding:2px 10px;font-size:15px;font-weight:900;transform:rotate(-12deg);box-shadow:0 3px 8px rgba(0,0,0,.35);direction:ltr;">${ordinalRank(myRank)}</span>`:''}
        </div>
        <span style="font-size:32px;margin-right:-8px;transform:scaleX(-1);display:inline-block;filter:drop-shadow(0 2px 4px rgba(0,0,0,.4));">🪽</span>
      </div>
      <div style="font-size:52px;font-weight:900;line-height:1;letter-spacing:-1px;color:#fff;text-shadow:0 4px 16px rgba(0,0,0,.4);">${myBest}</div>`;
    if(!list.length){
      card.innerHTML='<div style="text-align:center;padding:36px 12px;color:rgba(255,255,255,.7);font-weight:700;">لسا ما فيه أرقام مسجّلة!</div>';
      return;
    }
    card.innerHTML=list.map((r,i)=>{
      const rank=i+1;
      const isMe=(user?.id&&r.user_id===user.id)||(profile?.display_name&&r.name===profile.display_name);
      const emo=avatarImgTag(r.avatar_type,'game-row-img');
      return `<div style="display:flex;align-items:center;gap:12px;padding:12px 14px;margin-bottom:6px;border-radius:18px;${isMe?'background:rgba(245,197,66,.18);border:1px solid rgba(245,197,66,.4);':'background:rgba(255,255,255,.04);border:1px solid transparent;'}">
        <div style="width:26px;text-align:center;font-size:18px;font-weight:900;color:${rank===1?'#f5c542':'rgba(255,255,255,.78)'};">${rank}</div>
        <div style="position:relative;width:42px;height:42px;border-radius:50%;background:#0f2e22;border:2px solid ${rank===1?'#f5c542':'rgba(255,255,255,.25)'};display:flex;align-items:center;justify-content:center;font-size:23px;flex-shrink:0;">
          ${emo}
          ${rank===1?'<span style="position:absolute;top:-11px;right:-6px;font-size:17px;transform:rotate(14deg);">👑</span>':''}
        </div>
        <div style="flex:1;min-width:0;font-size:16px;font-weight:${isMe?'900':'700'};color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(r.name)}${isMe?' <span style="font-size:12px;color:#f5c542;">(أنت)</span>':''}</div>
        <div style="font-size:20px;font-weight:900;color:${rank===1||isMe?'#f5c542':'#fff'};direction:ltr;">${r.score}</div>
      </div>`;
    }).join('');
  }catch{
    card.innerHTML='<div style="text-align:center;padding:36px 12px;color:#ff9b9b;font-weight:700;">تعذّر جلب لوحة المتصدرين، جرّب مرة ثانية.</div>';
  }
});

// ---------- المتصلون حاليًا (Presence: هوية فقط، بلا توقعات أو صفحة) ----------
let onlineChannel=null, onlineUsers=[];
const onlineLabel=n=>n===1?'متصل واحد':n===2?'متصلان الآن':n<=10?`<span dir="ltr" class="tabular-nums">${n}</span> متصلين`:`<span dir="ltr" class="tabular-nums">${n}</span> متصل`;
function paintOnlineBadge(){ const el=document.getElementById('onlineBadge'); if(!el) return;
  el.hidden=!onlineUsers.length; el.innerHTML='<svg class="online-status-dot" viewBox="0 0 8 8" width="7" height="7" aria-hidden="true"><circle cx="4" cy="4" r="3.4" fill="#10b981"/></svg><span>'+onlineLabel(onlineUsers.length)+'</span>'; }
function renderOnlineList(){ const el=document.getElementById('onlineList'); if(!el) return;
  el.innerHTML=onlineUsers.map(u=>{ const logo=u.favorite_club?logoFor(u.favorite_club):null;
    return `<div class="online-row"><span class="online-dot"></span>${avatarImgTag(u.emoji,'online-ava')}${logo?`<img class="online-crest" src="${esc(logo)}" alt="" referrerpolicy="no-referrer">`:''}<b>${esc(u.name||'')}</b></div>`; }).join('')||'<p class="empty">لا أحد متصل حاليًا</p>'; }
function startPresence(){ if(demo||!user||!profile||onlineChannel) return;
  try{ onlineChannel=sb.channel('online-users',{config:{presence:{key:user.id}}});
    onlineChannel.on('presence',{event:'sync'},()=>{
      const state=onlineChannel.presenceState();
      const byId={};
      Object.values(state).flat().forEach(p=>{ if(p.user_id) byId[p.user_id]=p; });
      onlineUsers=Object.values(byId).sort((x,y)=>(x.name||'').localeCompare(y.name||'','ar'));
      paintOnlineBadge();
      if(!document.getElementById('onlineModal')?.hidden) renderOnlineList();
    }).subscribe(async status=>{ if(status==='SUBSCRIBED')
      await onlineChannel.track({user_id:user.id,name:profile.display_name,
        emoji:profile.avatar_type||'man',favorite_club:profile.favorite_team||null}); });
  }catch{} }
document.getElementById('onlineClose')?.addEventListener('click',()=>document.getElementById('onlineModal').hidden=true);
document.getElementById('onlineModal')?.addEventListener('click',e=>{ if(e.target.id==='onlineModal') e.target.hidden=true; });

// ---------- تحميل هيكلي ناعم ----------
function skeletonHTML(page){
  const bar=w=>`<span class="sk-bar" style="width:${w}"></span>`;
  if(page==='standings') return Array.from({length:8},()=>`<div class="sk-card sk-row"><span class="sk-circle"></span>${bar('42%')}${bar('14%')}${bar('14%')}</div>`).join('');
  if(page==='stars') return Array.from({length:6},()=>`<div class="sk-card sk-row"><span class="sk-circle"></span>${bar('48%')}${bar('18%')}</div>`).join('');
  return Array.from({length:4},()=>`<div class="sk-card"><div class="sk-row" style="justify-content:space-between"><span class="sk-circle big"></span>${bar('26%')}<span class="sk-circle big"></span></div><div class="sk-row" style="justify-content:center;margin-top:12px">${bar('55%')}</div></div>`).join('');
}
function showSkeleton(page){ const sec=document.getElementById('page-'+page); if(!sec) return;
  let el=sec.querySelector('.sk-wrap');
  if(!el){ el=document.createElement('div'); el.className='sk-wrap'; sec.prepend(el); }
  el.innerHTML=skeletonHTML(page); el.hidden=false; }
function hideSkeleton(){ document.querySelectorAll('.sk-wrap').forEach(el=>el.hidden=true); }
showSkeleton('matches');

// طي خيارات الحساب
['avatarTypes','favTeams'].forEach(id=>{ const el=document.getElementById(id); if(!el) return;
  el.hidden=true;
  const btn=document.createElement('button'); btn.type='button'; btn.className='change-btn';
  btn.textContent=id==='avatarTypes'?'تغيير الشخصية':'تغيير النادي المفضل';
  btn.onclick=()=>{ el.hidden=!el.hidden; };
  let row=document.getElementById('changeRow');
  if(!row){ row=document.createElement('div'); row.id='changeRow';
    document.getElementById('avatarPreview')?.after(row); }
  row.appendChild(btn);
  el.addEventListener('click',e=>{ if(e.target.closest('button')) setTimeout(()=>{ el.hidden=true; document.getElementById('saveAvatar')?.click(); showToast('تم الحفظ ✓'); },250); }); });

// سحب الجولات بفصل محور
(function(){ let sx=null,sy=null,locked=null;
  document.addEventListener('touchstart',e=>{ const t=e.touches[0];
    if(document.getElementById('page-matches')?.hidden||e.target.closest('button,input,select,a,.chips-scroll,.round-pills')){sx=null;return;}
    sx=t.clientX; sy=t.clientY; locked=null; },{passive:true});
  document.addEventListener('touchmove',e=>{ if(sx==null) return; const t=e.touches[0];
    const dx=t.clientX-sx, dy=t.clientY-sy;
    if(!locked&&Math.hypot(dx,dy)>10) locked=Math.abs(dx)>Math.abs(dy)*1.5?'x':'y';
    if(locked==='x'&&Math.abs(dx)>50){ const pills=[...document.querySelectorAll('.round-pill')];
      const cur=pills.findIndex(p=>p.classList.contains('on'));
      const next=pills[cur+(dx>0?1:-1)]; sx=null;
      if(next){ triggerHaptic('light'); next.click();
        next.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}); } }
  },{passive:true});
  document.addEventListener('touchend',()=>{sx=null;locked=null;},{passive:true}); })();

function showToast(msg){ const t=document.getElementById('gameToast'); if(!t) return;
  t.textContent=msg; t.hidden=false; setTimeout(()=>t.hidden=true,2000); }

// ---------- بطاقة «قمة اليوم» + ملخص الجولة ستوري ----------
// قمة اليوم: جارية أولًا، وإلا أقرب قمة بالجولة الحالية، وإلا أقرب قادمة.
// الستوري: أعداد مجمعة فقط من round_story (نجم الجولة + تجميع كل مباراة)،
// وتوقعات الأفراد لا تخرج من قاعدة البيانات أبدًا.
const TEAM_COLORS={'Al Hilal':'#2563eb','Al Nassr':'#facc15','Al Ittihad':'#f59e0b',
 'Al Ahli':'#16a34a','Al Qadsiah':'#dc2626','Al Taawoun':'#f7b500','Al Ettifaq':'#009444',
 'Neom':'#06b6d4','Neom SC':'#06b6d4','Al Shabab':'#cbd5e1','Al Khaleej':'#0a7a42',
 'Al Fayha':'#f26522','Al Fateh':'#0072bc','Al Riyadh':'#c8102e','Al Hazem':'#d22630',
 'Al Kholood':'#b91c1c','Abha':'#2563eb','Al Diriyah':'#c8a165','Al Faisaly':'#9f1239',
 'Al Orubah':'#0b6e2f','Al Akhdoud':'#1d4ed8','Al Jabalain':'#b45309','Al Wehda':'#c8102e',
 'Al Ula':'#c9a227','Al Wasl':'#f5c542','Al Ain':'#7c3aed','Al Sadd':'#e2e8f0',
 'Al Duhail':'#dc2626','Al-Gharafa':'#facc15','Shabab Al Ahli':'#dc2626',
 'Esteghlal FC':'#2563eb','Tractor':'#dc2626','Al Rayyan':'#dc2626','Al-Rayyan SC':'#dc2626',
 'Ajman':'#f97316','Al Nasr (UAE)':'#2563eb','Al Wahda FC':'#7f1d1d','Erbil':'#facc15',
 'Al Zawraa':'#e2e8f0','Kazma':'#f97316','Al Riffa':'#38bdf8','Qatar SC':'#facc15',
 'الهلال':'#2563eb','النصر':'#facc15','الاتحاد':'#f59e0b','الأهلي':'#16a34a','القادسية':'#dc2626'};
const teamColor=n=>TEAM_COLORS[n]||'#e8b93e';
function hexA(hex,a){ const n=parseInt(hex.slice(1),16);
  return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`; }
const BIG_FIVE=new Set(['Al Hilal','Al Nassr','Al Ittihad','Al Ahli','Al Shabab','الهلال','النصر','الاتحاد','الأهلي','الشباب']);
const TEAM_CITY={'Al Hilal':'الرياض','Al Nassr':'الرياض','Al Shabab':'الرياض','Al Ittihad':'جدة','Al Ahli':'جدة','الهلال':'الرياض','النصر':'الرياض','الشباب':'الرياض','الاتحاد':'جدة','الأهلي':'جدة'};
const isFinalMatch=m=>/نهائي|final/i.test(String(m.round_label||''));
const isHeroEligible=m=>isFinalMatch(m)||(BIG_FIVE.has(m.home_team)&&BIG_FIVE.has(m.away_team));
function heroMatch(){
  const now=Date.now(), horizon=now+7*86400e3;
  const cand=matches.filter(m=>visibleMatch(m)&&isHeroEligible(m)
    &&(m.status==='live'||(m.status==='scheduled'&&+new Date(m.kickoff)>now&&+new Date(m.kickoff)<=horizon)))
    .sort((x,y)=>(y.status==='live')-(x.status==='live')||+new Date(x.kickoff)-+new Date(y.kickoff));
  return cand[0]||null;
}
function heroTitle(m){
  if(m.status==='live') return isHalftime(m)?'⏸ استراحة بين الشوطين • قمة الجولة':'🔴 مباشر • قمة الجولة';
  if(isFinalMatch(m)) return '🏆 نهائي البطولة';
  const today=dayKey(m.kickoff)===dayKey(new Date().toISOString());
  const derby=TEAM_CITY[m.home_team]&&TEAM_CITY[m.home_team]===TEAM_CITY[m.away_team];
  return derby?`🔥 ديربي ${today?'اليوم':'الجولة'}`:`🔥 كلاسيكو ${today?'اليوم':'الجولة'}`;
}
function heroCountdownText(m){
  if(m.status==='live') return {txt:liveLabel(m),urgent:true};
  const st=predState(m);
  const target=st==='notyet'?opensAt(m):closesAt(m);
  let sec=Math.max(0,Math.floor((target-Date.now())/1000));
  const d=Math.floor(sec/86400); sec%=86400;
  const pad=n=>String(n).padStart(2,'0');
  const clock=`${pad(Math.floor(sec/3600))}:${pad(Math.floor(sec%3600/60))}:${pad(sec%60)}`;
  const label=st==='notyet'?'يُفتح خلال':'يُقفل خلال';
  const days=d===1?'يوم واحد':d===2?'يومان':d+' أيام';
  return {txt:d?`${label} ${days} • <span dir="ltr">${clock}</span>`
    :`${label} <span dir="ltr">${clock}</span>`,
    urgent:st==='open'&&target-Date.now()<=30*60e3};
}
function heroHTML(m){
  const hc=teamColor(m.home_team), ac=teamColor(m.away_team);
  const cd=heroCountdownText(m);
  return `<div class="hero" style="--hero-home:${hexA(hc,.22)};--hero-away:${hexA(ac,.18)};--hero-home-line:${hexA(hc,.55)};--hero-away-line:${hexA(ac,.55)}">
    <div class="hero-head"><span class="hero-title">${heroTitle(m)} • ${esc(COMP_FULL[m.competition]||m.competition)}</span>
    <span class="hero-countdown ${cd.urgent?'urgent':''}" id="heroCountdown" data-hero-id="${esc(m.id)}">${cd.txt}</span></div>
    ${matchCard(m,true)}</div>`;
}
// عدّاد معزول: يحدّث نص الكبسولة فقط كل ثانية، بلا إعادة رسم الصفحة
setInterval(()=>{
  const el=document.getElementById('heroCountdown'); if(!el) return;
  const m=matches.find(x=>x.id===el.dataset.heroId); if(!m) return;
  const cd=heroCountdownText(m);
  if(el.innerHTML!==cd.txt) el.innerHTML=cd.txt;
  el.classList.toggle('urgent',cd.urgent);
},1000);

// ---------- ملخص الجولة ستوري ----------
function storyGroup(){
  // أحدث جولة انتهت كل مبارياتها (لا مجدولة/جارية بنفس البطولة والجولة)
  for(const g of finishedRoundGroups()){
    const pending=matches.some(m=>visibleMatch(m)&&m.competition===g.comp
      &&roundName(m.round_label)===g.round&&m.status!=='finished');
    if(!pending) return g;
  }
  return null;
}
const storySeenKey=g=>'roundStorySeen:'+g.key;
function storyIconHTML(){
  const g=storyGroup(); if(!g) return '';
  let seen=false; try{ seen=localStorage.getItem(storySeenKey(g))==='1'; }catch{}
  const num=(g.round.match(/\d+/)||[])[0];
  const label=num?`ملخص الجولة ${num}`:'ملخص '+g.round;
  return `<div class="story-row"><button type="button" class="story-icon ${seen?'seen':''}"
    id="storyOpen" aria-label="افتح ${esc(label)}">
    <span class="story-ring"><span class="story-emoji">🏆</span>${seen?'':'<span class="story-dot"></span>'}</span>
    <span class="story-label">${esc(label)}</span></button></div>`;
}
function bindTopWidgets(){
  const b=document.getElementById('storyOpen');
  if(b) b.onclick=()=>{ triggerHaptic('light'); openStory(); };
}
let storyState=null;
async function storyData(g){
  let agg=null, board=[];
  if(demo) agg=summaryDemoData(g);
  else{
    // round_story: مجمع فقط ولكل الأعضاء؛ round_summary احتياطي المشرف
    let r=await sb.rpc('round_story',{p_match_ids:g.ms.map(m=>m.id)});
    if(r.error) r=await sb.rpc('round_summary',{p_match_ids:g.ms.map(m=>m.id)});
    if(!r.error) agg=r.data;
    const lb=await sb.rpc('leaderboard',{p_month:null});
    if(!lb.error) board=lb.data||[];
  }
  // أدائي: من توقعاتي أنا فقط
  let myPts=0,myExact=0,myCount=0;
  for(const m of g.ms){ const p=myPreds[m.id]; if(!p) continue;
    const v=points(p,m); if(v==null) continue;
    myPts+=v; myCount++;
    if(p.home_goals===m.home_score&&p.away_goals===m.away_score) myExact++; }
  const myIdx=board.findIndex(r=>profile&&r.display_name===profile.display_name);
  const me=myIdx>=0?board[myIdx]:null;
  // أصعب مباراة: أقل نسبة إصابة من التجميع فقط
  const stats=Object.fromEntries((agg?.matches||[]).map(x=>[x.match_id,x]));
  const withPreds=g.ms.map(m=>({...m,agg:stats[m.id]}))
    .filter(m=>+m.agg?.total_predictions>0)
    .map(m=>({...m,pct:Math.round(100*+m.agg.correct_predictions/+m.agg.total_predictions)}));
  const hardest=[...withPreds].sort((x,y)=>x.pct-y.pct
    ||+y.agg.total_predictions-+x.agg.total_predictions)[0]||null;
  return {agg,board,top3:board.slice(0,3),myPts,myExact,myCount,
    myRank:myIdx>=0?myIdx+1:null,rankChange:me?.rank_change??null,hardest};
}
function storySlidesHTML(g,d){
  const stars=d.agg?.stars||[];
  const star=stars[0];
  const compLabel=(COMP_FULL[g.comp]||g.comp)+' · '+g.round;
  const s1=star?`<div class="story-slide">
      <div class="story-kicker">🏆 نجم الجولة</div>
      <div class="story-star-badge">⭐</div>
      ${avatarHTML(star.avatar_type,star.favorite_team,'story-avatar')}
      <div class="story-big">${esc(star.display_name)}</div>
      <div class="story-sub">${star.points} نقطة في ${esc(compLabel)}${stars.length>1?` · متعادل مع ${stars.length-1} آخرين`:''}</div></div>`
    :`<div class="story-slide"><div class="story-kicker">🏆 نجم الجولة</div>
      <div class="story-sub">بيانات نجم الجولة غير متاحة حاليًا</div></div>`;
  const h=d.hardest;
  const s2=h?`<div class="story-slide">
      <div class="story-kicker">🤯 أصعب مباراة بالجولة</div>
      <div class="story-big">${esc(teamName(h.home_team))} ${h.home_score} - ${h.away_score} ${esc(teamName(h.away_team))}</div>
      <div class="story-sub">أصابها ${h.agg.correct_predictions} من ${h.agg.total_predictions} (${h.pct}٪) فقط</div></div>`
    :`<div class="story-slide"><div class="story-kicker">🤯 أصعب مباراة بالجولة</div>
      <div class="story-sub">ما فيه توقعات محسوبة بهذه الجولة</div></div>`;
  const rc=d.rankChange;
  const rankTxt=d.myRank?`مركزك بالنجوم: ${d.myRank}${rc>0?` · صعدت +${rc} ▲`:rc<0?` · نزلت ${rc} ▼`:' · ثابت'}`
    :'مركزك بالنجوم يظهر بعد احتساب النقاط';
  const s3=`<div class="story-slide">
      <div class="story-kicker">📈 أداؤك في الجولة</div>
      <div class="story-big">${d.myPts} نقطة</div>
      <div class="story-sub">🎯 ${d.myExact} نتيجة دقيقة من ${d.myCount} توقعات</div>
      <div class="story-sub">${esc(rankTxt)}</div></div>`;
  const medals=['🥇','🥈','🥉'];
  const s4=`<div class="story-slide">
      <div class="story-kicker">📲 ملخص الجولة للواتساب</div>
      ${star?`<div class="story-sub">🏆 نجم الجولة: ${esc(star.display_name)} (${star.points} نقطة)</div>`:''}
      <div class="story-top3">${d.top3.map((r,i)=>
        `<div>${medals[i]} ${esc(r.display_name)} — ${r.points} نقطة</div>`).join('')
        ||'<div>لسا ما فيه ترتيب نجوم</div>'}</div>
      <button type="button" class="story-copy" id="storyCopy">نسخ ملخص الواتساب</button>
      <div class="story-copied" id="storyCopied" hidden>✓ تم النسخ</div></div>`;
  return [s1,s2,s3,s4];
}
function storyWhatsText(g,d){
  const star=d.agg?.stars?.[0];
  const medals=['🥇','🥈','🥉'];
  const lines=[`🏆 ملخص ${(COMP_FULL[g.comp]||g.comp)} · ${g.round}`];
  if(star) lines.push(`⭐ نجم الجولة: ${star.display_name} (${star.points} نقطة)`);
  if(d.hardest) lines.push(`🤯 أصعب مباراة: ${teamName(d.hardest.home_team)} ${d.hardest.home_score} - ${d.hardest.away_score} ${teamName(d.hardest.away_team)} — أصابها ${d.hardest.pct}٪ فقط`);
  if(d.top3.length){ lines.push('🌟 أول 3 بالنجوم:');
    d.top3.forEach((r,i)=>lines.push(`${medals[i]} ${r.display_name} — ${r.points} نقطة`)); }
  lines.push('https://predictions-site-six.vercel.app/');
  return lines.join('\n');
}
async function openStory(){
  const g=storyGroup(); if(!g) return;
  closeStory();
  const modal=document.createElement('div');
  modal.id='storyModal'; modal.className='story-modal';
  modal.innerHTML=`<div class="story-bars">${'<span class="story-bar"><i></i></span>'.repeat(4)}</div>
    <button type="button" class="story-close" aria-label="إغلاق">✕</button>
    <div class="story-body"><div class="story-slide"><div class="story-sub">جاري تجهيز ملخص الجولة…</div></div></div>`;
  document.body.appendChild(modal);
  document.body.classList.add('story-open');
  storyState={g,idx:0,elapsed:0,paused:false,raf:0,last:performance.now(),slides:null,data:null};
  modal.querySelector('.story-close').onclick=e=>{ e.stopPropagation(); closeStory(); };
  let downAt=0,downX=0,downY=0,moved=false;
  modal.addEventListener('pointerdown',e=>{
    if(e.target.closest('.story-copy,.story-close')) return;
    downAt=Date.now(); downX=e.clientX; downY=e.clientY; moved=false;
    if(storyState) storyState.paused=true;
  });
  modal.addEventListener('pointermove',e=>{
    if(!downAt) return;
    if(Math.abs(e.clientX-downX)>12||Math.abs(e.clientY-downY)>12) moved=true;
    if(e.clientY-downY>90){ downAt=0; closeStory(); } // سحب لأسفل = إغلاق
  });
  modal.addEventListener('pointerup',e=>{
    if(!storyState) return;
    storyState.paused=false;
    const held=Date.now()-downAt; downAt=0;
    if(moved||held>350) return; // مطوّل = إيقاف مؤقت فقط
    if(e.target.closest('.story-copy,.story-close')) return;
    // RTL: يسار الشاشة = التالية، يمينها = السابقة
    storyGo(e.clientX<innerWidth/2?1:-1);
  });
  modal.addEventListener('pointercancel',()=>{ if(storyState) storyState.paused=false; downAt=0; });
  const d=await storyData(g);
  if(!storyState||storyState.g!==g) return;
  storyState.data=d; storyState.slides=storySlidesHTML(g,d);
  storyShow(0);
  const tick=now=>{
    if(!storyState) return;
    const dt=now-storyState.last; storyState.last=now;
    if(!storyState.paused&&storyState.slides){
      storyState.elapsed+=dt;
      if(storyState.elapsed>=6000){ storyGo(1); }
      else storyPaintBars();
    }
    storyState.raf=requestAnimationFrame(tick);
  };
  storyState.raf=requestAnimationFrame(tick);
}
function storyPaintBars(){
  if(!storyState) return;
  document.querySelectorAll('#storyModal .story-bar i').forEach((bar,i)=>{
    bar.style.transform=`scaleX(${i<storyState.idx?1:i===storyState.idx?Math.min(1,storyState.elapsed/6000):0})`;
  });
}
function storyShow(i){
  if(!storyState?.slides) return;
  storyState.idx=i; storyState.elapsed=0;
  const body=document.querySelector('#storyModal .story-body');
  if(body) body.innerHTML=storyState.slides[i];
  storyPaintBars();
  const copy=document.getElementById('storyCopy');
  if(copy) copy.onclick=async e=>{
    e.stopPropagation();
    try{ await navigator.clipboard.writeText(storyWhatsText(storyState.g,storyState.data)); }
    catch{ const ta=document.createElement('textarea');
      ta.value=storyWhatsText(storyState.g,storyState.data);
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove(); }
    const ok=document.getElementById('storyCopied'); if(ok) ok.hidden=false;
    triggerHaptic('success');
  };
  if(i===storyState.slides.length-1){
    try{ localStorage.setItem(storySeenKey(storyState.g),'1'); }catch{}
  }
}
function storyGo(dir){
  if(!storyState?.slides) return;
  const next=storyState.idx+dir;
  if(next>=storyState.slides.length){ closeStory(); return; }
  storyShow(Math.max(0,next));
}
function closeStory(){
  if(storyState?.raf) cancelAnimationFrame(storyState.raf);
  storyState=null;
  document.getElementById('storyModal')?.remove();
  document.body.classList.remove('story-open');
  const icon=document.getElementById('storyOpen');
  if(icon){ const g=storyGroup();
    let seen=false; try{ seen=g&&localStorage.getItem(storySeenKey(g))==='1'; }catch{}
    if(seen){ icon.classList.add('seen'); icon.querySelector('.story-dot')?.remove(); } }
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&storyState) closeStory();
});


// ---------- v57: عرش الصدارة + رادار جاهزية القروب ----------
function checkCrown(rows){
  if(!rows||!rows.length||!(rows[0].points>0)) return;
  const period=starMode==='month'?('month:'+$('#starMonth').value):'season';
  const key='crownLeader:'+period, leader=rows[0].display_name;
  let prev=null; try{ prev=localStorage.getItem(key); }catch{}
  try{ localStorage.setItem(key,leader); }catch{}
  if(!prev||prev===leader) return;
  document.getElementById('crownBanner')?.remove();
  const el=document.createElement('div');
  el.id='crownBanner'; el.className='crown-banner'; el.setAttribute('role','status');
  el.innerHTML=`<span>👑 التاج انتقل إلى ${esc(leader)}!</span><button type="button" aria-label="إغلاق">✕</button>`;
  document.body.appendChild(el);
  const close=()=>el.remove();
  el.querySelector('button').onclick=close;
  setTimeout(close,5000);
}
function radarMatch(){
  const now=Date.now();
  return matches.filter(m=>visibleMatch(m)&&m.status==='scheduled'&&predState(m)==='open'
    &&closesAt(m)-now>0&&closesAt(m)-now<=60*60e3)
    .sort((x,y)=>closesAt(x)-closesAt(y))[0]||null;
}
function radarHTML(){
  const m=radarMatch(); if(!m) return '';
  const mins=Math.max(1,Math.ceil((closesAt(m)-Date.now())/60e3));
  const done=predCounts[m.id]||0, total=predTotal||0;
  const pct=total?Math.min(100,Math.round(done/total*100)):0;
  const mine=hasSavedPred(m);
  const urgent=mins<15&&!mine;
  return `<div class="radar ${urgent?'urgent':''}" id="groupRadar" data-radar-id="${esc(m.id)}">
    <div class="radar-line"><span class="radar-main">⏳ باقي <span dir="ltr" class="tabular-nums">${mins}</span> دقيقة على القفل${total?` • <span class="radar-count">سجّل <span dir="ltr" class="tabular-nums">${done}</span> من <span dir="ltr" class="tabular-nums">${total}</span> أعضاء</span>`:''}</span>
    ${mine?'<span class="radar-mine">✓ توقعتك محفوظة</span>':''}</div>
    <div class="radar-bar"><span style="width:${pct}%"></span></div></div>`;
}
// عدّاد الرادار الحي: يحدّث الشريط فقط كل 20 ثانية، ويختفي عند القفل
setInterval(()=>{
  const el=document.getElementById('groupRadar'); if(!el) return;
  const html=radarHTML();
  if(!html){ el.remove(); return; }
  const tmp=document.createElement('div'); tmp.innerHTML=html;
  if(el.outerHTML!==tmp.firstElementChild.outerHTML) el.replaceWith(tmp.firstElementChild);
},20000);

// ---------- أحداث وأهداف المباراة (Match Timeline) ----------
// تُجلب عند الضغط فقط من المصدر نفسه (لا تخزين ولا SQL): ESPN للمباريات
// ذات معرف espn: (دوري/نخبة/آسيا 2: مسجل ودقيقة وجزاء/عكسي، بلا صانع
// ولا فيديو)، و365scores للسوبر/الملك/الخليج واحتياطيًا وإثراء الصانع
// (extraPlayers). لا هدف يُخترع: ما لم يرجع من المصدر لا يُعرض.
// قاموس أسماء عربية صحيحة لأبرز اللاعبين (المفتاح بعد التطبيع وبلا تشكيل)
const PLAYER_AR={
  'mohamed kanno':'محمد كنو',
  'gabriel martinelli':'غابرييل مارتينيلي',
  'ollie watkins':'أولي واتكينز',
  'theo hernandez':'ثيو هيرنانديز',
  'cristiano ronaldo':'كريستيانو رونالدو',
  'sadio mane':'ساديو ماني',
  'joao felix':'جواو فيليكس',
  'kingsley coman':'كينغسلي كومان',
  'marcelo brozovic':'مارسيلو بروزوفيتش',
  'otavio':'أوتافيو',
  'inigo martinez':'إينيغو مارتينيز',
  'bento':'بينتو',
  'mohamed simakan':'محمد سيماكان',
  'angelo gabriel':'أنجيلو غابرييل',
  'wesley':'ويسلي',
  'abdullah al-khaibari':'عبدالله الخيبري',
  'sultan al-ghannam':'سلطان الغنام',
  'nawaf boushal':'نواف بوشل',
  'ayman yahya':'أيمن يحيى',
  'yassine bounou':'ياسين بونو',
  'kalidou koulibaly':'كاليدو كوليبالي',
  'ruben neves':'روبن نيفيز',
  'sergej milinkovic-savic':'سيرغي ميلينكوفيتش سافيتش',
  'malcom':'مالكوم',
  'aleksandar mitrovic':'ألكسندر ميتروفيتش',
  'salem al-dawsari':'سالم الدوسري',
  'darwin nunez':'داروين نونيز',
  'ali al-bulaihi':'علي البليهي',
  'yasser al-shahrani':'ياسر الشهراني',
  'abdullah al-hamdan':'عبدالله الحمدان',
  'marcos leonardo':'ماركوس ليوناردو',
  'nasser al-dawsari':'ناصر الدوسري',
  'hassan al-tambakti':'حسان تمبكتي',
  'kaio cesar':'كايو سيزار',
  'karim benzema':'كريم بنزيما',
  'n\'golo kante':'نغولو كانتي',
  'fabinho':'فابينيو',
  'moussa diaby':'موسى ديابي',
  'steven bergwijn':'ستيفن بيرغوين',
  'houssem aouar':'حسام عوار',
  'danilo pereira':'دانيلو بيريرا',
  'predrag rajkovic':'بريدراغ رايكوفيتش',
  'muhannad al-shanqeeti':'مهند الشنقيطي',
  'saleh al-shehri':'صالح الشهري',
  'abdulrahman al-aboud':'عبدالرحمن العبود',
  'mario mitaj':'ماريو ميتاي',
  'jan-carlo simic':'يان كارلو سيميتش',
  'riyad mahrez':'رياض محرز',
  'ivan toney':'إيفان توني',
  'franck kessie':'فرانك كيسي',
  'edouard mendy':'إدوارد ميندي',
  'merih demiral':'ميريح ديميرال',
  'roger ibanez':'روجر إيبانيز',
  'galeno':'غالينو',
  'enzo millot':'إنزو ميو',
  'firas al-brikan':'فراس البريكان',
  'ziyad al-johani':'زياد الجهني',
  'valentin atangana':'فالنتين أتانغانا',
  'matteo dams':'ماتيو دامس',
  'ali majrashi':'علي مجرشي',
  'mohammed al-bakr':'محمد البكر',
  'mateo retegui':'ماتيو ريتيغي',
  'julian weigl':'يوليان فايغل',
  'nacho fernandez':'ناتشو فيرنانديز',
  'christopher bonsu baah':'كريستوفر بونسو باه',
  'cameron puertas':'كاميرون بويرتاس',
  'julian quinones':'خوليان كينيونيس',
  'mohammed abu al-shamat':'محمد أبو الشامات',
  'koen casteels':'كوين كاستيلس',
  'jehad thikri':'جهاد ذكري',
  'yannick carrasco':'يانيك كاراسكو',
  'abderrazak hamdallah':'عبدالرزاق حمدالله',
  'daniel podence':'دانييل بودينس',
  'josh brownhill':'جوش براونهيل',
  'wesley hoedt':'ويسلي هودت',
  'yacine adli':'ياسين عدلي',
  'georginio wijnaldum':'جورجينيو فينالدوم',
  'moussa dembele':'موسى ديمبيلي',
  'seko fofana':'سيكو فوفانا',
  'jack hendry':'جاك هندري',
  'joao costa':'جواو كوستا',
  'alvaro medran':'ألفارو ميدران',
  'musa barrow':'موسى بارو',
  'roger martinez':'روجر مارتينيز',
  'andrei girotto':'أندري جيروتو',
  'flavio':'فلافيو',
  'waleed al-ahmad':'وليد الأحمد',
  'alexandre lacazette':'ألكسندر لاكازيت',
  'pierre-emerick aubameyang':'بيير إيميريك أوباميانغ',
  'yassine benzia':'ياسين بنزية',
  'joshua king':'جوشوا كينغ',
  'sufiane rahimi':'سفيان رحيمي',
  'kodjo laba':'كودجو لابا',
  'fabio lima':'فابيو ليما',
  'caio canedo':'كايو كانيدو',
  'omar khribin':'عمر خريبين',
  'akram afif':'أكرم عفيف',
  'almoez ali':'المعز علي',
  'roberto firmino':'روبرتو فيرمينو',
  'rafinha':'رافينيا',
  'julian draxler':'يوليان دراكسلر',
  'marco verratti':'ماركو فيراتي',
  'joselu':'خوسيلو',
  'abdelhamid sabiri':'عبدالحميد صابيري',
  'salem al-hajri':'سالم الهاجري',
  'baghdad bounedjah':'بغداد بونجاح',
  'hakim ziyech':'حكيم زياش',
  'adam ounas':'آدم وناس',
  'michael olunga':'مايكل أولونغا',
  'talisca':'تاليسكا',
  'bernard mensah':'برنارد منساه',
  'georges-kevin nkoudou':'جورج كيفن نكودو',
  'deniz hummet':'دينيز هوميت',
  'fashion sakala':'فاشون ساكالا',
  'karl toko ekambi':'كارل توكو إيكامبي',
  'hassan maatouk':'حسن معتوق',
  'bukayo saka':'بوكايو ساكا',
  'erling haaland':'إيرلينغ هالاند',
  'mohamed salah':'محمد صلاح',
  'kylian mbappe':'كيليان مبابي',
  'lamine yamal':'لامين يامال',
  'vinicius junior':'فينيسيوس جونيور',
  'jude bellingham':'جود بيلينغهام',
  'harry kane':'هاري كين',
  'son heung-min':'سون هيونغ مين',
  'takefusa kubo':'تاكيفوسا كوبو',
  'mehdi taremi':'مهدي طارمي',
  'sardar azmoun':'سردار آزمون',
  'eldor shomurodov':'إلدور شومورودوف',
  'serginho':'سيرجينيو'
};
const playerKey=n=>stripDiacritics(n).toLowerCase().replace(/[-_'’]/g,' ').replace(/\s+/g,' ').trim();
const PLAYER_AR_N={}; for(const k in PLAYER_AR) PLAYER_AR_N[playerKey(k)]=PLAYER_AR[k];
const playerArName=n=>PLAYER_AR_N[playerKey(n)]||null;
const playerDisplay=n=>playerArName(n)||arabize(n);
const X_ACCOUNTS={league:'thmanyahsports',king:'thmanyahsports',super:'thmanyahsports',
  acl_elite:'beINSPORTS',acl2:'beINSPORTS'}; // gulf وغيرها: بحث عام
const ESPN_SLUGS={league:'ksa.1',acl_elite:'afc.champions',acl2:'afc.cup'};
const goalsCache={};
const goalNorm=n=>String(n||'').toLowerCase().replace(/\([^)]*\)/g,' ')
  .replace(/[-_'’]/g,' ').replace(/\./g,'').split(' ')
  .filter(t=>t&&!['al','fc','sc','club','the','jeddah','riyadh'].includes(t))
  .map(t=>({qadisiyah:'qadsiah',khulood:'kholood',orobah:'orubah',wahda:'wehda',ittifaq:'ettifaq',taawon:'taawoun'}[t]||t)).join(' ');
const goalTeamEq=(a,b)=>goalNorm(a)===goalNorm(b)&&goalNorm(a)!=='';
const goalMinuteClean=s=>String(s||'').replace(/'(?=\+)/g,'').replace(/'$/,'').trim();
function goalMinuteNum(s){ const m=String(s||'').match(/(\d+)(?:\+(\d+))?/);
  return m?+m[1]+(+m[2]||0)/100:0; }
function finishGoals(m,goals){
  goals.sort((a,b)=>goalMinuteNum(a.minute)-goalMinuteNum(b.minute));
  let h=0,a=0;
  goals.forEach((g,i)=>{ g.index=i; g.team_side=g.side;
    if(g.side==='home')h++; else a++; g.score=`${h}-${a}`; });
  return goals;
}
async function espnEventId(m,slug){
  const parts=String(m.id).split(':'); // espn:<slug>:<eventId>
  if(parts[0]==='espn'&&parts[2]) return parts[2];
  // صف يدوي (seed:...) لا يحمل معرف ESPN: نطابق حدثه بلوحة يوم المباراة
  // بالفريقين والوقت، حتى تأتي أهدافه من المصدر نفسه الذي يحدّث نتيجته.
  for(const off of [0,-86400e3,86400e3]){
    const day=new Date(+new Date(m.kickoff)+off).toISOString().slice(0,10).replaceAll('-','');
    const r=await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${slug}/scoreboard?dates=${day}&limit=100`);
    if(!r.ok) continue;
    for(const ev of (await r.json()).events||[]){
      if(Math.abs(+new Date(ev.date)-+new Date(m.kickoff))>3*3600e3) continue;
      const cs=ev.competitions?.[0]?.competitors||[];
      const hn=cs.find(x=>x.homeAway==='home')?.team?.displayName;
      const an=cs.find(x=>x.homeAway==='away')?.team?.displayName;
      if((goalTeamEq(hn,m.home_team)&&goalTeamEq(an,m.away_team))
        ||(goalTeamEq(hn,m.away_team)&&goalTeamEq(an,m.home_team))) return ev.id;
    }
  }
  return null;
}
async function fetchEspnGoals(m){
  const slug=String(m.id).split(':')[1]&&String(m.id).startsWith('espn:')
    ?String(m.id).split(':')[1]:ESPN_SLUGS[m.competition];
  if(!slug) return null;
  const eventId=await espnEventId(m,slug); if(!eventId) return null;
  const r=await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${slug}/summary?event=${encodeURIComponent(eventId)}`);
  if(!r.ok) return null;
  const d=await r.json();
  // الجهة بمعرف فريق المصدر مقابل صاحب الأرض/الضيف برأس الحدث، لا بالاسم:
  // الاسم قد يختلف صياغته فينعكس الهدف، المعرف لا ينعكس. والانعكاس بين
  // ترتيب المصدر وصف الموقع يُحسم بمطابقة اسم صاحب الأرض مرة واحدة هنا.
  const comps=d.header?.competitions?.[0]?.competitors||[];
  const srcHome=comps.find(x=>x.homeAway==='home'), srcAway=comps.find(x=>x.homeAway==='away');
  const swapped=!!(srcHome&&goalTeamEq(srcHome.team?.displayName,m.away_team)
    &&goalTeamEq(srcAway?.team?.displayName,m.home_team));
  const homeId=String((swapped?srcAway:srcHome)?.id||'');
  const awayId=String((swapped?srcHome:srcAway)?.id||'');
  const goals=(d.keyEvents||[]).filter(e=>e.scoringPlay&&!e.shootout).map(e=>{
    const tid=String(e.team?.id||'');
    let side=tid&&tid===homeId?'home':tid&&tid===awayId?'away':null;
    if(!side){ const team=e.team?.displayName||'';
      side=goalTeamEq(team,m.home_team)?'home':goalTeamEq(team,m.away_team)?'away':null; }
    if(!side) return null;
    const t=(e.type?.text||'')+' '+(e.type?.type||'');
    return {minute:goalMinuteClean(e.clock?.displayValue)||'؟',side,
      scorer:e.participants?.[0]?.athlete?.displayName||'',
      assist:e.participants?.[1]?.athlete?.displayName||'',
      penalty:/penalty/i.test(t),own:/own/i.test(t),video:''};
  }).filter(Boolean);
  return finishGoals(m,goals);
}
async function fetch365Goals(m){
  const day=new Date(+new Date(m.kickoff)+3*3600e3);
  const ds=String(day.getUTCDate()).padStart(2,'0')+'/'+String(day.getUTCMonth()+1).padStart(2,'0')+'/'+day.getUTCFullYear();
  const r=await fetch('https://webws.365scores.com/web/games/allscores/?appTypeId=5&langId=1&timezoneName=Asia/Riyadh&startDate='+ds+'&endDate='+ds);
  if(!r.ok) return null;
  const games=(await r.json()).games||[];
  let best=null;
  for(const g of games){
    if(Math.abs(+new Date(g.startTime)-+new Date(m.kickoff))>3*3600e3) continue;
    const hn=g.homeCompetitor?.longName||g.homeCompetitor?.name, an=g.awayCompetitor?.longName||g.awayCompetitor?.name;
    const same=goalTeamEq(m.home_team,hn)&&goalTeamEq(m.away_team,an);
    const swapped=!same&&goalTeamEq(m.home_team,an)&&goalTeamEq(m.away_team,hn);
    if(same||swapped){ const diff=Math.abs(+new Date(g.startTime)-+new Date(m.kickoff));
      if(!best||diff<best.diff) best={g,swapped,diff}; }
  }
  if(!best) return null;
  const r2=await fetch('https://webws.365scores.com/web/game/?appTypeId=5&langId=1&timezoneName=Asia/Riyadh&gameId='+best.g.id);
  if(!r2.ok) return null;
  const game=(await r2.json()).game||{};
  const mem=Object.fromEntries((game.members||[]).map(x=>[x.id,x.name]));
  const homeId=game.homeCompetitor?.id;
  const goals=(game.events||[]).filter(e=>e.eventType?.id===1).map(e=>{
    let side=e.competitorId===homeId?'home':'away';
    if(best.swapped) side=side==='home'?'away':'home';
    const sub=(e.eventType?.subTypeName||'')+' '+(e.eventType?.name||'');
    return {minute:goalMinuteClean(e.gameTimeDisplay||e.gameTime)||'؟',
      side,scorer:mem[e.playerId]||'',
      assist:(e.extraPlayers||[]).map(id=>mem[id]).filter(Boolean)[0]||'',
      penalty:/penalty/i.test(sub),own:/own/i.test(sub),video:''};
  });
  return finishGoals(m,goals);
}
const scorerTokens=n=>new Set(stripDiacritics(n||'').toLowerCase()
  .replace(/[^a-z ]/g,' ').split(' ').filter(t=>t.length>2));
function scorerDiffers(a,b){
  if(!a||!b) return false;
  const ta=scorerTokens(a), tb=scorerTokens(b);
  return ![...ta].some(t=>tb.has(t));
}
async function loadGoals(m){
  if(m.status!=='live'&&goalsCache[m.id]) return goalsCache[m.id];
  let espn=null,g365=null;
  try{ espn=await fetchEspnGoals(m); }catch{}
  try{ g365=await fetch365Goals(m); }catch{}
  let goals=espn&&espn.length?espn:(g365||espn||[]);
  const other=goals===espn?g365:espn;
  if(other&&other.length) for(const g of goals){
    // المقارنة بالمصدر الثاني بنفس الترتيب الزمني (goal_index) والدقيقة:
    // اختلاف الجهة أو المسجّل أو وسم عكسي بأي مصدر = هدف ملتبس لا يُنسب
    // بثقة لاسم، ويُوسم «هدف عكسي / خطأ» ويُبحث عنه بلا اسم مسجّل.
    const hit=other.find(x=>x.index===g.index)
      ||other.find(x=>goalMinuteNum(x.minute)===goalMinuteNum(g.minute));
    if(!hit) continue;
    if(!g.assist&&hit.assist&&hit.side===g.side) g.assist=hit.assist;
    if(hit.side!==g.side||hit.own!==g.own||scorerDiffers(g.scorer,hit.scorer))
      g.ambiguous=true;
  }
  for(const g of goals) if(g.own||g.ambiguous) g.ownError=true;
  if(m.status!=='live') goalsCache[m.id]=goals;
  return goals;
}
// هوية الهدف: match_id (عمود) + goal_index + team_side — لا الاسم، فلا
// ينكسر الرابط إن اختلف اسم المسجّل بين المصادر ولا ينعكس لجهة أخرى.
const goalKey=g=>`idx:${g.index}:${g.team_side||g.side}`;
const legacyGoalKey=g=>`${g.side}:${goalMinuteClean(g.minute)}:${g.scorer?playerKey(g.scorer):g.score}`;
const X_STATUS_RE=/^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+/;
const cleanGoalVideoUrl=v=>String(v||'').trim().replace(/\s+/g,'')
  .replace(/^https:\/\/(www\.|mobile\.)?(twitter\.com|x\.com)\//i,'https://x.com/');
async function loadGoalVideos(m){
  if(!sb) return {};
  try{ const {data,error}=await sb.from('goal_videos').select('goal_key,video_url').eq('match_id',m.id);
    if(error||!data) return {};
    return Object.fromEntries(data.map(r=>[r.goal_key,r.video_url])); }catch{ return {}; }
}
function goalWatchLinks(m,g){
  // الرابط المباشر المحفوظ من المشرف أولوية مطلقة دائمًا.
  // هدف عكسي/خطأ أو ملتبس المسجّل بآسيا: بحث بقناتي البث بلا اسم مسجّل
  // حتى لا يُبحث باسم خاطئ: (from:beINSPORTS OR from:AlkassTVSports) ...
  // الهدف العادي كما هو: الفريقان + هدف + الاسم المعروف، بلا from/تاريخ/تبويب.
  let terms;
  if(g.ownError&&['acl_elite','acl2'].includes(m.competition))
    terms=`(from:beINSPORTS OR from:AlkassTVSports) ${teamName(m.home_team)} ${teamName(m.away_team)} هدف filter:videos`;
  else{
    const scorerAr=!g.ownError&&g.scorer?playerDisplay(g.scorer).normalize('NFC')
      .replace(/[\u064B-\u0652A-Za-zÀ-ÿ]/g,'').replace(/\s+/g,' ').trim():'';
    terms=`${teamName(m.home_team)} ${teamName(m.away_team)} هدف${scorerAr?' '+scorerAr:''} filter:videos`;
  }
  const search=`https://x.com/search?q=${encodeURIComponent(terms)}`;
  return {main:g.video||search,general:search};
}
function ensureGoalsSheet(){
  let el=document.getElementById('goalsSheet');
  if(el) return el;
  el=document.createElement('div');
  el.id='goalsSheet'; el.className='goals-overlay'; el.hidden=true;
  el.innerHTML=`<div class="goals-sheet" role="dialog" aria-modal="true" aria-label="أحداث وأهداف المباراة">
    <div class="goals-grab"></div>
    <button class="modal-close goals-close" type="button" aria-label="إغلاق">✕</button>
    <div id="goalsBody"></div></div>`;
  document.body.appendChild(el);
  el.addEventListener('click',e=>{ if(e.target===el) closeGoalsSheet(); });
  el.querySelector('.goals-close').onclick=closeGoalsSheet;
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!el.hidden) closeGoalsSheet(); });
  return el;
}
function closeGoalsSheet(){ const el=document.getElementById('goalsSheet'); if(el) el.hidden=true; }
const SVG_PLAY='<svg class="gw-play" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="rgba(212,175,55,.18)"/><path d="M10 8.2v7.6L16.4 12z" fill="#f5c542"/></svg>';
const SVG_X='<svg class="gw-x" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
const SVG_LINK='<svg class="gw-link" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.5 5.43"/><path d="M14 10a5 5 0 0 0-7.07 0L4.1 12.83a5 5 0 0 0 7.07 7.07l1.33-1.33"/></svg>';
const SVG_CHECK='<svg class="gw-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>';
const SVG_SEARCH='<svg class="gw-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>';
const SVG_BALL='<svg class="goal-ball" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8l3.2 2.3-1.2 3.7h-4L8.8 10.3z" fill="rgba(212,175,55,.35)"/><path d="M12 3v5M20.5 9l-5.3 1.3M17.5 19.5L14 14M6.5 19.5L10 14M3.5 9l5.3 1.3"/></svg>';
// رأس نافذة الأهداف يُبنى دائمًا من كائن المباراة الموحّد نفسه الذي
// تقرأه البطاقة الخارجية (matches بالمعرف نفسه)، ويُحدّث مع كل
// loadData أثناء فتح النافذة حتى لا تتجمد الدقيقة عند لحظة الفتح.
function goalsHead(m){
  const logo=(url,name)=>{const src=logoFor(name)||url;
    return src?`<img src="${esc(src)}" alt="" referrerpolicy="no-referrer">`:`<span class="no-logo">${esc(teamName(name).slice(0,1))}</span>`;};
  return `<div class="goals-head">
    <div class="goals-team">${logo(m.home_logo,m.home_team)}<span>${esc(teamName(m.home_team))}</span></div>
    <div class="goals-score" dir="ltr">${scorePair(m.home_score,m.away_score)}</div>
    <div class="goals-team">${logo(m.away_logo,m.away_team)}<span>${esc(teamName(m.away_team))}</span></div></div>
    <div class="goals-sub">${esc(COMP_FULL[m.competition]||'')} • ${esc(roundName(m.round_label))}${m.status==='live'?' • '+liveLabel(m):m.status==='finished'?' • ✅ انتهت':''}</div>`;
}
function refreshGoalsSheetHead(){
  const el=document.getElementById('goalsSheet');
  if(!el||el.hidden||!el.dataset.matchId) return;
  const m=matches.find(x=>x.id===el.dataset.matchId); if(!m) return;
  const score=`${m.home_score??0}-${m.away_score??0}`;
  // هدف جديد أثناء الفتح: إعادة جلب الخط الزمني، إلا إن كان محرر
  // رابط المشرف مفتوحًا فلا نقطع عليه الكتابة.
  const editorOpen=[...el.querySelectorAll('[data-goal-editor]')].some(x=>!x.hidden);
  if(el.dataset.score&&el.dataset.score!==score&&!editorOpen){ openGoalsSheet(m.id); return; }
  el.dataset.score=score;
  const sc=el.querySelector('.goals-score'), sub=el.querySelector('.goals-sub');
  if(sc) sc.textContent=scorePair(m.home_score,m.away_score);
  if(sub) sub.innerHTML=`${esc(COMP_FULL[m.competition]||'')} • ${esc(roundName(m.round_label))}${m.status==='live'?' • '+liveLabel(m):m.status==='finished'?' • ✅ انتهت':''}`;
}
async function openGoalsSheet(id){
  let m=matches.find(x=>x.id===id); if(!m) return;
  const el=ensureGoalsSheet(), body=el.querySelector('#goalsBody');
  body.innerHTML=goalsHead(m)+'<p class="goals-empty">جاري جلب الأهداف…</p>';
  el.dataset.matchId=m.id;
  el.dataset.score=`${m.home_score??0}-${m.away_score??0}`;
  el.hidden=false;
  const [goals,videos]=await Promise.all([loadGoals(m),loadGoalVideos(m)]);
  for(const g of goals) g.video=videos[goalKey(g)]||videos[legacyGoalKey(g)]||g.video||'';
  if(el.hidden||el.dataset.matchId!==id) return;
  // إعادة قراءة المباراة بعد الجلب: الدقيقة/النتيجة قد تقدمتا أثناءه
  m=matches.find(x=>x.id===id)||m;
  el.dataset.score=`${m.home_score??0}-${m.away_score??0}`;
  const head=goalsHead(m);
  if(!goals.length){ body.innerHTML=head+'<p class="goals-empty">لا توجد أهداف مسجّلة حتى الآن</p>'; return; }
  body.innerHTML=head+`<div class="goals-timeline">${goals.map((g,gi)=>{
    const links=goalWatchLinks(m,g);
    return `<div class="goal-row ${g.side}">
      <div class="goal-card">
        <div class="goal-score">${SVG_BALL}<span dir="ltr">${(()=>{const [gh,ga]=String(g.score||'0-0').split('-');return scorePair(gh,ga);})()}</span> هدف${g.penalty?' (ض.ج)':''}${g.ownError?' (هدف عكسي / خطأ)':''}</div>
        <div class="goal-scorer" title="${esc(g.scorer)}">${esc(g.scorer?playerDisplay(g.scorer):'هدف')}</div>
        ${g.assist?`<div class="goal-assist">صناعة: ${esc(playerDisplay(g.assist))}</div>`:''}
        <div class="goal-actions">
          <a class="goal-watch${g.video?' has-video':''}" href="${esc(links.main)}" target="_blank" rel="noopener">${SVG_PLAY}<span>شاهد</span><span class="gw-sep"></span>${SVG_X}${g.video?'<span class="gw-dot"></span>':''}</a>
          <a class="goal-general" href="${esc(links.general)}" target="_blank" rel="noopener" aria-label="بحث عام في X" title="بحث عام في X">${SVG_SEARCH}</a>
          ${isAdmin()?`<button class="goal-pin${g.video?' linked':''}" type="button" data-goal-pin="${gi}" aria-expanded="false">${SVG_LINK}<span>${g.video?'تم الربط':'إضافة رابط'}</span>${g.video?SVG_CHECK:''}</button>`:''}
        </div>
        ${isAdmin()?`<div class="goal-pin-editor" data-goal-editor="${gi}" hidden>
          <input type="url" inputmode="url" dir="ltr" placeholder="https://x.com/thmanyahsports/status/..." value="${esc(g.video||'')}" aria-label="رابط تغريدة الهدف">
          <div class="goal-pin-btns">
            <button type="button" class="goal-pin-save" data-goal-save="${gi}">حفظ</button>
            ${g.video?`<button type="button" class="goal-pin-del" data-goal-del="${gi}">حذف الرابط</button>`:''}
            <button type="button" class="goal-pin-cancel" data-goal-cancel="${gi}">إلغاء</button>
          </div>
        </div>`:''}
      </div>
      <span class="goal-min" dir="ltr">${esc(goalMinuteClean(g.minute))}'</span>
    </div>`; }).join('')}</div>`;
}
document.addEventListener('click',async e=>{
  const pin=e.target.closest?.('[data-goal-pin]');
  const saveBtn=e.target.closest?.('[data-goal-save]');
  const delBtn=e.target.closest?.('[data-goal-del]');
  const cancelBtn=e.target.closest?.('[data-goal-cancel]');
  if(pin||saveBtn||delBtn||cancelBtn){ // رابط الهدف: للمشرف فقط، والكتابة محمية بـRLS أيضًا
    if(!isAdmin()||!sb) return;
    const sheet=document.getElementById('goalsSheet');
    const m=matches.find(x=>x.id===sheet?.dataset.matchId); if(!m) return;
    const idx=pin?+pin.dataset.goalPin:saveBtn?+saveBtn.dataset.goalSave:delBtn?+delBtn.dataset.goalDel:+cancelBtn.dataset.goalCancel;
    const editor=sheet.querySelector(`[data-goal-editor="${idx}"]`);
    if(pin){ if(editor){ editor.hidden=!editor.hidden; pin.setAttribute('aria-expanded',String(!editor.hidden));
      if(!editor.hidden) editor.querySelector('input')?.focus(); } return; }
    if(cancelBtn){ if(editor) editor.hidden=true; return; }
    const goals=await loadGoals(m); const g=goals[idx]; if(!g) return;
    if(delBtn){
      const res=await sb.from('goal_videos').delete().eq('match_id',m.id).eq('goal_key',goalKey(g));
      if(res.error){ alert('ما انحذف الرابط: '+res.error.message); return; }
      g.video=''; showToast('✓ تم حذف رابط الهدف'); openGoalsSheet(m.id); return;
    }
    const url=cleanGoalVideoUrl(editor?.querySelector('input')?.value||'');
    if(!url||!X_STATUS_RE.test(url)){ alert('الرابط غير صحيح: يلزم رابط تغريدة X مثل https://x.com/thmanyahsports/status/...'); return; }
    const res=await sb.from('goal_videos').upsert(
      {match_id:m.id,goal_key:goalKey(g),video_url:url,updated_by:user.id,updated_at:new Date().toISOString()},
      {onConflict:'match_id,goal_key'});
    if(res.error){ alert('ما انحفظ الرابط: '+res.error.message); return; }
    g.video=url; showToast('✓ تم حفظ رابط الهدف'); openGoalsSheet(m.id); return;
  }
  const btn=e.target.closest?.('[data-goals]');
  if(btn){ openGoalsSheet(btn.dataset.goals); return; }
  if(e.target.closest?.('button,a,input,select,textarea,label')) return;
  const card=e.target.closest?.('#matches [data-match-card]');
  if(!card) return;
  const m=matches.find(x=>x.id===card.dataset.matchCard);
  if(m&&(m.status==='live'||m.status==='finished')) openGoalsSheet(m.id);
});
