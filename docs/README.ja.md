<div align="center">

<img src="../assets/logo.svg" width="96" height="96" alt="Obsidian Prism Logo" />

# Antigravity Obsidian Prism

**[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) を基盤とした Google Antigravity 向け拡張フォーク（ネイティブ光学 UI スイート）**

[English](../README.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | **日本語 (現在)** | [한국어](./README.ko.md)

プロジェクトグループのカスタムカラー編集 · Git ブランチ＆リモート URL 表示 · アーカイブ順ソート付き一覧とワンクリック復元 · macOS タイトルバークリック修正 · 未読ドット＆行ホバーアクション

[**フォークリポジトリ (Fork)**](https://github.com/zhiweicoding/antigravity-obsidian-prism) · [**アップストリーム (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) · [**ロードマップ (Roadmap)**](./ROADMAP.md) · [**ホスト互換性マトリクス**](./host-compat/matrix.md) · [**変更履歴 (CHANGELOG)**](../CHANGELOG.md)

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

<sub>上記の映像は、アップストリーム Obsidian Prism のフロントエンドソースを直接実行するオフラインステージでフレーム単位にレンダリングされたものです。表示されるワークスペースおよび会話は架空のものです。</sub>

</div>

> **アップストリーム帰属表示およびフォークに関する注記 (`GPL-3.0-only` + 第7条 `NOTICE`)**
>
> Built upon **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)** (`v1.0.9-beta.4`, commit `2e825ec`) by **[@RMvdesi](https://github.com/RMvdesi)**, licensed under **[GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html)**. Upstream component notices are preserved in `NOTICE` and `THIRD_PARTY_NOTICES.md`.
> 本リポジトリ（[`zhiweicoding/antigravity-obsidian-prism`](https://github.com/zhiweicoding/antigravity-obsidian-prism)）は**独立してカスタマイズされた非公式フォーク**であり、`RMvdesi/obsidian-prism` の公式リリースではありません。

> **非公式コミュニティプロジェクトおよび商標に関する免責事項**
>
> **Obsidian Prism is an independent open-source project and is not affiliated with or endorsed by Google LLC.**
> 本プロジェクトおよび本フォークは独立したオープンソースプロジェクトであり、Google LLC との提携・支援・公式認定はありません。「Antigravity」および「Google」の表記は互換性説明のみを目的としています。

---

## アップストリームについて & 特別な謝辞

| 項目 | 詳細 |
| :--- | :--- |
| **アップストリームプロジェクト** | [**Obsidian Prism (`RMvdesi/obsidian-prism`)**](https://github.com/RMvdesi/obsidian-prism) |
| **原作者** | [**@RMvdesi**](https://github.com/RMvdesi) |
| **ベースバージョン / コミット** | `v1.0.9-beta.4`（commit `2e825ec`、2026-12-04） |
| **本フォークリポジトリ / ブランチ** | [`zhiweicoding/antigravity-obsidian-prism`](https://github.com/zhiweicoding/antigravity-obsidian-prism)（`custom/v1.0.9-beta.4`、更新日 `2026-12-06`） |
| **ライセンス** | `GPL-3.0-only` + 第7条 [`NOTICE`](../NOTICE) |

### アップストリーム `RMvdesi/obsidian-prism` とは？

[**Obsidian Prism**](https://github.com/RMvdesi/obsidian-prism) は、**[@RMvdesi](https://github.com/RMvdesi)** 氏によって設計・開発された Google Antigravity 向けのネイティブ光学 UI スイートおよびワークベンチ拡張プラグインです。**外部ランタイム npm 依存関係ゼロ**のもと、ローカル常駐デーモン（`127.0.0.1`）、CDP インジェクション、および厳格なサイズ予算を持つ 24 のオンデマンドチャンネル（`Ch1` マイクロカーネル + `Ch2`–`Ch24` モジュール）により、ホストの業務ロジックを変更せず 300Hz の快適な操作性を実現しています：

- **4 種類の Smoked Obsidian ダーク / ライトテーマ**：`Obsidian Dark`、`Warm Charcoal`、`Daylight Crystal`、`Warm Alabaster`（拡張パネルの `iframe` にもリアルタイム同期）。
- **2D フラット周期表モデルピッカー（標準）& 3D キーボードモード（`Ch8`）**：標準では軽快な純粋 DOM 2D ピッカーを採用しつつ、立体的 3D キーボードモードへも切り替え可能。
- **512K コンテキストバイアル、デュアルウィンドウクォータ予測＆推論スライダー**：5 時間枠＋週間枠のクォータ予測、キャッシュヒット率、メイン/サブエージェント別集計、および星空・カットクリスタル推論スライダー。
- **思考プロセス＆タイトル翻訳（`Ch5`）**：設定不要の機械翻訳と OpenAI 互換ストリーミング翻訳、OS プロキシ自動検出、ワンクリック診断に対応。
- **サイドバープロジェクト分割（`Ch17`）、Prism コントロールドック（`Ch20`）、ピクセルコンパニオン、Chat モード（Beta）、壁紙（Beta）＆ Omni ワークベンチ**：3 階層プロジェクト整理、`206 Range` ストリーミングビューア、インライン Diff、折りたたみコードブロック、`/btw` などのショートカットを提供。
- **厳格な品質ゲート**：9 言語の完全サポート、`innerHTML` ゼロ、実行時 `:is()` ルールゼロ、28 項目の自動アーキテクチャ/セキュリティ/予算ゲートを実装。

### 原作者 [@RMvdesi](https://github.com/RMvdesi) への心からの感謝

**Obsidian Prism**（および [`RMvdesi/prism-periodic-console`](https://github.com/RMvdesi/prism-periodic-console)）を創出しオープンソース化してくださった **[@RMvdesi](https://github.com/RMvdesi)** 氏に心より感謝申し上げます。クリーンなオンデマンドチャンネル設計、300Hz ゼロ劣化の美学、そして堅牢なセキュリティ・テスト基盤があったからこそ、本フォークのカスタマイズも安全かつ心地よく実現できました。

このプラグインを気に入っていただけた場合は、ぜひアップストリームリポジトリに Star をお願いします：[**github.com/RMvdesi/obsidian-prism**](https://github.com/RMvdesi/obsidian-prism)。また、すべての[コミュニティコントリビューター](./CONTRIBUTORS.md)および MIT ライセンスの上流プロジェクトにも深く感謝いたします。

---

## 本強化フォークで追加・サポートされた機能

本フォークでは主に **`Ch17 projectPartitions`** と **タイトルバー操作性** を強化しており、全変更が **28/28 項目の自動ゲート（アーキテクチャ・セキュリティ・9 言語・サイズ予算）** を完全に満たしています（`Ch17 = 65,446 B / 65,536 B`、難読化ゼロ）：

| 機能追加 | 概要 | 主なファイル |
| :--- | :--- | :--- |
| **プロジェクトグループのカスタムカラー** | 各グループの `⋮` メニューから 8 色のプリセット＋`<input type="color">` カラーピッカー＋リセットを選択し、`project-partitions.json` に永続保存 | `src/config/store.cjs`, `vendor/project-partitions/*` |
| **プロジェクト Git ブランチ＆リモート表示** | 現在の Git ブランチとサニタイズ済みリモート URL を表示し、クリックまたは `⋮` メニューからワンクリックコピー（純粋 `node:fs` 読み取り専用） | `src/daemon/project-git-info.mjs`, `src/daemon/project-partitions-rpc.mjs` |
| **アーカイブ済み会話一覧＆順次復元** | サイドバー上部バーと `Projects` ヘッダー入口を追加。アーカイブ時刻の新しい順に厳密ソートし、リアルタイム検索・40 件ページング・ワンクリック復元に対応 | `vendor/project-partitions/partitions-host.js`, `partitions-client.js`, `partitions-widgets.js` |
| **会話行ホバーの三点（`⋮`）クイックメニュー** | 会話行ホバー時に背景フェード付きカプセル `[Archive][⋮]` を表示し、ステータスドットをずらさず詳細メニューを即座に開く | `vendor/project-partitions/partitions-ui.js`, `partitions-widgets.js`, `partitions-client.js` |
| **9 言語完全対応＆コード整理** | 新規 10 キーすべてを 9 言語へ翻訳；`builder-project-partitions.cjs` と `partitions-widgets.js` を分離し保守性を向上 | `src/channels/builder-project-partitions.cjs`, `vendor/project-partitions/*` |

### 機能詳細

1. **プロジェクトグループのカスタムカラー編集（`Ch17 projectPartitions`）**:
   - 各プロジェクトグループの `⋮` メニュー内にカラー編集行を追加し、**8 種類のプリセットカラー**、**フルカラーピッカー（`<input type="color">`）**、**デフォルトに戻す** を利用できます。
   - `src/config/store.cjs` で `#RRGGBB`（大文字）検証を行い、`project-partitions.json` にアトミック保存されます。
   - グループのドット・タイトル、左ガイドライン、子プロジェクトのフォルダアイコンへダーク/ライトテーマ双方で調和して着色されます。
2. **Git ブランチ＆サニタイズ済みリモートリポジトリ表示（`Ch17` + デーモン読み取り専用解析）**:
   - パーティション内の各プロジェクト行に **現在の Git ブランチ** と **リモート識別名**（例: `main · owner/repo`、`ssh.github.com:443` は `github.com` へ正規化）を表示します。
   - バッジのクリックまたはプロジェクト `⋮` メニューの **「Git URL をコピー」** からクリップボードへコピーできます。
   - [`src/daemon/project-git-info.mjs`](../src/daemon/project-git-info.mjs) は `child_process` を一切使わず純粋な `node:fs` 読み取り専用で実装され、埋め込み認証情報の除去・シンボリックリンク/UNC/デバイスパス遮断・Worktree 対応・15 秒キャッシュを備えています。
3. **アーカイブ済み会話一覧とアーカイブ順ワンクリック復元（`Ch17`）**:
   - パーティション済みサイドバー最上部に **「アーカイブ済み」バー**（件数リアルタイム表示）と、`Projects` ヘッダー内のショートカットアイコンを追加しました。
   - ポップオーバーは `Math.max(localArchivedAt, annotations.archivalStatusTimestamp) || updatedAt` により **アーカイブ日時の新しい順** に厳密ソートされ、再起動後も実際のアーカイブ順序を保持します。
   - **インラインキーワード絞り込み**、**40 件ずつのページング（「さらに表示」）**、**ワンクリックで順次復元（取り消し）** に対応しています。
4. **パーティション会話行ホバーの三点（`⋮`）メニューボタン（`Ch17`）**:
   - ネイティブサイドバーと同等の操作感を実現するため、会話行ホバー時に 2 層不透明グラデーションフェード（`.ag-pp-acts`）内に **Archive** と **`⋮`（その他オプション）** を表示します。名前変更・既読/未読切替・ピン留め・アーカイブ・削除などをすぐ呼び出せます。
5. **エンジニアリング衛生＆実機 CDP 検証**:
   - [`src/channels/builder-project-partitions.cjs`](../src/channels/builder-project-partitions.cjs) と [`vendor/project-partitions/partitions-widgets.js`](../vendor/project-partitions/partitions-widgets.js) を分離し、全ファイルを `<= 800 行 / <= 40 KB`・`Ch17` 上限 `65,536 B` 以内（`65,446 B`）に収めました。[`test/project-partitions.test.mjs`](../test/project-partitions.test.mjs) を 24 テストへ拡充し、macOS 実機 `Antigravity/2.38.0` 上で CDP 検証を完了しています。

---

## 本フォークで修正された不具合

| 修正項目 | 現象と原因 | 修正内容 |
| :--- | :--- | :--- |
| **カスタムプロジェクト内のホバー Archive ボタン欠落** | `Ch17` カスタムフォルダ内で右クリックメニューには Archive がある一方、行ホバー時の Archive ボタンが表示されませんでした。 | ホバー時 `.ag-pp-arch` と `.ag-pp-more` を不透明左フェードオーバーレイ（`.ag-pp-acts`）内に復元し、`padding-right` 固定でドットずれゼロを実現。 |
| **実行完了・未閲覧会話の未読ドット非表示** | エージェント処理完了後、閲覧前の会話や折りたたみ済みフォルダ/グループに未読通知ドットが表示されませんでした。 | `lastModifiedTime > max(annotations.lastUserViewTime, localLastViewedTimes[cid])` による未読判定を修正し、折りたたみ時の集約未読/実行中ドット表示と既読マークフォールバックを追加。 |
| **macOS で右上タイトルバーボタン（`☀` / `△`）がクリック不能** | macOS（`Antigravity/2.38.0`）でテーマ切替（`☀`）と Prism サイドバー開閉（`△`）をクリックしても反応しませんでした。<br>**原因**: 親コンテナ `[data-testid="pane-titlebar-toolbar"]` の `-webkit-app-region: drag` を継承し、Electron のウィンドウドラッグ判定がクリックを横取りしていました。 | [`style.css`](../style.css) の `#ag-prism-theme-toggle` と [`vendor/prism-dock/dock-shell.js`](../vendor/prism-dock/dock-shell.js) の `.ag-prism-dock-trigger` に `-webkit-app-region: no-drag; app-region: no-drag;` を明示し、クリックとサイドバー展開を修正。 |
| **上端付近ポップアップ見切れ＆ `ssh.github.com:443` 表記** | 画面最上部付近で開くメニューが上端に見切れる場合があり、`ssh.github.com:443` がそのまま表示されていました。 | `positionPopup` で `top >= 8` クランプを適用し、`sanitizeGitRemoteUrl` で `ssh.github.com:443` を `github.com` へ正規化。 |

---

## アップストリーム由来の主要機能＆ビジュアル概要

- **4 つのダーク＆ライトテーマ**（`Obsidian Dark` / `Warm Charcoal` / `Daylight Crystal` / `Warm Alabaster`）
- **2D フラット周期表モデルピッカー（標準）＆ 3D キーボードモード（`Ch8`）**
- **512K コンテキストバイアル＆ 5 時間/週間クォータ予測**
- **星空・カットクリスタル推論レベルスライダー＆思考翻訳（`Ch5`）**
- **Wave P3 300Hz ゼロ劣化パイプライン**（グラスモーフィズムと滑らかな GPU アニメーションを維持）
- **カスタム静止画/動画壁紙（Beta）、ピクセルコンパニオン、Chat モード（Beta）、Omni ストリーミングビューア＆インライン Diff**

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

## クイックスタート (Quick Start)

### 本拡張フォークのインストール（推奨：Node CLI / ソースデプロイ）

**Node.js >= 22.0.0** が必要です（外部 `npm install` 依存パッケージは不要です）：

> [!IMPORTANT]
> **コマンドは必ず Antigravity 外部のターミナルから実行してください。Antigravity 内の AI エージェントにインストールや自身の再起動を依頼しないでください。**

```bash
git clone -b custom/v1.0.9-beta.4 https://github.com/zhiweicoding/antigravity-obsidian-prism.git
cd antigravity-obsidian-prism

# 1. フルローカルプラグイン配備（全モジュール同期＆常駐バックグラウンドデーモン起動）
npm run install:plugin

# 2. インストール状態・デーモン・オンデマンドモジュールの確認
node tools/install-plugin.cjs --status
```

導入後、Antigravity の **設定 (Settings) → 外観 (Appearance) → Obsidian Prism**、または右上の **`△` Prism コントロールドック** から **Project Partitions（プロジェクト分割）** などを有効化してください。（`npm run inject` は一時注入専用のため常用インストールには使用しないでください。）

### アップストリーム公式インストーラについて

Windows (`.exe`)・macOS Universal (`.dmg`)・Linux (`.tar.gz`) の公式インストーラは [**`RMvdesi/obsidian-prism/releases`**](https://github.com/RMvdesi/obsidian-prism/releases) で配布されていますが、**アップストリーム版には本フォークの追加・修正内容は含まれません**。本フォークを利用する場合は上記 Node CLI から導入してください。

---

## ライセンス・帰属表示・クレジット (`GPL-3.0-only` + `NOTICE`)

本フォークはアップストリーム **Obsidian Prism** の **[GNU General Public License v3.0 (`GPL-3.0-only`)](../LICENSE)** および第 7 条 **[`NOTICE`](../NOTICE)** を継承・遵守しています：

1. **同一ライセンスでの公開義務（Copyleft）**：本コードを含む派生物はすべて **`GPL-3.0`** のもとで完全なソースコードとともに公開する必要があります。
2. **帰属表示の保持**：[`LICENSE`](../LICENSE)、[`NOTICE`](../NOTICE)、[`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md) を保持し、原作者 [@RMvdesi](https://github.com/RMvdesi) および `RMvdesi/obsidian-prism` への謝辞とリンクを維持してください。

### アップストリームオープンソースへの謝辞

**Obsidian Prism**（`RMvdesi/obsidian-prism` / `RMvdesi/prism-periodic-console`）の原作者 **[@RMvdesi](https://github.com/RMvdesi)** 氏、ならびにアップストリームが統合・参照した各 MIT プロジェクトに深く感謝いたします（完全な著作権表示は [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md) に記載）：

1. **[0DNANCY/agy-claude-style](https://github.com/0DNANCY/agy-claude-style)** — 基本テーマ・スプリング物理・WebGL2 シェーダー・マスコット基盤
2. **[ATtacK030130/antigrative-dashboard](https://github.com/ATtacK030130/antigrative-dashboard)** (`v0.9.1`) — スループット・キャッシュ率・5時間/週間クォータ予測
3. **[LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider](https://github.com/LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider)** — 推論レベルスライダー
4. **[yiheng8023/antigravity-chinese](https://github.com/yiheng8023/antigravity-chinese)** (`v3.3.63`) — UI ローカライズ辞書リファレンス
5. **[Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)** · **[Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)** · **[mobius/dsh-performance-slider](https://github.com/mobius/dsh-performance-slider)** · **[claudenoshujin/claude-web](https://github.com/claudenoshujin/claude-web)** · **[wp3171216237/dsh-TUI](https://github.com/wp3171216237/dsh-TUI)**
6. **コントリビューター・セキュリティ方針**：[**`docs/CONTRIBUTORS.md`**](./CONTRIBUTORS.md) · [**`docs/CODE_SIGNING_POLICY.md`**](./CODE_SIGNING_POLICY.md) · [**`.github/SECURITY.md`**](../.github/SECURITY.md)
