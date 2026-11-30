<?php
/**
 * Title: ヒアリングの案内（オンライン）
 * Slug: lapan/reserve-hearing
 * Description: ヒアリングの説明と予約ボタン2つです。
 * Categories: lapan
 * Keywords: lapan, ラパン
 * Inserter: yes
 */
?>
<!-- wp:group {"className":"lp-step lp-step-hearing"} -->
<div class="wp-block-group lp-step lp-step-hearing"><!-- wp:paragraph {"className":"lp-step-num"} -->
<p class="lp-step-num">HEARING</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-step-ttl"} -->
<h3 class="wp-block-heading lp-step-ttl">ヒアリング（オンライン）</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>ご希望の方は日時を選んで、そのままヒアリングを受けていただけます。<br>ヒアリングでは、作りたいパンや今までの経験、目標をうかがい、あなたに合ったレッスンの進め方をご提案します。</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"lp-note"} -->
<p class="lp-note">マンツーマンの場合：ヒアリング<br>2〜3名の場合：まずは1dayレッスン → レッスンの後に対面でヒアリング</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"lp-btns lp-btns-left"} -->
<div class="wp-block-buttons lp-btns lp-btns-left"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#">ヒアリングを予約する</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->

<!-- wp:buttons {"className":"lp-btns lp-btns-left lp-btns-sub"} -->
<div class="wp-block-buttons lp-btns lp-btns-left lp-btns-sub"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/lesson/' ) ); ?>">1dayレッスンを予約する</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group -->
