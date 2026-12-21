# Amazon Display Toggle

Amazon.co.jp のトップページおよび商品ページで、配送先に関する指定表示要素を一時的に非表示にする Chrome / Vivaldi 向け拡張機能です。ツールバーの拡張機能ボタンから ON / OFF を切り替えられます。

**注意:** この拡張機能は、Amazon上の個人情報すべてを検出・保護するものではありません。現在のスタイルシートに指定された要素だけを隠します。注文履歴、アカウント情報、カート、購入手続き画面など、対象外のページ・要素には効果がありません。また、ページ構成の変更によって対象要素が表示されたり、セレクターが一致しなくなったりする場合があります。

## 機能

- 拡張機能のポップアップから表示切り替え（ON / OFF）
- 設定は `chrome.storage.local` に保存し、ページ間で共有
- Amazon.co.jp のトップページ・商品ページに限定してスタイルを適用
- 購入手続き関連のパスではスタイルを適用しない
- 非表示対象は `styles.css` の CSS セレクターで指定

## 現在の非表示対象

`styles.css` では、次の要素とその子孫要素に `visibility: hidden` を適用します。

- `#glow-ingress-block`
- `#contextualIngressPt`
- `#deliveryBlockAddress`

Amazon側のHTML変更や地域・アカウント・画面表示の違いにより、これらのセレクターが常に存在するとは限りません。

## インストール

1. このリポジトリを ZIP でダウンロードし、展開します（または Git で clone します）。
2. 使用するブラウザーの拡張機能管理ページを開きます。
   - Chrome: `chrome://extensions`
   - Vivaldi: `vivaldi://extensions`
3. 「デベロッパー モード」を ON にします。
4. 「パッケージ化されていない拡張機能を読み込む」（英語 UI: **Load unpacked**）を選択します。
5. `manifest.json` が入っているプロジェクトフォルダーを選択します。
6. Amazon.co.jp を再読み込みし、拡張機能のポップアップから ON / OFF を切り替えます。

## 対応範囲・動作確認

- 対象サイト: `amazon.co.jp` / `www.amazon.co.jp`
- 対象ページ: トップページおよび一般的な商品詳細ページ
- 拡張機能形式: Chrome Extension Manifest V3
- **Vivaldi: 動作確認済み**
- Chrome: Manifest V3対応ブラウザー向けに作成していますが、このプロジェクトでは動作確認を行っていません。

## 権限とデータの扱い

- 使用する拡張機能権限: `storage`
- ON / OFF の設定値を `chrome.storage.local` に保存します。
- 確認したソースコードには、ページ内容を外部サーバーへ送信する処理や、解析・広告用の通信処理は含まれていません。
- これはソースコードを確認した範囲での説明であり、ブラウザー上での実行を含む第三者監査を意味するものではありません。

## ファイル構成

```text
.
├── manifest.json
├── content.js
├── styles.css
├── popup.html
├── popup.css
├── popup.js
├── LICENSE
└── icons/
    ├── icon16.png
    ├── icon32.png
    ├── icon48.png
    └── icon128.png
```

## カスタマイズ

非表示にする要素を変更する場合は `styles.css` のセレクターを編集してください。適用するページの条件を変更する場合は `content.js` のページ判定を確認してください。

## ライセンス

このプロジェクトは [MIT License](LICENSE) の下で公開されています。個人利用・商用利用、改変、再配布を含め、ライセンス条件に従って自由に利用できます。再配布する場合は、著作権表示とライセンス文を保持してください。

---

## English

A small Chrome / Vivaldi extension that toggles the visibility of selected delivery-address-related elements on the Amazon.co.jp home page and product pages.

Use the extension popup to switch the feature ON or OFF. The setting is stored locally with `chrome.storage.local`.

**Limitations:** This extension does not detect or hide all personal information on Amazon. It only hides the CSS selectors listed in `styles.css` on the supported pages. It does not cover order history, account pages, cart pages, checkout pages, or other unspecified elements. Amazon may change its page markup, which can make selectors stop matching.

### Installation

1. Download and extract this repository (or clone it with Git).
2. Open the extensions management page:
   - Chrome: `chrome://extensions`
   - Vivaldi: `vivaldi://extensions`
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the folder containing `manifest.json`.
6. Reload Amazon.co.jp and toggle the extension from its popup.

### Compatibility and testing

- Supported site: `amazon.co.jp` / `www.amazon.co.jp`
- Supported pages: home page and standard product detail pages
- Extension format: Chrome Extension Manifest V3
- **Vivaldi: tested and confirmed working**
- Chrome: built for Manifest V3-compatible browsers, but not tested in this project.

### Permissions and privacy

The extension requests only the `storage` permission. The reviewed source code stores the ON/OFF setting locally and contains no page-content upload or analytics request code. This is a source review, not an independent runtime security audit.

### License

This project is released under the [MIT License](LICENSE). You may use, modify, and redistribute it, including for commercial purposes, subject to the license terms. Keep the copyright and license notice when redistributing.
