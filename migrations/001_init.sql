-- IVEC portal: base schema (colleges, student registrations, exams, results).
-- Courses live in data/courses.ts; tables refer to them by slug.
-- Every table has RLS on with no policies: only the server (secret key) can read or write.

create extension if not exists pgcrypto;

-- ── Accounts ────────────────────────────────────────────────
create table admins (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  name text not null default '',
  password_hash text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table colleges (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  center_code text not null,                -- e.g. "IVEC-1001"; its last two digits go into the enrollment number
  address text not null default '',
  district text not null default '',
  state text not null default '',
  pincode text not null default '',
  principal_name text not null default '',
  phone text not null default '',
  email text not null default '',
  username text not null unique,
  password_hash text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
create unique index colleges_center_code_key on colleges (lower(center_code));

-- ── Numbering ───────────────────────────────────────────────
-- One counter per prefix; next_number() is atomic, so two requests never get the same number.
create table number_counters (
  prefix text primary key,
  last_value integer not null default 0
);

create or replace function next_number(p_prefix text) returns integer
language sql as $$
  insert into number_counters (prefix, last_value) values (p_prefix, 1)
  on conflict (prefix) do update set last_value = number_counters.last_value + 1
  returning last_value;
$$;

-- ── Subjects ────────────────────────────────────────────────
create table subjects (
  id uuid primary key default gen_random_uuid(),
  course_slug text not null,
  year_no smallint not null check (year_no between 1 and 6),
  code text not null,
  name text not null,
  theory_max smallint not null check (theory_max >= 0),
  practical_max smallint not null check (practical_max >= 0),
  ca_max smallint not null check (ca_max >= 0),
  sort_order smallint not null default 0,
  created_at timestamptz not null default now(),
  constraint subjects_total_100 check (theory_max + practical_max + ca_max = 100)
);
create unique index subjects_course_code_key on subjects (course_slug, lower(code));
create index subjects_course_year_idx on subjects (course_slug, year_no);

-- ── Student registrations ───────────────────────────────────
create table student_registrations (
  id uuid primary key default gen_random_uuid(),
  college_id uuid not null references colleges(id) on delete restrict,
  course_slug text not null,
  academic_session text not null,            -- "2023-2024"
  enrollment_no text not null unique,
  status text not null default 'pending' check (status in ('pending', 'query', 'approved', 'rejected')),
  admin_remark text not null default '',

  candidate_name text not null,
  father_name text not null,
  mother_name text not null,
  dob date not null,
  gender text not null,
  category text not null,
  aadhaar_no text not null,
  mobile text not null,
  email text not null default '',
  address text not null,
  district text not null,
  state text not null,
  pincode text not null,
  education jsonb not null default '[]'::jsonb,

  photo_url text not null,
  signature_url text not null,
  aadhaar_url text not null,
  marksheet_10th_url text not null,
  marksheet_12th_url text not null default '',

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  approved_at timestamptz
);
create index sr_college_idx on student_registrations (college_id, created_at desc);
create index sr_status_idx on student_registrations (status);
create index sr_course_session_idx on student_registrations (course_slug, academic_session);
create index sr_lookup_idx on student_registrations (enrollment_no, dob);

-- ── Exams ───────────────────────────────────────────────────
create table exam_sessions (
  id uuid primary key default gen_random_uuid(),
  course_slug text not null,
  year_no smallint not null check (year_no between 1 and 6),
  academic_session text not null,            -- "2023-2024"; also gives the roll-number year part
  session_label text not null,               -- "MAR 2023 TO APR 2024"
  exam_year_label text not null,             -- "2024"
  created_at timestamptz not null default now(),
  unique (course_slug, year_no, academic_session)
);

create table datesheet_entries (
  exam_session_id uuid not null references exam_sessions(id) on delete cascade,
  subject_id uuid not null references subjects(id) on delete cascade,
  exam_date date not null,
  shift text not null,
  primary key (exam_session_id, subject_id)
);

-- One row per student per year of the course: roll number, admit card and result.
create table exam_entries (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null references student_registrations(id) on delete cascade,
  exam_session_id uuid not null references exam_sessions(id) on delete restrict,
  year_no smallint not null,
  roll_no text not null unique,
  result_published_at timestamptz,
  created_at timestamptz not null default now(),
  unique (registration_id, year_no)
);
create index ee_session_idx on exam_entries (exam_session_id);

create table marks (
  exam_entry_id uuid not null references exam_entries(id) on delete cascade,
  subject_id uuid not null references subjects(id) on delete restrict,
  theory smallint check (theory >= 0),
  practical smallint check (practical >= 0),
  ca smallint check (ca >= 0),
  updated_at timestamptz not null default now(),
  primary key (exam_entry_id, subject_id)
);

-- ── Lock everything to the server ───────────────────────────
alter table admins enable row level security;
alter table colleges enable row level security;
alter table number_counters enable row level security;
alter table subjects enable row level security;
alter table student_registrations enable row level security;
alter table exam_sessions enable row level security;
alter table datesheet_entries enable row level security;
alter table exam_entries enable row level security;
alter table marks enable row level security;
revoke execute on function next_number(text) from public, anon, authenticated;
