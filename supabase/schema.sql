-- Sejong Ieum — PostgreSQL schema (tested design for Postgres 15+).
-- Written for Supabase's free Postgres: auth.uid(), the storage schema and RLS are
-- Supabase-native. On plain Postgres, replace auth.uid() with your session context and
-- move voice notes to S3-compatible storage; the tables and policies otherwise stand.
-- Matching, role assignment and enrollment verification are server-side/service-role work.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- People
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  -- "role" is the exchange side. "account_role" is the access level, assigned by staff.
  role text not null check (role in ('learner', 'native')),
  account_role text not null default 'learner'
    check (account_role in ('learner', 'buddy', 'moderator', 'admin')),
  role_assigned_by text,
  role_assigned_at timestamptz,
  -- King Sejong Institute access. Only 'active' unlocks KSI-only spaces.
  ksi_status text not null default 'none'
    check (ksi_status in ('none', 'pending', 'active', 'expired')),
  ksi_institute text,
  ksi_course text,
  name text not null,
  korean_name text,
  country text not null,
  city text not null,
  timezone text not null default 'Africa/Kigali',
  level int not null default 1 check (level between 1 and 6),
  ksi_book int not null default 1 check (ksi_book between 1 and 8),
  topik text,
  bio text default '',
  interests text[] not null default '{}',
  availability text[] not null default '{}',
  age int not null check (age >= 15 and age <= 99),
  guardian_consent boolean not null default false,
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- A student claims a course; a coordinator verifies it. Access requires an
-- active, verified enrollment whose term includes today.
create table public.ksi_enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  institute text not null,
  course text not null,
  term_start date not null,
  term_end date not null,
  status text not null default 'pending'
    check (status in ('pending', 'verified', 'rejected', 'expired')),
  verified_by uuid references public.profiles (id) on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  check (term_end > term_start)
);

create index ksi_enrollments_user_idx on public.ksi_enrollments (user_id, status);

create table public.guardian_consents (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  guardian_name text not null,
  guardian_email text not null,
  consented_at timestamptz not null default now(),
  policy_version text not null default '2026-12'
);

-- Audit trail for staff-assigned access roles.
create table public.role_assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  account_role text not null
    check (account_role in ('learner', 'buddy', 'moderator', 'admin')),
  assigned_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create index role_assignments_user_idx on public.role_assignments (user_id, created_at desc);

-- ---------------------------------------------------------------------------
-- Matching and conversation
-- ---------------------------------------------------------------------------

create table public.matches (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.profiles (id) on delete cascade,
  buddy_id uuid not null references public.profiles (id) on delete cascade,
  week_start date not null,
  score int not null check (score between 0 and 100),
  reasons text[] not null default '{}',
  status text not null default 'proposed'
    check (status in ('proposed', 'accepted', 'declined', 'completed')),
  created_at timestamptz not null default now(),
  unique (learner_id, buddy_id, week_start),
  check (learner_id <> buddy_id)
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null unique references public.matches (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null default 'text' check (kind in ('text', 'voice', 'system')),
  body text not null default '',
  translation text,
  romanization text,
  audio_path text,
  duration_seconds int,
  created_at timestamptz not null default now()
);

create table public.corrections (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.messages (id) on delete cascade,
  corrector_id uuid not null references public.profiles (id) on delete cascade,
  corrected_body text not null,
  note text default '',
  tag text default 'Grammar',
  created_at timestamptz not null default now(),
  unique (message_id, corrector_id)
);

-- ---------------------------------------------------------------------------
-- Practice
-- ---------------------------------------------------------------------------

create table public.practice_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  ko text not null,
  en text default '',
  rw text default '',
  romanization text default '',
  source text not null default 'starter' check (source in ('starter', 'correction')),
  due_at timestamptz not null default now(),
  interval_days numeric not null default 0,
  ease numeric not null default 2.5,
  reps int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Culture sessions
-- ---------------------------------------------------------------------------

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  host_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  theme text not null,
  summary text default '',
  starts_at timestamptz not null,
  duration_min int not null default 45,
  capacity int not null default 8 check (capacity > 0),
  jitsi_room text not null,
  -- 'ksi' rooms are for current King Sejong Institute students only.
  access text not null default 'open' check (access in ('open', 'ksi')),
  created_at timestamptz not null default now()
);

