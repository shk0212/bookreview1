# 상세 구현 계획서 - 독서 기록 앱 기능 강화

현재 기본적인 Supabase 연동이 완료된 상태에서, 사용자 경험을 개선하고 기능을 풍부하게 하기 위해 다음과 같은 순서로 구현을 진행합니다.

## 1. 데이터베이스 스키마 확장
- `is_favorite` (boolean): 좋아하는 책 표시 기능
- `status` (text): 독서 상태 관리 (`reading`, `completed`, `wishlist`)
- `supabase/update_schema.sql` 파일을 통해 적용 예정

## 2. 타입 및 모델 업데이트 (`lib/types.ts`)
- `Book` 인터페이스에 `is_favorite`, `status` 필드 추가
- `BookFormState` 및 `defaultFormState` 업데이트
- 독서 상태를 위한 유니온 타입 정의

## 3. UI/UX 컴포넌트 고도화
- **BookCard**: 
  - 카드 상단에 '좋아요(하트)' 토글 버튼 추가
  - 현재 독서 상태에 따른 시각적 뱃지 또는 표시 추가
- **BookFormModal**:
  - 독서 상태 선택 필드 (완독, 읽는 중, 읽고 싶은 책) 추가
  - 즐겨찾기 체크박스/토글 추가
- **BookDetailPanel**:
  - 확장된 필드 정보 표시
- **StatsBar**:
  - 상태별 통계 (읽는 중인 책 수 등) 추가

## 4. 로직 및 상태 관리 업데이트 (`app/page.tsx`)
- `handleSave`: 새로운 필드 저장 및 수정 로직 반영
- `handleToggleFavorite`: 카드에서 즉시 즐겨찾기 상태를 변경할 수 있는 독립적인 핸들러 추가
- 필터링 기능 강화 (필요 시 즐겨찾기만 보기 필터 추가)

## 5. 검증 및 마무리
- Supabase 실시간 업데이트 또는 상태 동기화 확인
- 모바일 반응형 레이아웃 최종 점검
