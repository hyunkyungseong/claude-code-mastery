# 이력서 전체 디자인 리뉴얼 계획 (다크 · 모던)

## Context
현재 이력서는 라이트 기본의 단순한 카드 레이아웃(`max-w-3xl`, slate/blue)이며 섹션 제목·간격·카드 스타일이 각자 클래스로 흩어져 있다. 사용자는 레퍼런스 이미지(어두운 네이비 배경, 중앙 정렬 큰 볼드 헤드라인, 알약형 CTA 버튼, 글래스 느낌의 플로팅 통계 카드·기술 타일, 노란 숫자 강조)처럼 **다크 모드 중심의 모던하고 세련된 디자인 + 레이아웃/간격 일관성**을 요청했다.

확정된 결정 (AskUserQuestion 답변)
- 다크 기본 + 라이트 토글 유지 (첫 방문은 다크, 토글로 라이트 전환)
- 포인트 컬러: 네이비 + 앰버

변하지 않는 것 (CLAUDE.md 계약)
- 섹션 순서/id: `header`, `#about`, `#skills`, `#experience`, `#projects`, `#education`, `#sns`, `footer`
- `.nav-link` + `href="#섹션id"` + `aria-current` 방식, `#theme-toggle` / `#menu-toggle` / `#mobile-menu` id
- `<head>` 인라인 테마 스크립트는 `defer`/외부 파일로 옮기지 않는다 (내용만 수정)
- Tailwind v3, `darkMode: "class"`, 서버 없이 `index.html` 직접 열기, 이력서 내용은 샘플(홍길동) 유지

## 디자인 시스템 (일관성의 핵심)
**1. 색상은 CSS 변수 토큰으로 정의** — `src/input.css`의 `:root`(라이트)와 `.dark`(다크)에 RGB 값을 두고, `tailwind.config.js`에서 `rgb(var(--c-x) / <alpha-value>)`로 매핑한다. 이러면 HTML에 `dark:` 중복이 없고 `bg-fg/5`, `border-fg/10` 같은 투명도 조합이 두 테마에서 모두 자연스럽게 동작한다.
- `bg`: 다크 `#070c18`(깊은 네이비) / 라이트 `#f8fafc`
- `fg`: 다크 slate-100 / 라이트 slate-900
- `muted`: 다크 slate-400 / 라이트 slate-600 (본문 대비 4.5:1 이상 확인)
- `accent`: 다크 amber-400 / 라이트 amber-700 (흰 배경에서 amber-400은 대비 부족하므로 분리)
- 기존 `brand` 색은 제거하고 사용처(`index.html`, `input.css`의 `.nav-link`)를 모두 토큰으로 교체

**2. 폰트**: Pretendard Variable을 CDN `<link>`(+`preconnect`)로 로드. 지금은 폰트명만 있고 실제 로드가 없다. `tailwind.config.js`의 `fontFamily.sans`를 `"Pretendard Variable", Pretendard, 시스템 폰트` 순으로 변경. 본문에 `word-break: keep-all`(한글 어절 줄바꿈)을 base로 적용.

**3. 간격/레이아웃 규칙** (모든 섹션 동일)
- 컨테이너: `max-w-5xl`, 좌우 패딩 `px-5 sm:px-8` → `.container-page`
- 섹션: 상하 `py-20 md:py-28`, `scroll-mt-28`(플로팅 네비 높이 보정) → `.section`
- 섹션 헤더: 앰버 eyebrow(`01 — About`) + `h2`(`text-3xl md:text-4xl font-bold tracking-tight`) + 하단 `mb-10 md:mb-14` → `.section-eyebrow`, `.section-title` (현재 HTML에 쓰이지만 CSS에 정의되지 않은 `.section-title`을 실제로 정의)
- 카드: `rounded-2xl border border-fg/10 bg-fg/[0.04] p-6 md:p-8 backdrop-blur`, 호버 시 `border-accent/40 -translate-y-0.5` → `.card`
- 카드 간격 `gap-6`, 칩 `.chip`, 알약 버튼 `.btn-pill` / `.btn-ghost`
- 반복 패턴은 `@layer components`에 한 번만 정의하고 HTML에서는 클래스명만 쓴다.

**4. 모션**: `float`(플로팅 타일, 6s 무한), `fade-up`(스크롤 등장) 키프레임을 `tailwind.config.js`에 추가. 모두 `prefers-reduced-motion: reduce`에서 비활성화.

