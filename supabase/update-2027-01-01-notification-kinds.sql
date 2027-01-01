-- أنواع التنبيهات: reminder قبل ساعة، closing باقي خمس دقايق ويقفل التوقع، started بدت المباراة. لا أهداف.
alter table public.sent_notifications add column if not exists kind text not null default 'reminder';
alter table public.sent_notifications drop constraint sent_notifications_pkey;
alter table public.sent_notifications add primary key (user_id, match_id, kind);
