<div align="center">

<img src="../assets/logo.svg" width="96" height="96" alt="Obsidian Prism Logo" />

# Antigravity Obsidian Prism · 黑曜棱镜增强版

**基于 [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) 二次优化的 Google Antigravity 原生光学界面套件**

[English](../README.md) | **简体中文 (当前)** | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md)

项目组自定义配色 · 项目 Git 分支与仓库地址展示 · 按归档时间倒序查看的已归档列表与一键撤销 · macOS 顶栏按钮点击修复 · 未读红点与行内快捷操作

[**本分支仓库 (Fork)**](https://github.com/zhiweicoding/antigravity-obsidian-prism) · [**上游原仓库 (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) · [**路线图与通道预约 (Roadmap)**](./ROADMAP.md) · [**宿主兼容矩阵 (Host Matrix)**](./host-compat/matrix.md) · [**更新日志 (CHANGELOG)**](../CHANGELOG.md)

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
  <img src="../assets/screenshots/hero-dark.webp" width="100%" alt="Obsidian Prism v1.0.9-beta.4 界面演示" />
</picture>

<sub>以上画面由离线渲染舞台直接运行上游 Obsidian Prism 前端源码逐帧录制，示例工作区与对话内容均为虚构。</sub>

</div>

> **上游署名与衍生分支声明 (`GPL-3.0-only` + 第 7 条 `NOTICE`)**
>
> Built upon **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)** (`v1.0.9-beta.4`, commit `2e825ec`) by **[@RMvdesi](https://github.com/RMvdesi)**, licensed under **[GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html)**. Upstream component notices are preserved in `NOTICE` and `THIRD_PARTY_NOTICES.md`.
> 本仓库（[`zhiweicoding/antigravity-obsidian-prism`](https://github.com/zhiweicoding/antigravity-obsidian-prism)）为**独立维护的社区二次优化分支（Fork）**，并非 `RMvdesi/obsidian-prism` 官方原版发行包。

> **非官方社区项目与商标免责声明 (Non-Affiliation Disclaimer)**
>
> **Obsidian Prism is an independent open-source project and is not affiliated with or endorsed by Google LLC.**
> 本项目及其衍生分支均为独立的开源社区工程，与 Google LLC 无任何隶属、赞助或官方背书关系；文中提及的 “Antigravity” 与 “Google” 仅作兼容性说明用途。

---

## 关于上游项目与特别致谢

| 项目信息 | 详情 |
| :--- | :--- |
| **上游原项目** | [**Obsidian Prism (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) |
| **上游原作者** | [**@RMvdesi**](https://github.com/RMvdesi) |
| **基于版本与基线提交** | `v1.0.9-beta.4`（commit `2e825ec`，2026-12-04） |
| **本优化仓库 / 分支** | [`zhiweicoding/antigravity-obsidian-prism`](https://github.com/zhiweicoding/antigravity-obsidian-prism)（`custom/v1.0.9-beta.4`，修改于 `2026-12-06`） |
| **开源协议** | `GPL-3.0-only` + 第 7 条附加署名声明 [`NOTICE`](../NOTICE) |

### 什么是上游 `RMvdesi/obsidian-prism`？

[**Obsidian Prism（黑曜棱镜）**](https://github.com/RMvdesi/obsidian-prism) 是由 **[@RMvdesi](https://github.com/RMvdesi)** 设计并开源的 Google Antigravity 原生光学界面与工作台增强套件。它在**零第三方运行期 npm 依赖**的前提下，通过本地常驻守护进程（`127.0.0.1`）、CDP 注入与 24 条严格控制字节预算的按需加载通道（`Ch1` 微内核 + `Ch2`–`Ch24` 按需模块），在不改动宿主业务逻辑的基础上带来丰富的视觉与效率能力：

- **四套 Smoked Obsidian 深浅配色**：深空黑曜、暖炭玄岩、白昼冷晶、暖白画册，并实时向扩展面板 `iframe` 同步配色变量。
- **默认 2D 扁平元素周期表 & 可选 3D 键盘模式（`Ch8`）**：默认纯 DOM 轻量加载（0 个常驻 WebGL2 上下文），同时保留立体 3D 键盘模式按需切换。
- **512K 上下文试管、双窗口配额遥测与推理等级滑块**：5 小时 + 周度（Weekly）双窗口配额预测、Cache 命中率、主/子代理拆分，以及星空滑块 / Orchestrator 切工水晶条。
- **思考过程与会话标题转译（`Ch5`）**：支持免配置机翻与 OpenAI 兼容流式转译、系统代理自动检测与一键诊断。
- **侧栏项目三级分区（`Ch17`）、Prism 侧栏控制台（`Ch20`）、像素伙伴、Chat 模式（Beta）、自定义动静态壁纸（Beta）与 Omni 工作台**：支持项目自定义归类、侧栏 `206 Range` 流式文件检视台、行内 Diff 预览、代码块吸顶/折叠及 `/btw` / 斜杠快捷指令。
- **严苛的工程门禁**：完整支持 9 种界面语言，严格遵循 0 `innerHTML`、0 运行时 `:is()` 与 28 项自动化架构/安全/预算门禁。

### 衷心感谢原作者 [@RMvdesi](https://github.com/RMvdesi)

在此向 **[@RMvdesi](https://github.com/RMvdesi)** 致以诚挚的感谢！感谢作者以极高的工程水准打造并开源 **Obsidian Prism**（以及 [`RMvdesi/prism-periodic-console`](https://github.com/RMvdesi/prism-periodic-console)）：清晰的模块化通道架构、300Hz 零降质性能优化、严密的安全边界与完备的自动化测试门禁，使本次基于 `v1.0.9-beta.4` 的定制优化能够稳健高效地落地。

如果你喜欢这个插件，欢迎前往上游原仓库点亮 Star 支持原作者：[**github.com/RMvdesi/obsidian-prism**](https://github.com/RMvdesi/obsidian-prism)！同时感谢所有[上游社区贡献者](./CONTRIBUTORS.md)以及文末致谢的上游 MIT 开源项目作者。

---

## 本优化版本新增支持的功能

本次二次优化重点围绕 **自定义项目分区（`Ch17 projectPartitions`）** 与 **顶栏交互体验** 展开，全部改动严格通过 **28/28 项上游架构、安全、9 语种与体积预算门禁**（`Ch17 = 65,446 B / 65,536 B`，零代码混淆）：

| 新增能力 | 功能概述 | 涉及核心文件 |
| :--- | :--- | :--- |
| **项目组自定义颜色编辑** | 每个项目分区支持 8 款预设色卡 + 全色谱 `<input type="color">` 拾色器 + 恢复默认，持久化至 `project-partitions.json` | `src/config/store.cjs`, `vendor/project-partitions/*` |
| **项目 Git 分支与仓库地址展示** | 自动显示项目当前 Git 分支与脱敏后的远程仓库地址，支持点击一键复制与项目 `⋮` 菜单复制；纯 `node:fs` 只读解析 | `src/daemon/project-git-info.mjs`, `src/daemon/project-partitions-rpc.mjs` |
| **已归档对话列表与按序一键撤销** | 分区顶部新增已归档统计条与头部入口，严格按归档时间倒序展示，支持关键词筛选、40 条分页加载与一键还原（撤销） | `vendor/project-partitions/partitions-host.js`, `partitions-client.js`, `partitions-widgets.js` |
| **对话行悬停三点（`⋮`）快捷菜单** | 悬停分区内对话行平滑展示 `[归档][⋮]` 双操作胶囊（不抖动圆点），一键呼出完整对话操作菜单 | `vendor/project-partitions/partitions-ui.js`, `partitions-widgets.js`, `partitions-client.js` |
| **9 语种补齐与代码卫生重构** | 新增全部 10 个 UI 词条完整覆盖 9 语种；拆分独立 `builder-project-partitions.cjs` 与 `partitions-widgets.js` | `src/channels/builder-project-partitions.cjs`, `vendor/project-partitions/*` |

### 详细新增特性说明

1. **项目组自定义编辑颜色（`Ch17 projectPartitions`）**：
   - 在任意自定义项目分组的 `⋮` 菜单中新增颜色编辑面板：内置 **8 款精选预设色卡**、支持呼出系统 **全色谱拾色器（`<input type="color">`）**，并可随时点击「恢复默认」。
   - 后端在 `src/config/store.cjs` 对色值进行严格校验（`#RRGGBB` 大写格式，重置后自动剔除字段），并在 `project-partitions.json` 中原子持久化保存，重启后自动保留。
   - 选定颜色会同步温和染色到**分组标题与状态圆点**、**左侧垂直引导线**以及**下属项目文件夹图标**，深浅色四套主题均协调自然。
2. **项目 Git 分支与远程仓库地址展示（`Ch17` + 守护进程只读解析）**：
   - 在自定义分区内的每个项目下方展示实时 **Git 当前分支** 与 **脱敏后的远程仓库地址**（如 `main · owner/repo`，并自动将 `ssh.github.com:443` 规范化为 `github.com`）。
   - 点击行内 Git 徽标或打开项目 `⋮` 菜单中的 **「复制 Git 地址」**，即可一键复制到剪贴板并弹出轻提示。
   - 安全设计：在 [`src/daemon/project-git-info.mjs`](../src/daemon/project-git-info.mjs) 中采用纯 `node:fs` 只读解析 `.git`（0 `child_process` 子进程调用），自动剥离 URL 内嵌凭证，拦截符号链接、UNC 网络路径与设备路径，兼容 Git Worktree，并附带 `15s` 内存缓存。
3. **已归档对话列表与按归档顺序一键撤销（`Ch17`）**：
   - 在启用自定义分区的侧栏顶部新增 **「已归档」汇总条**（实时显示归档总数），同时在 `Projects` 栏头部新增快捷归档入口图标。
   - 弹出面板严格按 **归档时间倒序** 排列（`Math.max(localArchivedAt, annotations.archivalStatusTimestamp) || updatedAt`），刚归档的对话立即可见于首位，跨重启依然准确维持真实归档先后顺序。
   - 支持 **弹窗内实时关键词过滤**、**每页 40 条分批「显示更多」加载**，以及对任意历史条目 **一键点击撤销（恢复会话）** 并附带确认轻提示。
4. **分区对话行悬停三点（`⋮`）更多操作按钮（`Ch17`）**：
   - 补齐与原生侧栏一致的快捷交互体验：鼠标悬停分区内对话行时，右侧渐变遮罩层（`.ag-pp-acts`）平滑浮现 **「归档」** 与 **「`⋮` 更多选项」** 双按钮，点击即可在按钮锚点处弹出重命名、标记已读/未读、置顶/取消置顶、归档/恢复、删除等完整菜单。
5. **模块重构、9 语种本地化与全门禁验证**：
   - 将 Ch17 编译期构建逻辑拆分至 [`src/channels/builder-project-partitions.cjs`](../src/channels/builder-project-partitions.cjs)，将弹窗/颜色选择器/已归档面板等 UI 组件拆分至 [`vendor/project-partitions/partitions-widgets.js`](../vendor/project-partitions/partitions-widgets.js)，全模块满足 `<= 800 行 / <= 40 KB` 且严守 `Ch17` `65,536 B` 预算上限（实测 `65,446 B`，零代码混淆）。
   - 全部 10 个新增 UI 词条完整覆盖 `zh-CN` / `zh-TW` / `en` / `ja` / `ko` / `es` / `fr` / `de` / `tr` 共 9 种语言；[`test/project-partitions.test.mjs`](../test/project-partitions.test.mjs) 扩展至 24 项单元与编译态 VM 测试，并在 `Antigravity/2.38.0` macOS 实机 CDP 验证通过（`brokenCritical=0`，`HEALTHY`）。

---

## 本版本修复的问题

| 修复项 | 原问题现象与根因 | 修复方案 |
| :--- | :--- | :--- |
| **自定义分区内悬停「归档」按钮缺失** | 使用自定义项目分区后，对话行仅保留右键菜单归档，鼠标悬停行右侧缺失归档快捷按钮，且直接显示按钮容易挤动状态圆点位置。 | 恢复行内悬停归档按钮 `.ag-pp-arch`（并与 `.ag-pp-more` 同置于两层不透明左侧渐变遮罩 `.ag-pp-acts` 中），保持右侧内边距恒定，悬停 0 抖动。 |
| **执行完成且未点击查看时缺失未读提示圆点** | 后台运行完成且用户尚未点击查看的对话，在自定义项目分区内以及折叠后的项目/分组标题上未展示未读提醒圆点。 | 修复未读态判断逻辑（基于 `lastModifiedTime > max(annotations.lastUserViewTime, localLastViewedTimes[cid])`），为折叠态项目与分区标题汇总未读/运行状态点，并补充 `lastUserViewTime` 标记已读兜底。 |
| **macOS 顶栏主题切换（`☀`）与 Prism 侧栏入口（`△`）点击无反应** | 在 macOS `Antigravity/2.38.0` 中点击右上角 `☀` 与 `△`（Prism Control Dock 侧边栏开关）无法触发点击。<br>**根因**：宿主顶栏 `[data-testid="pane-titlebar-toolbar"]` 设置了 `-webkit-app-region: drag`，注入的按钮未显式覆盖该属性，导致 Electron 窗口拖拽命中测试直接吞掉了鼠标点击事件。 | 在 [`style.css`](../style.css) 的 `#ag-prism-theme-toggle` 与 [`vendor/prism-dock/dock-shell.js`](../vendor/prism-dock/dock-shell.js) 的 `.ag-prism-dock-trigger` 上显式声明 `-webkit-app-region: no-drag; app-region: no-drag;`，双按钮与插件控制侧栏均已恢复一键点击响应。 |
| **顶边弹窗裁切 & `ssh.github.com:443` 地址显示异常** | 靠近视口顶部的锚点弹窗可能出现轻微顶部超出；使用 HTTPS 443 端口 SSH 配置的 Git 仓库会直接显示为 `ssh.github.com:443`。 | 在 `positionPopup` 中强制钳制 `top >= 8`，并在 `sanitizeGitRemoteUrl` 中将 `ssh.github.com:443` 规范化显示为 `github.com`。 |

---

## 继承自上游的核心亮点与界面预览

- **四套配色，一键换装**：深空黑曜、暖炭玄岩、白昼冷晶、暖白画册，自动跟随亮暗切换，统一 Smoked Obsidian 烟熏切面质感。
- **默认 2D 扁平元素周期表（-80%+ 体积载荷，0 WebGL 常驻）+ 可选 3D 键盘模式**：`Ch8` 默认启用纯 DOM 2D 周期表，并可在设置中随时切回基于 [`RMvdesi/prism-periodic-console`](https://github.com/RMvdesi/prism-periodic-console) 的 **3D 键盘模式**。
- **512K 上下文试管 & 双窗口配额遥测**：直观查看上下文切片、5 小时 + 周度（Weekly）配额耗尽预测与 Cache 命中率。
- **推理等级滑块 & 思考转译（`Ch5`）**：模型菜单内一键调节推理档位，实时双语/沉浸翻译模型思考内容与会话标题。
- **Wave P3 300Hz 零降质性能**：保留毛玻璃质感与丝滑 GPU 动画，零运行时 `:is()` 规则，交互防抖回流优化与空闲 `0fps` 休眠。
- **动静态壁纸（Beta）、像素伙伴、Chat 模式（Beta）与 Omni 工作台**：本地只读图/视频壁纸与 `convOverlay` 蒙版、11 款昼夜像素摆件、独立 Chat 空间、侧栏流式文件检视台、行内 Diff 与 `/btw` 右键快捷提问。

### 1. 四套配色

<p align="center">
  <img src="../assets/screenshots/palettes.webp" width="100%" alt="四套深浅配色方案" />
</p>

| 主题预设 | 配置键值 | 侧栏底色 | 主画布 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| **深空黑曜** | `palette: "obsidian"` | `#09090B` | `#0E0E11` | 冷调深灰底色，高对比度代码阅读配色 |
| **暖炭玄岩** | `palette: "warm"` | `#10100F` | `#141413` | 暖炭褐底色，低蓝光夜间配色 |
| **白昼冷晶** | `lightPreset: "crystal"` | `#E8EEF6` | `#F4F7FB` | 冷调浅灰蓝侧栏与高明度工作区 |
| **暖白画册** | `lightPreset: "alabaster"` | `#EBE6DC` | `#F6F4EE` | 暖白纸色背景，柔和对比度浅色配色 |

### 2. 光学细节：上下文试管 · 推理滑块 · 切工水晶

<p align="center">
  <img src="../assets/screenshots/optics.webp" width="100%" alt="512K 上下文试管、推理等级滑块与 Orchestrator 切工水晶" />
</p>

### 3. 像素伙伴与 4. Chat 对话模式（Beta）

<p align="center">
  <img src="../assets/screenshots/companions.webp" width="100%" alt="像素伙伴叠叠乐与彩虹彩蛋" />
</p>

<p align="center">
  <img src="../assets/screenshots/chat-mode.webp" width="100%" alt="Chat 对话模式（Beta）" />
</p>

<details>
<summary><strong>技术细节：架构、安全边界、遥测与配置（点击展开）</strong></summary>

**Obsidian Prism (`v1.0.9-beta.4`)** 在不改动宿主业务逻辑、不触碰外部插件锁文件的前提下，通过模块化按需加载插件架构为 Antigravity 桌面端提供 Smoked Obsidian 视觉界面、工作台交互与行内 Diff 增强、侧边栏内置浏览器与多格式流式检视台、模型配额遥测、思考过程转译、侧栏项目分区及实验性动静态壁纸（Beta）：

- **四套深浅配色与细节微调**：`obsidian` / `warm` / `crystal` / `alabaster` 四套主题，5 档强调色（跟随模型 / `cobalt` / `iris` / `amber` / `mono`）、3 档圆角、4 档代码等宽字体与连字开关。
- **Wave P3 300Hz 零降质性能优化**：作用域 `WeakMap` 可见性缓存 + `ResizeObserver`、加载期展开 `:is()`（`230 → 0`）、线性光 `lmix()` + TPDF 抖动、`CSS.highlights` 五级水墨流式淡入与空闲 `1.2s` 后 `0fps` 休眠。
- **工作台与 Omni 流式检视台**：向 `plugin://*` `iframe` 同步 24 项主题变量；Markdown/Artifacts 代码块吸顶与长代码块折叠；`127.0.0.1` `206 Range` 流式网关支持视频逐帧、音频波形、SVG、PDF、HTML 沙盒与 CSV/字体预览。
- **纵深安全边界**：CDP 顶层主 Frame 校验；Fail-Closed `Host` / `Origin` 防护；UNC/NT 设备路径与符号链接拦截；纯只读 `node:fs` Git 仓库信息解析（`project-git-info.mjs`）自动脱敏凭证；`0600` 本地配置存储。
- **按需微内核与毫秒级刷新**：`ui-runtime.js` 微内核搭配 24 条按需通道，采用零-`eval` UTF-16 LZSS（`Ch1` 共享 `__agB91`）与统一 `.bundle-cache.json` 磁盘缓存实现快启动与 `< 10 ms` 配置热同步。

</details>

---

## 快速安装指南 (Quick Start)

### 部署本二次优化版本（推荐：Node CLI / 源码部署）

需 **Node.js >= 22.0.0**（全仓零第三方 `npm install` 外部依赖）：

> [!IMPORTANT]
> **请直接在系统外部终端执行命令，切勿让 Antigravity 内的 AI 代理替你安装或重启它自己！**
> 让正在对话中的宿主 AI 代理自行操作插件安装或结束/重启 Antigravity 进程，极易导致当前会话断开或丢失 `--remote-debugging-port=0` 参数。

```bash
git clone -b custom/v1.0.9-beta.4 https://github.com/zhiweicoding/antigravity-obsidian-prism.git
cd antigravity-obsidian-prism

# 1. 执行完整本地插件部署（同步全部模块并启动常驻后台守护进程）
npm run install:plugin

# 2. 核验安装健康状态、守护进程与按需模块
node tools/install-plugin.cjs --status
```

安装完成后：
1. 打开 Antigravity **设置 (Settings) → 外观 (Appearance) → Obsidian Prism**，或直接点击右上角 **`△` Prism 控制台按钮** 开启/配置 **自定义项目分区（`projectPartitions`）** 等功能。
2. **切勿用 `npm run inject` 替代安装**：`npm run inject` 仅执行单次临时前端注入，不会安装至 `~/.gemini/config/plugins/obsidian-prism`，也不会拉起常驻守护进程，刷新或重启即失效。

### 想找上游官方桌面安装包？

Windows (`.exe`)、macOS Universal (`.dmg`) 与 Linux (`.tar.gz`) 官方原生安装器由原作者发布于 [**`RMvdesi/obsidian-prism/releases`**](https://github.com/RMvdesi/obsidian-prism/releases)。请注意：**上游原版安装包不包含本分支新增与修复的特性**；若需使用本增强版本，请克隆本仓库并执行 `npm run install:plugin`。

---

## 常见问题与兼容说明 (`Antigravity v2.33.0` – `v2.38.0+`)

- **已验证支持哪些 Antigravity 客户端版本？**
  上游支持 **`Antigravity v2.33.0+`**；本分支全部新增特性与顶栏修复已在 macOS **`Antigravity v2.38.0`（`Chrome/152`）** 实机验证通过。详见 [**宿主兼容矩阵 (`docs/host-compat/matrix.md`)**](./host-compat/matrix.md)。
- **为什么 Antigravity 自动更新重开后界面短暂恢复原生？**
  自 `v2.33.0` 起宿主需显式携带 `--remote-debugging-port=0` 启动本地调试桥，在线更新后的首次自动重启可能暂不带参。接受守护进程弹出的一键带参重开提示即可恢复（macOS 也可手动执行 `open -a "/Applications/Antigravity.app" --args --remote-debugging-port=0`）。
- **为什么思考翻译、项目分区、壁纸等模块默认是关闭的？**
  按需模块默认关闭以确保 `0 B` 零冗余占用，需要时在外观设置或右上角 `△` Prism 控制台按需启用即可。

<details>
<summary><strong>命令行工具与仓库结构（点击展开）</strong></summary>

#### 常用命令
```bash
npm run install:plugin         # 完整部署至 ~/.gemini/config/plugins/obsidian-prism 并重启守护进程
node tools/install-plugin.cjs --status  # 自检安装状态、守护进程存活态与各通道启用情况
npm run inject                 # 单次实时注入当前已打开的 Antigravity 窗口（仅开发调试）
npm run remove                 # 移除全部注入样式与组件，立即恢复原生界面
npm run test:gates             # 运行全部 28 项架构、安全、预算、9 语种与版本门禁
npm run version:check          # 校验全部静态版本锚点与 CHANGELOG 格式
npm test                       # 运行全量零依赖安全、编译与回归测试套件
```

#### 核心目录结构（含本分支新增模块）
```text
antigravity-obsidian-prism/
├── plugin.json                         # Antigravity 原生插件清单 (obsidian-prism@1.0.9-beta.4)
├── LICENSE / NOTICE / CITATION.cff     # GPL-3.0 协议、附加署名声明与引用元数据
├── THIRD_PARTY_NOTICES.md              # 保留整合的上游 MIT 项目完整版权声明
├── docs/                               # README.zh-CN.md, README.zh-TW.md, README.ja.md, README.ko.md, ROADMAP.md, adr/
├── style.css                           # 四套主题样式、Smoked Obsidian 切面与顶栏 no-drag 修复
├── src/
│   ├── config/store.cjs                # 配置与分区自定义颜色校验及原子持久化
│   ├── channels/
│   │   ├── registry.cjs                # 唯一通道注册中心（24 条预算通道）
│   │   └── builder-project-partitions.cjs # 独立拆分的 Ch17 编译构建器（本分支新增）
│   └── daemon/
│       ├── project-git-info.mjs        # 纯 node:fs 只读 Git 分支与仓库地址解析（本分支新增）
│       └── project-partitions-rpc.mjs  # 项目分区 CRUD 与 gitInfo 守护进程 RPC 桥接
└── vendor/
    ├── prism-dock/dock-shell.js        # Prism 侧栏控制台与顶栏可点击修复
    └── project-partitions/             # Ch17 宿主存储、客户端控制器、CSS/i18n 与拆分组件 widgets
```

</details>

---

## 开源协议、二次开发规范与致谢

### 1. 开源协议与附加署名条款 (`GPL-3.0-only` + `NOTICE`)

本分支完整继承并遵守上游 **Obsidian Prism** 的 **[GNU General Public License v3.0 (`GPL-3.0-only`)](../LICENSE)** 与基于第 7 条的法定附加声明 **[`NOTICE`](../NOTICE)**：

1. **同源开源义务（Copyleft）**：任何包含或修改自本项目/本分支的衍生作品，整体必须以 **`GPL-3.0`** 公开完整对应源代码。
2. **保留完整署名链**：须完整保留 [`LICENSE`](../LICENSE)、[`NOTICE`](../NOTICE) 与 [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md)，并在显著位置署名感谢原作者 **@RMvdesi** 与原仓库 `RMvdesi/obsidian-prism`。
3. **修改说明与非官方声明**：本文档已明确标注修改日期与定制内容；本分支为社区独立二次开发版本，不代表原作者官方发布。

#### 下游二次开发 README 署名模板
```markdown
> Built upon [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) by [@RMvdesi](https://github.com/RMvdesi), licensed under [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html). Upstream component notices are preserved in `NOTICE` and `THIRD_PARTY_NOTICES.md`.
```

#### 引用格式 (`CITATION.cff` / BibTeX)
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

### 2. 上游开源项目与致谢

再次由衷感谢 **[@RMvdesi](https://github.com/RMvdesi)** 创造并开源 **Obsidian Prism**（`RMvdesi/obsidian-prism` 与 `RMvdesi/prism-periodic-console`），并向原项目吸收及参考的以下 MIT 开源项目（完整版权信息保留于 [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md)）致敬：

1. **[0DNANCY/agy-claude-style](https://github.com/0DNANCY/agy-claude-style)** — `MIT License`, `Copyright (c) 2026 0DNANCY`（基础配色框架、弹簧动画底座、WebGL2 地平线/字符波纹矩阵、像素宠物底座与打包器雏形）。
2. **[ATtacK030130/antigrative-dashboard](https://github.com/ATtacK030130/antigrative-dashboard)** (`v0.9.1`) — `MIT License`, `Copyright (c) 2026 AG Pulse contributors`（吸收适配于 `vendor/pulse-dashboard/`，用于实时吞吐速率、Cache 命中率、5h/周双窗口模型配额预测、主/子代理消耗拆分与多实例进程血缘归属）。
3. **[LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider](https://github.com/LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider)** — `MIT License`, `Copyright (c) 2026 月上寒 (LLYSH-HANNARI)`（吸收适配于 `vendor/effort-slider/`，用于模型菜单推理等级滑块与智能共存让位）。
4. **[yiheng8023/antigravity-chinese](https://github.com/yiheng8023/antigravity-chinese)** (`v3.3.63`) — `MIT License`, `Copyright (c) 2026 Antigravity Chinese Localization Contributors`（参考其 `zh-CN` 词库与前端界面翻译匹配思路，并重构为 `vendor/host-i18n/` 按需加载模块）。
5. **[Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)** — Studio 极简排版、输入框边框结构与暖白浅色配色参考致谢。
6. **[Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)** — 轨道刻度分档、迟滞吸附与阻尼运动曲线参考致谢。
7. **[mobius/dsh-performance-slider](https://github.com/mobius/dsh-performance-slider)** — 性能档位滑块交互与实时反馈设计参考致谢。
8. **[claudenoshujin/claude-web](https://github.com/claudenoshujin/claude-web)** (by `lulu`) — 桌面宠物堆叠交互设计参考致谢（净室独立实现）。
9. **[wp3171216237/dsh-TUI](https://github.com/wp3171216237/dsh-TUI)** — `MIT License`, `Copyright (c) 2026 chimney (@wp3171216237)`（**Deepy** DeepSeek 蓝鲸桌宠轮廓配色与喷水动画设计参考致谢）。

### 3. 社区贡献者与策略链接

- **社区贡献者荣誉名录**：[**`docs/CONTRIBUTORS.md`**](./CONTRIBUTORS.md)
- **代码签名策略与安全政策**：[**`docs/CODE_SIGNING_POLICY.md`**](./CODE_SIGNING_POLICY.md) · [**`.github/SECURITY.md`**](../.github/SECURITY.md)
