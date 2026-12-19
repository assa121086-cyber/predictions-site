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
function arabize(n){ if(!n) return ''; if(!/[A-Za-z]/.test(n)) return n;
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

// ---------- صورة المتسابق: رجل / امرأة / ولد / بنت / ولد صغير بتشيرت ناديه المفضل ----------
// الأندية السعودية بالموقع: روشن الـ18 + أندية كأس الملك السعودية.
// [المفتاح كما في TEAM_LOGOS/TEAM_AR، لون التشيرت الأساسي، لون الأطراف، مخطط؟]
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
const AVATAR_TYPES=[['man','رجل'],['woman','امرأة'],['boy','ولد'],['girl','بنت'],['kid','ولد صغير']];
const normAvatarType=t=>['man','woman','boy','girl','kid'].includes(t)?t:'boy';
const normFavTeam=t=>FAV_MAP[t]?t:null;
// رسم SVG بأسلوب شخصية كرتونية ثلاثية الأبعاد: رأس كبير، شعر بني مصفف،
// عيون كبيرة، جسم كامل بتشيرت النادي المفضل وبنطلون جينز وحذاء رياضي،
// بتدرجات وظلال تعطي إحساس 3D. الأنواع: رجل (شعر مصفف لأعلى وملامح
// رجولية)، امرأة (شعر طويل مموّج وملامح أنثوية)، ولد، بنت (شعر طويل
// وفيونكة)، ولد صغير (رأس أكبر وجسم أقصر). المعاينة تعرض الجسم الكامل،
// وجنب الاسم نسخة مقصوصة على الرأس والصدر حتى تبقى واضحة ولا تكسر الجدول.
// الافتراضي ولد بتشيرت أخضر حتى يختار المتسابق صورته وناديه.
let avatarUid=0;
const shade=(hex,amt)=>{const n=parseInt(hex.slice(1),16);
  const f=v=>Math.max(0,Math.min(255,Math.round(v+amt)));
  return '#'+[f(n>>16),f(n>>8&255),f(n&255)].map(v=>v.toString(16).padStart(2,'0')).join('');};
function avatarHTML(type,team,cls=''){
  type=normAvatarType(type); team=normFavTeam(team);
  const kit=team?FAV_MAP[team]:{shirt:'#0a7a42',trim:'#f5c542',stripes:false};
  const full=/avatar-lg|avatar-full/.test(cls);
  const u='av'+(++avatarUid);
  const man=type==='man', woman=type==='woman', girl=type==='girl', kid=type==='kid';
  const female=woman||girl;
  // أبعاد الجسم: الولد الصغير أقصر ساقين وأكبر رأسًا
  const hipY=kid?196:204, ankleY=kid?262:280, shoeY=ankleY+4;
  const shiftY=kid?22:0;
  const shoulder=man?34:woman?30:kid?27:29;      // نصف عرض الكتفين
  const hipW=woman?33:man?31:29;                  // نصف عرض الخصر/الورك
  const headRx=man?48:woman?44:girl?45:kid?50:46;
  const headRy=man?49:woman?47:girl?46:kid?49:46;
  const headCy=78, eyeY=86, eyeDx=kid?19:17;
  const hairD='#3a2417', hairM='#5a3a24', hairL='#8a6547';
  const shirtL=shade(kit.shirt,42), shirtD=shade(kit.shirt,-46);
  const stripes=kit.stripes?[58,72,86,100].map(x=>
    `<rect x="${x}" y="126" width="8" height="${hipY-118}" fill="${kit.trim}"/>`).join(''):'';
  // الشعر الخلفي الطويل للمرأة والبنت، خلف الجسم: خصلات متدفقة مموّجة
  // بأطراف متموّجة وخطوط خصلات ولمعة، أطول للمرأة وأقصر قليلًا للبنت
  const hairLen=woman?224:207, hairTip=woman?214:197;
  const backHair=female?`<path d="M80 ${woman?8:10}
      C50 ${woman?8:10} 30 24 24 54 C19 82 26 104 21 132
      C17 158 25 180 21 ${hairLen-24} C18 ${hairLen-9} 26 ${hairLen+2} 36 ${hairLen}
      C41 ${hairLen-9} 46 ${hairLen-13} 51 ${hairLen-4}
      C57 ${hairLen+6} 66 ${hairLen+4} 70 ${hairLen-5}
      C74 ${hairLen+5} 86 ${hairLen+5} 90 ${hairLen-5}
      C94 ${hairLen+4} 103 ${hairLen+6} 109 ${hairLen-4}
      C114 ${hairLen-13} 119 ${hairLen-9} 124 ${hairLen}
      C134 ${hairLen+2} 142 ${hairLen-9} 139 ${hairLen-24}
      C135 180 143 158 139 132 C134 104 141 82 136 54
      C130 24 110 ${woman?8:10} 80 ${woman?8:10} Z" fill="url(#${u}hairF)"/>
    <path d="M24 54 C19 82 26 104 21 132 C17 158 25 180 21 ${hairLen-24}
      C19 ${hairLen-13} 23 ${hairLen-4} 30 ${hairLen-1}
      C25 182 29 122 32 72 C33 50 41 32 54 22 C39 26 27 38 24 54Z" fill="${hairD}" opacity=".38"/>
    <path d="M136 54 C141 82 134 104 139 132 C143 158 135 180 139 ${hairLen-24}
      C141 ${hairLen-13} 137 ${hairLen-4} 130 ${hairLen-1}
      C135 182 131 122 128 72 C127 50 119 32 106 22 C121 26 133 38 136 54Z" fill="${hairD}" opacity=".38"/>
    <path d="M33 46 C27 84 34 116 29 150 C25 176 31 196 29 ${hairTip}" fill="none" stroke="${hairL}" stroke-width="3.2" opacity=".55" stroke-linecap="round"/>
    <path d="M127 46 C133 84 126 116 131 150 C135 176 129 196 131 ${hairTip}" fill="none" stroke="${hairL}" stroke-width="3.2" opacity=".55" stroke-linecap="round"/>
    <path d="M42 42 C37 80 42 112 38 146 C34 172 40 192 39 ${hairTip-6}" fill="none" stroke="${hairD}" stroke-width="2.6" opacity=".45" stroke-linecap="round"/>
    <path d="M118 42 C123 80 118 112 122 146 C126 172 120 192 121 ${hairTip-6}" fill="none" stroke="${hairD}" stroke-width="2.6" opacity=".45" stroke-linecap="round"/>`:'';
  // الشعر الأمامي لكل نوع
  const frontHair=man
    ?`<path d="M33 84 Q24 44 44 26 Q40 38 52 28 Q58 6 84 3 Q116 1 126 26 Q132 48 124 86
        Q122 56 104 46 Q76 31 52 45 Q37 55 33 84Z" fill="url(#${u}hair)"/>
      <path d="M46 32 Q66 12 98 14 M42 46 Q66 26 106 32 M56 22 Q80 8 110 18" fill="none" stroke="${hairL}" stroke-width="3.6" opacity=".65" stroke-linecap="round"/>
      <path d="M50 42 Q76 27 110 38" fill="none" stroke="${hairD}" stroke-width="3" opacity=".55" stroke-linecap="round"/>`
    :woman
    ?`<path d="M32 88 C26 40 48 13 80 12 C112 13 134 40 128 88
        C126 60 112 45 93 41 C87 40 82 41 80 45 C78 41 73 40 67 41
        C48 45 34 60 32 88Z" fill="url(#${u}hairF)"/>
      <path d="M80 15 L80 43" stroke="${hairD}" stroke-width="2.6" opacity=".55" stroke-linecap="round"/>
      <path d="M76 25 C61 24 47 34 40 52 M84 25 C99 24 113 34 120 52" fill="none" stroke="${hairL}" stroke-width="3.2" opacity=".6" stroke-linecap="round"/>
      <path d="M72 34 C59 34 47 42 41 56 M88 34 C101 34 113 42 119 56" fill="none" stroke="${hairD}" stroke-width="2.4" opacity=".4" stroke-linecap="round"/>
      <path d="M50 30 C61 20 74 16 86 18" fill="none" stroke="#c09a70" stroke-width="5" opacity=".55" stroke-linecap="round"/>
      <path d="M38 52 C29 82 36 108 30 136 C25 160 29 184 40 196
        C47 201 54 196 53 184 C52 164 47 146 50 122 C53 96 57 72 56 58
        C50 50 43 48 38 52Z" fill="url(#${u}hairF)"/>
      <path d="M122 52 C131 82 124 108 130 136 C135 160 131 184 120 196
        C113 201 106 196 107 184 C108 164 113 146 110 122 C107 96 103 72 104 58
        C110 50 117 48 122 52Z" fill="url(#${u}hairF)"/>
      <path d="M40 66 C34 96 40 124 36 152 C33 170 36 184 42 190 M120 66 C126 96 120 124 124 152 C127 170 124 184 118 190" fill="none" stroke="${hairL}" stroke-width="3" opacity=".6" stroke-linecap="round"/>
      <path d="M48 78 C44 108 48 138 45 168 M112 78 C116 108 112 138 115 168" fill="none" stroke="${hairD}" stroke-width="2.4" opacity=".45" stroke-linecap="round"/>
      <rect x="112" y="50" width="15" height="5" rx="2.5" transform="rotate(38 119 52)" fill="#e8b64c"/>
      <rect x="114" y="51.4" width="11" height="2" rx="1" transform="rotate(38 119 52)" fill="#ffe1a0"/>`
    :girl
    ?`<path d="M32 84 C27 38 48 14 80 13 C112 14 133 38 128 84
        C123 62 112 54 101 57 C98 48 90 45 84 51 C82 49 78 49 76 51
        C70 45 62 48 59 57 C48 54 37 62 32 84Z" fill="url(#${u}hairF)"/>
      <path d="M46 40 C57 28 69 22 80 22 M114 40 C103 28 91 22 80 22" fill="none" stroke="${hairL}" stroke-width="3.2" opacity=".6" stroke-linecap="round"/>
      <path d="M52 30 C63 20 76 16 87 18" fill="none" stroke="#c09a70" stroke-width="5" opacity=".55" stroke-linecap="round"/>
      <path d="M38 54 C30 84 36 110 31 136 C27 156 31 174 41 181
        C48 185 54 179 53 168 C52 150 47 134 50 112 C53 88 57 68 56 58
        C50 51 43 50 38 54Z" fill="url(#${u}hairF)"/>
      <path d="M122 54 C130 84 124 110 129 136 C133 156 129 174 119 181
        C112 185 106 179 107 168 C108 150 113 134 110 112 C107 88 103 68 104 58
        C110 51 117 50 122 54Z" fill="url(#${u}hairF)"/>
      <path d="M40 68 C35 98 40 126 37 150 C35 164 38 174 43 178 M120 68 C125 98 120 126 123 150 C125 164 122 174 117 178" fill="none" stroke="${hairL}" stroke-width="3" opacity=".6" stroke-linecap="round"/>
      <path d="M48 80 C45 108 48 136 46 160 M112 80 C115 108 112 136 114 160" fill="none" stroke="${hairD}" stroke-width="2.4" opacity=".45" stroke-linecap="round"/>
      <g transform="rotate(16 112 28)">
        <path d="M106 34 l-6 15 10-5Z M118 34 l6 15-10-5Z" fill="#e85d8a"/>
        <ellipse cx="98" cy="28" rx="13.5" ry="8.5" fill="#f27ba7"/>
        <ellipse cx="126" cy="28" rx="13.5" ry="8.5" fill="#f27ba7"/>
        <ellipse cx="96" cy="25" rx="6.5" ry="3" fill="#ffb3cd" opacity=".85"/>
        <ellipse cx="124" cy="25" rx="6.5" ry="3" fill="#ffb3cd" opacity=".85"/>
        <circle cx="112" cy="28" r="6.2" fill="#d94f83"/>
        <circle cx="110" cy="26" r="2" fill="#ffb3cd"/>
      </g>`
    :kid
    ?`<path d="M33 76 Q32 30 80 28 Q128 30 127 76 Q116 48 88 46 Q52 44 40 58 Q34 66 33 76Z" fill="url(#${u}hair)"/>
      <path d="M80 28 q2-14 16-13 q-8 3-9 10" fill="none" stroke="${hairM}" stroke-width="6" stroke-linecap="round"/>
      <path d="M50 46 Q70 34 96 38" fill="none" stroke="${hairL}" stroke-width="3" opacity=".6" stroke-linecap="round"/>`
    :`<path d="M36 80 Q34 34 62 27 Q58 36 68 30 Q92 20 112 32 Q126 42 124 80
        Q118 52 96 46 Q62 38 46 54 Q38 64 36 80Z" fill="url(#${u}hair)"/>
      <path d="M50 44 Q72 30 102 38 M58 34 Q82 24 106 34" fill="none" stroke="${hairL}" stroke-width="3.2" opacity=".6" stroke-linecap="round"/>`;
  const browW=man?6.5:woman?4.5:5;
  const lashes=female?`<path d="M${80-eyeDx-11} ${eyeY-4} l-5-4 M${80-eyeDx-9} ${eyeY-8} l-4-5
      M${80+eyeDx+11} ${eyeY-4} l5-4 M${80+eyeDx+9} ${eyeY-8} l4-5" stroke="#2b1a10" stroke-width="2.6" stroke-linecap="round"/>`:'';
  const eye=(cx)=>`<ellipse cx="${cx}" cy="${eyeY}" rx="10.5" ry="11.5" fill="#fff"/>
    <circle cx="${cx}" cy="${eyeY+1}" r="6.8" fill="url(#${u}iris)"/>
    <circle cx="${cx}" cy="${eyeY+1}" r="3.2" fill="#10222e"/>
    <circle cx="${cx-2.4}" cy="${eyeY-2.4}" r="2.1" fill="#fff"/>
    <circle cx="${cx+2.6}" cy="${eyeY+3.6}" r="1.1" fill="#fff" opacity=".85"/>
    <path d="M${cx-10.5} ${eyeY-3} Q${cx} ${eyeY-13} ${cx+10.5} ${eyeY-3}" fill="none" stroke="#2b1a10" stroke-width="2.8" stroke-linecap="round"/>`;
  const beard=man?`<path d="M42 92 Q46 122 80 126 Q114 122 118 92 Q112 116 96 114 Q80 118 64 114 Q48 116 42 92Z" fill="${hairD}" opacity=".16"/>`:'';
  const mouth=female
    ?`<path d="M68 112 Q74 106 80 110 Q86 106 92 112 Q86 121 80 121 Q74 121 68 112Z" fill="#d96a7e"/>
      <path d="M68 112 Q80 116 92 112" fill="none" stroke="#b34a5e" stroke-width="1.8"/>`
    :`<path d="M67 111 Q80 ${kid?122:119} 93 111" fill="none" stroke="#a85b4a" stroke-width="3.6" stroke-linecap="round"/>`;
  const blush=(female||kid)?`<ellipse cx="${80-headRx+13}" cy="102" rx="8" ry="5" fill="#f1948a" opacity=".5"/>
    <ellipse cx="${80+headRx-13}" cy="102" rx="8" ry="5" fill="#f1948a" opacity=".5"/>`:'';
  const crest=team&&logoFor(team)
    ?`<img class="avatar-crest" src="${esc(logoFor(team))}" alt="" loading="lazy" referrerpolicy="no-referrer">`:'';
  return `<span class="avatar ${full?'avatar-full':'avatar-bust'} ${cls}" role="img" aria-label="صورة متسابق${team?' بتشيرت '+esc(teamName(team)):''}">
    <svg viewBox="${full?'0 0 160 320':'14 0 132 192'}" aria-hidden="true">
      <defs>
        <radialGradient id="${u}skin" cx="38%" cy="30%" r="85%">
          <stop offset="0%" stop-color="#ffe3c4"/><stop offset="55%" stop-color="#f6c69a"/><stop offset="100%" stop-color="#e0a173"/>
        </radialGradient>
        <linearGradient id="${u}hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6e4a30"/><stop offset="55%" stop-color="${hairM}"/><stop offset="100%" stop-color="${hairD}"/>
        </linearGradient>
        <linearGradient id="${u}hairF" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#845c3c"/><stop offset="38%" stop-color="#63422a"/>
          <stop offset="72%" stop-color="${hairM}"/><stop offset="100%" stop-color="#33200f"/>
        </linearGradient>
        <linearGradient id="${u}shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${shirtL}"/><stop offset="45%" stop-color="${kit.shirt}"/><stop offset="100%" stop-color="${shirtD}"/>
        </linearGradient>
        <linearGradient id="${u}jeans" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7d9bb5"/><stop offset="100%" stop-color="#47637d"/>
        </linearGradient>
        <radialGradient id="${u}iris" cx="40%" cy="35%" r="80%">
          <stop offset="0%" stop-color="#7fc4e8"/><stop offset="60%" stop-color="#2e7fb8"/><stop offset="100%" stop-color="#174a73"/>
        </radialGradient>
        <radialGradient id="${u}bg" cx="50%" cy="32%" r="90%">
          <stop offset="0%" stop-color="#175c3d"/><stop offset="100%" stop-color="#07271a"/>
        </radialGradient>
        <clipPath id="${u}torso"><path d="M${80-shoulder} 132 Q80 121 ${80+shoulder} 132 L${80+hipW} ${hipY} Q80 ${hipY+9} ${80-hipW} ${hipY} Z"/></clipPath>
      </defs>
      ${full?'':`<rect x="14" y="0" width="132" height="192" fill="url(#${u}bg)"/>`}
      <g transform="translate(0 ${shiftY})">
      ${full?`<ellipse cx="80" cy="${shoeY+22}" rx="44" ry="7" fill="rgba(0,0,0,.28)"/>`:''}
      ${backHair}
      <!-- الساقان: بنطلون جينز مثني من تحت -->
      <path d="M${80-hipW+2} ${hipY-4} L79 ${hipY-4} L77 ${ankleY} Q77 ${ankleY+6} 70 ${ankleY+6} L58 ${ankleY+6} Q51 ${ankleY+6} 51 ${ankleY} Z" fill="url(#${u}jeans)"/>
      <path d="M81 ${hipY-4} L${80+hipW-2} ${hipY-4} L109 ${ankleY} Q109 ${ankleY+6} 102 ${ankleY+6} L90 ${ankleY+6} Q83 ${ankleY+6} 83 ${ankleY} Z" fill="url(#${u}jeans)"/>
      <path d="M80 ${hipY-2} L80 ${hipY+22}" stroke="#3c566e" stroke-width="2.4"/>
      <path d="M${80-hipW+5} ${hipY+2} q10 3 12 12 M${80+hipW-5} ${hipY+2} q-10 3-12 12" fill="none" stroke="#3c566e" stroke-width="2.2"/>
      <rect x="50" y="${ankleY-8}" width="28" height="13" rx="4" fill="#8fa9bf"/>
      <rect x="82" y="${ankleY-8}" width="28" height="13" rx="4" fill="#8fa9bf"/>
      <!-- الحذاء الرياضي -->
      <path d="M52 ${shoeY} h22 q7 7 6 15 q0 6-7 6 h-24 q-8 0-8-7 q0-9 11-14Z" fill="#3a3f45"/>
      <path d="M86 ${shoeY} h22 q11 5 11 14 q0 7-8 7 h-24 q-7 0-7-6 q-1-8 6-15Z" fill="#3a3f45"/>
      <path d="M41 ${shoeY+15} h39 v4 q0 3-4 3 h-31 q-4 0-4-4Z M80 ${shoeY+15} h39 v3 q0 4-4 4 h-31 q-4 0-4-3Z" fill="#f2f2f2"/>
      <path d="M55 ${shoeY+5} h16 M54 ${shoeY+10} h18 M89 ${shoeY+5} h16 M88 ${shoeY+10} h18" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
      <!-- الذراعان -->
      <path d="M${80-shoulder+4} 140 Q${80-shoulder-12} 172 ${80-shoulder-14} 198" fill="none" stroke="url(#${u}skin)" stroke-width="15" stroke-linecap="round"/>
      <path d="M${80+shoulder-4} 140 Q${80+shoulder+12} 172 ${80+shoulder+14} 198" fill="none" stroke="url(#${u}skin)" stroke-width="15" stroke-linecap="round"/>
      <circle cx="${80-shoulder-14}" cy="202" r="8.5" fill="url(#${u}skin)"/>
      <circle cx="${80+shoulder+14}" cy="202" r="8.5" fill="url(#${u}skin)"/>
      <!-- الرقبة والتشيرت -->
      <rect x="69" y="110" width="22" height="26" rx="9" fill="#e8ad7d"/>
      <ellipse cx="80" cy="118" rx="13" ry="6" fill="#cf8f5f" opacity=".65"/>
      <path d="M${80-shoulder} 132 Q80 121 ${80+shoulder} 132 L${80+hipW} ${hipY} Q80 ${hipY+9} ${80-hipW} ${hipY} Z" fill="url(#${u}shirt)"/>
      <g clip-path="url(#${u}torso)">${stripes}
        <path d="M${80-shoulder} 132 L${80-shoulder+9} ${hipY+6} L${80-shoulder-2} ${hipY+6} Z" fill="rgba(0,0,0,.16)"/>
        <path d="M${80+shoulder} 132 L${80+shoulder-9} ${hipY+6} L${80+shoulder+2} ${hipY+6} Z" fill="rgba(0,0,0,.16)"/>
        <ellipse cx="80" cy="142" rx="26" ry="14" fill="rgba(255,255,255,.20)"/>
      </g>
      <path d="M${80-shoulder-3} 130 Q${80-shoulder-14} 142 ${80-shoulder-13} 160 L${80-shoulder+8} 166 Q${80-shoulder+6} 146 ${80-shoulder+4} 134Z" fill="url(#${u}shirt)"/>
      <path d="M${80+shoulder+3} 130 Q${80+shoulder+14} 142 ${80+shoulder+13} 160 L${80+shoulder-8} 166 Q${80+shoulder-6} 146 ${80+shoulder-4} 134Z" fill="url(#${u}shirt)"/>
      <path d="M64 127 Q80 139 96 127 L92 134 Q80 144 68 134Z" fill="${kit.trim}"/>
      <!-- الرأس -->
      <ellipse cx="${80-headRx+1}" cy="86" rx="9" ry="13" fill="url(#${u}skin)"/>
      <ellipse cx="${80+headRx-1}" cy="86" rx="9" ry="13" fill="url(#${u}skin)"/>
      <ellipse cx="${80-headRx+2}" cy="87" rx="4" ry="7" fill="#e0a173"/>
      <ellipse cx="${80+headRx-2}" cy="87" rx="4" ry="7" fill="#e0a173"/>
      <path d="M${80-headRx} 72 Q${80-headRx} ${headCy+headRy-6} 80 ${headCy+headRy} Q${80+headRx} ${headCy+headRy-6} ${80+headRx} 72
          Q${80+headRx} ${headCy-headRy+8} 80 ${headCy-headRy+6} Q${80-headRx} ${headCy-headRy+8} ${80-headRx} 72Z" fill="url(#${u}skin)"/>
      ${beard}${blush}
      ${frontHair}
      <path d="M${80-eyeDx-12} 68 Q${80-eyeDx} ${man?61:63} ${80-eyeDx+12} 67" fill="none" stroke="${hairD}" stroke-width="${browW}" stroke-linecap="round"/>
      <path d="M${80+eyeDx-12} 67 Q${80+eyeDx} ${man?61:63} ${80+eyeDx+12} 68" fill="none" stroke="${hairD}" stroke-width="${browW}" stroke-linecap="round"/>
      ${eye(80-eyeDx)}${eye(80+eyeDx)}${lashes}
      <path d="M80 94 q5 8 1 12 q-3 3-7 1" fill="none" stroke="#d99a6c" stroke-width="2.8" stroke-linecap="round"/>
      ${mouth}
      </g>
    </svg>${crest}</span>`;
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
let user=null, profile=null, matches=[], standings=[], myPreds={}, comp='all', standComp='league', starMode='month', matchTab='upcoming', selRound=null, centeredRound=null;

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
  return Math.min(...same.map(x=>+new Date(x.kickoff))) - 86400e3; }
// ينتهي تسجيل التوقع قبل بداية المباراة بدقيقة، في كل البطولات نفس الشيء.
const closesAt = m => +new Date(m.kickoff) - 60e3;
function predState(m){ const now=Date.now();
  if(now>=closesAt(m)||m.status!=='scheduled') return 'locked';
  if(now<opensAt(m)) return 'notyet'; return 'open'; }
// «بقي 6 س 53 د على الإغلاق» — محسوبًا لوقت الإغلاق (قبل البداية بدقيقة)
function closesIn(m){ let sec=Math.max(0,Math.floor((closesAt(m)-Date.now())/1000));
  const d=Math.floor(sec/86400); sec%=86400;
  const h=Math.floor(sec/3600), mi=Math.floor(sec%3600/60), ss=sec%60;
  const parts=[d?d+' يوم':'',h?h+' س':'',mi?mi+' د':'',(!d&&!h)?ss+' ث':''].filter(Boolean);
  return '⏳ بقي '+(parts.join(' ')||'0 ث')+' على الإغلاق · يقفل التوقع قبل بداية المباراة بدقيقة'; }
function points(p,m){ if(!p||m.status!=='finished'||m.home_score==null) return null;
  let pts = (p.home_goals===m.home_score&&p.away_goals===m.away_score)?3
    : (Math.sign(p.home_goals-p.away_goals)===Math.sign(m.home_score-m.away_score)?1:0);
  return p.is_joker?pts*2:pts; }
// نقاط التوقع على النتيجة الحالية أثناء اللعب (تتغير مع كل هدف)
function livePoints(p,m){ if(!p||m.status!=='live'||m.home_score==null) return null;
  let pts = (p.home_goals===m.home_score&&p.away_goals===m.away_score)?3
    : (Math.sign(p.home_goals-p.away_goals)===Math.sign(m.home_score-m.away_score)?1:0);
  return p.is_joker?pts*2:pts; }
// «🔴 مباشر · الدقيقة 67'» — الدقيقة من المصدر؛ إن غابت أو كانت استراحة/
// ركلات ترجيح تُعرض كما هي دون اختراع رقم.
function liveLabel(m){ if(m.status!=='live') return '';
  const min=m.minute?String(m.minute).replace(/'$/,''):'';
  return '🔴 مباشر'+(min?(/^\d/.test(min)?` · الدقيقة ${min}'`:` · ${min}`):''); }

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
$('#logout').onclick=async()=>{ if(demo){localStorage.removeItem('demoUser')}else{await sb.auth.signOut()} location.reload(); };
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
    `<span>أهلًا ${esc(profile.display_name)} 👋</span>`;
}
function renderAvatarPicker(){
  const typeLabel=AVATAR_TYPES.find(([t])=>t===selAvatar)?.[1]||'';
  $('#avatarPreview').innerHTML=avatarHTML(selAvatar,selFav,'avatar-lg')+
    `<div class="avatar-preview-label">${typeLabel}${selFav?' · تشيرت '+esc(teamName(selFav)):''}</div>`;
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
    selFav=b.dataset.favTeam||null; renderAvatarPicker(); });
}
function initAvatarPicker(){
  selAvatar=normAvatarType(profile?.avatar_type);
  selFav=normFavTeam(profile?.favorite_team);
  renderAvatarPicker();
}
$('#saveAvatar').onclick=async()=>{
  const msg=$('#avatarMsg'); msg.textContent='';
  profile.avatar_type=selAvatar; profile.favorite_team=selFav;
  renderHello();
  if(demo){
    const d=demoDB.get(); d.users[user.id].avatar_type=selAvatar;
    d.users[user.id].favorite_team=selFav; demoDB.set(d);
    msg.textContent='انحفظت صورتك وناديك ✅'; return;
  }
  localStorage.setItem('avatarPref',JSON.stringify({avatar_type:selAvatar,favorite_team:selFav}));
  const {error}=await sb.from('profiles')
    .update({avatar_type:selAvatar,favorite_team:selFav}).eq('id',user.id);
  avatarCache=null; // عشان تظهر الصورة الجديدة بالنجوم والمشتركين فورًا
  if(error){
    // الأعمدة غير موجودة بعد: الاختيار محفوظ على الجهاز ولا ينكسر الموقع
    msg.textContent='انحفظت صورتك على جهازك ✅ وبتثبت بحسابك بعد تحديث بسيط، جرّب الحفظ بعد شوي';
  }else{
    msg.textContent='انحفظت صورتك وناديك بحسابك ✅';
  }
};
// أسماء المشتركين وصورهم فقط، دون توقعات أو بريد. لو أعمدة الصورة
// غير موجودة بعد نرجع للأسماء وحدها وتظهر الصورة الافتراضية.
let avatarCache=null, avatarCacheAt=0;
async function fetchProfiles(){
  if(avatarCache && Date.now()-avatarCacheAt<15000) return avatarCache;
  let {data,error}=await sb.from('profiles')
    .select('id,display_name,avatar_type,favorite_team')
    .order('created_at',{ascending:true}).order('id',{ascending:true});
  if(error){
    ({data,error}=await sb.from('profiles').select('id,display_name')
      .order('created_at',{ascending:true}).order('id',{ascending:true}));
    if(error) throw error;
  }
  avatarCache=data||[]; avatarCacheAt=Date.now();
  return avatarCache;
}

