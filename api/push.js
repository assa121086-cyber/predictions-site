// تذكير قبل المباراة بساعة لكل من فعّل الإشعارات، حتى لو توقّع.
// يُستدعى كل 15 دقيقة من pg_cron في Supabase، ومحمي بسر CRON_SECRET.
// لا يقرأ ولا يرسل أي توقعات: فقط معرفة وجود توقع لصياغة نص التذكير.
const webpush = require('web-push');

const TEAM_AR = {'Al Hilal':'الهلال','Al Nassr':'النصر','Al Ittihad':'الاتحاد','Al Ahli':'الأهلي','Al Qadsiah':'القادسية','Al Taawoun':'التعاون','Al Ettifaq':'الاتفاق','Neom':'نيوم','NEOM':'نيوم','Neom SC':'نيوم','Al Shabab':'الشباب','Al Khaleej':'الخليج','Al Fayha':'الفيحاء','Al Fateh':'الفتح','Al Riyadh':'الرياض','Al Hazem':'الحزم','Al Kholood':'الخلود','Abha':'أبها','Al Diriyah':'الدرعية','Al Faisaly':'الفيصلي','Al Orubah':'العروبة','Al Akhdoud':'الأخدود','Al Jabalain':'الجبلين','Al Wehda':'الوحدة','Al Ula':'العلا'};
const teamAr = n => TEAM_AR[n] || n;

async function sb(path, opts = {}) {
  const res = await fetch(process.env.SUPABASE_URL + '/rest/v1/' + path, {
    ...opts,
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: 'Bearer ' + process.env.SUPABASE_SERVICE_ROLE_KEY,
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
    },
  });
  if (!res.ok) throw new Error(path + ' -> ' + res.status);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