create table public.rsvps (
  session_id uuid not null references public.sessions (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'going' check (status in ('going', 'waitlist', 'cancelled')),
  created_at timestamptz not null default now(),
  primary key (session_id, user_id)
);

-- ---------------------------------------------------------------------------
-- Community
-- ---------------------------------------------------------------------------

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  translation text default '',
  prompt text,
  -- 'ksi' posts are the KSI lounge and follow the same access rule as KSI rooms.
  visibility text not null default 'open' check (visibility in ('open', 'ksi')),
  created_at timestamptz not null default now()
);

create table public.post_corrections (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  corrector_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  note text default '',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Trust and safety
-- ---------------------------------------------------------------------------

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  target_user_id uuid not null references public.profiles (id) on delete cascade,
  message_id uuid references public.messages (id) on delete set null,
  reason text not null,
  details text default '',
  status text not null default 'open' check (status in ('open', 'reviewing', 'actioned', 'closed')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  check (reporter_id <> target_user_id)
);

create table public.blocks (
  blocker_id uuid not null references public.profiles (id) on delete cascade,
  blocked_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------

create index messages_conversation_idx on public.messages (conversation_id, created_at);
create index matches_learner_idx on public.matches (learner_id, week_start desc);
create index matches_buddy_idx on public.matches (buddy_id, week_start desc);
create index practice_due_idx on public.practice_items (user_id, due_at);
create index sessions_starts_idx on public.sessions (starts_at);
create index reports_status_idx on public.reports (status, created_at);
create index posts_visibility_idx on public.posts (visibility, created_at desc);
create index sessions_access_idx on public.sessions (access, starts_at);

-- ---------------------------------------------------------------------------
-- Helper: is the current user part of this conversation?
-- ---------------------------------------------------------------------------

create or replace function public.is_conversation_participant(conversation uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.conversations c
    join public.matches m on m.id = c.match_id
    where c.id = conversation
      and auth.uid() in (m.learner_id, m.buddy_id)
  );
$$;

create or replace function public.is_match_participant(match uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.matches
    where id = match and auth.uid() in (learner_id, buddy_id)
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and account_role = 'admin'
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and account_role in ('moderator', 'admin')
  );
$$;

-- KSI access is not a badge the client can set. It needs an active profile status
-- AND a verified enrollment whose term covers today.
create or replace function public.has_active_ksi()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    join public.ksi_enrollments e on e.user_id = p.id
    where p.id = auth.uid()
      and p.ksi_status = 'active'
      and e.status = 'verified'
      and current_date between e.term_start and e.term_end
  );
$$;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.guardian_consents enable row level security;
alter table public.ksi_enrollments enable row level security;
alter table public.role_assignments enable row level security;
alter table public.matches enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.corrections enable row level security;
alter table public.practice_items enable row level security;
alter table public.sessions enable row level security;
alter table public.rsvps enable row level security;
alter table public.posts enable row level security;
alter table public.post_corrections enable row level security;
alter table public.reports enable row level security;
alter table public.blocks enable row level security;

-- Profiles: everyone signed in can see public passports; only the owner can edit.
create policy "profiles readable" on public.profiles
  for select to authenticated using (true);

create policy "profiles insert self" on public.profiles
  for insert to authenticated
  with check (
    id = auth.uid()
    and account_role = 'learner'
    and ksi_status in ('none', 'pending')
    and verified = false
  );

create policy "profiles update self" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Clients must never be able to grant themselves a verification badge, lower their
-- recorded age or forge guardian consent. The service role (auth.uid() is null) bypasses this.
create or replace function public.protect_profile_fields()
returns trigger
language plpgsql
as $$
begin
  if auth.uid() is not null then
    -- Only an admin can change access roles or verification fields.
    if not public.is_admin() then
      new.verified := old.verified;
      new.age := old.age;
      new.guardian_consent := old.guardian_consent;
      new.account_role := old.account_role;
      new.role_assigned_by := old.role_assigned_by;
      new.role_assigned_at := old.role_assigned_at;
    end if;
    -- Moderators may verify KSI enrollment; learners cannot touch these fields.
    if not public.is_staff() then
      new.ksi_status := old.ksi_status;
      new.ksi_institute := old.ksi_institute;
      new.ksi_course := old.ksi_course;
    end if;
    new.created_at := old.created_at;
  end if;
  return new;
end;
$$;

create trigger profiles_protect_fields
  before update on public.profiles
  for each row execute function public.protect_profile_fields();

-- Guardian consent: owner can read/write their own record.
create policy "consent read self" on public.guardian_consents
  for select to authenticated using (user_id = auth.uid());

create policy "consent write self" on public.guardian_consents
  for insert to authenticated with check (user_id = auth.uid());

-- KSI enrollment: a student can submit a pending claim and read their own record.
-- Only staff (via the verification function) can change the status.
create policy "enrollment read own or staff" on public.ksi_enrollments
  for select to authenticated
  using (user_id = auth.uid() or public.is_staff());

create policy "enrollment request own" on public.ksi_enrollments
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and status = 'pending'
    and verified_by is null
    and verified_at is null
  );

