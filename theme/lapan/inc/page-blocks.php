<?php
/**
 * 下層ページ用：ブロックエディターの設定・パターン分類・英字見出し欄
 */

function lapan_block_setup() {
	add_theme_support( 'align-wide' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'editor-styles' );
	add_editor_style(
		array(
			'https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300&family=Shippori+Mincho:wght@400;500;600&display=swap',
			'assets/css/editor.css',
		)
	);
}
add_action( 'after_setup_theme', 'lapan_block_setup' );

/** パターンの分類（「＋ → パターン」に表示される） */
function lapan_pattern_categories() {
	register_block_pattern_category( 'lapan-pages', array( 'label' => 'La・Pan ページ一式' ) );
	register_block_pattern_category( 'lapan', array( 'label' => 'La・Pan 部品' ) );
}
add_action( 'init', 'lapan_pattern_categories' );

/** 固定ページに「英字見出し」欄を追加（例：1day Lesson） */
function lapan_add_en_box() {
	add_meta_box( 'lapan_en_box', 'ページ上部の英字見出し', 'lapan_en_box_html', 'page', 'side', 'high' );
}
add_action( 'add_meta_boxes', 'lapan_add_en_box' );

function lapan_en_box_html( $post ) {
	wp_nonce_field( 'lapan_en_save', 'lapan_en_nonce' );
	$val = get_post_meta( $post->ID, 'lapan_en', true );
	echo '<p><input type="text" name="lapan_en" value="' . esc_attr( $val ) . '" style="width:100%" placeholder="例：1day Lesson"></p>';
	echo '<p style="color:#757575;font-size:12px">入れると英字が大きく、ページタイトルがその下に小さく表示されます。空欄ならページタイトルだけを表示します。</p>';
}

function lapan_save_en( $post_id ) {
	if ( ! isset( $_POST['lapan_en_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['lapan_en_nonce'] ) ), 'lapan_en_save' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_page', $post_id ) ) {
		return;
	}
	$val = isset( $_POST['lapan_en'] ) ? sanitize_text_field( wp_unslash( $_POST['lapan_en'] ) ) : '';
	if ( '' === $val ) {
		delete_post_meta( $post_id, 'lapan_en' );
	} else {
		update_post_meta( $post_id, 'lapan_en', $val );
	}
}
add_action( 'save_post_page', 'lapan_save_en' );

/**
 * 本文中のリンク先「#line」を、カスタマイズで設定した LINE公式アカウントのURLに置き換える
 * （パターンの LINEボタン はリンク先が #line になっています）
 */
function lapan_line_links( $content ) {
	$map = array(
		'#line-kids' => lapan_line_url( 'kids' ),
		'#line'      => lapan_line_url(),
		'#reserve'   => lapan_reserve_url(),
	);
	foreach ( $map as $key => $url ) {
		if ( $url && '#' !== $url ) {
			$content = str_replace( 'href="' . $key . '"', 'href="' . esc_url( $url ) . '" target="_blank" rel="noopener"', $content );
		}
	}
	return $content;
}
add_filter( 'the_content', 'lapan_line_links', 20 );

/** 見出しの（ ）内で改行されないように、丸ごと1かたまりにする（表示だけ。本文は変えない） */
function lapan_heading_nobreak( $content, $block ) {
	if ( 'core/heading' !== $block['blockName'] || ! preg_match( '/\blp-(line|bar)\b/', $content ) ) {
		return $content;
	}
	$content = preg_replace( '/（[^（）<>]{1,30}）/u', '<span class="lp-nb">$0</span>', $content );
	// lp-line は横線と並べる flex なので、文字全体を1つの span にまとめる
	return preg_replace( '/(<h[1-6][^>]*\blp-line\b[^>]*>)(.*?)(<\/h[1-6]>)/su', '$1<span class="lp-line-txt">$2</span>$3', $content );
}
add_filter( 'render_block', 'lapan_heading_nobreak', 10, 2 );

/** レッスンリンク（lp-links）のカードに、ページへ移動することを示す矢印を付ける（表示だけ） */
function lapan_link_arrow( $content, $block ) {
	if ( 'core/column' !== $block['blockName'] || false === strpos( $content, 'lp-link-ja' ) ) {
		return $content;
	}
	$pos = strrpos( $content, '</div>' );
	if ( false === $pos ) {
		return $content;
	}
	return substr_replace( $content, '<span class="lp-link-arrow" aria-hidden="true">' . lapan_icon( 'arrow' ) . '</span></div>', $pos, 6 );
}
add_filter( 'render_block', 'lapan_link_arrow', 10, 2 );
