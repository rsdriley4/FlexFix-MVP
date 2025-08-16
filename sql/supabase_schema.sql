-- Supabase schema for FlexFix

create table if not exists profiles (
  id uuid primary key default uuid_generate_v4(),
  auth_user_id uuid unique,
  email text unique,
  created_at timestamptz default now()
);

create table if not exists injuries (
  id bigserial primary key,
  name text not null,
  description text
);

create table if not exists plans (
  id bigserial primary key,
  injury_id bigint references injuries(id),
  name text not null,
  level text default 'basic',
  is_premium boolean default false
);

create table if not exists exercises (
  id bigserial primary key,
  name text not null,
  video_url text,
  notes text
);

create table if not exists plan_exercises (
  plan_id bigint references plans(id) on delete cascade,
  exercise_id bigint references exercises(id) on delete cascade,
  day_index int not null,
  sets int,
  reps int,
  primary key (plan_id, exercise_id, day_index)
);

create table if not exists user_plans (
  id bigserial primary key,
  profile_id uuid references profiles(id),
  plan_id bigint references plans(id),
  started_at timestamptz default now(),
  active boolean default true
);

create table if not exists progress_logs (
  id bigserial primary key,
  user_plan_id bigint references user_plans(id) on delete cascade,
  exercise_id bigint references exercises(id),
  completed_sets int,
  completed_reps int,
  pain_score int check (pain_score between 0 and 10),
  created_at timestamptz default now()
);
