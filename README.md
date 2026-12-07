<div align="center">

<img src="assets/logo.svg" width="96" height="96" alt="Obsidian Prism Logo" />

# Antigravity Obsidian Prism

**Enhanced Community Fork of [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) — Native Optical UI Suite for Google Antigravity**

**English (Current)** | [简体中文](./docs/README.zh-CN.md) | [繁體中文](./docs/README.zh-TW.md) | [日本語](./docs/README.ja.md) | [한국어](./docs/README.ko.md)

Custom Partition Colors · Project Git Branch & Remote Display · Archive-Order Archived List & One-Click Undo · macOS Titlebar Clickability Fix · Unread Dots & Row Quick Actions

[**Fork Repo**](https://github.com/zhiweicoding/antigravity-obsidian-prism) · [**Upstream Repo (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) · [**Roadmap & Channel Registry**](./docs/ROADMAP.md) · [**Host Compatibility Matrix**](./docs/host-compat/matrix.md) · [**Changelog**](./CHANGELOG.md)

<p>
  <a href="https://github.com/RMvdesi/obsidian-prism"><img src="https://img.shields.io/badge/Upstream-RMvdesi%2Fobsidian--prism%20v1.0.9--beta.4-3186ff?style=flat-square" alt="Upstream RMvdesi/obsidian-prism v1.0.9-beta.4" /></a>
  <img src="https://img.shields.io/badge/Version-1.0.9--beta.4-0f172a?style=flat-square" alt="Version 1.0.9-beta.4" />
  <img src="https://img.shields.io/badge/Fork%20Branch-custom%2Fv1.0.9--beta.4-059669?style=flat-square" alt="Fork Branch custom/v1.0.9-beta.4" />
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20Universal%20%7C%20Linux-1e293b?style=flat-square" alt="Platform" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-2563eb?style=flat-square" alt="License: GPL-3.0" /></a>
  <a href="./NOTICE"><img src="https://img.shields.io/badge/Attribution-Required%20(NOTICE)-8b5cf6?style=flat-square" alt="Attribution Required" /></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/hero-dark.webp" />
  <source media="(prefers-color-scheme: light)" srcset="assets/screenshots/hero-light.webp" />
  <img src="assets/screenshots/hero-dark.webp" width="100%" alt="Obsidian Prism v1.0.9-beta.4 showcase" />
</picture>

<sub>Footage is rendered frame by frame by an offline stage that runs upstream Obsidian Prism's front-end source directly. All workspaces and conversations shown are fictional.</sub>

</div>

> **Upstream Attribution & Fork Notice (`GPL-3.0-only` + Section 7 `NOTICE`)**
>
> Built upon **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)** (`v1.0.9-beta.4`, commit `2e825ec`) by **[@RMvdesi](https://github.com/RMvdesi)**, licensed under **[GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html)**. Upstream component notices are preserved in [`NOTICE`](./NOTICE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).
> This repository ([`zhiweicoding/antigravity-obsidian-prism`](https://github.com/zhiweicoding/antigravity-obsidian-prism)) is an **independent, unofficial modified fork** and is not an official release of `RMvdesi/obsidian-prism`.

> **Non-Affiliation & Trademark Disclaimer**
>
> **Obsidian Prism and this fork are independent open-source projects and are not affiliated with or endorsed by Google LLC.**
> References to "Antigravity" and "Google" are strictly for compatibility and descriptive purposes.

---

## About Upstream & Special Thanks

| Item | Details |
| :--- | :--- |
| **Upstream Project** | [**Obsidian Prism (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) |
| **Upstream Author** | [**@RMvdesi**](https://github.com/RMvdesi) |
| **Base Version / Commit** | `v1.0.9-beta.4` (`2e825ec`, 2026-12-04) |
| **Fork Repository / Branch** | [`zhiweicoding/antigravity-obsidian-prism`](https://github.com/zhiweicoding/antigravity-obsidian-prism) (`custom/v1.0.9-beta.4`, modified `2026-12-06`) |
| **Open-Source License** | `GPL-3.0-only` + Section 7 [`NOTICE`](./NOTICE) |

### What Is Upstream `RMvdesi/obsidian-prism`?

[**Obsidian Prism**](https://github.com/RMvdesi/obsidian-prism) is a native optical UI suite and workflow enhancement plugin for Google Antigravity, authored and maintained by **[@RMvdesi](https://github.com/RMvdesi)** with zero third-party runtime npm dependencies. Its architecture combines a local persistent daemon (`127.0.0.1`), CDP injection, and 24 strictly budgeted on-demand channels (`Ch1` microkernel + `Ch2`–`Ch24` opt-in modules) while preserving 300Hz zero-degradation performance:

- **4 Smoked Obsidian Dark & Daylight Themes**: `Obsidian Dark`, `Warm Charcoal`, `Daylight Crystal`, and `Warm Alabaster`, synced across extension `iframe` panels.
- **2D Flat Periodic Model Picker (Default) & 3D Keyboard Mode (`Ch8`)**: Lightweight pure-DOM picker by default (`0` resident WebGL2 contexts) with optional full 3D tactile keyboard mode.
- **512K Context Vial, Dual-Window Quota Telemetry & Reasoning Effort Slider**: 5-hour + weekly quota depletion forecasts, cache hit rate, main vs. subagent token split, and starfield effort / Orchestrator cut-crystal bar.
- **Thought & Title Translator (`Ch5`)**: Zero-config machine translation or OpenAI-compatible streaming translation with OS proxy auto-detection and `1-Click Diagnose`.
- **Sidebar Project Partitions (`Ch17`), Prism Control Dock (`Ch20`), Pixel Companions, Chat Mode (Beta), Wallpapers (Beta) & Omni Workbench**: Custom 3-level project hierarchy, top-right floating/docked control panel, side-pane `206 Range` streaming viewer, inline Diff previews, sticky/foldable code blocks, and `/btw` / slash shortcuts.
- **Strict Engineering Gates**: 9 first-class UI languages, zero `innerHTML`, zero runtime `:is()`, and 28 automated architecture, security, i18n, and bundle-budget gates.

### Special Thanks to [@RMvdesi](https://github.com/RMvdesi)

Heartfelt thanks to **[@RMvdesi](https://github.com/RMvdesi)** for designing, engineering, and open-sourcing **Obsidian Prism** (as well as [`RMvdesi/prism-periodic-console`](https://github.com/RMvdesi/prism-periodic-console)), laying down such a clean modular channel system, thoughtful visual craft, and strict security/performance standards that made these workflow customizations a joy to build!

If you enjoy this plugin, please consider giving a star to the upstream repository: [**github.com/RMvdesi/obsidian-prism**](https://github.com/RMvdesi/obsidian-prism). Many thanks as well to all [upstream community contributors](./docs/CONTRIBUTORS.md) and the MIT open-source upstream projects credited below.

---

## What This Enhanced Fork Supports

All enhancements target **`Ch17 projectPartitions`** and titlebar dock/theme usability while remaining strictly **within all 28/28 upstream architectural, security, 9-locale, and bundle-budget gates** (`Ch17 = 65,446 B / 65,536 B`, zero obfuscation):

| Enhancement | Summary | Key Files |
| :--- | :--- | :--- |
| **Custom Partition Colors** | Per-group 8 preset swatches + `<input type="color">` picker + Reset, persisted in `project-partitions.json` | `src/config/store.cjs`, `vendor/project-partitions/*` |
| **Project Git Branch & Remote Info** | Live branch + sanitized remote repository display on projects, one-click Copy Git URL, pure `node:fs` read-only inspector | `src/daemon/project-git-info.mjs`, `src/daemon/project-partitions-rpc.mjs` |
| **Archived Conversations List & Sequential Undo** | Archived bar + `Projects` header trigger, sorted strictly by archive time, inline search filter, 40-item paging, 1-click Undo | `vendor/project-partitions/partitions-host.js`, `partitions-client.js`, `partitions-widgets.js` |
| **Hover `⋮` Quick Menu on Partition Rows** | Non-shifting hover overlay `[Archive][⋮]` restoring direct conversation menu access inside custom partitions | `vendor/project-partitions/partitions-ui.js`, `partitions-widgets.js`, `partitions-client.js` |
| **Full 9-Locale & Hygiene Refactor** | All 10 new UI strings translated cleanly across all 9 locales; extracted `builder-project-partitions.cjs` & `partitions-widgets.js` | `src/channels/builder-project-partitions.cjs`, `vendor/project-partitions/*` |

### Detailed New Capabilities

1. **Custom Editable Project Partition Colors (`Ch17 projectPartitions`)**:
   - Open any project partition's `⋮` menu to pick from **8 curated preset swatches**, open the **full-spectrum native color picker (`<input type="color">`)**, or **Reset to Default**.
   - Validated in `src/config/store.cjs` (`#RRGGBB` uppercase; omitted when cleared) and atomically persisted across restarts in `project-partitions.json`.
   - Harmoniously tints the partition header dot and title, the vertical left guide rail, and child project folder icons across both dark and light themes.
2. **Project Git Branch & Sanitized Remote Address (`Ch17` + Read-Only Daemon Inspector)**:
   - Displays each partitioned project's active **Git branch** and **sanitized remote slug** (e.g., `main · owner/repo`, normalizing `ssh.github.com:443` remotes to `github.com`).
   - Click the inline Git badge directly or choose **Copy Git URL** from the project's `⋮` menu to copy the repository URL to clipboard with toast confirmation.
   - Implemented in [`src/daemon/project-git-info.mjs`](./src/daemon/project-git-info.mjs) using pure read-only `node:fs` calls (zero `child_process`), stripping embedded URL credentials, blocking symlinks/UNC/NT device paths, supporting Git worktree `.git` files, and caching for `15s`.
3. **Archived Conversations List with Archive-Order Sorting & One-Click Undo (`Ch17`)**:
   - Adds an **Archived** bar at the top of the partitioned sidebar displaying the live archived conversation count, plus an archive-list button in the `Projects` header.
   - Sorts entries strictly in **reverse-chronological archive order** using `Math.max(localArchivedAt, annotations.archivalStatusTimestamp) || updatedAt`, keeping newly archived conversations immediately at the top and preserving accurate archive order across restarts.
   - Supports **real-time inline filtering**, **40-item incremental pagination ("Show more")**, and **one-click sequential Undo/Restore** with feedback toast.
4. **Hover Three-Dot (`⋮`) Quick Menu on Partitioned Conversation Rows (`Ch17`)**:
   - Restores parity with the native Antigravity sidebar: hovering a conversation row in a custom partition reveals both the **Archive** button and a **`⋮` More Options** button inside a non-shifting fade capsule (`.ag-pp-acts`), opening an anchored menu (Rename, Mark read/unread, Pin/Unpin, Archive/Restore, Delete).
5. **Engineering Hygiene & Gate Compliance**:
   - Extracted [`src/channels/builder-project-partitions.cjs`](./src/channels/builder-project-partitions.cjs) and [`vendor/project-partitions/partitions-widgets.js`](./vendor/project-partitions/partitions-widgets.js) to keep all modules under strict `<= 800 lines / <= 40 KB` limits and within `Ch17`'s `65,536 B` budget (`65,446 B`) without obfuscation.
   - Expanded [`test/project-partitions.test.mjs`](./test/project-partitions.test.mjs) to 24 unit/VM tests and verified on live `Antigravity/2.38.0` via CDP (`brokenCritical=0`, `HEALTHY`).

---

## Bugs Fixed in This Fork

| Issue | Symptom & Root Cause | Fix Implemented |
| :--- | :--- | :--- |
| **Hover Archive Button Missing in Partitions** | Conversation rows inside `Ch17` custom partitions had right-click Archive only; hover `.ag-pp-arch` button was missing and hover controls risked shifting status dots. | Restored hover `.ag-pp-arch` alongside `.ag-pp-more` inside a two-layer opaque left-fade overlay (`.ag-pp-acts`) keeping `padding-right` constant and preventing dot jitter. |
| **Unread Dot Missing for Completed-Unviewed Runs** | After an agent run completed while unviewed, partitioned rows and collapsed folders/groups did not display unread indicator dots. | Fixed unread detection via `lastModifiedTime > max(annotations.lastUserViewTime, localLastViewedTimes[cid])`, added rolled-up unread/running dots on collapsed project & partition headers, and added a `lastUserViewTime` mark-read fallback. |
| **Top-Right Titlebar Buttons Unclickable on macOS** | Clicking the theme toggle (`☀`, `#ag-prism-theme-toggle`) or Prism Control Dock toggle (`△`, `.ag-prism-dock-trigger`) did nothing on macOS (`Antigravity/2.38.0`). Root cause: `[data-testid="pane-titlebar-toolbar"]` carries `-webkit-app-region: drag`, which injected buttons inherited so Electron swallowed mouse clicks as window drags. | Added `-webkit-app-region: no-drag; app-region: no-drag;` to `#ag-prism-theme-toggle` in [`style.css`](./style.css) and to `.ag-prism-dock-trigger` in [`vendor/prism-dock/dock-shell.js`](./vendor/prism-dock/dock-shell.js), restoring reliable click handling for both buttons and sidebar opening. |
| **Top-Edge Popup Clipping & `ssh.github.com:443` Display** | Menus triggered near the top of the viewport could clip slightly above `y = 0`, and SSH remotes over HTTPS port `443` displayed `ssh.github.com:443` literally. | Clamped popup coordinates to `top >= 8` in `positionPopup` and normalized `ssh.github.com:443` to `github.com` in `sanitizeGitRemoteUrl`. |

---

## Upstream Highlights & Visual Overview

- **Four themes, one click**: **Obsidian Dark** and **Warm Charcoal**, plus **Daylight Crystal** and **Warm Alabaster** — with automatic light/dark following and unified Smoked Obsidian faceted surfaces.
- **2D Flat Periodic Model Picker (Default · -80%+ Payload, 0 Resident WebGL) + Optional 3D Keyboard Mode**: `Ch8` defaults to a pure-DOM **2D Flat Periodic Model Picker** (`~160 KB vs ~831 KB`, `0` resident WebGL2 contexts) with **3D Keyboard Mode** (`periodicModelPicker: "keyboard3d"`) available in Settings.
- **Context & dual-window quota you can see**: A living 512K context vial next to the composer opens a breakdown popover with 5-hour + weekly quota forecasts, cache hit rate, and main vs. subagent token attribution.
- **Reasoning effort & Thought Translator (`Ch5`)**: Starfield effort slider / Orchestrator cut-crystal bar inside the model menu; real-time **Immersive** or **Stacked Bilingual** chain-of-thought translation with **1-Click Diagnose** and OS proxy auto-detection.
- **Wave P3 300Hz Zero-Degradation Performance**: Keeps frosted glass (`backdrop-filter`) and smooth GPU animations intact while eliminating runtime `:is()` universal rules (`230 → 0`), interactive layout thrashing (`92.7 → 300.0 fps` mouse sweep), and idle GPU drain (`0fps` sleep).
- **Custom Static / Live Video Wallpaper (Beta · `Ch7`), Pixel Companions, Chat Mode (Beta) & Omni Workbench**: Read-only local images/MP4/WebM wallpapers with `convOverlay` scrim slider, 11 day/night pixel habitat props, dedicated Chat workspace (`sidebarStudio`), `127.0.0.1` Range streaming file viewer, inline Diff previews, sticky/foldable code blocks, and right-click `/btw` & slash shortcuts.

### 1. Four Themes

<p align="center">
  <img src="assets/screenshots/palettes.webp" width="100%" alt="Four dark and daylight themes" />
</p>

| Theme Preset | Config Key | Sidebar | Canvas | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Obsidian Dark** | `palette: "obsidian"` | `#09090B` | `#0E0E11` | Cool dark slate palette tuned for high-contrast code reading |
| **Warm Charcoal** | `palette: "warm"` | `#10100F` | `#141413` | Warm charcoal dark palette with reduced blue-light glare |
| **Daylight Crystal** | `lightPreset: "crystal"` | `#E8EEF6` | `#F4F7FB` | Cool slate-blue sidebar paired with a bright workspace canvas |
| **Warm Alabaster** | `lightPreset: "alabaster"` | `#EBE6DC` | `#F6F4EE` | Warm paper-tinted daylight palette with softer contrast |

### 2. Optical Details: Context Vial · Effort Slider · Cut Crystal

<p align="center">
  <img src="assets/screenshots/optics.webp" width="100%" alt="512K context vial, reasoning effort slider and Orchestrator cut crystal" />
</p>

### 3. Pixel Companions & 4. Chat Mode (Beta)

<p align="center">
  <img src="assets/screenshots/companions.webp" width="100%" alt="Pixel companions tower and rainbow easter egg" />
</p>

<p align="center">
  <img src="assets/screenshots/chat-mode.webp" width="100%" alt="Chat Mode (Beta)" />
</p>

<details>
<summary><strong>Technical details: architecture, security, telemetry & configuration (click to expand)</strong></summary>

**Obsidian Prism (`v1.0.9-beta.4`)** provides Smoked Obsidian dark/daylight themes, host workbench & inline diff enhancements, a built-in side-pane browser and streaming multi-format file viewer, live quota telemetry, chain-of-thought translation, sidebar project partitions, and experimental static/video wallpapers (Beta) for the Antigravity desktop client through a modular on-demand local plugin architecture — without altering host business logic or conflicting with external plugins:

- **Four Dark/Daylight Themes & Fine-Grained Controls**: Two dark palettes (`obsidian`, `warm`) and two daylight presets (`crystal`, `alabaster`), unified Smoked Obsidian surfaces, 5 accent tones (`Follow Model`, `cobalt`, `iris`, `amber`, `mono`), 3 corner radius scales, 4 code font stacks, and ambient glow controls.
- **Wave P3 300Hz Zero-Degradation Pipeline**: Scoped `WeakMap` visibility caching + `ResizeObserver` visibility, load-time `:is()` expansion (`230 → 0` `universal-via-:is` rules), linear-light `lmix()` + TPDF shader dithering, `CSS.highlights` 5-step ink fade-in, and `0fps` idle sleep after `1.2s`.
- **Host Workbench, Omni Browser & Streaming File Viewer**: 24 theme CSS variables synced to `plugin://*` iframes; sticky/foldable Markdown & Artifact code blocks; `127.0.0.1` `206 Range` streaming gateway for large video, audio, SVG, PDF, HTML sandboxes, CSV/TSV/JSONL, and fonts.
- **Defense-in-Depth Security**: Top-level main-frame verification on privileged `__agPrism*` CDP bindings; fail-closed `Host` / `Origin` validation; UNC/NT device-path & symlink blocking; pure read-only `node:fs` Git repo inspection (`project-git-info.mjs`) with credential redaction; SHA-256 update verification; `0600` local credential storage.
- **On-Demand Microkernel & Sub-10ms Config Sync**: Lean `ui-runtime.js` microkernel + 24 budgeted on-demand channels compiled with zero-`eval` synchronous UTF-16 LZSS (`Ch1` shared `__agB91` + unified `.bundle-cache.json`).

</details>

---

## Quick Start

### Install This Enhanced Fork (Recommended: Node CLI / Source Deployment)

Requires **Node.js >= 22.0.0** (zero third-party `npm install` packages required):

> [!IMPORTANT]
> **Run terminal commands yourself outside Antigravity — do NOT ask the host AI agent inside Antigravity to install or restart itself.**
> Asking the IDE's own AI agent to modify plugin state or restart its host process mid-conversation can drop the active chat or `--remote-debugging-port=0` bridge.

```bash
git clone -b custom/v1.0.9-beta.4 https://github.com/zhiweicoding/antigravity-obsidian-prism.git
cd antigravity-obsidian-prism

# 1. Full local plugin deployment (syncs all modules and starts the persistent background daemon)
npm run install:plugin

# 2. Verify installation health, background daemon, and on-demand modules
node tools/install-plugin.cjs --status
```

After installation:
1. Open **Settings → Appearance → Obsidian Prism** (or click the top-right `△` **Prism Control Dock** icon) to configure themes, modules, and **Custom Project Partitions (`projectPartitions`)**.
2. **Do NOT use `npm run inject` as an installer**: `npm run inject` only performs a temporary single-window front-end injection without installing to `~/.gemini/config/plugins/obsidian-prism` or starting the persistent background daemon.

### Looking for Upstream Official GUI Installers?

Upstream official release installers for Windows (`.exe`), macOS Universal (`.dmg`), and Linux (`.tar.gz`) are published at [**`RMvdesi/obsidian-prism/releases`**](https://github.com/RMvdesi/obsidian-prism/releases). Note that upstream release binaries do **not** include this fork's customizations listed above; to apply this fork after installing or from source, run `npm run install:plugin` from this repository.

---

## FAQ & Compatibility (`Antigravity v2.33.0` – `v2.38.0+`)

- **Which Antigravity host versions are tested?**
  Upstream supports **`Antigravity v2.33.0+`**; this fork has been verified live on **`Antigravity v2.38.0` (`Chrome/152`)** on macOS. See [**Host Compatibility Matrix (`docs/host-compat/matrix.md`)**](./docs/host-compat/matrix.md).
- **Why did the UI temporarily revert after an Antigravity auto-update?**
  Starting in `v2.33.0`, Antigravity requires `--remote-debugging-port=0` for the local CDP bridge, which the in-app updater may omit once immediately after `quitAndInstall`. Accept the daemon's single relaunch prompt or relaunch via your shortcut (on macOS: `open -a "/Applications/Antigravity.app" --args --remote-debugging-port=0`).
- **Why is Thought Translator / Project Partitions / Wallpaper off out of the box?**
  Optional on-demand channels are opt-in (`0 B` overhead when disabled). Enable them anytime in **Settings → Appearance → Obsidian Prism** or the `△` Prism Control Dock.

<details>
<summary><strong>CLI Utilities & Repository Layout (Click to expand)</strong></summary>

#### Common CLI Commands
```bash
npm run install:plugin         # Deploy full plugin to ~/.gemini/config/plugins/obsidian-prism & start daemon
node tools/install-plugin.cjs --status  # Inspect installation health, daemon PID & active channels
npm run inject                 # One-shot live injection into running Antigravity windows (dev only)
npm run remove                 # Cleanly remove all styles/widgets and restore stock UI
npm run test:gates             # Run all 28 automated architectural, security, budget, i18n & version gates
npm run version:check          # Verify all static version anchors & CHANGELOG hygiene
npm test                       # Run full zero-dependency security, bundle & regression test suite
```

#### Core Repository Layout
```text
antigravity-obsidian-prism/
├── plugin.json                         # Antigravity native plugin manifest (obsidian-prism@1.0.9-beta.4)
├── LICENSE / NOTICE / CITATION.cff     # GPL-3.0 license, attribution terms & citation metadata
├── THIRD_PARTY_NOTICES.md              # Preserved copyright & license notices for MIT upstreams
├── docs/                               # README.zh-CN.md, README.zh-TW.md, README.ja.md, README.ko.md, ROADMAP.md, adr/
├── style.css                           # Four themes, Smoked Obsidian surfaces & titlebar no-drag fix
├── src/
│   ├── config/store.cjs                # Config & partition color validation + atomic persistence
│   ├── channels/
│   │   ├── registry.cjs                # Single channel registry (24 budgeted channels)
│   │   └── builder-project-partitions.cjs # Dedicated Ch17 compiler (extracted in this fork)
│   └── daemon/
│       ├── project-git-info.mjs        # Pure node:fs read-only Git branch & remote inspector (new in this fork)
│       └── project-partitions-rpc.mjs  # Partition CRUD + gitInfo daemon RPC bridge
└── vendor/
    ├── prism-dock/dock-shell.js        # Prism Control Dock + titlebar clickability fix
    └── project-partitions/             # Ch17 host store, client controller, CSS/i18n & extracted widgets
```

</details>

---

## License, Derivative Rules, Citation & Credits

### 1. Open-Source License & Mandatory Attribution (`GPL-3.0-only` + `NOTICE`)

This fork preserves upstream **Obsidian Prism**'s **[GNU General Public License v3.0 (`GPL-3.0-only`)](./LICENSE)** and mandatory Section 7 attribution terms in **[`NOTICE`](./NOTICE)**:

1. **Same-License Copyleft**: Any derivative plugin, theme bundle, or installer incorporating code from Obsidian Prism or this fork must be distributed under **`GPL-3.0`** with complete corresponding source code disclosed.
2. **Preserve Attribution Chain**: Retain [`LICENSE`](./LICENSE), [`NOTICE`](./NOTICE), and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) intact, and credit `@RMvdesi` and `RMvdesi/obsidian-prism`.
3. **Modification Notice**: Fork modifications (`custom/v1.0.9-beta.4`, 2026-12-06) are clearly documented above; this repository is independently maintained and not an official upstream release.

#### Downstream Attribution Snippet
```markdown
> Built upon [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) by [@RMvdesi](https://github.com/RMvdesi), licensed under [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html). Upstream component notices are preserved in `NOTICE` and `THIRD_PARTY_NOTICES.md`.
```

#### Citation (`CITATION.cff` / BibTeX)
```bibtex
@software{rmvdesi_obsidian_prism_2026,
  author       = {RMvdesi},
  title        = {{Obsidian Prism: Modular Optical UI, Workbench Enhancements, Omni File Viewer, Quota Telemetry & Thought Translator for Antigravity}},
  year         = {2026},
  version      = {1.0.9-beta.4},
  license      = {GPL-3.0-only},
  url          = {https://github.com/RMvdesi/obsidian-prism}
}
```

### 2. Upstream Open-Source Credits

Heartfelt gratitude to **[@RMvdesi](https://github.com/RMvdesi)** for creating **Obsidian Prism** (`RMvdesi/obsidian-prism` and `RMvdesi/prism-periodic-console`), and to all upstream MIT projects integrated by upstream (notices preserved in [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)):

1. **[0DNANCY/agy-claude-style](https://github.com/0DNANCY/agy-claude-style)** — `MIT License`, `Copyright (c) 2026 0DNANCY` (Base palette tokens, spring physics foundation, WebGL2 horizon/glyph wavefield, pixel mascot foundation, and initial bundler).
2. **[ATtacK030130/antigrative-dashboard](https://github.com/ATtacK030130/antigrative-dashboard)** (`v0.9.1`) — `MIT License`, `Copyright (c) 2026 AG Pulse contributors` (Absorbed and adapted in `vendor/pulse-dashboard/` for live token throughput, cache hit rate, 5h/weekly quota forecasting, main/subagent token attribution, and CDP process-lineage discovery).
3. **[LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider](https://github.com/LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider)** — `MIT License`, `Copyright (c) 2026 LLYSH-HANNARI` (Absorbed and adapted in `vendor/effort-slider/` for model-menu reasoning effort slider and smart coexistence yielding).
4. **[yiheng8023/antigravity-chinese](https://github.com/yiheng8023/antigravity-chinese)** (`v3.3.63`) — `MIT License`, `Copyright (c) 2026 Antigravity Chinese Localization Contributors` (Upstream `zh-CN` dictionary source & UI localization pattern reference; re-architected in `vendor/host-i18n/`).
5. **[Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)** — Minimalist Studio layout, composer framing, and warm alabaster daylight palette reference.
6. **[Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)** — Detent track snapping, hysteresis thresholds, and damped motion curve reference.
7. **[mobius/dsh-performance-slider](https://github.com/mobius/dsh-performance-slider)** — Performance tier slider interaction and live visual feedback reference.
8. **[claudenoshujin/claude-web](https://github.com/claudenoshujin/claude-web)** (by `lulu`) — Mascot stacking interaction reference (clean-room independent physics implementation).
9. **[wp3171216237/dsh-TUI](https://github.com/wp3171216237/dsh-TUI)** — `MIT License`, `Copyright (c) 2026 chimney (@wp3171216237)` (**Deepy** DeepSeek pixel whale design & water-spout inspiration, cleanly adapted in `dual-mascot-rig.js`).

### 3. Upstream Contributors & Policies

- **Hall of Contributors**: [**`docs/CONTRIBUTORS.md`**](./docs/CONTRIBUTORS.md)
- **Code Signing Policy & Security**: [**`docs/CODE_SIGNING_POLICY.md`**](./docs/CODE_SIGNING_POLICY.md) · [**`.github/SECURITY.md`**](./.github/SECURITY.md)
