# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

## 프로젝트 개요

개발자 웹 이력서를 HTML, CSS, JavaScript, Tailwind CSS로 만드는 프로젝트입니다. 개발 계획과 이력서 구성은 `ROADMAP.md`를 기준으로 합니다.

## 명령어

- `npm run build:css`: `src/input.css`를 Tailwind로 빌드해 `css/style.css`를 생성합니다 (압축 출력).
- `npm run watch:css`: 파일 변경을 감지해 `css/style.css`를 계속 갱신합니다. 개발 중에는 이 명령을 켜 둡니다.
- 빌드 도구는 Tailwind CSS v3입니다. v4로 올리면 설정 방식(`tailwind.config.js`, `@tailwind` 지시문)이 달라지므로 주의합니다.
- 테스트와 린트 도구는 아직 없습니다.
- 서버 없이 `index.html`을 브라우저에서 직접 열어 확인합니다.
- `node_modules/`와 `css/style.css`의 생성 방식에 주의합니다. `css/style.css`는 빌드 산출물이지만 저장소에 포함되어 있으므로, `index.html`이나 Tailwind 클래스를 바꾼 뒤에는 반드시 `npm run build:css`를 다시 실행합니다.

## 아키텍처

- 정적 사이트입니다. 서버 코드나 데이터베이스는 없습니다.
- `index.html`이 단일 진입점이며, 섹션은 `header`, `#about`, `#skills`, `#experience`, `#projects`, `#education`, `#sns`, `footer` 순서입니다.
- 색상 토큰: `src/input.css`의 `:root`(라이트)와 `.dark`(다크)에 RGB 채널 값(`--c-bg`, `--c-fg`, `--c-muted`, `--c-accent`)을 정의하고, `tailwind.config.js`가 `bg`, `fg`, `muted`, `accent` 색상으로 매핑합니다. 그래서 `bg-fg/10`처럼 투명도 조합을 쓰면 두 테마에서 함께 동작합니다. `dark:` 접두사로 색을 따로 지정하지 않습니다. 새 색은 토큰으로 추가합니다.
- 공용 컴포넌트 클래스: `src/input.css`의 `@layer components`에 `.container-page`(폭), `.section`(섹션 상하 간격), `.section-head`/`.section-eyebrow`/`.section-title`(섹션 제목), `.card`, `.stat-card`, `.chip`, `.mono-badge`, `.btn-pill`, `.btn-ghost`, `.float-tile` 등이 정의되어 있습니다. 섹션 간격과 카드 스타일은 이 클래스로 통일하고, `index.html`에는 클래스명만 씁니다.
- 스타일: `index.html`의 Tailwind 유틸리티 클래스가 기본입니다. `.nav-link[aria-current="true"]` 강조 스타일도 `src/input.css`에 있습니다. 출력은 `css/style.css`입니다.
- 폰트: Pretendard Variable을 jsDelivr CDN `<link>`로 불러옵니다. `tailwind.config.js`의 `fontFamily.sans`가 이 폰트를 기본으로 사용합니다.
- `tailwind.config.js`의 `content`는 `./index.html`과 `./js/**/*.js`만 가리킵니다. 새 파일에서 Tailwind 클래스를 쓰면 이 경로에 포함해야 합니다.
- 다크 모드: `darkMode: "class"`이며 기본은 다크입니다. `index.html` head의 인라인 스크립트가 `localStorage`의 `theme` 값이 `light`가 아니면 `<html>`에 `dark` 클래스를 붙입니다. 같은 스크립트가 `<html>`에 `js` 클래스도 붙입니다. 깜빡임을 막으려면 이 스크립트를 `defer`나 외부 파일로 옮기지 않습니다.
- `js/main.js`는 모바일 메뉴 토글, 다크/라이트 토글(`aria-pressed`로 상태 전달), IntersectionObserver 기반 활성 메뉴 강조, `[data-reveal]` 요소의 스크롤 등장 효과를 담당합니다. 등장 효과는 `html.js` 아래에서만 숨기므로 JS가 꺼져도 내용이 보입니다. `prefers-reduced-motion`이면 바로 표시합니다. 메뉴 링크는 `.nav-link` 클래스와 `href="#섹션id"`로 연결되어 있으므로 섹션 id를 바꾸면 두 곳을 함께 수정합니다.
- 섹션 헤더는 `.section-head` 블록(eyebrow + 제목)으로 통일하고, 섹션 번호 eyebrow(`01 — About` 등)는 순서가 바뀌면 함께 고칩니다.
- 이력서 내용은 샘플(홍길동)이며 `index.html`에 직접 들어 있습니다. JSON 분리는 아직 적용되지 않았습니다.