module.exports = async (req, res) => {
  // إشعار تجريبي فوري عند تفعيل المستخدم للإشعارات من حسابه
  if (req.body && req.body.test) {
    try {
      webpush.setVapidDetails(
        process.env.VAPID_SUBJECT || 'mailto:assa121086@gmail.com',
        process.env.VAPID_PUBLIC_KEY,
        process.env.VAPID_PRIVATE_KEY);
      const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
      const userRes = await fetch(process.env.SUPABASE_URL + '/auth/v1/user', {
        headers: { apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: 'Bearer ' + token },
      });
      if (!userRes.ok) return res.status(401).json({ ok: false, error: 'unauthorized' });
      const user = await userRes.json();
      let subs = await sb(`push_subscriptions?select=id,endpoint,p256dh,auth&user_id=eq.${user.id}`);
      // إذا أرسل الجهاز نقطة اشتراكه، التجريبي له وحده ونتيجته لحاله
      if (req.body.endpoint) subs = subs.filter(x => x.endpoint === req.body.endpoint);
      let sent = 0;
      const results = [];
      for (const sub of subs) {
        const host = (() => { try { return new URL(sub.endpoint).hostname; } catch { return ''; } })();
        try {
          await webpush.sendNotification(
            { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
            JSON.stringify({ title: '🔔 إشعار تجريبي',
              body: 'تمام! إشعارات التذكير شغالة، بيوصلك تنبيه قبل كل مباراة بساعة.',
              url: '/?page=matches' }),
            { TTL: 3600, urgency: 'high' });
          sent++;
          results.push({ host, ok: true, status: 201 });
        } catch (e) {
          results.push({ host, ok: false, status: e.statusCode || 0 });
          if (e.statusCode === 404 || e.statusCode === 410) {
            await sb(`push_subscriptions?id=eq.${sub.id}`, { method: 'DELETE' });
          }
        }
      }
      return res.json({ ok: true, test: true, sent, results });
    } catch (e) {
      return res.status(500).json({ ok: false, error: String(e.message || e) });
    }
  }
  const secret = req.headers['x-cron-secret']
    || (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!process.env.CRON_SECRET || secret !== process.env.CRON_SECRET) {
    return res.status(401).json({ ok: false, error: 'unauthorized' });
  }
  try {
    webpush.setVapidDetails(
      process.env.VAPID_SUBJECT || 'mailto:assa121086@gmail.com',
      process.env.VAPID_PUBLIC_KEY,
      process.env.VAPID_PRIVATE_KEY);

    // ثلاث تنبيهات فقط: قبل ساعة، باقي خمس دقايق ويقفل التوقع، وبدت المباراة.
    // لا إشعارات أهداف أبدًا.
    const now = Date.now();
    const iso = ms => new Date(ms).toISOString();
    const windows = [
      { kind: 'reminder',
        q: `status=eq.scheduled&kickoff=gte.${iso(now + 45 * 60e3)}&kickoff=lte.${iso(now + 75 * 60e3)}` },
      { kind: 'closing',
        q: `status=eq.scheduled&kickoff=gte.${iso(now + 3 * 60e3)}&kickoff=lte.${iso(now + 7 * 60e3)}` },
      { kind: 'started',
        q: `status=in.(scheduled,live)&kickoff=gte.${iso(now - 12 * 60e3)}&kickoff=lte.${iso(now)}` },
    ];
    const found = [];
    for (const w of windows) {
      const rows = await sb('matches?select=id,home_team,away_team,kickoff&' + w.q);
      rows.forEach(m => found.push({ ...m, kind: w.kind }));
    }
    if (!found.length) return res.json({ ok: true, matches: 0, sent: 0 });

    const ids = [...new Set(found.map(m => `"${m.id}"`))].join(',');
    const [subs, preds, sentRows] = await Promise.all([
      sb('push_subscriptions?select=id,user_id,endpoint,p256dh,auth'),
      sb(`predictions?select=user_id,match_id&match_id=in.(${ids})`),
      sb(`sent_notifications?select=user_id,match_id,kind&match_id=in.(${ids})`),
    ]);
    const predicted = new Set(preds.map(p => p.user_id + '|' + p.match_id));
    const alreadySent = new Set(sentRows.map(p => p.user_id + '|' + p.match_id + '|' + (p.kind || 'reminder')));

    const payloadFor = (kind, mine, userId) => {
      const missing = mine.filter(m => !predicted.has(userId + '|' + m.id)).length;
      const names = mine.map(m => `${teamAr(m.home_team)} × ${teamAr(m.away_team)}`).join('، ');
      if (kind === 'started') return JSON.stringify({
        title: mine.length === 1 ? '⚽ بدت المباراة!' : '⚽ بدت المباريات!',
        body: `تراها بدت: ${names}، بالتوفيق!`, url: '/?page=matches' });
      if (kind === 'closing') return JSON.stringify({
        title: '⏳ باقي خمس دقايق ويقفل التوقع!',
        body: missing
          ? `${names}، لحّق سجّل توقعك قبل يقفل الوقت!`
          : `${names}، وتوقعك مسجل ✅ بالتوفيق!`,
        url: '/?page=matches' });
      return JSON.stringify(mine.length === 1
        ? { title: '⏰ باقي ساعة على المباراة!',
            body: missing
              ? `مباراة ${names} تبدأ بعد ساعة، لا تنسَ تسجّل توقعك قبل يقفل الوقت!`
              : `مباراة ${names} تبدأ بعد ساعة، وتوقعك مسجل ✅ بالتوفيق!`,
            url: '/?page=matches' }
        : { title: '⏰ باقي ساعة على المباريات!',
            body: missing
              ? `باقي ساعة على ${mine.length} مباريات، وعندك ${missing} ما توقّعتها بعد، لحّق قبل يقفل الوقت!`
              : `باقي ساعة على ${mine.length} مباريات، وتوقعاتك مسجلة ✅ بالتوفيق!`,
            url: '/?page=matches' });
    };

    // تجميع لكل مستخدم ولكل نوع تنبيه، للكل حتى لو توقّعوا
    const byUserKind = new Map();
    for (const sub of subs) {
      for (const kind of ['reminder', 'closing', 'started']) {
        const mine = found.filter(m => m.kind === kind
          && !alreadySent.has(sub.user_id + '|' + m.id + '|' + kind));
        if (!mine.length) continue;
        const key = sub.user_id + '|' + kind;
        if (!byUserKind.has(key)) byUserKind.set(key, { userId: sub.user_id, kind, subs: [], matches: mine });
        byUserKind.get(key).subs.push(sub);
      }
    }

    let sent = 0, removed = 0;
    for (const { userId, kind, subs: userSubs, matches: mine } of byUserKind.values()) {
      const payload = payloadFor(kind, mine, userId);
      let delivered = false;
      for (const sub of userSubs) {
        try {
          await webpush.sendNotification(
            { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
            payload, { TTL: 3600, urgency: 'high' });
          delivered = true;
        } catch (e) {
          if (e.statusCode === 404 || e.statusCode === 410) {
            await sb(`push_subscriptions?id=eq.${sub.id}`, { method: 'DELETE' });
            removed++;
          }
        }
      }
      if (delivered) {
        sent++;
        await sb('sent_notifications', {
          method: 'POST',
          headers: { Prefer: 'resolution=ignore-duplicates' },
          body: JSON.stringify(mine.map(m => ({ user_id: userId, match_id: m.id, kind }))),
        });
      }
    }
    return res.json({ ok: true, matches: found.length, sent, removed });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e.message || e) });
  }
};
