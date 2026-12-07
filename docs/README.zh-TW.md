<div align="center">

<img src="../assets/logo.svg" width="96" height="96" alt="Obsidian Prism Logo" />

# Antigravity Obsidian Prism · 黑曜稜鏡增強版

**基於 [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) 二次優化的 Google Antigravity 原生光學介面套件**

[English](../README.md) | [简体中文](./README.zh-CN.md) | **繁體中文 (目前)** | [日本語](./README.ja.md) | [한국어](./README.ko.md)

專案組自訂配色 · 專案 Git 分支與遠端位址顯示 · 依封存時間倒序檢視之已封存清單與一鍵復原 · macOS 頂欄按鈕點擊修復 · 未讀提示圓點與行內快速操作

[**本分支倉庫 (Fork)**](https://github.com/zhiweicoding/antigravity-obsidian-prism) · [**上游原倉庫 (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) · [**路線圖與通道預約 (Roadmap)**](./ROADMAP.md) · [**宿主相容矩陣 (Host Matrix)**](./host-compat/matrix.md) · [**更新日誌 (CHANGELOG)**](../CHANGELOG.md)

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

<sub>以上畫面由離線渲染舞台直接執行上游 Obsidian Prism 前端源碼逐幀錄製，範例工作區與對話內容均為虛構。</sub>

</div>

> **上游署名與衍生分支聲明 (`GPL-3.0-only` + 第 7 條 `NOTICE`)**
>
> Built upon **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)** (`v1.0.9-beta.4`, commit `2e825ec`) by **[@RMvdesi](https://github.com/RMvdesi)**, licensed under **[GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html)**. Upstream component notices are preserved in `NOTICE` and `THIRD_PARTY_NOTICES.md`.
> 本倉庫（[`zhiweicoding/antigravity-obsidian-prism`](https://github.com/zhiweicoding/antigravity-obsidian-prism)）為**獨立維護的社群二次優化分支（Fork）**，並非 `RMvdesi/obsidian-prism` 官方原版發行版本。

> **非官方社群專案與商標免責聲明 (Non-Affiliation Disclaimer)**
>
> **Obsidian Prism is an independent open-source project and is not affiliated with or endorsed by Google LLC.**
> 本專案與衍生分支均為獨立的開源社群工程，與 Google LLC 無任何隸屬、贊助或官方背書關係；文中提及之「Antigravity」與「Google」僅作相容性說明用途。

---

## 關於上游專案與特別致謝

| 專案資訊 | 內容說明 |
| :--- | :--- |
| **上游原專案** | [**Obsidian Prism (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) |
| **上游原作者** | [**@RMvdesi**](https://github.com/RMvdesi) |
| **基準版本與提交** | `v1.0.9-beta.4`（commit `2e825ec`，2026-12-04） |
| **本優化倉庫 / 分支** | [`zhiweicoding/antigravity-obsidian-prism`](https://github.com/zhiweicoding/antigravity-obsidian-prism)（`custom/v1.0.9-beta.4`，修改於 `2026-12-06`） |
| **開源授權條款** | `GPL-3.0-only` + 第 7 條附加署名聲明 [`NOTICE`](../NOTICE) |

### 什麼是上游 `RMvdesi/obsidian-prism`？

[**Obsidian Prism（黑曜稜鏡）**](https://github.com/RMvdesi/obsidian-prism) 是由 **[@RMvdesi](https://github.com/RMvdesi)** 設計並開源的 Google Antigravity 原生光學介面與工作台增強套件。在**零第三方執行期 npm 相依性**的基礎上，透過本機常駐背景守護服務（`127.0.0.1`）、CDP 注入與 24 條嚴格控制體積預算的按需載入通道（`Ch1` 微核心 + `Ch2`–`Ch24` 按需模組），在不改動宿主業務邏輯的前提下提供完整體驗增強：

- **四套 Smoked Obsidian 深淺配色**：深空黑曜、暖炭玄岩、白晝冷晶、暖白畫冊，並即時同步配色變數至擴充面板 `iframe`。
- **預設 2D 扁平週期表 & 可選 3D 鍵盤模式（`Ch8`）**：預設純 DOM 輕量載入（0 個常駐 WebGL2 上下文），同時保留立體 3D 鍵盤模式自由切換。
- **512K 上下文試管、雙視窗配額遙測與推理等級滑桿**：5 小時 + 每週（Weekly）雙視窗配額耗盡預測、Cache 命中率、主/子代理拆分，以及星空滑桿 / Orchestrator 切工水晶條。
- **思考過程與會話標題翻譯（`Ch5`）**：支援免設定機翻與 OpenAI 相容串流翻譯、OS 系統代理自動偵測與一鍵診斷。
- **側欄專案三級分區（`Ch17`）、Prism 側欄控制台（`Ch20`）、像素夥伴、Chat 模式（Beta）、自訂動靜態桌布（Beta）與 Omni 工作台**：自訂專案群組階層、側欄 `206 Range` 串流檔案檢視台、行內 Diff 預覽、程式碼區塊吸頂與折疊及 `/btw` / 斜線捷徑。
- **嚴謹的工程門禁**：完整支援 9 種介面語言，遵守零 `innerHTML`、零執行期 `:is()` 與 28 項自動化架構/安全/預算門禁。

### 誠摯感謝原作者 [@RMvdesi](https://github.com/RMvdesi)

在此向 **[@RMvdesi](https://github.com/RMvdesi)** 表達衷心的感謝！感謝作者以極高的工程品質打造並開源 **Obsidian Prism**（以及 [`RMvdesi/prism-periodic-console`](https://github.com/RMvdesi/prism-periodic-console)）：優雅的模組化通道架構、300Hz 零降質效能優化、嚴格的安全邊界與完善的測試門禁，讓這次基於 `v1.0.9-beta.4` 的客製優化得以穩健高效地完成。

如果您喜歡這款插件，請務必前往上游原倉庫點亮 Star 支持原作者：[**github.com/RMvdesi/obsidian-prism**](https://github.com/RMvdesi/obsidian-prism)！同時感謝所有[上游社群貢獻者](./CONTRIBUTORS.md)與文末致謝的上游 MIT 開源作者們。

---

## 本優化版本新增支援的功能

本分支重點針對 **側欄自訂專案分區（`Ch17 projectPartitions`）** 與 **頂欄控制項可用性** 進行增強，所有改動完全通過 **28/28 項上游架構、安全、9 語種與體積預算門禁**（`Ch17 = 65,446 B / 65,536 B`，零程式碼混淆）：

| 新增能力 | 功能摘要 | 關鍵檔案 |
| :--- | :--- | :--- |
| **專案組自訂顏色編輯** | 每個專案群組支援 8 款預設色票 + 全色譜 `<input type="color">` 選色器 + 恢復預設，持久化至 `project-partitions.json` | `src/config/store.cjs`, `vendor/project-partitions/*` |
| **專案 Git 分支與倉庫位址顯示** | 自動顯示專案目前 Git 分支與脫敏後的遠端倉庫位址，支援點擊一鍵複製與專案 `⋮` 選單複製；純 `node:fs` 唯讀解析 | `src/daemon/project-git-info.mjs`, `src/daemon/project-partitions-rpc.mjs` |
| **已封存對話清單與依序一鍵復原** | 分區頂部新增已封存統計列與標題欄入口，嚴格依封存時間倒序排列，支援即時搜尋篩選、40 筆分頁載入與一鍵復原 | `vendor/project-partitions/partitions-host.js`, `partitions-client.js`, `partitions-widgets.js` |
| **對話列懸停三點（`⋮`）快速選單** | 懸停分區內對話列平滑浮現 `[封存][⋮]` 雙操作膠囊（不擠動狀態圓點），一鍵開啟完整對話操作選單 | `vendor/project-partitions/partitions-ui.js`, `partitions-widgets.js`, `partitions-client.js` |
| **9 語系補齊與程式碼結構重構** | 新增全部 10 組 UI 詞條完整覆蓋 9 語系；拆分獨立 `builder-project-partitions.cjs` 與 `partitions-widgets.js` | `src/channels/builder-project-partitions.cjs`, `vendor/project-partitions/*` |

### 詳細新增功能介紹

1. **專案組自訂編輯顏色（`Ch17 projectPartitions`）**：
   - 開啟任意自訂專案群組的 `⋮` 選單即可使用顏色編輯器：內建 **8 款精選預設色票**、支援 **系統全色譜選色器（`<input type="color">`）**，並可隨時「恢復預設」。
   - 後端於 `src/config/store.cjs` 嚴格驗證色碼（`#RRGGBB` 大寫格式，重置後自動清除），並透過 `project-partitions.json` 原子持久化保存。
   - 選定色彩會和諧套用至**群組標題與指示圓點**、**左側垂直導引線**及**子專案資料夾圖示**，深淺色主題皆清晰協調。
2. **專案 Git 分支與遠端倉庫位址顯示（`Ch17` + 守護進程唯讀解析）**：
   - 在自訂分區內的各專案下方顯示即時 **Git 目前分支** 與 **脫敏後的遠端倉庫識別名稱**（如 `main · owner/repo`，並自動將 `ssh.github.com:443` 規範化為 `github.com`）。
   - 直接點擊 Git 徽標或從專案 `⋮` 選單選擇 **「複製 Git 位址」**，即可複製完整安全 URL 並顯示確認輕提示。
   - 安全設計：[`src/daemon/project-git-info.mjs`](../src/daemon/project-git-info.mjs) 採用純 `node:fs` 唯讀解析（零 `child_process` 子進程呼叫），自動清除內嵌帳密憑證，封鎖符號連結、UNC 與裝置路徑，支援 Git Worktree，並附帶 `15s` 快取。
3. **已封存對話清單與依封存順序一鍵復原（`Ch17`）**：
   - 於分區側欄頂部新增 **「已封存」統計列**（即時顯示封存總數），並於 `Projects` 標題欄加入快速封存清單按鈕。
   - 清單嚴格依 **封存時間倒序** 排列（`Math.max(localArchivedAt, annotations.archivalStatusTimestamp) || updatedAt`），剛封存的對話立即出現在最上方，重啟後亦精確保留真實封存順序。
   - 支援 **即時關鍵字過濾**、**每次 40 筆分頁載入（「顯示更多」）**，以及對任一已封存對話執行 **一鍵依序復原（撤銷封存）** 與輕提示回饋。
4. **分區對話列懸停三點（`⋮`）更多選項按鈕（`Ch17`）**：
   - 補齊與原生側欄一致的操作手感：滑鼠懸停分區內對話列時，右側雙層漸層遮罩（`.ag-pp-acts`）平滑顯示 **「封存」** 與 **「`⋮` 更多選項」** 兩枚按鈕，就地開啟重新命名、標記已讀/未讀、置頂/取消置頂、封存/復原、刪除等完整選單。
5. **模組衛生重構、9 語系支援與實機驗證**：
   - 抽出 [`src/channels/builder-project-partitions.cjs`](../src/channels/builder-project-partitions.cjs) 與 [`vendor/project-partitions/partitions-widgets.js`](../vendor/project-partitions/partitions-widgets.js)，使全部模組符合 `<= 800 行 / <= 40 KB` 且通過 `Ch17` `65,536 B` 預算上限（實測 `65,446 B`，零程式碼混淆）。
   - [`test/project-partitions.test.mjs`](../test/project-partitions.test.mjs) 擴充至 24 項單元/VM 測試，並於 macOS `Antigravity/2.38.0` 實機透過 CDP 驗證通過（`brokenCritical=0`，`HEALTHY`）。

---

## 本版本修復的問題

| 修復項目 | 原異常現象與根因 | 修復內容 |
| :--- | :--- | :--- |
| **自訂專案分區懸停「封存」按鈕缺失** | 使用自訂專案資料夾後，對話列僅能透過右鍵選單封存，行內懸停缺少快捷封存按鈕。 | 恢復行內懸停封存按鈕 `.ag-pp-arch`，並與 `.ag-pp-more` 一同置於雙層不透明左側漸層遮罩 `.ag-pp-acts` 中，維持右側間距固定且不擠動狀態圓點。 |
| **執行完成且未點擊查看時缺少未讀提示圓點** | Agent 執行完成且尚未點擊檢視的對話，在分區清單及折疊後的專案/群組標題上未顯示未讀提示圓點。 | 修正未讀判斷邏輯（`lastModifiedTime > max(annotations.lastUserViewTime, localLastViewedTimes[cid])`），為折疊態專案與分組補上彙總未讀/執行中圓點，並補齊 `lastUserViewTime` 標記已讀後備機制。 |
| **macOS 頂欄主題切換（`☀`）與 Prism 側欄開關（`△`）無法點擊** | 在 macOS `Antigravity/2.38.0` 點擊右上角 `☀` 與 `△`（Prism Control Dock 側邊欄按鈕）毫無反應。<br>**根因**：宿主頂欄 `[data-testid="pane-titlebar-toolbar"]` 設有 `-webkit-app-region: drag`，注入的按鈕繼承了該屬性，使 Electron 視窗拖曳命中測試攔截並吞掉了所有滑鼠點擊。 | 於 [`style.css`](../style.css) 的 `#ag-prism-theme-toggle` 與 [`vendor/prism-dock/dock-shell.js`](../vendor/prism-dock/dock-shell.js) 的 `.ag-prism-dock-trigger` 顯式加入 `-webkit-app-region: no-drag; app-region: no-drag;`，雙按鈕與插件側邊欄均已恢復一鍵點擊。 |
| **視窗頂部彈窗裁切 & `ssh.github.com:443` 顯示問題** | 靠近視窗頂緣的彈出選單可能略微超出上邊界；透過 443 埠連線的 GitHub SSH 遠端會直接顯示 `ssh.github.com:443`。 | 於 `positionPopup` 強制限制 `top >= 8`，並於 `sanitizeGitRemoteUrl` 將 `ssh.github.com:443` 規範化顯示為 `github.com`。 |

---

## 繼承自上游的核心亮點與介面預覽

- **四套深淺配色一鍵切換**：深空黑曜（`obsidian`）、暖炭玄岩（`warm`）、白晝冷晶（`crystal`）、暖白畫冊（`alabaster`），統一 Smoked Obsidian 煙燻切面質感。
- **預設 2D 扁平週期表（-80%+ 體積載荷）+ 可選 3D 鍵盤模式**：`Ch8` 預設啟用純 DOM 2D 週期表，並可隨時切換回源於 [`RMvdesi/prism-periodic-console`](https://github.com/RMvdesi/prism-periodic-console) 的 **3D 鍵盤模式**。
- **512K 上下文試管 & 雙視窗配額遙測**：即時檢視上下文切片、5 小時 + 每週（Weekly）配額預測與 Cache 命中率。
- **推理等級滑桿 & 思考過程翻譯（`Ch5`）**：模型選單內建星空/水晶滑桿，支援即時雙語或沉浸式翻譯模型思考與會話標題。
- **Wave P3 300Hz 零降質效能**：完整保留毛玻璃與流暢 GPU 動畫，零執行期 `:is()` 規則，消除回流抖動並支援閒置 `0fps` 休眠。
- **動靜態桌布（Beta）、像素夥伴、Chat 模式（Beta）與 Omni 工作台**：本機唯讀圖片/影片桌布與 `convOverlay` 遮罩滑桿、11 款日夜像素擺件、獨立 Chat 空間、側欄串流檔案檢視台、行內 Diff 與 `/btw` 右鍵快捷提問。

### 1. 四套配色方案

<p align="center">
  <img src="../assets/screenshots/palettes.webp" width="100%" alt="四套深淺配色方案" />
</p>

| 主題預設 | 設定鍵值 | 側欄底色 | 主畫布 | 說明 |
| :--- | :--- | :--- | :--- | :--- |
| **深空黑曜** | `palette: "obsidian"` | `#09090B` | `#0E0E11` | 冷調深灰底色，高對比度程式碼閱讀配色 |
| **暖炭玄岩** | `palette: "warm"` | `#10100F` | `#141413` | 暖炭褐底色，降低夜間藍光刺眼感 |
| **白晝冷晶** | `lightPreset: "crystal"` | `#E8EEF6` | `#F4F7FB` | 冷調淺灰藍側欄搭配高明度工作區 |
| **暖白畫冊** | `lightPreset: "alabaster"` | `#EBE6DC` | `#F6F4EE` | 暖白紙張底色，柔和對比度淺色主題 |

### 2. 光學細節 · 3. 像素夥伴 · 4. Chat 模式（Beta）

<p align="center">
  <img src="../assets/screenshots/optics.webp" width="100%" alt="512K 上下文試管、推理等級滑桿與 Orchestrator 切工水晶" />
</p>

<p align="center">
  <img src="../assets/screenshots/companions.webp" width="100%" alt="像素夥伴疊疊樂與彩虹彩蛋" />
</p>

<p align="center">
  <img src="../assets/screenshots/chat-mode.webp" width="100%" alt="Chat 對話模式（Beta）" />
</p>

---

## 快速安裝指南 (Quick Start)

### 安裝本二次優化版本（推薦：Node CLI / 源碼部署）

需要 **Node.js >= 22.0.0**（全倉零第三方 `npm install` 外部相依套件）：

> [!IMPORTANT]
> **請直接在外部終端執行指令，切勿讓 Antigravity 內的 AI 代理替您安裝或重啟自身進程！**
> 讓對話中的宿主 AI 代理操作插件目錄或重啟宿主，容易導致工作階段中斷或遺失 `--remote-debugging-port=0` 參數。

```bash
git clone -b custom/v1.0.9-beta.4 https://github.com/zhiweicoding/antigravity-obsidian-prism.git
cd antigravity-obsidian-prism

# 1. 執行完整本機插件部署（同步全部模組並啟動常駐背景守護進程）
npm run install:plugin

# 2. 驗證安裝狀態、守護進程與按需模組
node tools/install-plugin.cjs --status
```

安裝完成後：
1. 開啟 Antigravity **設定 (Settings) → 外觀 (Appearance) → Obsidian Prism**，或點擊右上角 **`△` Prism 控制台圖示**，啟用並體驗 **自訂專案分區（`projectPartitions`）** 等功能。
2. **請勿使用 `npm run inject` 替代完整安裝**：該指令僅做單次暫時性前端注入，不會安裝至 `~/.gemini/config/plugins/obsidian-prism`，也不會啟動背景守護服務。

### 上游官方安裝套件說明

Windows (`.exe`)、macOS Universal (`.dmg`) 與 Linux (`.tar.gz`) 官方發行版位於 [**`RMvdesi/obsidian-prism/releases`**](https://github.com/RMvdesi/obsidian-prism/releases)。請留意：**上游官方封裝不含本分支的新增與修復項目**；如需使用本強化分支，請透過上方 Node CLI 從本倉庫部署。

<details>
<summary><strong>常用維護指令與核心目錄結構（點擊展開）</strong></summary>

```bash
npm run install:plugin         # 完整部署至 ~/.gemini/config/plugins/obsidian-prism 並重啟守護進程
node tools/install-plugin.cjs --status  # 檢查安裝健康狀態、守護 PID 與按需通道狀態
npm run test:gates             # 執行 28 項架構、安全、預算、9 語系與版本門禁檢查
npm run version:check          # 驗證靜態版本錨點與 CHANGELOG 一致性
npm test                       # 執行完整零依賴安全與單元測試套件
```

- `style.css` / `vendor/prism-dock/dock-shell.js`：四套主題樣式與頂欄 `no-drag` 點擊修復
- `src/channels/builder-project-partitions.cjs`：`Ch17` 獨立編譯構建器
- `src/daemon/project-git-info.mjs`：純 `node:fs` 唯讀 Git 分支與倉庫位址解析器
- `src/config/store.cjs`：設定與分區顏色（`#RRGGBB`）校驗與原子儲存
- `vendor/project-partitions/`：`Ch17` 宿主狀態管理、前端控制器、CSS/多語詞庫與 UI 元件庫

</details>

---

## 開源授權、衍生條款與上游致謝 (`GPL-3.0-only` + `NOTICE`)

本分支遵循上游 **Obsidian Prism** 之 **[GNU General Public License v3.0 (`GPL-3.0-only`)](../LICENSE)** 與第 7 條署名規範 **[`NOTICE`](../NOTICE)**：

1. **同源開源義務（Copyleft）**：任何修改或衍生版本均須以 **`GPL-3.0`** 完整開源發佈。
2. **保留署名鏈**：必須完整保留 [`LICENSE`](../LICENSE)、[`NOTICE`](../NOTICE) 與 [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md)，並註明源自 [@RMvdesi](https://github.com/RMvdesi) 的 `RMvdesi/obsidian-prism`。
3. **修改標示與非官方聲明**：本倉庫明確標註修改日期與差異摘要，為社群獨立強化版本，不代表上游官方發行。

### 上游開源專案致謝

由衷感謝 **[@RMvdesi](https://github.com/RMvdesi)** 創造並開源 **Obsidian Prism**（`RMvdesi/obsidian-prism` 與 `RMvdesi/prism-periodic-console`），同時感謝上游整合與參考之 MIT 開源專案（完整聲明保留於 [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md)）：

1. **[0DNANCY/agy-claude-style](https://github.com/0DNANCY/agy-claude-style)** — 基礎配色、彈簧物理底座、WebGL2 著色器與像素寵物雛形
2. **[ATtacK030130/antigrative-dashboard](https://github.com/ATtacK030130/antigrative-dashboard)** (`v0.9.1`) — 即時吞吐、Cache 命中率與雙視窗配額預測
3. **[LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider](https://github.com/LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider)** — 模型選單推理等級滑桿
4. **[yiheng8023/antigravity-chinese](https://github.com/yiheng8023/antigravity-chinese)** (`v3.3.63`) — 繁簡中文本地化詞庫參考
5. **[Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)** · **[Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)** · **[mobius/dsh-performance-slider](https://github.com/mobius/dsh-performance-slider)** · **[claudenoshujin/claude-web](https://github.com/claudenoshujin/claude-web)** · **[wp3171216237/dsh-TUI](https://github.com/wp3171216237/dsh-TUI)**
6. **社群貢獻者與安全政策**：[**`docs/CONTRIBUTORS.md`**](./CONTRIBUTORS.md) · [**`docs/CODE_SIGNING_POLICY.md`**](./CODE_SIGNING_POLICY.md) · [**`.github/SECURITY.md`**](../.github/SECURITY.md)
