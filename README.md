# 내 성격에 딱 맞는 IT 부캐 찾기 (IT 부캐 MBTI 테스트)

Next.js 15 (App Router) + Tailwind CSS + Supabase로 만든 IT 직장인 페르소나 MBTI 테스트입니다.

## 시작하기

```bash
npm install
npm run dev
```

`http://localhost:3000` 에서 확인할 수 있습니다.

## Supabase 설정

1. `database/schema.sql` 내용을 Supabase 프로젝트의 SQL Editor에서 실행해 `mbti_results` 테이블과 RLS 정책을 생성하세요.
2. 프로젝트 URL과 Publishable(anon) 키는 `lib/supabase/config.ts`에 직접 하드코딩되어 있습니다 (`docs/supabase-info.md` 참고). 별도의 `.env` 파일은 사용하지 않습니다. 다른 프로젝트를 쓰려면 이 파일의 값을 교체하세요.

## 폴더 구조

- `app/page.tsx` – 메인 화면 (실시간 참여자 수 배너 + CTA)
- `app/test/page.tsx` – 8문항 질문 화면 (진행바, 페이드 전환, 채점 로직)
- `app/result/page.tsx` – 결과 화면 (`/result?type=INTJ` 형태로 공유 가능)
- `data/questions.ts` – 8개 질문/선택지 데이터
- `data/personas.ts` – 16가지 IT 부캐 페르소나 데이터
- `lib/mbti.ts` – E/I, S/N, T/F, J/P 채점 및 동점 처리 로직
- `lib/supabase/config.ts` – Supabase 프로젝트 URL / Publishable 키 (하드코딩)
- `lib/supabase/client.ts`, `lib/supabase/server.ts` – 브라우저/서버용 Supabase 클라이언트
- `lib/supabase/results.ts` – 결과 저장(`submitMbtiResult`) 및 참여자 수 조회(`getParticipantCount`)
- `database/schema.sql` – Supabase 테이블 및 RLS 정책
