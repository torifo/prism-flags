# prism-flags — 設計仕様書

**作成日**: 2026-05-14  
**ステータス**: 承認済み

---

## 概要

CLI引数一般化事典「prism-flags」。「1つのコマンドという光を、引数というプリズムで分解し、その真の意図を可視化する」というコンセプトのもと、複数ツールにまたがるフラグの意味・動作・影響度を横断的に比較できる静的Webサイト。

**公開先**: GitHub Pages (`https://<user>.github.io/prism-flags/`)  
**技術スタック**: Next.js 15 (App Router), Tailwind CSS v4, Lucide-react, TypeScript

---

## アーキテクチャ

### 静的エクスポート設定

```
next.config.mjs
  output: 'export'
  basePath: '/prism-flags'
  trailingSlash: true
```

### ルーティング構造（2層）

```
/                         → トップページ（ヒーロー + アルファベット選択 + 比較の見本 + 全フラグの一覧）
/flags/[letter]/          → フラグ一覧ページ（例: /flags/v/）
/flags/[letter]/[flag]/   → フラグ詳細ページ（例: /flags/v/verbose/）
```

フラグ起点のナビゲーション。アルファベット → フラグ一覧 → 詳細+比較マトリクス の2ステップ遷移。

### ディレクトリ構成

```
src/
  app/
    layout.tsx              グローバルレイアウト（ナビ・テーマプロバイダ）
    page.tsx                トップページ
    flags/
      [letter]/
        page.tsx            フラグ一覧ページ
        [flag]/
          page.tsx          フラグ詳細ページ
    not-found.tsx           無いページ（トップへ戻る）
    error.tsx               読み込みに失敗したとき（もう一度読み込む）
    favicon.ico             旗のアイコン（16・32・48・256px）
  components/
    AlphabetGrid.tsx        A〜Zグリッド（データのある文字だけがタイル）
    FlagCard.tsx            フラグ一覧アイテム（名前・説明・ツールタグ・影響度）
    FlagDetail.tsx          フラグ詳細の見出し（説明・影響度）
    ImpactMeter.tsx         影響度の印（5段と「3/5」。一覧・詳細・比較で共通）
    CompareMatrix.tsx       ツール選択チェックボックス + 比較テーブル
    ThemeSwitcher.tsx       3テーマ切替スウォッチ（黒・紫・白）
    SiteNavButtons.tsx      slate-errors / anchor-ports 遷移ボタン
  data/
    flags.ts                全フラグデータ（型定義含む）
    tools.ts                ツール定義（git, docker, linux, npm, kubectl, python, cargo, sed）
  lib/
    theme.ts                テーマ定義・CSS変数マッピング
```

---

## データモデル

```typescript
// src/data/flags.ts

type ImpactLevel = 1 | 2 | 3 | 4 | 5;

interface ToolUsage {
  tool: string;        // "git" | "npm" | "curl" | "docker" | "kubectl" | "python" | "cargo" | "sed"
  syntax: string;      // "git -v"
  description: string; // "バージョン表示"
  impact: ImpactLevel;
}

interface Flag {
  id: string;          // "verbose"
  letter: string;      // "v" — short フラグがある場合はその文字、ない場合は long の先頭文字
  short?: string;      // "-v"（省略可：long フラグのみのケース）
  long: string;        // "--verbose"
  summary: string;     // "詳細出力を有効にする"
  tools: ToolUsage[];
}
```

**対象ツール（8種）**: git, docker, linux (ls/grep/curl), npm, kubectl, python, cargo, sed

`tools.ts` はツール名・表示ラベル・カラーを定義する定数配列をエクスポートする。

---

## デザインシステム

### テーマ（3種・CSS変数で切替）

| テーマ | 背景 (--bg) | アクセント (--purple) | テキスト |
|--------|------------|----------------------|---------|
| **Black**（デフォルト）| `#050508` | `#7c3aed` | `#ffffff` |
| **Purple** | `#12001f` | `#c084fc` | `#f3e8ff` |
| **White** | `#f8f9fc` | `#7c3aed` | `#0f0f14` |

