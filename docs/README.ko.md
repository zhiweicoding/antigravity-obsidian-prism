<div align="center">

<img src="../assets/logo.svg" width="96" height="96" alt="Obsidian Prism Logo" />

# Antigravity Obsidian Prism

**[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) 기반 Google Antigravity 네이티브 옵티컬 UI 스위트 확장 포크**

[English](../README.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md) | **한국어 (현재)**

프로젝트 그룹 사용자 지정 색상 · 프로젝트 Git 브랜치 및 원격 주소 표시 · 보관 시간순 보관 대화 목록 및 원클릭 복원 · macOS 타이틀바 클릭 수정 · 읽지 않음 배지 및 행 호버 빠른 메뉴

[**포크 저장소 (Fork)**](https://github.com/zhiweicoding/antigravity-obsidian-prism) · [**업스트림 (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) · [**로드맵 (Roadmap)**](./ROADMAP.md) · [**호스트 호환성 매트릭스**](./host-compat/matrix.md) · [**변경 로그 (CHANGELOG)**](../CHANGELOG.md)

<p>
  <a href="https://github.com/RMvdesi/obsidian-prism"><img src="https://img.shields.io/badge/Upstream-RMvdesi%2Fobsidian--prism%20v1.0.9--beta.4-3186ff?style=flat-square" alt="Upstream RMvdesi/obsidian-prism v1.0.9-beta.4" /></a>
  <img src="https://img.shields.io/badge/Version-1.0.9--beta.4-0f172a?style=flat-square" alt="Version 1.0.9-beta.4" />
  <img src="https://img.shields.io/badge/Fork%20Branch-custom%2Fv1.0.9--beta.4-059669?style=flat-square" alt="Fork Branch custom/v1.0.9-beta.4" />
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20Universal%20%7C%20Linux-1e293b?style=flat-square" alt="Platform" />
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-2563eb?style=flat-square" alt="License: GPL-3.0" /></a>
  <a href="../NOTICE"><img src="https://img.shields.io/badge/Attribution-Required%20(NOTICE)-8b5cf6?style=flat-square" alt="Attribution Required" /></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/screenshots/hero-dark.webp" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/screenshots/hero-light.webp" />
  <img src="../assets/screenshots/hero-dark.webp" width="100%" alt="Obsidian Prism v1.0.9-beta.4 showcase" />
</picture>

<sub>위 화면은 업스트림 Obsidian Prism 프런트엔드 소스를 오프라인 렌더링 스테이지에서 직접 프레임 단위로 녹화한 것이며, 예시 작업 공간과 대화 내용은 가상입니다.</sub>

</div>

> **업스트림 저작자 표시 및 파생 포크 안내 (`GPL-3.0-only` + 제7조 `NOTICE`)**
>
> Built upon **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)** (`v1.0.9-beta.4`, commit `2e825ec`) by **[@RMvdesi](https://github.com/RMvdesi)**, licensed under **[GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html)**. Upstream component notices are preserved in `NOTICE` and `THIRD_PARTY_NOTICES.md`.
> 본 저장소([`zhiweicoding/antigravity-obsidian-prism`](https://github.com/zhiweicoding/antigravity-obsidian-prism))는 **독립적으로 유지 관리되는 비공식 커뮤니티 확장 포크**이며 `RMvdesi/obsidian-prism`의 공식 배포판이 아닙니다.

> **비공식 오픈소스 프로젝트 및 상표권 면책 조항**
>
> **Obsidian Prism is an independent open-source project and is not affiliated with or endorsed by Google LLC.**
> 본 프로젝트와 파생 포크는 독립적인 오픈소스 프로젝트이며 Google LLC와 제휴, 후원 또는 공식 보증 관계가 없습니다. "Antigravity" 및 "Google" 표기는 호환성 설명 목적으로만 사용됩니다.

---

## 업스트림 소개 및 특별 감사

| 항목 | 세부 정보 |
| :--- | :--- |
| **업스트림 프로젝트** | [**Obsidian Prism (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) |
| **원작자** | [**@RMvdesi**](https://github.com/RMvdesi) |
| **기반 버전 / 커밋** | `v1.0.9-beta.4` (`2e825ec`, 2026-12-04) |
| **본 포크 저장소 / 브랜치** | [`zhiweicoding/antigravity-obsidian-prism`](https://github.com/zhiweicoding/antigravity-obsidian-prism) (`custom/v1.0.9-beta.4`, 수정일 `2026-12-06`) |
| **라이선스** | `GPL-3.0-only` + 제7조 [`NOTICE`](../NOTICE) |

### 업스트림 `RMvdesi/obsidian-prism` 소개

[**Obsidian Prism**](https://github.com/RMvdesi/obsidian-prism)은 **[@RMvdesi](https://github.com/RMvdesi)**님이 설계·개발한 Google Antigravity용 네이티브 옵티컬 UI 스위트 및 워크벤치 확장 플러그인입니다. **외부 런타임 npm 의존성 없이** 로컬 상주 데몬(`127.0.0.1`), CDP 인젝션, 엄격한 크기 예산을 지키는 24개 온디맨드 채널(`Ch1` 마이크로커널 + `Ch2`–`Ch24`)을 통해 호스트 비즈니스 로직을 변경하지 않고도 완성도 높은 UI와 300Hz 성능을 제공합니다:

- **4가지 Smoked Obsidian 다크/라이트 테마**: `Obsidian Dark`, `Warm Charcoal`, `Daylight Crystal`, `Warm Alabaster`(확장 패널 `iframe` 테마 변수 실시간 동기화 포함).
- **2D 플랫 주기율표 모델 피커(기본) 및 3D 키보드 모드(`Ch8`)**: 기본 순수 DOM 2D 피커(상주 WebGL2 컨텍스트 `0`개)와 선택형 3D 키보드 모드를 모두 지원.
- **512K 컨텍스트 바이알, 듀얼 윈도우 할당량 텔레메트리 및 추론 강도 슬라이더**: 5시간 + 주간 할당량 고갈 예측, 캐시 적중률, 메인/서브에이전트 토큰 분리, 스타필드/커트 크리스탈 슬라이더.
- **사고 과정 및 대화 제목 번역(`Ch5`)**: 무설정 기계 번역 및 OpenAI 호환 스트리밍 번역, OS 프록시 자동 감지, 원클릭 진단 지원.
- **사이드바 프로젝트 파티션(`Ch17`), Prism 컨트롤 독(`Ch20`), 픽셀 컴패니언, Chat 모드(Beta), 배경화면(Beta) 및 Omni 워크벤치**: 3단계 프로젝트 폴더 정리, `206 Range` 스트리밍 파일 뷰어, 인라인 Diff, 코드 블록 고정/접기, `/btw` 단축키 제공.
- **엄격한 품질 게이트**: 9개 언어 UI 완벽 지원, `innerHTML` 0건, 런타임 `:is()` 0건, 28개 자동화 아키텍처/보안/예산 게이트 통과.

### 원작자 [@RMvdesi](https://github.com/RMvdesi)님께 드리는 감사

뛰어난 아키텍처, 300Hz 무저하 성능 철학, 철저한 보안 설계와 자동화 게이트를 갖춘 **Obsidian Prism**(및 [`RMvdesi/prism-periodic-console`](https://github.com/RMvdesi/prism-periodic-console))을 만들어 오픈소스로 공개해 주신 **[@RMvdesi](https://github.com/RMvdesi)**님께 진심으로 감사드립니다! 견고한 업스트림 기반 덕분에 본 포크의 기능 확장과 버그 수정을 안정적으로 구현할 수 있었습니다.

플러그인이 마음에 드셨다면 업스트림 원본 저장소에 Star를 눌러 응원해 주세요: [**github.com/RMvdesi/obsidian-prism**](https://github.com/RMvdesi/obsidian-prism). 또한 모든 [커뮤니티 기여자](./CONTRIBUTORS.md)와 아래 MIT 업스트림 프로젝트 개발자분들께도 감사드립니다.

---

## 본 확장 포크에서 지원하는 기능

모든 개선 사항은 **`Ch17 projectPartitions`** 및 **타이틀바 제어 사용성**에 집중되었으며, **28/28 업스트림 아키텍처·보안·9개국어·번들 예산 게이트**를 모두 충족합니다(`Ch17 = 65,446 B / 65,536 B`, 난독화 없음):

| 추가 기능 | 요약 | 주요 파일 |
| :--- | :--- | :--- |
| **프로젝트 그룹 사용자 지정 색상** | 그룹별 `⋮` 메뉴에서 8가지 프리셋 색상 + `<input type="color">` 색상 선택기 + 기본값 복원 지원, `project-partitions.json`에 영구 저장 | `src/config/store.cjs`, `vendor/project-partitions/*` |
| **프로젝트 Git 브랜치 및 원격 저장소 표시** | 활성 Git 브랜치 및 민감 정보 제거된 원격 URL 표시, 클릭 또는 `⋮` 메뉴에서 원클릭 복사(순수 `node:fs` 읽기 전용) | `src/daemon/project-git-info.mjs`, `src/daemon/project-partitions-rpc.mjs` |
| **보관된 대화 목록 및 순서별 원클릭 복원** | 사이드바 상단 보관 바 및 `Projects` 헤더 진입점 추가. 실제 보관 시각 역순 정렬, 실시간 검색 필터, 40개 페이징, 원클릭 복원 지원 | `vendor/project-partitions/partitions-host.js`, `partitions-client.js`, `partitions-widgets.js` |
| **대화 행 호버 점 3개(`⋮`) 빠른 메뉴** | 대화 행 호버 시 점 위치 밀림 없이 `[Archive][⋮]` 오버레이 캡슐을 부드럽게 표시하여 전체 대화 옵션 메뉴 즉시 호출 | `vendor/project-partitions/partitions-ui.js`, `partitions-widgets.js`, `partitions-client.js` |
| **9개 언어 완비 및 코드 구조 리팩터링** | 신규 10개 UI 문자열 9개 언어 완전 번역; `builder-project-partitions.cjs` 및 `partitions-widgets.js` 분리 | `src/channels/builder-project-partitions.cjs`, `vendor/project-partitions/*` |

### 상세 기능 안내

1. **프로젝트 그룹 사용자 지정 색상 편집(`Ch17 projectPartitions`)**:
   - 각 프로젝트 그룹의 `⋮` 메뉴에서 **8종의 프리셋 스와치**, **전체 색상 피커(`<input type="color">`)**, **기본값 복원**을 선택할 수 있습니다.
   - `src/config/store.cjs`에서 `#RRGGBB`(대문자) 유효성을 검증한 뒤 `project-partitions.json`에 원자적으로 저장합니다.
   - 선택한 색상은 다크/라이트 테마 전반에서 **그룹 점과 제목**, **좌측 세로 가이드 라인**, **하위 프로젝트 폴더 아이콘**에 조화롭게 적용됩니다.
2. **프로젝트 Git 브랜치 및 원격 저장소 주소 표시(`Ch17` + 데몬 읽기 전용 파서)**:
   - 파티션 내 각 프로젝트에 현재 **Git 브랜치**와 **원격 저장소 슬러그**(예: `main · owner/repo`, `ssh.github.com:443` -> `github.com` 자동 정규화)를 표시합니다.
   - 배지를 클릭하거나 프로젝트 `⋮` 메뉴에서 **Git URL 복사**를 누르면 클립보드로 복사되고 확인 토스트가 표시됩니다.
   - [`src/daemon/project-git-info.mjs`](../src/daemon/project-git-info.mjs)는 `child_process` 호출 없이 순수 `node:fs` 읽기 전용으로 동작하며, URL 내 자격 증명 제거, 심볼릭 링크/UNC/디바이스 경로 차단, Git Worktree 지원 및 `15s` 캐싱을 제공합니다.
3. **보관된 대화 목록 및 보관 순서별 원클릭 복원(`Ch17`)**:
   - 파티션 사이드바 최상단에 실시간 보관 개수를 보여 주는 **Archived 바**와 `Projects` 헤더의 빠른 보관 목록 버튼을 추가했습니다.
   - `Math.max(localArchivedAt, annotations.archivalStatusTimestamp) || updatedAt` 기준으로 **최근 보관 순서대로 엄격 정렬**되어 재시작 후에도 정확한 보관 순서를 유지합니다.
   - **실시간 키워드 검색**, **40개 단위 "더 보기" 페이징**, 그리고 **원클릭 순차 복원(보관 취소)** 기능을 제공합니다.
4. **파티션 대화 행 호버 점 3개(`⋮`) 더 보기 버튼(`Ch17`)**:
   - 네이티브 사이드바와 동일한 사용성을 위해 행 호버 시 2중 불투명 그라데이션 페이드(`.ag-pp-acts`) 안에 **보관(Archive)** 및 **`⋮` 더 보기** 버튼을 함께 노출합니다(이름 변경, 읽음/안 읽음, 고정, 보관, 삭제 메뉴 지원).
5. **모듈 위생 리팩터링 및 실기기 검증**:
   - [`src/channels/builder-project-partitions.cjs`](../src/channels/builder-project-partitions.cjs)와 [`vendor/project-partitions/partitions-widgets.js`](../vendor/project-partitions/partitions-widgets.js)를 분리하여 전 파일을 `<= 800줄 / <= 40 KB` 및 `Ch17` 예산(`65,446 B / 65,536 B`) 이내로 유지했습니다. [`test/project-partitions.test.mjs`](../test/project-partitions.test.mjs)를 24개 테스트로 확장하고 macOS `Antigravity/2.38.0` 실기기 CDP 검증을 완료했습니다.

---

## 본 포크에서 수정된 버그

| 수정 항목 | 증상 및 원인 | 해결 방법 |
| :--- | :--- | :--- |
| **사용자 지정 파티션 내 호버 보관 버튼 누락** | 커스텀 프로젝트 폴더 사용 시 우클릭 메뉴에는 보관이 있었으나 행 호버 시 보관 버튼(`.ag-pp-arch`)이 보이지 않았습니다. | 호버 `.ag-pp-arch` 및 `.ag-pp-more`를 2중 불투명 페이드 오버레이(`.ag-pp-acts`) 내부에 복원하고 `padding-right`를 고정해 상태 점 밀림을 없앴습니다. |
| **완료 후 미열람 대화의 읽지 않음 점 누락** | 작업 완료 후 아직 클릭해 보지 않은 대화에 읽지 않음 알림 점이 표시되지 않았습니다. | `lastModifiedTime > max(annotations.lastUserViewTime, localLastViewedTimes[cid])`로 읽지 않음 판별을 수정하고 접힌 프로젝트/그룹 요약 점 및 읽음 처리 폴백을 추가했습니다. |
| **macOS 우측 상단 타이틀바 버튼(`☀` / `△`) 클릭 불가** | macOS(`Antigravity/2.38.0`)에서 테마 전환(`☀`) 및 Prism 컨트롤 독(`△`) 버튼을 클릭해도 동작하지 않았습니다.<br>**원인**: 부모 `[data-testid="pane-titlebar-toolbar"]`의 `-webkit-app-region: drag`를 상속받아 Electron 창 드래그 판정이 클릭 이벤트를 가로챘습니다. | [`style.css`](../style.css)의 `#ag-prism-theme-toggle`과 [`vendor/prism-dock/dock-shell.js`](../vendor/prism-dock/dock-shell.js)의 `.ag-prism-dock-trigger`에 `-webkit-app-region: no-drag; app-region: no-drag;`를 적용해 정상 클릭 및 사이드바 열기를 복구했습니다. |
| **상단 팝업 잘림 및 `ssh.github.com:443` 표기 문제** | 화면 상단 근처 팝업 메뉴가 위로 잘릴 수 있었고, `ssh.github.com:443` 원격 주소가 그대로 노출되었습니다. | `positionPopup`에서 `top >= 8`로 클램프하고, `sanitizeGitRemoteUrl`에서 `ssh.github.com:443`을 `github.com`으로 정규화했습니다. |

---

## 업스트림 주요 기능 및 시각적 미리보기

- **원클릭 4가지 다크/라이트 테마**: `Obsidian Dark` · `Warm Charcoal` · `Daylight Crystal` · `Warm Alabaster`
- **2D 플랫 주기율표 모델 피커(기본) 및 3D 키보드 모드(`Ch8`)**
- **512K 컨텍스트 바이알 및 5시간/주간 할당량 예측**
- **추론 강도 슬라이더 및 사고 과정 실시간 번역(`Ch5`)**
- **Wave P3 300Hz 무저하 성능 최적화**(블러 효과·부드러운 GPU 애니메이션 유지, 런타임 `:is()` 0개)
- **정적/동영상 배경화면(Beta), 픽셀 컴패니언, Chat 모드(Beta), Omni 스트리밍 뷰어 및 인라인 Diff**

<p align="center">
  <img src="../assets/screenshots/palettes.webp" width="100%" alt="Four dark and daylight themes" />
</p>

<p align="center">
  <img src="../assets/screenshots/optics.webp" width="100%" alt="512K context vial, reasoning effort slider and Orchestrator cut crystal" />
</p>

<p align="center">
  <img src="../assets/screenshots/companions.webp" width="100%" alt="Pixel companions tower and rainbow easter egg" />
</p>

<p align="center">
  <img src="../assets/screenshots/chat-mode.webp" width="100%" alt="Chat Mode (Beta)" />
</p>

---

## 빠른 시작 (Quick Start)

### 본 확장 포크 설치 (권장: Node CLI / 소스 배포)

**Node.js >= 22.0.0**이 필요합니다(외부 `npm install` 패키지 불필요):

> [!IMPORTANT]
> **명령은 반드시 Antigravity 외부 터미널에서 직접 실행하세요. Antigravity 내부 AI 에이전트에게 설치나 자기 재시작을 요청하지 마세요.**

```bash
git clone -b custom/v1.0.9-beta.4 https://github.com/zhiweicoding/antigravity-obsidian-prism.git
cd antigravity-obsidian-prism

# 1. 전체 로컬 플러그인 배포(모든 모듈 동기화 및 백그라운드 데몬 시작)
npm run install:plugin

# 2. 설치 상태, 데몬 및 온디맨드 모듈 확인
node tools/install-plugin.cjs --status
```

설치 후 Antigravity의 **설정(Settings) → 모양(Appearance) → Obsidian Prism** 또는 우측 상단 **`△` Prism 컨트롤 독**에서 **Project Partitions(프로젝트 파티션)** 등을 활성화하세요. (`npm run inject`는 일회성 주입 전용이므로 정식 설치 대신 사용하지 마세요.)

### 업스트림 공식 설치 프로그램

Windows(`.exe`), macOS Universal(`.dmg`), Linux(`.tar.gz`) 공식 바이너리는 [**`RMvdesi/obsidian-prism/releases`**](https://github.com/RMvdesi/obsidian-prism/releases)에서 제공됩니다. 단, **업스트림 공식 설치 파일에는 본 포크의 추가·수정 사항이 포함되지 않으므로** 본 포크 사용 시 위 Node CLI 절차를 이용해 주세요.

---

## 라이선스, 파생 규정 및 업스트림 감사 (`GPL-3.0-only` + `NOTICE`)

본 포크는 업스트림 **Obsidian Prism**의 **[GNU General Public License v3.0 (`GPL-3.0-only`)](../LICENSE)** 및 제7조 **[`NOTICE`](../NOTICE)** 조항을 준수합니다:

1. **동일 라이선스 공개 의무(Copyleft)**: 본 코드를 포함한 모든 파생물은 **`GPL-3.0`**으로 전체 소스코드를 공개해야 합니다.
2. **저작자 표시 유지**: [`LICENSE`](../LICENSE), [`NOTICE`](../NOTICE), [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md)를 그대로 유지하고 원작자 [@RMvdesi](https://github.com/RMvdesi) 및 `RMvdesi/obsidian-prism` 출처를 명시해야 합니다.

### 업스트림 오픈소스 크레딧

**Obsidian Prism**(`RMvdesi/obsidian-prism`, `RMvdesi/prism-periodic-console`)을 제작해 주신 **[@RMvdesi](https://github.com/RMvdesi)**님과 업스트림에 통합된 MIT 오픈소스 프로젝트에 깊이 감사드립니다(세부 고지는 [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md) 참고):

1. **[0DNANCY/agy-claude-style](https://github.com/0DNANCY/agy-claude-style)** — 기본 테마, 스프링 물리, WebGL2 셰이더 및 마스코트 기반
2. **[ATtacK030130/antigrative-dashboard](https://github.com/ATtacK030130/antigrative-dashboard)** (`v0.9.1`) — 처리량, 캐시 적중률 및 5시간/주간 할당량 예측
3. **[LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider](https://github.com/LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider)** — 추론 강도 슬라이더
4. **[yiheng8023/antigravity-chinese](https://github.com/yiheng8023/antigravity-chinese)** (`v3.3.63`) — UI 현지화 사전 참조
5. **[Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)** · **[Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)** · **[mobius/dsh-performance-slider](https://github.com/mobius/dsh-performance-slider)** · **[claudenoshujin/claude-web](https://github.com/claudenoshujin/claude-web)** · **[wp3171216237/dsh-TUI](https://github.com/wp3171216237/dsh-TUI)**
6. **기여자 및 보안 정책**: [**`docs/CONTRIBUTORS.md`**](./CONTRIBUTORS.md) · [**`docs/CODE_SIGNING_POLICY.md`**](./CODE_SIGNING_POLICY.md) · [**`.github/SECURITY.md`**](../.github/SECURITY.md)
