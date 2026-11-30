<?php
/**
 * スライドショー（ゆっくり流れ続ける写真の帯）
 *
 * ・TOPページ：外観 → カスタマイズ → TOPページの内容 → TOPのスライドショー（8枚）
 * ・各固定ページ：部品「スライドショー」（ギャラリーブロック）に、
 *   そのページ用の写真を直接選ぶ。ページごとに写真・枚数を変えられる。
 * ・ショートコード [lapan_slideshow] は、TOPと同じ写真を表示する（以前のページ用）。
 */

/** <img> タグの配列からスライドショーのHTMLを作る */
function lapan_slider_markup( $imgs, $label = 'ギャラリー' ) {
	$imgs = array_values( array_filter( (array) $imgs ) );
	if ( ! $imgs ) {
		return '';
	}
	$items = '';
	$clone = '';
	foreach ( $imgs as $img ) {
		$img    = preg_replace( '/\sloading="[^"]*"/', '', $img );
		$img    = preg_replace( '/<img\s/', '<img loading="lazy" ', $img, 1 );
		$items .= '<div class="lp-slider__item">' . $img . '</div>';
		// 途切れずに流れるよう、同じ写真をもう1周ぶん並べる（読み上げ対象外）
		$dup    = preg_replace( '/\salt="[^"]*"/', '', $img );
		$dup    = preg_replace( '/<img\s/', '<img alt="" ', $dup, 1 );
		$clone .= '<div class="lp-slider__item" aria-hidden="true">' . $dup . '</div>';
	}
	return '<div class="lp-slider alignfull" role="region" aria-label="' . esc_attr( $label ) . '" style="--count:' . count( $imgs ) . '">'
		. '<div class="lp-slider__track">' . $items . $clone . '</div></div>';
}

/** TOPのスライドショー（カスタマイズで設定した8枚） */
function lapan_slideshow_html() {
	$imgs = array();
	for ( $i = 1; $i <= 8; $i++ ) {
		$key = 'gallery' . $i . '_img';
		if ( ! lapan_get( $key ) ) {
			continue;
		}
		ob_start();
		lapan_image( $key );
		$imgs[] = ob_get_clean();
	}
	return lapan_slider_markup( $imgs );
}

/** テーマ内から表示 */
function lapan_slideshow() {
	echo lapan_slideshow_html(); // phpcs:ignore WordPress.Security.EscapeOutput
}

/** ショートコード [lapan_slideshow]（以前のページ用：TOPと同じ写真） */
add_shortcode( 'lapan_slideshow', 'lapan_slideshow_html' );

/**
 * ギャラリーブロックに追加CSSクラス「lp-slideshow」が付いていたら、
 * 公開ページではスライドショーとして表示する
 */
function lapan_gallery_to_slider( $content, $block ) {
	if ( empty( $block['blockName'] ) || 'core/gallery' !== $block['blockName'] ) {
		return $content;
	}
	$cls = isset( $block['attrs']['className'] ) ? $block['attrs']['className'] : '';
	if ( ! preg_match( '/(^|\s)lp-slideshow(\s|$)/', $cls ) ) {
		return $content;
	}
	if ( ! preg_match_all( '/<img\b[^>]*>/i', $content, $m ) ) {
		return $content;
	}
	return lapan_slider_markup( $m[0] );
}
add_filter( 'render_block', 'lapan_gallery_to_slider', 10, 2 );