テーマは `<html>` の `data-theme` 属性で切替。`localStorage` に保存してリロード後も維持（保存を断る設定のブラウザでは、開いている間だけ変わる）。ブラウザの帯の色（`theme-color`）も一緒に変える。

文字の色は、どのテーマでも `--bg`・`--bg2` に対して 4.5:1 以上にする。`--purple` は面と枠に使い、文字には同じ色相の `--purple-text` を使う。`--line` は押せるものの枠、`--border` は区切りの線。

### ロゴ

```
(旗の線画) PRISMFLAGS β
           ^^^^^^ ← 紫色 (--purple-text)
```

### 影響度バー

5段の印と「3/5」の数字で表示。一覧と詳細の見出しには、ツールの中でいちばん大きい値を「最大の影響度」として出す。  
詳細では言葉も添える：`1` 低い（副作用なし）、`2` やや低い、`3` 中くらい、`4` 高い（注意）、`5` とても高い（破壊的）。  
比較の表では、行が出たときに印が左から順に灯る（動きを減らす設定では、はじめから灯っている）。

### グローバル背景

`global.css` にグリッドパターン（CSS `repeating-linear-gradient`）を定義。テーマごとに透明度を調整。

---

## コンポーネント詳細

### AlphabetGrid

- A〜Zを横並びグリッドで表示
- データが存在する文字: 枠のあるタイル（`--text` 色）
- データなし: 枠も面も付けない文字だけ（`--text-muted` 色。押せるように見せない）
- 選択中: `--purple` 背景・`--on-purple` 文字・グロー
- 一覧・詳細ページでは、データのある文字だけを並べる（スマホで本文がすぐ見えるように）

### FlagCard（一覧アイテム）

- フラグ名（`-v / --verbose`）
- 1行説明
- ツールタグバッジ（`--purple-dim` 背景）
- 最大の影響度

### CompareMatrix

- ツールの切り替えボタン（選択/非選択でトグル。はじめは全部選択。ツールが1つのフラグでは出さない）
- 選択ツールのみテーブルに表示
- 列: ツール / 書き方 / 動作 / 影響度（狭い幅では1行ずつ積み重ねる）

### ThemeSwitcher

- 右上固定スウォッチ（黒・紫・白）。押せる広さは 46×46px
- クリックで `data-theme` 切替 + `localStorage` 保存

---

## 遷移ボタン（SiteNavButtons）

ページ下部に2ボタン（スマホでは縦に並べる）。デザインは遷移先の世界観に合わせる。

### slate-errors（黒板）

- 背景: 深緑黒 `#1c2a1e`
- 横罫線テクスチャ（CSS `repeating-linear-gradient`）
- 下部に黒板消しトレイ（ブラウン帯）
- 右上にエラーコード: `No.403 404 500`
- タイトルフォント: Georgia serif、チョーク色 `#ddd8c4`

### anchor-ports（夜の海）

- 背景: 夜空→深海グラデーション
- 星（CSS `radial-gradient` 点）
- 三日月: 右上エリア（テキストと重ならない位置）
- 波3層（CSS `border-radius` 波形）
- 帆船の線画（右端・波上）
- テキストは右に余白を取り、船と重ねない

---

## ページ生成戦略

静的エクスポートのため、全ページを `generateStaticParams` で事前生成。

```typescript
// /flags/[letter]/page.tsx
export function generateStaticParams() {
  return Object.keys(flagsByLetter).map(letter => ({ letter }));
}

// /flags/[letter]/[flag]/page.tsx
export function generateStaticParams() {
  return allFlags.map(f => ({ letter: f.letter, flag: f.id }));
}
```

---

## 非機能要件

- **SEO**: 各ページに `<title>` と `<meta description>` を設定
- **アクセシビリティ**: キーボードナビゲーション対応（アルファベットグリッド・ツールの切り替え）、「本文へ」のリンク。文字は 12px 以上、押す場所は 44px 以上
- **パフォーマンス**: 全データをビルド時に静的生成、クライアントサイドフェッチなし
- **テーマ永続化**: `localStorage` キー `prism-flags-theme`
