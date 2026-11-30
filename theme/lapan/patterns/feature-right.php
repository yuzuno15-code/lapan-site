<?php
/**
 * Title: 写真＋文章（写真が右）
 * Slug: lapan/feature-right
 * Description: ラベル・見出し・文章と写真を横に並べます。スマホでは写真が上になります。
 * Categories: lapan
 * Keywords: lapan, ラパン
 * Inserter: yes
 */
?>
<!-- wp:columns {"className":"lp-feat lp-feat-rev"} -->
<div class="wp-block-columns lp-feat lp-feat-rev"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-label"} -->
<p class="lp-label">特徴 02</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-feat-ttl"} -->
<h3 class="wp-block-heading lp-feat-ttl">見出しを入れてください</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>ここに説明文を入れます。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->
