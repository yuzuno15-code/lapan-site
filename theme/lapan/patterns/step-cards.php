<?php
/**
 * Title: STEPカード（3列）
 * Slug: lapan/step-cards
 * Description: STEP番号・見出し・写真・文章のカードを3つ並べます。
 * Categories: lapan
 * Keywords: lapan, ラパン
 * Inserter: yes
 */
?>
<!-- wp:columns {"className":"lp-scards"} -->
<div class="wp-block-columns lp-scards"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 1</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">見出しを入れてください</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>ここに文章を入れます。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 2</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">見出しを入れてください</h3>
<!-- /wp:heading -->

<!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:paragraph -->
<p>ここに文章を入れます。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 3</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">見出しを入れてください</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>ここに文章を入れます。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->