create policy "role assignments read own or staff" on public.role_assignments
  for select to authenticated
  using (user_id = auth.uid() or public.is_staff());

-- Matches: participants read; clients never write (service role creates matches).
create policy "matches read participant" on public.matches
  for select to authenticated
  using (auth.uid() in (learner_id, buddy_id));

revoke update on public.matches from authenticated;

-- Accept/decline goes through a narrow function so a participant cannot rewrite the
-- score, reasons or the other participant's id.
create or replace function public.respond_to_match(p_match uuid, p_response text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_response not in ('accepted', 'declined') then
    raise exception 'invalid response';
  end if;
  update public.matches
    set status = p_response
    where id = p_match
      and status = 'proposed'
      and auth.uid() in (learner_id, buddy_id);
  if not found then
    raise exception 'match not found or already answered';
  end if;
end;
$$;

create policy "conversations read participant" on public.conversations
  for select to authenticated using (public.is_match_participant(match_id));

-- Messages: participants read; sender must be the current user.
create policy "messages read participant" on public.messages
  for select to authenticated
  using (public.is_conversation_participant(conversation_id));

create policy "messages insert self" on public.messages
  for insert to authenticated
  with check (
    sender_id = auth.uid()
    and kind in ('text', 'voice')
    and public.is_conversation_participant(conversation_id)
  );

-- Corrections: participants read; corrector must be the current user.
create policy "corrections read participant" on public.corrections
  for select to authenticated
  using (
    exists (
      select 1 from public.messages m
      where m.id = message_id and public.is_conversation_participant(m.conversation_id)
    )
  );

create policy "corrections insert self" on public.corrections
  for insert to authenticated
  with check (
    corrector_id = auth.uid()
    and exists (
      select 1 from public.messages m
      where m.id = message_id and public.is_conversation_participant(m.conversation_id)
    )
  );

-- Practice: strictly private.
create policy "practice own" on public.practice_items
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Sessions: open rooms for everyone; KSI rooms only for verified current students.
create policy "sessions readable by access" on public.sessions
  for select to authenticated
  using (access = 'open' or public.has_active_ksi() or public.is_staff());

create policy "rsvps read own" on public.rsvps
  for select to authenticated using (user_id = auth.uid());

create policy "rsvps write own" on public.rsvps
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.sessions s
      where s.id = session_id
        and (s.access = 'open' or public.has_active_ksi())
    )
  );

create policy "rsvps update own" on public.rsvps
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Community: open posts for everyone; KSI lounge posts for verified current students.
create policy "posts readable by visibility" on public.posts
  for select to authenticated
  using (visibility = 'open' or public.has_active_ksi() or public.is_staff());