async function enter(){
  if(!demo){
    let {data}=await sb.from('profiles').select('*').eq('id',user.id).single();
    if(!data){ const name=user.user_metadata?.display_name||user.email.split('@')[0];
      await sb.from('profiles').insert({id:user.id,display_name:name}); data={display_name:name}; }
    profile=data;
  }
  // لو أعمدة الصورة غير موجودة بعد بقاعدة البيانات، نأخذ اختيار الجهاز
  if(!demo && profile.avatar_type==null && profile.favorite_team==null){
    try{ const pref=JSON.parse(localStorage.getItem('avatarPref')||'null');
      if(pref){ profile.avatar_type=pref.avatar_type; profile.favorite_team=pref.favorite_team; } }catch{}
  }
  $('#auth').hidden=true; $('#bottom').hidden=false;
  renderHello();
  $('#accName').value=profile.display_name;
  initAvatarPicker();
  buildChips(); await loadData(); showPage('matches');
  setInterval(loadData, 30000); // نتيجة ودقيقة مباشرة بدون إعادة تحميل
}

async function loadData(){
  if(demo){
    matches=DEMO_MATCHES; standings=[];
    const d=demoDB.get(); myPreds=d.preds[user.id]||{};
    $('#syncInfo').textContent='وضع تجريبي محلي — اربط Supabase من config.js عشان تنحفظ الحسابات والتوقعات فعليًا.';
  }else{
    // أثناء مباراة حية أو قبل بدايتها بقليل: مزامنة حية خفيفة كل 30 ثانية
    // (نتيجة ودقيقة فعلية من المصدر) ثم إعادة تحميل البيانات تحتها، فتتحدث
    // البطاقة دون تحديث الصفحة. أول تحميل يناديها مرة لالتقاط مباراة جارية.
    const now=Date.now();
    const liveSoon=!matches.length||matches.some(m=>m.status!=='finished'
      &&+new Date(m.kickoff)<=now+15*60e3&&+new Date(m.kickoff)>=now-5*3600e3);
    const lastLive=+localStorage.getItem('lastLiveSync')||0;
    if(liveSoon&&now-lastLive>25e3){ localStorage.setItem('lastLiveSync',now);
      await fetch('/api/sync?live=1').catch(()=>{}); }
    // مزامنة كاملة: مرة كل 10 دقائق من أي زائر، والخادم يجلب من ESPN/TheSportsDB
    const last=+localStorage.getItem('lastSync')||0;
    if(Date.now()-last>600e3){ localStorage.setItem('lastSync',Date.now());
      fetch('/api/sync').catch(()=>{}); }
    const [m,s,p]=await Promise.all([
      sb.from('matches').select('*').order('kickoff').limit(2000),
      sb.from('standings').select('*').order('position'),
      sb.from('predictions').select('*').eq('user_id',user.id)]);
    matches=m.data||[]; normalizeAsiaRounds(); normalizeLeagueRounds(); standings=s.data||[];
    myPreds=Object.fromEntries((p.data||[]).map(x=>[x.match_id,x]));
    $('#syncInfo').textContent='تم التحديث '+new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date());
  }
  renderMatches(); renderStandings(); renderAccount();
}

