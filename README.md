# La・Pan サイト バックアップ

パン・お菓子教室「La・Pan（ラパン）」の WordPress サイト（テスト環境 `lapan.test.hajimaru.org`）のバックアップです。

## 中身

| パス | 内容 |
|---|---|
| `theme/lapan/` | オリジナルテーマ「La・Pan」のファイル一式（テーマエディタで見えるファイルと、テーマ内の画像） |
| `wordpress-export.xml` | WordPress「ツール › エクスポート」と同じ形式の全コンテンツ（固定ページ・投稿など） |
| `pages.json` | 固定ページの本文（ブロックエディタのまま） |
| `customizer-settings.json` | 「外観 › カスタマイズ」の設定値（トップページの文章・画像URL・予約サイトURLなど） |
| `menu-items.json` | ヘッダー／フッターのメニュー項目と階層 |
| `site/` | 公開用の静的サイト（Simply Staticで書き出したHTML一式）。Cloudflare Pagesはこのフォルダを公開する |

## 公開用サイト（`site/`）

- Cloudflare Pages の設定：ビルドコマンドなし、**ビルド出力ディレクトリ `site`**
- `main` ブランチが更新されると自動で公開される
- 今は検索エンジンに出さない設定（各ページの `noindex`、`site/robots.txt`、`site/_headers`）。本番公開時にこの3つを外す
- リンクと画像はドメインなしのパス（`/profile/` など）なので、どのドメインでもそのまま動く

## note 連携

- トップの「お知らせ」：note の最新記事3件を自動表示
- 1dayレッスン（パン／お菓子）の「次回のメニュー」：各マガジンの最新記事1件を自動表示
- 仕組み：`src/worker.js` が note の RSS を読んで `/note/feed.json` を返し、`site/note/note-widget.js` が表示する
- note の ID・マガジンキーの変更は `src/worker.js` の先頭の設定だけ
- note から取れなかったときは、HTML に書いてある元の内容がそのまま表示される

## 含まれていないもの

- メディアライブラリにアップロードした写真の本体（`wordpress-export.xml` には画像のURLのみ）
- データベースそのもの、`wp-config.php`、ログイン情報

写真やデータベースを含めて丸ごと戻したいときは、ConoHa WING の自動バックアップを使ってください。

## 元に戻すとき

- **テーマ**：`theme/lapan/` を zip にして「外観 › テーマ › 新規追加 › テーマのアップロード」、または FTP / ファイルマネージャーで `wp-content/themes/lapan/` に上書き。
- **ページ**：`wordpress-export.xml` を「ツール › インポート › WordPress」で読み込む（既存ページと重複する点に注意）。1ページだけ戻すなら `pages.json` の `content` をコードエディタに貼り付け。
- **カスタマイザー**：`customizer-settings.json` を見ながら「外観 › カスタマイズ」で入力し直す。

## 主な変更履歴（テーマ）

- 2.9.x：お菓子レッスン（1day／オーダーメイド）追加、ボタン文言（大人／こども教室）整理、スマホ表示の調整（見出し・ボタン・表の改行）、ナビゲーションを3階層化（「レッスン」グループ、CSSクラス `lp-nav-group`）