## 섹션별 구성
- **네비**: `sticky top-4`의 둥근 글래스 바(`backdrop-blur-xl bg-bg/60 border-fg/10`). 좌측 아바타+이름+작은 직무 배지, 중앙 메뉴 링크(활성 항목은 알약 하이라이트), 우측 테마 토글(해/달 SVG 아이콘) + "연락하기" 알약 CTA(레퍼런스의 *Let's Talk*). 모바일은 햄버거 아이콘 + 글래스 드롭다운.
- **히어로(`header`)**: 중앙 정렬. "Open to work" 녹색 점 배지 → 큰 헤드라인 "안녕하세요, 프론트엔드 개발자 **홍길동**입니다"(이름만 앰버 그라디언트, `text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight`) → 소개 한 줄 → 알약 CTA 2개("프로젝트 보기" 흰 알약+원형 화살표, "이메일 보내기" 고스트) → 연락처 링크 줄(이모지 📧📱 대신 인라인 SVG). 배경은 네이비 위 앰버/인디고 라디얼 글로우 + 은은한 점 격자(CSS `radial-gradient`, 마스크로 가장자리 페이드). 하단에 레퍼런스처럼 글래스 통계 카드 2~3개(앰버 숫자: 실무 경력 3년+, 핵심 기술 5, 대표 프로젝트 2 — 페이지 내용에서 도출)와 떠다니는 기술 타일(H5, C3, JS, TW, Git; 장식이므로 `aria-hidden`). 데스크톱은 absolute 배치, 모바일은 숨기거나 한 줄 그리드로 정리.
- **#about**: 데스크톱 2열(좌 eyebrow+제목, 우 본문 `text-lg md:text-xl text-muted`, 핵심 키워드만 `text-fg` 강조).
- **#skills**: 5개 기술을 모노그램 타일(레퍼런스의 기술 아이콘 타일 느낌) + 이름 카드 그리드(`grid-cols-2 sm:grid-cols-3 md:grid-cols-5`).
- **#experience**: 세로 타임라인(좌측 라인 + 앰버 점), 카드 안에 회사/직무, 기간 배지, 앰버 불릿 목록.
- **#projects**: 2열 카드. 썸네일 `aspect-[15/8]`+하단 그라디언트 오버레이+호버 시 살짝 확대, 기술은 `.chip`으로 분리, 링크는 `arrow-up-right` 아이콘. 기존 `alt`, `loading="lazy"`, `width/height` 유지.
- **#education**: 2열 카드, 기간은 muted 작은 글씨.
- **#sns**: `sm:grid-cols-2 lg:grid-cols-3` 링크 카드 + 호버 시 화살표 이동. 현재 5개라 3열에서 한 칸이 비므로, 이미 페이지에 있는 `hong@example.com`으로 "이메일" 카드 1개를 추가해 6개로 맞춘다.
- **footer**: 같은 컨테이너 폭, 얇은 구분선, 저작권/이메일 한 줄.
- **접근성**: "본문 바로가기" 스킵 링크, `:focus-visible` 앰버 링, 제목 위계(h1 → h2 → h3), 장식 요소 `aria-hidden`.

## 수정 대상 파일
1. `tailwind.config.js` — 색상 토큰(`bg/fg/muted/accent`), `fontFamily`, `keyframes`/`animation`, 필요 시 `boxShadow`. `content` 경로는 이미 `./index.html`, `./js/**/*.js`라 그대로 둔다.
2. `src/input.css` — `:root`/`.dark` 변수, `@layer base`(body 배경·글자색·`keep-all`·`color-scheme`·focus ring), `@layer components`(`.container-page`, `.section`, `.section-eyebrow`, `.section-title`, `.card`, `.chip`, `.btn-pill`, `.btn-ghost`, `.nav-link[aria-current="true"]` 재정의), 히어로 배경 패턴, 스크롤 등장(`[data-reveal]`), `prefers-reduced-motion`, 인쇄용 스타일(라이트 토큰 복원, 네비/장식 숨김 — 현재 print 규칙은 토큰 방식에서 그대로는 동작하지 않으므로 교체).
3. `index.html` — 전체 마크업 재작성. head: 인라인 스크립트를 `localStorage.theme !== "light"`이면 `dark` 추가(다크 기본)하고 `<html>`에 `js` 클래스도 추가, Pretendard `<link>`, `theme-color` 메타. 스크립트는 `defer` 없이 head에 유지.
4. `js/main.js` — 기존 메뉴 토글/활성 메뉴 강조 로직 재사용. 변경: `applyTheme`에서 `themeToggle.textContent` 제거(아이콘 버튼이므로) 후 `aria-pressed`·`aria-label` 갱신, `data-reveal` 요소용 IntersectionObserver 추가(`prefers-reduced-motion` 시 즉시 표시), 스크롤 시 네비 배경 강화(선택).
5. `css/style.css` — 직접 수정하지 않고 `npm run build:css`로 재생성.
6. `CLAUDE.md` — 아키텍처 절에 색상 토큰 방식, 공용 컴포넌트 클래스, 다크 기본 동작, Pretendard CDN, `data-reveal` 추가 반영(한국어).

## 구현 순서
`tailwind.config.js` → `src/input.css` → `index.html` → `js/main.js` → `npm run build:css` → 브라우저 검증/수정 → `CLAUDE.md`

## 검증
- `npm run build:css` 에러 없이 완료, `css/style.css`에 새 토큰/컴포넌트 클래스(`.card`, `bg-fg/…`)가 포함됐는지 grep 확인
- 브라우저로 `index.html`을 직접 열어(`file://`) 1280px / 768px / 375px 확인
  - 첫 방문(localStorage 비움)에 다크로 뜨고 새로고침 깜빡임 없음
  - 토글로 라이트 전환·유지, 두 테마 모두 대비와 카드 경계가 자연스러움
  - 스크롤 시 활성 메뉴 강조, 모바일 메뉴 열기/닫기, 스크롤 등장 애니메이션
  - 섹션 간 패딩·제목·카드 간격이 모두 동일한지, 가로 스크롤 없음
  - 키보드 Tab 이동 시 포커스 링 표시, 콘솔 에러 없음, 외부 이미지/폰트 로드
- 인쇄 미리보기에서 흰 배경/검정 글자로 나오는지 확인
- 브라우저 도구를 쓸 수 없으면 그 사실을 밝히고, 빌드 결과와 코드 검토까지만 검증했다고 보고

## 참고
- 이전 요청으로 프로젝트 루트에 빈 `test.txt`가 만들어져 있다(검증 단계는 중단됨). 이번 작업과 무관하므로 그대로 두고, 삭제를 원하면 알려달라고 안내한다.
- 이력서 통계 수치(3년+, 5, 2)는 샘플 데이터에서 도출한 값이다.
