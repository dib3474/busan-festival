# 제품 요구사항 정의서 (PRD) - 부산 축제 정보 웹사이트

본 문서는 부산광역시 축제 open API 데이터를 활용하여, 사용자에게 부산의 다양하고 매력적인 축제 정보를 효과적으로 제공하는 웹 사이트 개발을 위한 요구사항을 정의합니다.

---

## 1. 프로젝트 개요

### 1.1 프로젝트 목표
- 부산에서 열리는 다양한 축제 정보를 한눈에 파악하고 검색할 수 있는 모던하고 아름다운 웹 서비스 구축.
- 공공데이터포털의 부산 축제 API를 실시간 연동 또는 정적 생성(ISR) 방식으로 결합하여 빠르고 최적화된 사용자 경험 제공.
- Next.js(App Router), Tailwind CSS를 기반으로 반응형 웹사이트를 제작하고, Vercel을 활용하여 무중단 배포를 달성.

### 1.2 대상 독자 및 사용자
- 부산 시민 및 부산을 방문하는 국내외 관광객.
- 특정 구군(예: 해운대구, 수영구 등)의 축제나 특정 시즌(봄, 여름, 가을, 겨울)의 축제를 찾고자 하는 사용자.
- 무장애(Barrier-free) 여행 정보를 필요로 하는 교통약자(장애인 편의시설 필터링).

---

## 2. 기술 스택 (Tech Stack)

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (안정적인 타입 정의 및 API 응답 구조 매핑)
- **Styling**: Tailwind CSS, Lucide React (아이콘)
- **State Management / Data Fetching**: React Server Components (기본 데이터 패칭) + Client State (검색/필터링 상태 관리)
- **Map Library**: Leaflet.js (React-Leaflet) 또는 Kakao Map API (별도 키 필요 없는 Leaflet 권장, 단 국내 정밀지도를 위해 Kakao Map도 고려 가능. 초기 개발은 설정이 자유로운 Leaflet으로 진행)
- **Deployment & Hosting**: Vercel

---

## 3. 기능적 요구사항 (Functional Requirements)

### 3.1 메인 화면 (Home Page)
- **비주얼 히어로 섹션 (Hero Section)**:
  - 부산의 대표 축제 이미지(예: 불꽃축제, 바다축제 등)를 활용한 화려하고 역동적인 슬라이더 혹은 와이드 배너.
  - 서비스 정체성을 살린 강력한 카피라이팅 및 즉시 검색할 수 있는 퀵 검색 바.
- **실시간/진행 예정 축제 (Ongoing/Upcoming Festivals)**:
  - 현재 날짜 기준으로 진행 중이거나 가장 가까운 시일 내에 열릴 축제를 우선 노출하는 그리드 카드 레이아웃.
- **구군별 바로가기**:
  - 부산의 16개 구군(GUGUN_NM)을 시각적인 카드나 칩(Chip) 형태로 배치하여 클릭 시 해당 지역 축제로 바로 필터링.

### 3.2 축제 탐색 및 검색/필터링 (Discovery & Search)
- **통합 검색**:
  - 축제명(`MAIN_TITLE`), 슬로건(`TITLE`, `SUBTITLE`), 장소(`PLACE`, `MAIN_PLACE`), 내용(`ITEMCNTNTS`) 내 키워드 검색 지원.
- **다차원 필터링**:
  - **지역별 필터**: 구군 단위(`GUGUN_NM`) 다중 선택 지원.
  - **시기별 필터**: 월별(1월~12월) 또는 사계절(봄/여름/가을/겨울) 기준 필터링.
  - **이용 요금 필터**: 무료(`USAGE_AMOUNT`가 무료 또는 비어있음) / 유료 구분 필터.
  - **접근성 필터 (배리어 프리)**: 장애인 화장실, 휠체어 접근 가능 여부 등 `MIDDLE_SIZE_RM1` 필드 데이터를 분석하여 필터링 지원.
- **정렬 기능**:
  - 개최일 순 (오름차순/내림차순), 가나다순 정렬.

### 3.3 상세 페이지 (Detail Page)
- **비주얼 및 텍스트 정보**:
  - 고화질 대표 이미지(`MAIN_IMG_NORMAL`)를 상단에 배치하고 타이틀, 기간, 장소 노출.
  - 본문 설명(`ITEMCNTNTS`)을 가독성 있게 렌더링 (줄바꿈 및 마크다운 스타일 지원).
