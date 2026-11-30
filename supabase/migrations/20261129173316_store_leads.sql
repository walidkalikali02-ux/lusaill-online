-- Public intake is server-mediated with the existing LUSAIL_ORDER_INTAKE_KEY.
-- Unsubmitted conversations are never persisted. Anonymous users have no table access.
create schema if not exists lusail_private;
revoke all on schema lusail_private from public;

create table public.leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  market text not null default 'qa' check (market in ('qa','ae','sa','kw')),
  currency_code text not null default 'QAR',
  constraint leads_market_currency check ((market,currency_code) in (('qa','QAR'),('ae','AED'),('sa','SAR'),('kw','KWD'))),
  project_type text not null check (project_type in ('product_store','restaurant','services','migration')),
  current_channel text not null check (current_channel in ('instagram','delivery_apps','platform','none')),
  product_count text not null check (product_count in ('lt_50','50_300','gt_300')),
  payment_methods text[] not null check (cardinality(payment_methods) between 1 and 4 and payment_methods <@ array['cards','knet','apple_pay','cod']::text[]),
  constraint leads_market_payments check (market='kw' or not ('knet'=any(payment_methods))),
  delivery_method text not null check (delivery_method in ('own_driver','delivery_company','pickup','undecided')),
  branding_status text not null check (branding_status in ('ready','logo_only','needs_branding')),
  package text not null check (package in ('launch','identity','custom','help')),
  launch_timeline text not null check (launch_timeline in ('2_weeks','1_month','planning')),
  contact_name text not null check (char_length(contact_name) between 2 and 120),
  whatsapp text not null check (whatsapp ~ '^\+[1-9][0-9]{7,14}$'),
  summary text not null check (char_length(summary) <= 4000),
  transcript jsonb not null check (jsonb_typeof(transcript) = 'array' and jsonb_array_length(transcript) <= 100 and octet_length(transcript::text) <= 60000),
  utm_source text check (char_length(utm_source) <= 200),
  utm_medium text check (char_length(utm_medium) <= 200),
  utm_campaign text check (char_length(utm_campaign) <= 200),
  referrer text check (char_length(referrer) <= 500),
  status text not null default 'new' check (status in ('new','contacted','quoted','won','lost')),
  notes text not null default '' check (char_length(notes) <= 5000),
  source_hash text not null check (source_hash ~ '^[0-9a-f]{64}$')
);
create index leads_created_idx on public.leads (created_at desc, id desc);
create index leads_filters_idx on public.leads (status, package, created_at desc);
create index leads_market_idx on public.leads (market,created_at desc);
create index leads_source_idx on public.leads (source_hash, created_at);
alter table public.leads enable row level security;
revoke all on public.leads from public, anon, authenticated;
grant select on public.leads to authenticated;
grant update (status,notes) on public.leads to authenticated;
create policy leads_admin_read on public.leads for select to authenticated
  using (exists (select 1 from public.cms_admins where user_id = (select auth.uid())));
create policy leads_admin_update on public.leads for update to authenticated
  using (exists (select 1 from public.cms_admins where user_id = (select auth.uid())))
  with check (exists (select 1 from public.cms_admins where user_id = (select auth.uid())));

create function lusail_private.set_lead_updated_at() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin new.updated_at = clock_timestamp(); return new; end;
$$;
revoke all on function lusail_private.set_lead_updated_at() from public;
create trigger leads_updated_at before update on public.leads
for each row execute function lusail_private.set_lead_updated_at();

create table lusail_private.store_intake_settings (
  singleton boolean primary key default true check (singleton),
  key_hash text not null check (key_hash ~ '^[0-9a-f]{64}$')
);
-- Reuses the one-way hash already configured by the existing service_orders migration.
insert into lusail_private.store_intake_settings (key_hash)
values ('02b9340699576e063c9e1b6af07a33ee0a7f4c82effc58a6635d6705b8427f44');
alter table lusail_private.store_intake_settings enable row level security;
revoke all on lusail_private.store_intake_settings from public,anon,authenticated;

create table lusail_private.store_chat_limits (
  client_hash text not null check (client_hash ~ '^[0-9a-f]{64}$'),
  bucket timestamptz not null,
  count integer not null default 1,
  primary key (client_hash,bucket)
);
create index store_chat_limits_bucket_idx on lusail_private.store_chat_limits (bucket);
alter table lusail_private.store_chat_limits enable row level security;
revoke all on lusail_private.store_chat_limits from public,anon,authenticated;

