<?php
/**
 * Title: STEPカード＋写真2枚（グレー帯・ラベル付き）
 * Slug: lapan/step-band
 * Description: 「クレジットカードの場合」のように、補足のステップを帯で囲んで見せます。
 * Categories: lapan
 * Keywords: lapan, ラパン
 * Inserter: yes
 */
?>
<!-- wp:group {"className":"lp-band"} -->
<div class="wp-block-group lp-band"><!-- wp:paragraph {"className":"lp-band-label"} -->
<p class="lp-band-label">ラベルを入れてください</p>
<!-- /wp:paragraph -->

<!-- wp:columns {"className":"lp-scards"} -->
<div class="wp-block-columns lp-scards"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-scard-num"} -->
<p class="lp-scard-num">STEP 4</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-scard-ttl"} -->
<h3 class="wp-block-heading lp-scard-ttl">見出しを入れてください</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>ここに文章を入れます。</p>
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