// ---------- التنقل ----------
function showPage(p){ document.querySelectorAll('.page').forEach(x=>x.hidden=x.id!=='page-'+p);
  document.querySelectorAll('#bottom button').forEach(b=>b.classList.toggle('on',b.dataset.page===p));
  if(p==='stars') renderStars(); }
document.querySelectorAll('#bottom button').forEach(b=>b.onclick=()=>showPage(b.dataset.page));
$('#homeBtn').onclick=()=>{ if(user) showPage('matches'); window.scrollTo({top:0,behavior:'smooth'}); };
$('#tabUpcoming').onclick=()=>{matchTab='upcoming';selRound=null;renderMatches();};
$('#tabResults').onclick=()=>{matchTab='results';selRound=null;renderMatches();};

function buildChips(){
  const up=upcomingList();
  const cnt=k=>k==='all'?up.length:up.filter(m=>m.competition===k).length;
  $('#compFilter').innerHTML=Object.entries(COMPS).map(([k,v])=>
    `<button class="chip ${k===comp?'on':''}" data-comp="${k}">${v}${cnt(k)?`<span class="count">${cnt(k)}</span>`:''}</button>`).join('');
  $('#standFilter').innerHTML=Object.entries(COMPS).filter(([k])=>k!=='all').map(([k,v])=>
    `<button class="chip ${k===standComp?'on':''}" data-scomp="${k}">${v}</button>`).join('');
  $('#upCount').textContent=up.length||'';
  const nb=$('#navCount'); nb.hidden=!up.length; nb.textContent=up.length;
  document.querySelectorAll('[data-comp]').forEach(b=>b.onclick=()=>{comp=b.dataset.comp;selRound=null;buildChips();renderMatches();});
  document.querySelectorAll('[data-scomp]').forEach(b=>b.onclick=()=>{standComp=b.dataset.scomp;buildChips();renderStandings();});
}

