-- ============================================
-- 易数解惑 - Supabase 数据库初始化
-- 运行方式：在 Supabase Dashboard → SQL Editor 中执行
-- ============================================

-- ──────────────────────────────────────────
-- 1. 用户资料表（扩展 Supabase Auth 的 auth.users）
-- ──────────────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text,
  avatar_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- 新用户注册时自动创建 profile
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, nickname)
  values (new.id, coalesce(new.raw_user_meta_data->>'nickname', '用户'));
  return new;
end;
$$ language plpgsql security definer;

-- 如果 trigger 已存在则先删除
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ──────────────────────────────────────────
-- 2. 占问记录表（通用，支持所有工具类型）
-- ──────────────────────────────────────────
create table if not exists public.divinations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tool_id text not null check (tool_id in ('liuyao', 'meihua', 'bazi', 'ziwei', 'qimen', 'tarot')),
  question text default '',
  category text default 'other',
  custom_category text,
  result jsonb not null default '{}',   -- 存储完整的占问结果（卦象、爻等）
  ai_reading text,                       -- AI 解读文本
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- 索引：按用户查询历史记录
create index if not exists idx_divinations_user_id on public.divinations(user_id);
create index if not exists idx_divinations_user_tool on public.divinations(user_id, tool_id);
create index if not exists idx_divinations_created_at on public.divinations(created_at desc);

-- ──────────────────────────────────────────
-- 3. RLS (Row Level Security) 策略
-- ──────────────────────────────────────────

-- profiles 表
alter table public.profiles enable row level security;

create policy "用户可查看自己的资料"
  on public.profiles for select
  using (auth.uid() = id);

create policy "用户可更新自己的资料"
  on public.profiles for update
  using (auth.uid() = id);

-- divinations 表
alter table public.divinations enable row level security;

create policy "用户可查看自己的占问记录"
  on public.divinations for select
  using (auth.uid() = user_id);

create policy "用户可创建自己的占问记录"
  on public.divinations for insert
  with check (auth.uid() = user_id);

create policy "用户可更新自己的占问记录"
  on public.divinations for update
  using (auth.uid() = user_id);

create policy "用户可删除自己的占问记录"
  on public.divinations for delete
  using (auth.uid() = user_id);

-- ──────────────────────────────────────────
-- 4. updated_at 自动更新
-- ──────────────────────────────────────────
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_profiles_updated_at
  before update on public.profiles
  for each row execute function public.update_updated_at_column();

create trigger update_divinations_updated_at
  before update on public.divinations
  for each row execute function public.update_updated_at_column();