- **메타 정보 카드**:
  - 축제 기간 및 시간 (`USAGE_DAY_WEEK_AND_TIME`, `USAGE_DAY`)
  - 장소 및 주소 (`PLACE`, `MAIN_PLACE`, `ADDR1`, `ADDR2`)
  - 연락처 및 홈페이지 (`CNTCT_TEL`, `HOMEPAGE_URL` - 새 창 열기 링크 제공)
  - 이용 요금 (`USAGE_AMOUNT`)
  - 교통 정보 (`TRFC_INFO` - 지하철 및 버스 노선 정리 안내)
  - 편의 시설 및 접근성 안내 (`MIDDLE_SIZE_RM1` 기반 안내 문구 시각화)
- **지도 연동 섹션**:
  - `LAT`(위도)와 `LNG`(경도) 좌표를 활용하여 축제 장소의 위치를 지도로 보여주고, 길 찾기 링크(카카오맵/네이버맵 외부 연동) 제공.

### 3.4 인터랙티브 지도 뷰 (Map View Page / Tab)
- **전체 축제 지도 지도**:
  - 부산 전역 지도를 띄우고, 각 축제 위치에 커스텀 마커 표시.
  - 마커 클릭 시 축제 요약 정보 카드(썸네일 이미지, 축제명, 날짜) 팝업 제공 및 클릭 시 상세 페이지 이동.
  - 현재 지도 화면 범위 내에 있는 축제 목록 동적 필터링 기능.

---

## 4. 비기능적 요구사항 (Non-Functional Requirements)

### 4.1 UI/UX 디자인 & 인터랙션
- **프리미엄 비주얼**:
  - 브라우저 기본 서체를 지양하고 Google Fonts(예: Pretrendard, Inter, 또는 Outfit)를 적용하여 트렌디한 타이포그래피 완성.
  - 유리창 효과(Glassmorphism)와 부드러운 그라데이션 컬러 매치.
  - 다크 모드(Dark Mode) 완벽 지원 (Tailwind `dark:` 클래스 적극 활용).
- **마이크로 애니메이션**:
  - 호버 효과(Hover scale, shadow transition), 카드 리스트 페이드인 (Framer Motion 또는 CSS Transition 사용).
  - 데이터를 불러오는 중일 때의 스켈레톤(Skeleton) UI 제공.

### 4.2 성능 및 SEO
- **서버 사이드 렌더링 (SSR) 및 ISR**:
  - 공공 API 호출 속도가 느릴 수 있으므로 Next.js의 Incremental Static Regeneration (ISR, e.g. 24시간 주기 재검증) 또는 정적 페이지 생성(SSG)을 도입하여 최초 페이지 로딩 속도를 극대화.
- **이미지 최적화**:
  - Next.js의 `<Image>` 컴포넌트를 적용하여 외부 이미지 주소(`MAIN_IMG_NORMAL`, `MAIN_IMG_THUMB`)의 레이지 로딩 및 WebP 변환/리사이징 처리 (Vercel 최적화 설정 포함).
- **SEO 최적화**:
  - 각 상세 페이지별 동적 메타데이터(Title, Meta Description, OpenGraph Image) 적용.
  - 검색 엔진이 색인하기 수월하도록 시맨틱 태그(`header`, `main`, `section`, `article`, `footer`) 구성.

### 4.3 접근성
- 이미지에 적절한 `alt` 속성 부여.
- 스크린 리더 지원을 위한 시맨틱 마크업 및 키보드 네비게이션 대응.

---

## 5. API 분석 및 데이터 매핑 (API Analysis)

### 5.1 호출 API 주소
`https://apis.data.go.kr/6260000/FestivalService/getFestivalKr?serviceKey=${BUSAN_FESTIVAL_API_KEY}&pageNo=1&numOfRows=100&resultType=json`

### 5.2 주요 데이터 필드 정의

