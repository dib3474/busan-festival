# 구현 계획서 - 부산 축제 정보 웹사이트 (Next.js & Tailwind CSS)

본 문서는 공공 API를 활용하여 부산 축제 정보를 제공하는 Next.js 기반 웹사이트의 상세 구현 계획을 설명합니다. 이 계획서는 사용자의 승인을 얻은 후 실행에 옮깁니다.

---

## 1. 개요 및 목표

### 1.1 개요
- 부산 축제 공공 API의 데이터를 사용하여 사용자 친화적이고 미려한 반응형 웹 서비스를 개발합니다.
- Next.js의 App Router 기능을 십분 활용하고, Tailwind CSS를 이용해 다크모드 및 모던한 UI를 구축하며, Vercel을 통한 무중단 배포를 목표로 합니다.

---

## 2. 사용자 검토 요구사항 (User Review Required)

> [!IMPORTANT]
> **지도 라이브러리 선택**:
> 본 계획서에서는 별도의 API 키 발급이 불필요하고 즉시 사용 가능한 **Leaflet.js** (OpenStreetMap 기반)를 기본 지도 라이브러리로 제안합니다. 만약 더욱 정밀한 한국 로컬 지도가 필요하시다면 Kakao Map 이나 Naver Map API 키를 제공해주셔야 합니다.

> [!TIP]
> **API 캐싱 및 정적 생성 (ISR)**:
> 공공 API의 특성상 응답 속도가 다소 불안정할 수 있으므로, Next.js의 ISR (Incremental Static Regeneration) 기능을 활용하여 1시간~24시간 주기로 데이터를 백그라운드에서 캐싱 및 업데이트하는 방식을 채택합니다.

---

## 3. 개방형 질문 (Open Questions)

> [!NOTE]
> 1. 기본 지도 서비스로 API 키가 필요 없는 Leaflet.js를 사용해도 괜찮으신가요? 아니면 Kakao Map 또는 Naver Map API 키를 사용하시겠습니까?
> 2. 한국어 외에 다국어(영어 등 API 데이터 내 존재)도 추가적으로 지원하는 고도화가 필요한가요? (초기 개발은 한국어 기반으로 진행 예정)

---

## 4. 상세 변경 계획 (Proposed Changes)

현재 프로젝트 폴더가 비어 있는 상태이므로, Next.js 프로젝트를 초기화한 후 아래 파일 구조를 신규 생성 및 수정합니다.

### 4.1 프로젝트 초기 구성
- `create-next-app` CLI를 실행하여 React, Next.js, Tailwind CSS, TypeScript 개발 환경을 초기 설정합니다.

### 4.2 파일별 구현 세부 정보

#### [NEW] [types/festival.ts](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/types/festival.ts)
- 공공 API 응답 형식을 정의하고 프론트엔드에서 안전하게 다룰 수 있도록 TypeScript 인터페이스를 설계합니다.

#### [NEW] [utils/api.ts](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/utils/api.ts)
- 부산 축제 API 호출 로직을 구현합니다.
- 축제 제목 정규화(예: `부산바다축제(한,영, ...)` -> `부산바다축제`) 및 장애인 편의 사항 데이터 파싱 유틸리티를 포함합니다.

#### [NEW] [components/Header.tsx](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/components/Header.tsx) & [Footer.tsx](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/components/Footer.tsx)
- 상단 네비게이션(다크모드 토글 포함) 및 하단 푸터를 작성합니다.

#### [NEW] [components/FestivalCard.tsx](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/components/FestivalCard.tsx)
- 카드 레이아웃 컴포넌트: 구군 태그, 기간, 썸네일, 슬로건 노출 및 호버 마이크로 인터랙션 적용.

#### [NEW] [components/FestivalList.tsx](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/components/FestivalList.tsx)
- 통합 검색창 및 필터 칩 영역(구군, 계절, 무료/유료, 배리어 프리 여부)과 카드 리스트를 조합하여 렌더링하는 클라이언트 컴포넌트.

#### [NEW] [components/FestivalMap.tsx](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/components/FestivalMap.tsx)
- Leaflet을 활용하여 상세 페이지 및 지도 페이지에서 축제 위치를 마커로 시각화하는 지도 컴포넌트.

#### [NEW] [app/layout.tsx](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/app/layout.tsx)
- 웹 폰트(Pretendard/Inter) 설정 및 HTML 메타데이터 정의, Global CSS 연동.

#### [NEW] [app/page.tsx](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/app/page.tsx)
- 히어로 섹션, 오늘 날짜 기준 진행 중이거나 가장 가까운 시일 내에 개최되는 축제 하이라이트 노출.

#### [NEW] [app/festivals/page.tsx](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/app/festivals/page.tsx)
- 전체 축제 검색 및 필터링 페이지.

#### [NEW] [app/festival/[id]/page.tsx](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/app/festival/%5Bid%5D/page.tsx)
- 개별 축제의 상세 정보 페이지. 다이나믹 메타데이터 생성(`generateMetadata`) 적용 및 스크립트 기반 카카오/네이버 길찾기 연동.

#### [NEW] [app/map/page.tsx](file:///Users/suho/Library/CloudStorage/SynologyDrive-Repository/Coding/Projects/busan-festival/src/app/map/page.tsx)
- 지도 기반 탐색 페이지. 부산 전체 지도에 모든 축제 마커 표시 및 축제 카드 연동.

---

## 5. 검증 계획 (Verification Plan)

### 5.1 빌드 및 컴파일 테스트
- TypeScript 타입 에러 체크: `npm run lint`
- 빌드 최적화 및 정적 사이트 생성 검증: `npm run build`

### 5.2 수동 기능 검증
1. 로컬 개발 서버 실행 (`npm run dev`) 후 브라우저 접속.
2. 메인 페이지 히어로 섹션 및 하이라이트 정상 로딩 및 디자인 확인.
3. 축제 목록 페이지에서 검색어 입력 및 다양한 필터 칩(구군, 무료 여부, 배리어 프리 등) 동적 작동 확인.
4. 상세 정보 페이지 진입 시 고화질 이미지 렌더링, 지도 표시, 교통정보 등 가독성 확인.
5. 모바일 화면(반응형 레이아웃) 및 다크모드 대응성 테스트.
