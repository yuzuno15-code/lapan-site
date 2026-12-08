# La・Pan サイト 作業メモ（Claude 用）

パン・お菓子教室「La・Pan（ラパン）」のサイト。講師：櫛間さん。
WordPress から書き出した静的 HTML を Cloudflare Workers で公開している。WordPress はもう使っていない（WP 側を直してもサイトは変わらない）。

- 本番 URL：https://lapan-site.yuzuno15.workers.dev/
- 今はテスト公開中で検索エンジンには出さない設定（各ページの noindex、`site/robots.txt`、`site/_headers`）。本番ドメイン公開時にこの3つを外す。

## トークン節約のルール（必ず守る）

- HTML を丸ごと読まない。`grep -n` や短い python で該当箇所だけ抜き出して編集する（1ページ約10万字ある）。
- スクリーンショット・HTML プレビュー（artifact）は、ユーザーが求めたとき／レイアウトを大きく変えたときだけ。文字の差し替えだけなら作らない。
- 写真はユーザーがファイル名で指定したものだけ取得する。フォルダ全体を見て選ぶのは頼まれたときだけ。
- 返信は短く。やったこと・PR の URL・確認してほしいことだけ。

## 構成

| パス | 内容 |
|---|---|
| `site/` | 公開するファイル一式（Workers の assets） |
| `site/<slug>/index.html` | 各ページ。トップは `site/index.html` |
| `site/wp-content/themes/lapan/style.css` | 全ページ共通の CSS |
| `site/wp-content/themes/lapan/assets/js/main.js` | スクロールアニメーション・スライダー・メニュー |
| `site/wp-content/uploads/2026/MM/` | 画像。新しい画像は `2026/12/` に横1200px程度・JPEG品質82前後で置く |
| `site/note/note-widget.js` + `src/worker.js` | note の記事を自動表示（トップのお知らせ、1dayパン／お菓子の「次回のメニュー」）。note のID・マガジンは `src/worker.js` 先頭 |
| `wrangler.jsonc` | Workers 設定（assets=site、`/note/*` だけ Worker を通す） |
| その他（`pages.json`, `wordpress-export.xml` など） | 11/30 時点の WordPress バックアップ。サイトには使わない |

主なページ：`1day-lesson`（1dayパン）, `1day-lesson-sweets`, `order-lesson`（オーダーメイドパン）, `order-lesson-sweets`, `kids-cooking`, `kids-sweets`, `mocktail`（モクテルマイスター®講座）, `profile`（講師）, `voice`, `faq`, `schedule`, `policy`, `kids-policy`, `*-flow`（レッスンの流れ）, `reservation`, `contact`

## 編集の注意

- **ヘッダー・フッター・スマホメニューは全ページに同じ HTML が入っている**（共通部品ではない）。メニューを変えるときは `site/**/*.html` 全部を一括置換する（各ページ2か所：ヘッダーとフッター）。
- CSS や JS を変えたら、全ページの `style.css?ver=` / `main.js?ver=` の番号を上げる（キャッシュ対策）。今は `2.9.31`。
- ページ固有の CSS はそのページの `<head>` 内 `<style>` に書く（例：`mocktail` の `#lp-mocktail-css`）。
- 新しいページは既存ページを複製して `page-content` の中身だけ差し替える。複製元の URL 置換でメニューのリンクまで変えないこと（過去に事故あり）。
- 文章は原稿どおり。改行位置も勝手に変えない（変えるなら事前に確認）。

### デザイン部品（既存クラスを使い、文字サイズ・余白を独自に指定しない）

- 見出し：`<h2 class="wp-block-heading lp-line"><span class="lp-line-txt">…</span></h2>`（両側に線）
- 本文：`wp-block-group lp-prose` の中に `<p class="wp-block-paragraph">`
- 小見出し：`h3.lp-bar`
- 白いカード（番号付き）：`lp-steps` > `lp-step`（`p.lp-step-num` / `h3.lp-step-ttl` / `p`）
- 緑の帯：`wp-block-group alignfull lp-panel`
- 写真＋文章の2列：`wp-block-columns lp-prof`（講師ページと同じ）
- 表：`figure.wp-block-table.lp-table`
- FAQ：`lp-faq-list` > `details.wp-block-details.lp-faq`
- ボタン：`wp-block-buttons lp-btns`（LINE は `lp-btns-line`）
- メニューのカード：`lp-menu-grid` > `lp-menu-card`（`lp-menu-img` / `h4.lp-menu-cat` / `p.lp-menu-item`）
- 注記：`p.lp-menu-foot`（13px・茶色）
- スライダー：`div.lp-slider` > `lp-slider__track`、`style="--count:枚数"`。画像は2周分並べる（2周目は `aria-hidden="true"`）
- 色：`--green`（緑）、`--brown`（茶）、角丸 `--radius`

## 作業の流れ

1. `main` から作業ブランチを切る（main に直接 push しない）
2. 編集 → コミット → push → `gh api` で PR を作る
3. ユーザーに PR の URL を伝え、ユーザーが GitHub でマージ
4. main へのマージで Cloudflare が自動デプロイ（約40秒）

- Cloudflare の「Builds for Preview branches」はオフ（作業ブランチのビルドが固まって本番が止まったため）。PR に Cloudflare のチェックが付かないのは正常。
- 本番ビルドが数分たっても終わらないときは、Cloudflare の Deployments で該当ビルドを Cancel → Retry build。

## 写真の置き場所（Google ドライブ・共有ドライブ「はじまる合同会社」）

各フォルダの「軽量化済み」サブフォルダを使う。

| 用途 | フォルダ |
|---|---|
| 1dayパン | HP用大人パン１day ／ 軽量化済み |
| 1dayお菓子 | HP用大人お菓子１day ／ 軽量化済み |
| オーダーメイドパン | HP用大人パンオーダーメイド ／ 軽量化済み |
| オーダーメイドお菓子 | HP用大人お菓子オーダーメイド ／ 軽量化済み |
| こどもお菓子 | HP用こどもお菓子 ／ 軽量化済み |
| こども料理 | HP用こども料理 ／ 軽量化済み |

## 残っている課題

- 1dayお菓子「これまでのレッスンメニュー」のマドレーヌが DUMMY IMAGE のまま
- note のアカウントがテスト用（`hajimaru_test`）。本番は櫛間さんのアカウント（`haru1867` と思われる）に切り替え、マガジンIDも更新
- オーダーメイドパンのメニュー名の一部（チョコマーブル、クリームパン、コーンチーズパン）は写真からの推測。櫛間さんに確認
- モクテルページのメイン画像・講師写真はトップ／講師ページの流用
- 本番ドメイン決定後：noindex 解除、OGP・canonical をドメイン付きに