| 필드명 | 설명 | 예시 데이터 및 매핑 전략 |
| :--- | :--- | :--- |
| `UC_SEQ` | 축제 고유 ID | 상세 페이지 라우팅의 키 (`/festival/[id]`) 로 사용 |
| `MAIN_TITLE` | 축제 메인 제목 | 언어 코드 및 괄호 제거 가공 필요 (예: "부산바다축제(한,영, ...)" $\rightarrow$ "부산바다축제") |
| `GUGUN_NM` | 담당 구군 이름 | "수영구", "해운대구" 등 필터링 카테고리로 활용 |
| `LAT` / `LNG` | 위도 / 경도 | 지도 마커 렌더링 및 네비게이션 좌표 |
| `PLACE` / `MAIN_PLACE` | 장소 명칭 | 축제 개최 장소 텍스트 정보 제공 |
| `TITLE` / `SUBTITLE` | 슬로건 및 서브 타이틀 | 헤드라인 영역의 데코레이션 텍스트로 활용 |
| `ADDR1` / `ADDR2` | 상세 주소 | 카카오/네이버 길찾기 연동 및 주소 텍스트 |
| `CNTCT_TEL` | 연락처 | `tel:` 링크를 통한 전화 걸기 연동 |
| `HOMEPAGE_URL` | 공식 홈페이지 | 바로가기 아웃링크 연동 |
| `TRFC_INFO` | 교통 안내 정보 | 개행 문자(`\n`) 처리를 포함한 텍스트 렌더링 |
| `USAGE_DAY_WEEK_AND_TIME` | 개최 기간 및 요일 시간 | 축제 일정 검색 및 표시의 핵심 데이터 |
| `USAGE_AMOUNT` | 이용 요금 | 유/무료 구분 및 구체적인 티켓 가격 명시 |
| `MAIN_IMG_NORMAL` / `THUMB` | 이미지 URL | 썸네일 및 디테일 뷰 이미지 렌더링 |
| `ITEMCNTNTS` | 상세 소개글 | 풍부한 텍스트 렌더링 |
| `MIDDLE_SIZE_RM1` | 편의 사항 및 기타 안내 | 배리어 프리(무장애) 여부, 반려동물 동반 가능 정보 파싱 |

---

## 6. 개발 및 구현 계획 (Implementation Plan Roadmap)

### 1단계: 프로젝트 환경 설정
1. `create-next-app`을 통한 Next.js 프로젝트 생성 (TypeScript, Tailwind CSS, App Router 설정).
2. 폴더 구조 설계 (`/src/app`, `/src/components`, `/src/hooks`, `/src/types`, `/src/utils`).
3. Vercel에 초기 레포지토리 연동 및 환경 구성.

### 2단계: 데이터 모델링 및 API Fetching 구현
1. TypeScript 인터페이스 설계 (`types/festival.ts`).
2. API 연동 유틸리티 함수 작성 (`utils/api.ts`).
   - 데이터 가공 로직 추가 (예: 타이틀 정규화, 배리어프리 필드 파싱).
3. ISR(Incremental Static Regeneration) 설정 검토 및 Fetch 옵션 정의.

### 3단계: 공통 디자인 시스템 및 레이아웃 구축
1. Tailwind CSS 테마 커스텀 설정 (부산 바다의 청량함을 담은 Blue 계열 및 다크모드 Slate 계열 조합).
2. 글로벌 헤더(Header), 푸터(Footer), 네비게이션 바 구현.
3. 다크모드 스위치 구현 (localStorage 또는 next-themes 연동).

### 4단계: 개별 페이지 및 기능 구현
1. **메인 화면**: 히어로 섹션, 오늘 개최 중인 축제 하이라이트, 구군별 퀵 네비게이션.
2. **리스트 및 검색 화면**: 통합 검색창, 지역/시기/요금/편의시설 필터 칩, 카드형 축제 리스트 (Skeleton UI 포함).
3. **상세 정보 화면**: 갤러리 섹션, 세부 정보 그리드, 교통정보 카드, 지도(Leaflet) 연동.
4. **지도 뷰 페이지**: 전체 지도를 활용한 마커 클러스터링 및 축제 탐색 기능.

### 5단계: 최적화 및 배포
1. 이미지 외부 도메인 허용 설정 (`next.config.js` 에 `www.visitbusan.net` 추가).
2. 다이나믹 메타데이터 기반 SEO 최적화 완료.
3. Vercel 배포 진행 및 빌드 테스트 검증.
