# 개발자 웹 이력서 ROADMAP

개발자 본인의 이력서를 웹 페이지로 제작하는 프로젝트의 개발 로드맵입니다.

## 기술 스택

| 구분 | 기술 | 용도 |
|------|------|------|
| 마크업 | HTML5 | 이력서 구조 (시맨틱 태그) |
| 스타일 | CSS3 + Tailwind CSS | 레이아웃, 반응형 디자인, 유틸리티 기반 스타일링 |
| 동작 | JavaScript (ES6+) | 다크 모드, 메뉴 토글, 스크롤 애니메이션 등 인터랙션 |

## 이력서 내용 (기본 구성)

- **기본 정보**: 이름, 직무(Frontend / Web Developer), 연락처, 이메일, GitHub, 블로그
- **자기소개**: 3~4줄 요약
- **기술 스택**: HTML, CSS, JavaScript, Tailwind CSS, Git 등
- **경력**: 회사명, 직책, 기간, 주요 업무
- **프로젝트**: 프로젝트명, 설명, 사용 기술, 링크
- **학력 및 교육**
- **자격증 / 수상 경력** (해당 시)

## 개발 단계

### 1단계: 준비 및 기획
- [x] 이력서 내용 정리 (기본 정보, 경력, 프로젝트, 기술 스택) — 샘플 내용으로 작성, 실제 정보로 교체 예정
- [x] 페이지 구성(섹션) 및 디자인 방향 결정
- [x] 프로젝트 폴더 구조 생성

```
resume/
├── index.html
├── css/
│   └── style.css        # Tailwind 빌드 결과 (필요 시)
├── js/
│   └── main.js
├── src/
│   └── input.css        # Tailwind 진입 파일
├── assets/
│   └── images/
├── tailwind.config.js
├── package.json
└── ROADMAP.md
```

### 2단계: 환경 설정
- [x] Tailwind CSS 설치 및 설정 (`tailwind.config.js`의 `content` 경로 지정)
- [x] 빌드 스크립트 작성 (`npm run build:css`, `npm run watch:css`)
- [ ] Git 저장소 초기화 및 `.gitignore` 작성

### 3단계: 마크업 작성 (HTML)
- [x] `header`: 이름, 직무, 간단한 소개
- [x] `section#about`: 자기소개
- [x] `section#skills`: 기술 스택 목록
- [x] `section#experience`: 경력 타임라인
- [x] `section#projects`: 프로젝트 카드
- [x] `section#education`: 학력 및 교육
- [x] `section#sns`: SNS 링크 (GitHub, YouTube, Instagram, LinkedIn, 블로그)
- [x] `footer`: 연락처 및 SNS 링크

### 4단계: 스타일링 (Tailwind CSS)
- [x] 색상 팔레트 및 폰트 설정 (`tailwind.config.js`의 `theme.extend`)
- [x] 공통 레이아웃 (컨테이너, 섹션 여백)
- [x] 섹션별 컴포넌트 스타일링 (카드, 타임라인, 뱃지)
- [x] 반응형 디자인 적용 (`sm:`, `md:`, `lg:` 브레이크포인트)
- [x] 인쇄용 스타일 (`print:` 변형 활용)

### 5단계: 인터랙션 (JavaScript)
- [x] 모바일 네비게이션 메뉴 토글
- [x] 다크 모드 토글 (`localStorage`에 설정 저장)
- [x] 섹션 스크롤 시 활성 메뉴 강조 (IntersectionObserver)
- [ ] 스크롤 등장 애니메이션 (선택)
- [ ] 프로젝트 카드 필터링 (선택)

### 6단계: 최적화 및 검수
- [ ] 크로스 브라우저 테스트 (Chrome, Edge, Firefox, Safari)
- [ ] 모바일/태블릿/데스크톱 반응형 확인
- [ ] 접근성 점검 (alt 텍스트, 키보드 탐색, 명도 대비)
- [ ] Lighthouse 점수 확인 (성능, 접근성, SEO)
- [ ] 오탈자 및 링크 점검

### 7단계: 배포
- [ ] GitHub Pages, Netlify 또는 Vercel 중 배포 환경 선택
- [ ] 커스텀 도메인 연결 (선택)
- [ ] 배포 후 최종 확인 및 README 작성

## 마일스톤 요약

| 마일스톤 | 완료 기준 |
|----------|-----------|
| M1. 기본 골격 | 모든 섹션이 HTML로 작성되어 있음 |
| M2. 스타일 완성 | Tailwind로 데스크톱/모바일 레이아웃 완성 |
| M3. 인터랙션 완성 | 다크 모드, 메뉴 토글 동작 |
| M4. 배포 | 공개 URL에서 정상 동작 |

## 향후 개선 아이디어

- 이력서 PDF 다운로드 기능 (`window.print()` 또는 라이브러리 사용)
- 다국어 지원 (한국어 / 영어)
- 데이터를 JSON 파일로 분리해 내용만 수정하면 자동 렌더링되도록 구성
- 방문자 수 또는 다운로드 횟수 추적
