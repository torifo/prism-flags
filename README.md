# PRISMFLAGS - CLI引数一般化事典

<!-- tech-stack:start (auto-generated) -->
<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</p>
<!-- tech-stack:end -->

`-v` は、curl なら通信の中身を詳しく出し、Docker ならボリュームをつなぐ。同じフラグがツールによってどう変わるかを、アルファベットから引いて見比べる事典。

**開く**: https://torifo.github.io/prism-flags/

<p align="center">
  <img src="docs/images/detail.webp" alt="--verbose の頁。Git・npm・curl・Cargo での書き方・動作・影響の大きさが表で並ぶ" width="820">
</p>

## できること

- **引く**: アルファベットを選ぶと、その文字で始まるフラグが並ぶ
- **見比べる**: Git・Docker・npm・curl・kubectl・Python・Cargo・sed から選び、書き方・動作・影響の大きさを表で並べる
- **配色**: 黒・紫・白の 3 つ。選んだ配色は端末に残る

## 技術

| | |
|---|---|
| 画面 | Next.js 16（静的な書き出し）・React 19・TypeScript・Tailwind CSS v4 |
| 試験 | Jest |
| 公開 | GitHub Actions で GitHub Pages へ（`main` への push で動く） |

## 手元で動かす

Node.js 20 以上が要る。

```sh
npm install
npm run dev   # → http://localhost:3000/prism-flags/
npx jest
```

フラグは [src/data/flags.ts](src/data/flags.ts)、ツールは [src/data/tools.ts](src/data/tools.ts) に足す。

## 姉妹サイト

- [slate-errors](https://torifo.github.io/slate-errors/) — 放課後の黒板で、HTTP エラーを学び直す
- [anchor-ports](https://torifo.github.io/anchor-ports/) — ポート番号を、停泊地に見立てて引く

## ライセンス

© 2026 torifo. All rights reserved.

無断での利用・改変・再配布はできません。
