# 株式会社 橘製作所 コーポレートサイト

静的 HTML / CSS / JS（ビルド不要）。GitHub Pages（main / ルート）で公開。

- ページ：`index.html`（トップ）、`business.html`（事業内容）、`products.html`（製品）、`company.html`（会社概要）、`news.html`（お知らせ）、`contact.html`（お問い合わせ）
- `css/styles.css` … 全体のスタイル（色・余白は先頭の `:root`）
- `css/motion.css` / `js/motion.js` … スクロールでふわっと表示（みまもりの家LPと同じ方式）。JS無効・「視差効果を減らす」設定では全て表示
- `js/main.js` … ハンバーガーメニュー、トップへ戻る、お問い合わせフォーム（**送信先未接続**：送信は止めています）

## ロゴの差し替え
ロゴマークは `images/logo-mark.svg` の1ファイルを全ページで参照しています（ヘッダー高さ40px）。同じファイル名で上書きすれば全ページに反映されます。
PNG／WebP版（`images/logo-mark.png` / `.webp`、高さ80px＝2倍）も同梱。ファビコンは `favicon.ico` / `favicon-32.png` / `apple-touch-icon.png`。

## 工程写真のキャプション
`business.html` の「ダブルウォールタンブラーができるまで」内、`.step__title` の文字を直接編集してください。