-- A narrow, write-only intake function is privileged because visitors have no account.
-- It authenticates the server secret instead of an auth.uid(), validates typed columns,
-- serializes per-source writes, and never returns a stored record or contact data.
create function lusail_private.submit_store_lead(intake_key text,lead_record jsonb,client_hash text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare existing public.leads; result uuid;
begin
  if intake_key is null or length(intake_key) <> 64 or
     not exists (select 1 from lusail_private.store_intake_settings where key_hash=encode(sha256(convert_to(intake_key,'UTF8')),'hex')) then
    raise insufficient_privilege;
  end if;
  if client_hash is null or client_hash !~ '^[0-9a-f]{64}$' or jsonb_typeof(lead_record) <> 'object' or octet_length(lead_record::text) > 65536 then raise invalid_parameter_value; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(client_hash,0));
  select * into existing from public.leads where id=(lead_record->>'id')::uuid;
  if found then
    if existing.source_hash=client_hash and existing.market=lead_record->>'market' and existing.currency_code=lead_record->>'currency_code' and existing.whatsapp=lead_record->>'whatsapp' and existing.contact_name=lead_record->>'contact_name' and existing.summary=lead_record->>'summary' then return existing.id; end if;
    raise exception using errcode='PT409',message='Request identifier already used';
  end if;
  if (select count(*) from public.leads where source_hash=client_hash and created_at>=now()-interval '1 hour')>=8 then raise exception using errcode='PT429',message='Rate limit exceeded'; end if;
  insert into public.leads (id,market,currency_code,project_type,current_channel,product_count,payment_methods,delivery_method,branding_status,package,launch_timeline,contact_name,whatsapp,summary,transcript,utm_source,utm_medium,utm_campaign,referrer,source_hash)
  values ((lead_record->>'id')::uuid,lead_record->>'market',lead_record->>'currency_code',lead_record->>'project_type',lead_record->>'current_channel',lead_record->>'product_count',array(select jsonb_array_elements_text(lead_record->'payment_methods')),lead_record->>'delivery_method',lead_record->>'branding_status',lead_record->>'package',lead_record->>'launch_timeline',lead_record->>'contact_name',lead_record->>'whatsapp',lead_record->>'summary',lead_record->'transcript',lead_record->>'utm_source',lead_record->>'utm_medium',lead_record->>'utm_campaign',lead_record->>'referrer',client_hash)
  returning id into result;
  return result;
end;
$$;
revoke all on function lusail_private.submit_store_lead(text,jsonb,text) from public;

create function lusail_private.consume_store_chat_quota(intake_key text,client_hash text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare amount integer; current_bucket timestamptz;
begin
  if intake_key is null or length(intake_key)<>64 or not exists (select 1 from lusail_private.store_intake_settings where key_hash=encode(sha256(convert_to(intake_key,'UTF8')),'hex')) then raise insufficient_privilege; end if;
  if client_hash is null or client_hash !~ '^[0-9a-f]{64}$' then raise invalid_parameter_value; end if;
  current_bucket=pg_catalog.date_bin(interval '10 minutes',now(),timestamptz '2000-01-01');
  insert into lusail_private.store_chat_limits values(client_hash,current_bucket,1)
  on conflict on constraint store_chat_limits_pkey do update set count=lusail_private.store_chat_limits.count+1
  returning count into amount;
  return amount<=30;
end;
$$;
revoke all on function lusail_private.consume_store_chat_quota(text,text) from public;

create function lusail_private.purge_expired_store_leads(intake_key text)
returns integer language plpgsql security definer set search_path = '' as $$
declare removed integer;
begin
  if intake_key is null or length(intake_key)<>64 or not exists (select 1 from lusail_private.store_intake_settings where key_hash=encode(sha256(convert_to(intake_key,'UTF8')),'hex')) then raise insufficient_privilege; end if;
  delete from public.leads where created_at < now()-interval '12 months';
  get diagnostics removed=row_count;
  delete from lusail_private.store_chat_limits where bucket<now()-interval '1 day';
  return removed;
end;
$$;
revoke all on function lusail_private.purge_expired_store_leads(text) from public;

-- Public wrappers are SECURITY INVOKER; privileged implementations are outside the API schema.
create function public.submit_store_lead(intake_key text,lead_record jsonb,client_hash text)
returns uuid language sql security invoker set search_path='' as $$select lusail_private.submit_store_lead(intake_key,lead_record,client_hash);$$;
create function public.consume_store_chat_quota(intake_key text,client_hash text)
returns boolean language sql security invoker set search_path='' as $$select lusail_private.consume_store_chat_quota(intake_key,client_hash);$$;
create function public.purge_expired_store_leads(intake_key text)
returns integer language sql security invoker set search_path='' as $$select lusail_private.purge_expired_store_leads(intake_key);$$;
revoke all on function public.submit_store_lead(text,jsonb,text),public.consume_store_chat_quota(text,text),public.purge_expired_store_leads(text) from public;
grant usage on schema lusail_private to anon;
grant execute on function lusail_private.submit_store_lead(text,jsonb,text),lusail_private.consume_store_chat_quota(text,text),lusail_private.purge_expired_store_leads(text) to anon;
grant execute on function public.submit_store_lead(text,jsonb,text),public.consume_store_chat_quota(text,text),public.purge_expired_store_leads(text) to anon;
notify pgrst,'reload schema';
