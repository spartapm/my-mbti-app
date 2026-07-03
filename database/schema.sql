-- IT 부캐 찾기 MBTI 테스트 - Supabase 테이블 스키마
-- Supabase 대시보드의 SQL Editor에서 이 스크립트를 실행하세요.

create table if not exists public.mbti_results (
  id uuid primary key default gen_random_uuid(),
  mbti_type text not null check (mbti_type ~ '^[EI][SN][TF][JP]$'),
  answers jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.mbti_results enable row level security;

-- 누구나(anon) 테스트 결과를 저장할 수 있도록 허용
create policy "Allow public insert" on public.mbti_results
  for insert
  to anon, authenticated
  with check (true);

-- 누구나(anon) 참여자 수 카운트를 위해 조회할 수 있도록 허용
create policy "Allow public read" on public.mbti_results
  for select
  to anon, authenticated
  using (true);
