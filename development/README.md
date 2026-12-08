# K2 メディア 開発サイト

公開入口: https://bangkokailab-glitch.github.io/k2-media-preview/development/

- メディアトップ、20記事、5カテゴリー、検索・キーワード・ページ送りを接続。
- 著者情報、会社概要、プライバシーポリシー、利用規約、一般お問い合わせへ移動できます。
- ヘッダー・フッター・記事内・スマートフォンのGuideとFamily Office導線を公開テストURLへ接続。Guide1→2→3→FAQ→LPを確認できます。
- `/review/` からページを一覧で確認できます。
- 旧media-review入口はdevelopmentへ、旧article-preview入口は承認済みの自社株の記事へ転送します。
- 記事には既存の仮原稿が含まれます。会社概要・規約・プライバシーは提供原稿、著者情報も提供原稿を維持しています。
- お問い合わせは入力確認のみで送信しません。MY FAMILY OFFICE LOGINは準備中です。

`node development/build.mjs` で34HTMLとroutes.jsonを生成します。著者情報は独立したHTMLを維持し、routes.jsonに確認先だけ登録します。