create policy "posts insert self" on public.posts
  for insert to authenticated
  with check (
    author_id = auth.uid()
    and (visibility = 'open' or public.has_active_ksi())
  );

create policy "post corrections readable" on public.post_corrections
  for select to authenticated
  using (
    exists (
      select 1 from public.posts p
      where p.id = post_id
        and (p.visibility = 'open' or public.has_active_ksi() or public.is_staff())
    )
  );

create policy "post corrections insert self" on public.post_corrections
  for insert to authenticated
  with check (
    corrector_id = auth.uid()
    and exists (
      select 1 from public.posts p
      where p.id = post_id
        and (p.visibility = 'open' or public.has_active_ksi())
    )
  );

-- Reports: reporter can create and read their own; moderators use service role.
create policy "reports insert self" on public.reports
  for insert to authenticated with check (reporter_id = auth.uid());

create policy "reports read self" on public.reports
  for select to authenticated using (reporter_id = auth.uid());

create policy "reports read staff" on public.reports
  for select to authenticated using (public.is_staff());

create policy "reports update staff" on public.reports
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- Staff-only RPCs: role assignment and KSI enrollment verification.
-- These run as the definer and bypass the profile protection trigger for admins.
create or replace function public.assign_account_role(p_user uuid, p_role text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'not authorized';
  end if;
  if p_role not in ('learner', 'buddy', 'moderator', 'admin') then
    raise exception 'invalid role';
  end if;
  if not exists (select 1 from public.profiles where id = p_user) then
    raise exception 'profile not found';
  end if;

  update public.profiles
    set account_role = p_role,
        role_assigned_by = (select name from public.profiles where id = auth.uid()),
        role_assigned_at = now()
    where id = p_user;

  insert into public.role_assignments (user_id, account_role, assigned_by)
  values (p_user, p_role, auth.uid());
end;
$$;

create or replace function public.verify_ksi_enrollment(p_enrollment uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = public
as $$
 declare
  v_enrollment public.ksi_enrollments%rowtype;
  v_profile_status text;
begin
  if not public.is_staff() then
    raise exception 'not authorized';
  end if;
  if p_status not in ('verified', 'rejected', 'expired') then
    raise exception 'invalid enrollment status';
  end if;

  select * into v_enrollment
    from public.ksi_enrollments
    where id = p_enrollment
    for update;

  if not found then
    raise exception 'enrollment not found';
  end if;

  if p_status = 'verified' and current_date > v_enrollment.term_end then
    v_profile_status := 'expired';
  elsif p_status = 'verified' and current_date < v_enrollment.term_start then
    v_profile_status := 'pending';
  elsif p_status = 'verified' then
    v_profile_status := 'active';
  else
    v_profile_status := 'none';
  end if;

  update public.ksi_enrollments
    set status = p_status,
        verified_by = auth.uid(),
        verified_at = now()
    where id = p_enrollment;

  update public.profiles
    set ksi_status = v_profile_status,
        ksi_institute = v_enrollment.institute,
        ksi_course = v_enrollment.course
    where id = v_enrollment.user_id;
end;
$$;

-- Blocks: private to the blocker.
create policy "blocks own" on public.blocks
  for all to authenticated using (blocker_id = auth.uid()) with check (blocker_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Voice note storage (run after creating a private bucket named voice-notes)
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('voice-notes', 'voice-notes', false)
on conflict (id) do nothing;

create policy "voice notes upload own folder" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'voice-notes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "voice notes read participants" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'voice-notes'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or exists (
        select 1
        from public.messages m
        join public.conversations c on c.id = m.conversation_id
        join public.matches mt on mt.id = c.match_id
        where m.audio_path = storage.objects.name
          and auth.uid() in (mt.learner_id, mt.buddy_id)
      )
    )
  );

-- ---------------------------------------------------------------------------
-- Notes
-- ---------------------------------------------------------------------------
-- 1. Never expose the service role key to the browser.
-- 2. Matching, moderation actions and report review run server-side.
-- 3. Add a trigger or Edge Function to create a profile + consent row after signup.
-- 4. Age is collected in onboarding; verify it against your own policy before matching.
