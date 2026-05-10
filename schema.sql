
create table wrestlers (
  id uuid primary key default gen_random_uuid(),
  name text,
  rating integer,
  salary integer,
  is_champion boolean default false
);

create table leagues (
  id uuid primary key default gen_random_uuid(),
  name text
);

create table rosters (
  id uuid primary key default gen_random_uuid(),
  league_id uuid,
  user_id uuid,
  wrestler_id uuid
);

create table rivalries (
  id uuid primary key default gen_random_uuid(),
  league_id uuid,
  wrestler_a uuid,
  wrestler_b uuid,
  stake_amount integer default 0
);