// ---------- المباريات والتوقع ----------
function renderMatches(){
  buildChips();
  $('#tabUpcoming').classList.toggle('on',matchTab==='upcoming');
  $('#tabResults').classList.toggle('on',matchTab==='results');
  // جوكر الشهر الحالي
  const monthName=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',month:'long'}).format(new Date());
  const ym=riyadhYM(new Date().toISOString());
  const jokerUsed=Object.entries(myPreds).some(([mid,p])=>p.is_joker&&riyadhYM(matches.find(x=>x.id===mid)?.kickoff||0)===ym);
  $('#jokerBanner').innerHTML=jokerUsed?`🃏 جوكر ${monthName} مستخدم هذا الشهر`:`🃏 جوكر ${monthName} متاح – فعّله على مباراة وحدة لمضاعفة نقاطك`;
  let list=matches.filter(m=>visibleMatch(m)&&(matchTab==='results'||fromToday(m))&&(comp==='all'||m.competition===comp)); // النتائج تشمل الجولات السابقة كلها
  list=list.filter(m=>matchTab==='results'?m.status==='finished':m.status!=='finished')
           .sort((a,b)=>+new Date(a.kickoff)-+new Date(b.kickoff));
  if(!list.length){ $('#matches').innerHTML='<p class="empty">'+(matchTab==='results'?'ما فيه نتائج بعد.':'ما فيه مباريات قادمة من اليوم وبعده لهذي البطولة.')+
   +'</p>'; return; }
  // ترتيب الجولات نفس الصورة: جولة واحدة كل مرة، أسهم وحبوب أرقام، ومبارياتها مجمعة باليوم
  const groups=[]; const byKey={};
  list.forEach(m=>{ const rn=roundName(m.round_label);
    let g=byKey[m.competition+'|'+rn];
    // مرحلة طويلة (آسيا النخبة) تنقسم إذا تباعدت المباريات أكثر من خمسة أيام
    if(g && +new Date(m.kickoff)-+new Date(g.ms[g.ms.length-1].kickoff)>5*86400e3) g=null;
    if(!g){ g={key:m.competition+'|'+rn+'|'+m.kickoff,comp:m.competition,round:rn,ms:[]};
      byKey[m.competition+'|'+rn]=g; groups.push(g); }
    g.ms.push(m); });
  groups.sort((a,b)=>+new Date(a.ms[0].kickoff)-+new Date(b.ms[0].kickoff));
  let idx=groups.findIndex(g=>g.key===selRound); if(idx<0) idx=matchTab==='results'?groups.length-1:0; // النتائج تفتح على آخر جولة منتهية
  const g=groups[idx]; selRound=g.key;
  const noPred=g.ms.filter(m=>!myPreds[m.id]&&m.status!=='finished').length;
  const dates=[...new Set(g.ms.map(m=>dayLabel(m.kickoff)))];
  const dateTxt=dates.length>1?dates[0]+' – '+dates[dates.length-1]:dates[0];
  const title=comp==='all'?COMP_FULL[g.comp]+' · '+g.round:g.round;
  const pill=g2=>{ const num=(g2.round.match(/\d+/)||[])[0];
    if(/مؤجلة/.test(g2.round)) return comp==='all'?`روشن ${num} مؤجلة`:`${num} مؤجلة`;
    if(comp!=='all') return num||g2.round;
    const short=COMP_SHORT[g2.comp]||COMP_FULL[g2.comp];
    if(g2.comp==='super') return g2.round==='النهائي'?'نهائي السوبر':'السوبر';
    if(g2.comp==='acl2'&&(g2.round==='الذهاب'||g2.round==='الإياب')) return 'آسيا 2 '+g2.round.slice(2);
    if(num) return short+' '+num;
    return g2.round&&g2.round!=='نصف النهائي'?short+' · '+g2.round:short; };
  let html=`<div class="round-nav">
    <button type="button" class="round-arrow" data-round-nav="-1" ${idx===0?'disabled':''} aria-label="الجولة السابقة" title="الجولة السابقة">›</button>
    <h3 class="round-title">${esc(title)}</h3>
    <button type="button" class="round-arrow" data-round-nav="1" ${idx===groups.length-1?'disabled':''} aria-label="الجولة التالية" title="الجولة التالية">‹</button></div>
    <p class="round-sub"><b>${g.ms.length===1?'مباراة واحدة':g.ms.length===2?'مباراتان':g.ms.length+' مباريات'}</b> · ${esc(dateTxt)}${matchTab==='upcoming'&&noPred?` · ${noPred} بدون توقع`:''}</p>
    <div class="round-pills">${groups.map((g2,i)=>`<button class="round-pill ${i===idx?'on':''}" data-round="${esc(g2.key)}">${esc(pill(g2))}</button>`).join('')}</div>`;
  const days={}; g.ms.forEach(m=>{(days[dayKey(m.kickoff)]=days[dayKey(m.kickoff)]||[]).push(m)});
  html+=Object.values(days).map(ms=>`<h3 class="day">${esc(dayLabel(ms[0].kickoff))}</h3>`+ms.map(matchCard).join('')).join('');
  // التحديث الدوري كل 30 ثانية لا يمسح أرقام توقع كتبها المستخدم ولم يحفظها
  const typed={};
  document.querySelectorAll('#matches input[id^="h-"],#matches input[id^="a-"]')
    .forEach(inp=>{ if(inp.value!=='') typed[inp.id]=inp.value; });
  const jokersOn=new Set([...document.querySelectorAll('#matches [data-joker].on')].map(b=>b.dataset.joker));
  $('#matches').innerHTML=html;
  for(const [id,v] of Object.entries(typed)){ const inp=document.getElementById(id); if(inp&&!inp.disabled) inp.value=v; }
  jokersOn.forEach(id=>{ const b=document.querySelector(`#matches [data-joker="${CSS.escape(id)}"]`);
    if(b&&!b.classList.contains('on')){ b.classList.add('on'); b.textContent='🃏 الجوكر مفعّل'; } });
  // مركّز زر الجولة المختارة في سطر الأزرار عند الفتح أو التنقل فقط، لا مع كل تحديث
  const centerKey=comp+'|'+matchTab+'|'+selRound;
  if(centeredRound!==centerKey){ centeredRound=centerKey;
    const box=document.querySelector('.round-pills'), on=box&&box.querySelector('.round-pill.on');
    if(box&&on) requestAnimationFrame(()=>{ const b=box.getBoundingClientRect(), p=on.getBoundingClientRect();
      box.scrollBy({left:(p.left+p.width/2)-(b.left+b.width/2),behavior:'smooth'}); }); }
  document.querySelectorAll('[data-round]').forEach(b=>b.onclick=()=>{selRound=b.dataset.round;renderMatches();});
  document.querySelectorAll('[data-round-nav]').forEach(b=>b.onclick=()=>{const n=idx+ +b.dataset.roundNav;
    if(groups[n]){selRound=groups[n].key;renderMatches();}});
  document.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>savePred(b.dataset.save));
  document.querySelectorAll('[data-joker]').forEach(b=>b.onclick=()=>{
    b.classList.toggle('on'); b.textContent=b.classList.contains('on')?'🃏 الجوكر مفعّل':'🃏 جوكر الشهر'; });
}
function matchCard(m){
  const p=myPreds[m.id], st=predState(m), pts=points(p,m), lpts=livePoints(p,m);
  const live=m.status==='live'?`<div class="live">${esc(liveLabel(m))}</div>`:'';
  const logo=(url,name)=>{const src=logoFor(name)||url;return src?`<img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="no-logo">${esc(teamName(name).slice(0,1))}</span>`;};
  let center='', below='';
  if(st==='open'){
    center=`<div class="boxes">
      <input inputmode="numeric" pattern="[0-9]*" maxlength="2" id="h-${m.id}" value="${p?p.home_goals:''}" placeholder="0" aria-label="توقع ${esc(teamName(m.home_team))}">
      <span class="dash">-</span>
      <input inputmode="numeric" pattern="[0-9]*" maxlength="2" id="a-${m.id}" value="${p?p.away_goals:''}" placeholder="0" aria-label="توقع ${esc(teamName(m.away_team))}"></div>`;
    below=`<div class="predict-actions">
      <button class="joker ${p?.is_joker?'on':''}" data-joker="${m.id}">${p?.is_joker?'🃏 الجوكر مفعّل':'🃏 جوكر الشهر'}</button>
      <button class="save-btn" data-save="${m.id}">${p?'تعديل التوقع':'احفظ التوقع'}</button></div>
      <p class="when">${closesIn(m)}</p>`;
  }else if(st==='notyet'){
    center=`<div class="boxes">
      <input inputmode="numeric" pattern="[0-9]*" maxlength="2" disabled placeholder="0" aria-label="توقع ${esc(teamName(m.home_team))}">
      <span class="dash">-</span>
      <input inputmode="numeric" pattern="[0-9]*" maxlength="2" disabled placeholder="0" aria-label="توقع ${esc(teamName(m.away_team))}"></div>`;
    below=`<p class="when">🔒 التوقعات تفتح قبل الجولة بيوم: ${fmtDate(new Date(opensAt(m)).toISOString())} بتوقيت الرياض</p>`;
  }else if(m.status==='scheduled'){
    // أُقفل قبل البداية بدقيقة والمباراة لم تبدأ بعد: لا نتيجة مخترعة
    center=`<div class="boxes">
      <input inputmode="numeric" pattern="[0-9]*" maxlength="2" disabled value="${p?p.home_goals:''}" placeholder="0" aria-label="توقع ${esc(teamName(m.home_team))}">
      <span class="dash">-</span>
      <input inputmode="numeric" pattern="[0-9]*" maxlength="2" disabled value="${p?p.away_goals:''}" placeholder="0" aria-label="توقع ${esc(teamName(m.away_team))}"></div>`;
    below=`<p class="when">🔒 أُقفل التوقع قبل بداية المباراة بدقيقة${p?` · توقعك: ${p.home_goals} - ${p.away_goals}${p.is_joker?' 🃏':''}`:' · ما توقعت هذي المباراة'}</p>`;
  }else{
    center=`<div class="score">${m.home_score??0} - ${m.away_score??0}${live}</div>`;
    below=`<p class="when">${p?`توقعك: ${p.home_goals} - ${p.away_goals}${p.is_joker?' 🃏':''}`:'ما توقعت هذي المباراة'}${pts!=null?` • نقاطك: <b>${pts}</b>`:lpts!=null?` • نقاطك الحالية: <b>${lpts}</b>`:''}${m.status==='finished'?' • انتهت':''}</p>`;
  }
  return `<div class="match">
    <div class="match-top"><span class="match-when">${fmtDate(m.kickoff)}</span>
    <span class="comp-badge">${esc(COMP_FULL[m.competition]||m.competition)}${m.round_label?' · '+esc(roundName(m.round_label)):''}</span></div>
    <span class="mine">توقعي</span>
    <div class="teams">
      <div class="team">${logo(m.home_logo,m.home_team)}<div>${esc(teamName(m.home_team))}</div></div>
      ${center}
      <div class="team">${logo(m.away_logo,m.away_team)}<div>${esc(teamName(m.away_team))}</div></div>
    </div>${below}</div>`;
}
async function savePred(id){
  const h=$('#h-'+CSS.escape(id)).value, a=$('#a-'+CSS.escape(id)).value;
  const joker=document.querySelector(`[data-joker="${CSS.escape(id)}"]`)?.classList.contains('on')||false;
  if(h===''||a==='') return alert('اكتب الرقمين بالمربعين');
  const row={match_id:id,home_goals:+h,away_goals:+a,is_joker:joker};
  try{
    if(demo){
      const m=matches.find(x=>x.id===id);
      if(predState(m)!=='open') throw new Error('التوقع مقفل');
      const d=demoDB.get(); d.preds[user.id]=d.preds[user.id]||{};
      if(joker && Object.entries(d.preds[user.id]).some(([mid,p])=>p.is_joker&&mid!==id))
        throw new Error('الجوكر مستخدم هذا الشهر');
      d.preds[user.id][id]=row; demoDB.set(d);
    }else{
      const {error}=await sb.from('predictions').upsert({user_id:user.id,...row},{onConflict:'user_id,match_id'});
      if(error) throw error; // قفل الجولة والجوكر تفرضهما قاعدة البيانات
    }
    myPreds[id]=row; renderMatches(); renderAccount(); alert('انحفظ توقعك ✅');
  }catch(e){ alert(e.message||'ما انحفظ التوقع'); }
}

