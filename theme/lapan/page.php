<?php
/**
 * 固定ページ
 * 本文はブロックエディターで作成します（「＋ → パターン → La・Pan」の部品が使えます）。
 */
get_header();

while ( have_posts() ) :
	the_post();
	$lapan_slug   = get_post_field( 'post_name' );
	$lapan_legacy = locate_template( 'template-parts/page-' . $lapan_slug . '.php' );

	// 本文が空の「lesson」「profile」ページは、これまでの固定デザインをそのまま表示
	if ( '' === trim( get_post_field( 'post_content' ) ) && $lapan_legacy ) {
		include $lapan_legacy;
		continue;
	}

	$lapan_en = get_post_meta( get_the_ID(), 'lapan_en', true );
	?>
  <div class="page-head wrap">
		<?php if ( $lapan_en ) : ?>
    <h1 class="page-head__en"><?php echo esc_html( $lapan_en ); ?></h1>
    <span class="page-head__ja"><?php the_title(); ?></span>
		<?php else : ?>
    <h1 class="page-head__title"><?php the_title(); ?></h1>
		<?php endif; ?>
  </div>
  <div class="page-content">
		<?php the_content(); ?>
  </div>
	<?php
endwhile;

get_footer();
