# K2 メディア 開発サイト

公開入口: https://bangkokailab-glitch.github.io/k2-media-preview/development/

- メディアトップ、20記事、6カテゴリー、検索・キーワード・ページ送りを接続。
- 著者情報、会社概要、プライバシーポリシー、利用規約、一般お問い合わせへ移動できます。
- ヘッダー・フッター・記事内・スマートフォンのGuideとFamily Office導線を公開テストURLへ接続。Guide1→2→3→FAQ→LPを確認できます。
- `/review/` からページを一覧で確認できます。
- 旧media-review入口はdevelopmentへ、旧article-preview入口は承認済みの自社株の記事へ転送します。
- 記事には既存の仮原稿が含まれます。会社概要・規約・プライバシーは提供原稿、著者情報も提供原稿を維持しています。
- お問い合わせは入力確認のみで送信しません。MY FAMILY OFFICE LOGINは準備中です。

`node development/build.mjs` で35HTMLとroutes.jsonを生成します。著者情報は独立したHTMLを維持し、routes.jsonに確認先だけ登録します。

## 記事データと本番表示

- 正式な公開日は記事の `publishedAt`（YYYY-MM-DD）から、トップ・一覧・カテゴリー・検索・キーワード・関連記事・記事詳細に表示します。通常記事と特集記事で同じ判定を使います。
- 仮記事の `previewPublishedAt` はテストサイトに最初に掲載した日（日本時間）です。[仮記事18件](https://github.com/bangkokailab-glitch/k2-media-preview/actions/runs/39814652783)は2026年10月23日、[比較用2件](https://github.com/bangkokailab-glitch/k2-media-preview/actions/runs/40345744168)は同月27日です。テスト表示で正式日が空欄の場合だけ代用し、記事詳細に「テスト掲載日」と表示します。正式日があれば優先します。本番表示では仮の日付を使わず、未設定・不正な公開日は表示しません。
- キーワードは表示対象の記事の `tags` から重複・空欄を除いて自動生成します。記事のないキーワードを別途掲載しません。
- 通常のビルドはテスト表示です。`K2_SITE_ENV=production node development/build.mjs` は比較用記事（`comparisonOnly`）・下書き（`status: 'draft'`）と「比較表示用」のキーワードを表示対象から除きます。
- この切替は表示の確認用であり、公開作業を実行しません。現時点の記事は仮原稿です。本番の正式記事・公開日・画像への差し替え、フォーム送信環境の設定は別途必要です。テストサイトのnoindex設定も維持しています。
- ローカルで本番表示を確認した後は、通常の `node development/build.mjs` でテスト表示へ戻します。
- `node --test development/tests/article-listing.test.mjs` で公開日・キーワード・絞り込み・文字保持を確認できます。