// ---------- الترتيب ----------
function renderStandings(){
  const rows=standings.filter(s=>s.competition===standComp);
  if(['super','king'].includes(standComp)){
    const ms=matches.filter(m=>m.competition===standComp).sort((a,b)=>+new Date(a.kickoff)-+new Date(b.kickoff));
    $('#standings').innerHTML=ms.length?ms.map((m,i)=>`${i===0||ms[i-1].round_label!==m.round_label?`<h3 class="round">${esc(COMP_FULL[standComp])} · ${esc(roundName(m.round_label))}</h3>`:''}<div class="match"><div class="when">${esc(roundName(m.round_label))}</div>
      <div class="teams"><div class="team">${(logoFor(m.home_team)||m.home_logo)?`<img src="${esc(logoFor(m.home_team)||m.home_logo)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}${esc(teamName(m.home_team))}</div>
      <div class="score">${m.status==='scheduled'?'ضد':`${m.home_score??0} - ${m.away_score??0}`}${m.status==='live'?`<div class="live">${esc(liveLabel(m))}</div>`:''}</div>
      <div class="team">${(logoFor(m.away_team)||m.away_logo)?`<img src="${esc(logoFor(m.away_team)||m.away_logo)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}${esc(teamName(m.away_team))}</div></div><div class="when">${fmtDate(m.kickoff)}</div></div>`).join('')
      :'<p class="empty">مسار البطولة يظهر أول ما تنشر مبارياتها من المصدر.</p>';
    return;
  }
  if(!rows.length){ $('#standings').innerHTML='<p class="empty">الترتيب ما وصل من المصدر بعد.</p>'; return; }
  const groups={}; rows.forEach(r=>{(groups[r.group_label||'الترتيب']=groups[r.group_label||'الترتيب']||[]).push(r)});
  $('#standings').innerHTML=Object.entries(groups).sort((a,b)=>a[0].localeCompare(b[0],'ar')).map(([g,rs])=>`<h3 class="round">${esc(groupName(g))}</h3>
    <table><tr><th>#</th><th>الفريق</th><th>لعب</th><th>فاز</th><th>تعادل</th><th>خسر</th><th>له</th><th>عليه</th><th>الفرق</th><th>النقاط</th></tr>
    ${rs.sort((a,b)=>a.position-b.position).map(r=>`<tr class="${isSaudiTeam(r.team)?'saudi':''}"><td>${r.position}</td>
      <td class="teamcell">${(logoFor(r.team)||r.logo)?`<img src="${esc(logoFor(r.team)||r.logo)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}${esc(teamName(r.team))}</td>
      <td>${r.played}</td><td>${r.won}</td><td>${r.drawn}</td><td>${r.lost}</td><td>${r.gf}</td><td>${r.ga}</td>
      <td>${r.gf-r.ga}</td><td><b>${r.points}</b></td></tr>`).join('')}</table>`).join('');
}

// ---------- النجوم والحساب ----------
document.querySelectorAll('[data-star]').forEach(b=>b.onclick=()=>{
  starMode=b.dataset.star;
  document.querySelectorAll('[data-star]').forEach(x=>x.classList.toggle('on',x===b)); renderStars(); });
$('#starMonth').value=riyadhYM(new Date().toISOString());
$('#starMonth').onchange=renderStars;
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
    }
  }catch(e){ box.innerHTML='<p class="empty">ما قدرنا نجلب أسماء المشتركين الحين.</p>'; return; }
  firstMemberId=demo?null:(names[0]?.id||null); // أقدم مشترك = عبدالله، وبه تُعرف صلاحيته فيُعاد رسم القسم بزر الطرد
  const admin=isAdmin();
  box.innerHTML=names.length?`<table><tr><th>#</th><th>الاسم</th>${admin?'<th></th>':''}</tr>
    ${names.map((r,i)=>`<tr><td>${i+1}</td><td class="teamcell">${avatarOf(r)}${esc(r.display_name)}${r.self?' <span class="me-badge">أنت</span>':''}</td>${admin?`<td>${(r.self||r.id===firstMemberId)?'':`<button class="kick-btn" data-kick="${esc(r.id)}" data-name="${esc(r.display_name)}">طرد</button>`}</td>`:''}</tr>`).join('')}</table>`
    :'<p class="empty">لسا ما فيه مشتركون.</p>';
  const cnt=$('#membersCount'); if(cnt) cnt.textContent=names.length;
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
async function renderStars(){
  renderMembers();
  let rows=[];
  if(demo){
    const d=demoDB.get();
    rows=Object.entries(d.users).map(([email,u])=>{
      let pts=0,n=0;
      for(const [mid,p] of Object.entries(d.preds[email]||{})){
        const m=matches.find(x=>x.id===mid); if(!m) continue;
        if(starMode==='month' && riyadhYM(m.kickoff)!==$('#starMonth').value) continue;
        const v=points(p,m); if(v!=null){pts+=v;n++;} }
      return {display_name:u.name,avatar_type:u.avatar_type,favorite_team:u.favorite_team,points:pts,predictions:n}; }).sort((a,b)=>b.points-a.points);
  }else{
    const {data,error}=await sb.rpc('leaderboard',{p_month:starMode==='month'?$('#starMonth').value:null});
    if(error){ $('#stars').innerHTML='<p class="empty">'+esc(error.message)+'</p>'; return; }
    rows=data||[];
    // الصورة جنب الاسم: الأسماء ما تتكرر، فنربطها من profiles
    try{ const byName=Object.fromEntries((await fetchProfiles()).map(r=>[r.display_name,r]));
      rows=rows.map(r=>({...r,avatar_type:byName[r.display_name]?.avatar_type,
        favorite_team:byName[r.display_name]?.favorite_team})); }catch{}
  }
  $('#stars').innerHTML=rows.length?`<table><tr><th>#</th><th>الاسم</th><th>النقاط</th><th>توقعات محسوبة</th></tr>
    ${rows.map((r,i)=>`<tr><td>${i+1}</td><td class="teamcell">${avatarOf(r)}${i===0?'⭐ ':''}${esc(r.display_name)}</td>
    <td><b>${r.points}</b></td><td>${r.predictions}</td></tr>`).join('')}</table>`
    :'<p class="empty">لسا ما فيه نقاط محسوبة.</p>';
}
function renderAccount(){
  const month=riyadhYM(new Date().toISOString());
  let season=0,mon=0,count=0,jokerUsed=false;
  for(const [mid,p] of Object.entries(myPreds)){
    count++; const m=matches.find(x=>x.id===mid); if(!m) continue;
    if(p.is_joker && riyadhYM(m.kickoff)===month) jokerUsed=true;
    const v=points(p,m); if(v!=null){season+=v; if(riyadhYM(m.kickoff)===month) mon+=v;}
  }
  $('#accStats').innerHTML=`
    <div><b>${season}</b>نقاط الموسم</div><div><b>${mon}</b>نقاط الشهر</div>
    <div><b>${count}</b>عدد توقعاتك</div><div><b>${jokerUsed?'مستخدم 🃏':'متاح 🃏'}</b>جوكر الشهر</div>`;
}

// استئناف الجلسة
(async()=>{
  if(demo){ const email=localStorage.getItem('demoUser');
    if(email){ const d=demoDB.get(); if(d.users[email]){ user={id:email,email}; profile={display_name:d.users[email].name,avatar_type:d.users[email].avatar_type,favorite_team:d.users[email].favorite_team}; enter(); } }
  }else{ const {data}=await sb.auth.getSession();
    if(data.session){ user=data.session.user; enter(); } }
})();
