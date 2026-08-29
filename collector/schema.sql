create table if not exists source_posts (
  id bigserial primary key,
  source_type text not null default 'telegram',
  channel text not null,
  message_id bigint not null,
  published_at timestamptz not null,
  text text not null,
  permalink text,
  source_grade text,
  created_at timestamptz not null default now(),
  unique(channel, message_id)
);

create table if not exists events (
  id bigserial primary key,
  category text not null,
  area text,
  event_time timestamptz,
  confidence numeric(5,2),
  summary text,
  precise_location_redacted boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists event_sources (
  event_id bigint references events(id) on delete cascade,
  source_post_id bigint references source_posts(id) on delete cascade,
  primary key (event_id, source_post_id)
);

create index if not exists source_posts_published_at_idx on source_posts (published_at desc);
create index if not exists events_event_time_idx on events (event_time desc);
