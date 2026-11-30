<?php
/**
 * Title: 【ページ一式】ご予約の流れ
 * Slug: lapan/page-reserve-flow
 * Description: STEPカード（3列）で予約の手順を案内し、最後にお支払い方法の表を置いたページです。
 * Categories: lapan-pages
 * Keywords: lapan, ラパン
 * Block Types: core/post-content
 * Post Types: page
 * Inserter: yes
 */
?>
<!-- wp:heading {"level":3,"className":"lp-bar"} -->
<h3 class="wp-block-heading lp-bar">月替わり（シーズナブル）1dayレッスン</h3>
<!-- /wp:heading -->

<!-- wp:columns {"className":"lp-scards"} -->
<div class="wp-block-columns lp-scards"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 1</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">予約サイトにアクセス</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>下記の予約サイトよりお申し込みください。</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"lp-btns lp-btns-left"} -->
<div class="wp-block-buttons lp-btns lp-btns-left"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#">レッスンを予約する</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 2</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">予約を選択</h3>
<!-- /wp:heading -->

<!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 3</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">支払いメールを受信</h3>
<!-- /wp:heading -->

<!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:paragraph -->
<p>銀行振込の場合：メールに記載された振込先までお支払いをお願いします。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->

<!-- wp:group {"className":"lp-band"} -->
<div class="wp-block-group lp-band"><!-- wp:paragraph {"className":"lp-band-label"} -->
<p class="lp-band-label">クレジットカードの場合</p>
<!-- /wp:paragraph -->

<!-- wp:columns {"className":"lp-scards"} -->
<div class="wp-block-columns lp-scards"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 4</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">お支払い情報を登録</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>お支払いにはリクルートIDが必要となります。会員登録、もしくはログイン後お支払い情報を登録してください。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->

<!-- wp:columns {"className":"lp-scards"} -->
<div class="wp-block-columns lp-scards"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 5</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">お支払い</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>ご入金の確認が取れましたら、教室の場所や当日の持ち物などをご案内いたします。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 6</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">レッスン前日</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>レッスン前日に講師からリマインドメールをお送りします。持ち物、時間をご確認ください。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 7</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">レッスン当日</h3>
<!-- /wp:heading -->

<!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:paragraph -->
<p>お会いできることを楽しみにしております。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->

<!-- wp:heading {"level":3,"className":"lp-bar"} -->
<h3 class="wp-block-heading lp-bar">オーダーメイド、こどもお菓子、こども料理</h3>
<!-- /wp:heading -->

<!-- wp:columns {"className":"lp-scards"} -->
<div class="wp-block-columns lp-scards"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 1</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">LINEからご連絡ください</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>下記のリンクよりご連絡ください。</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"lp-btns lp-btns-left lp-btns-line"} -->
<div class="wp-block-buttons lp-btns lp-btns-left lp-btns-line"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#line">LINEで連絡する</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 2</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">ヒアリングシートのご記入</h3>
<!-- /wp:heading -->

<!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 3</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">ご予約の調整</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>ご希望の日程をうかがい、レッスン日を決定します。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->

<!-- wp:columns {"className":"lp-scards"} -->
<div class="wp-block-columns lp-scards"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 4</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">お支払い</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>ご入金の確認が取れましたら、教室の場所をご案内いたします。<br>当日お会いできることを楽しみにしております。</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>※初回の方は原則銀行振込</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 5</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">レッスン前日</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>レッスン前日に講師からリマインドメールをお送りします。持ち物、時間をご確認ください。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 6</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">レッスン当日</h3>
<!-- /wp:heading -->

<!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:paragraph -->
<p>お会いできることを楽しみにしております。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->

<!-- wp:heading {"className":"lp-line"} -->
<h2 class="wp-block-heading lp-line">お支払い方法について</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"lp-center"} -->
<p class="lp-center">各レッスンによって、ご利用いただけるお支払い方法が異なります。</p>
<!-- /wp:paragraph -->

<!-- wp:table {"className":"lp-table"} -->
<figure class="wp-block-table lp-table"><table class="has-fixed-layout"><tbody><tr><th>オーダーメイド</th><td>銀行振込のみ</td></tr><tr><th>1dayレッスン</th><td>銀行振込<br>クレジットカード</td></tr><tr><th>こども教室</th><td>初回：銀行振込のみ<br>2回目以降：銀行振込・現金払い</td></tr></tbody></table></figure>
<!-- /wp:table -->
