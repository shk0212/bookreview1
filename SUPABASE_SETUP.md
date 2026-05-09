# Supabase 셋업 및 실행 가이드

이 프로젝트를 Supabase와 연동하여 사용하는 방법입니다.

## 1. Supabase 프로젝트 생성
1. [Supabase Dashboard](https://app.supabase.com/)에 접속하여 새 프로젝트를 생성합니다.
2. 프로젝트 생성이 완료되면 **SQL Editor**로 이동합니다.
3. 프로젝트 루트에 있는 `supabase/schema.sql` 파일의 내용을 복사하여 SQL Editor에 붙여넣고 실행(Run)합니다.

## 2. 환경 변수 설정
프로젝트 루트에 `.env.local` 파일을 생성하고 다음 정보를 입력합니다.
(정보는 Supabase Dashboard의 **Project Settings > API** 섹션에서 확인 가능합니다.)

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_anon_key
```

## 3. 의존성 설치 및 실행
터미널에서 다음 명령어를 실행합니다.

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

## 4. Supabase 연동 로직 적용 (진행 예정)
현재 앱은 샘플 데이터를 사용 중입니다. 위 셋업이 완료되면 `lib/supabase.ts`를 생성하고 `app/page.tsx`의 핸들러들을 Supabase API 호출로 교체해야 합니다.

---
**주의:** `books` 테이블에는 `user_id`가 필수로 포함되어 있습니다. 테스트를 위해 로그인이 필요하므로, `auth` 기능을 추가하거나 개발 단계에서는 `user_id`를 선택사항으로 변경할 수 있습니다.
