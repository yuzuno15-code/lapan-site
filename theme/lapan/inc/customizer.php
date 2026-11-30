<?php
/**
 * TOPページの文章・写真・リンクを「外観 → カスタマイズ」から編集できるようにする設定
 */

/**
 * 編集項目の一覧
 * type: text（1行）/ textarea（複数行・改行はそのまま反映）/ url / image
 */
function lapan_fields() {
	$fields = array(
		'hero'    => array(
			'title'  => 'メイン画像',
			'fields' => array(
				'hero_img' => array( 'image', 'メイン画像（横長の写真がおすすめ）', 'hero.jpg', '塩パンとカフェオレの朝ごはん' ),
			),
		),
		'concept' => array(
			'title'  => 'Concept（コンセプト）',
			'fields' => array(
				'concept_img'   => array( 'image', '写真（縦長がおすすめ）', 'concept.jpg', 'アイシングのかかったシナモンロール' ),
				'concept_title' => array( 'text', '見出し', 'やさしさが、ふくらむ。' ),
				'concept_body'  => array( 'textarea', '文章（空行で段落が分かれます）', "パンをこね、生地がゆっくり育つのを待つ。\nその時間は、忙しい毎日のなかで、自分と向き合うひととき。\n\n焦らなくていい。\n小さな「できた」の喜びが、自分を満たし、大切な人へのやさしさにつながっていく。\nLa・Panは、パン作りを通して、心がふんわりほどける時間を大切にしています。" ),
				'concept_link'  => array( 'url', '「詳細を見る」のリンク先（空欄で非表示）', '' ),
			),
		),
	);

	$courses = array(
		1 => array( '', 'パン', 'pan.jpg', 'チョコツイストパン', '焦らず、ていねいに。おうちで焼けるパンを。',
			"計量から焼き上げまで、すべての工程をご自身の手で。\nまずは気軽にパンを焼いてみたい方には、\n月替わりの1dayレッスンを。\nじっくり学びたい方には、オーダーメイドレッスンを。\nあなたのペースで、パン作りの楽しさをふくらませていきます。",
			'シーズナブル1dayレッスン', home_url( '/lesson/' ), 'オーダーメイドレッスン', '#' ),
		2 => array( '', 'お菓子', 'okashi.jpg', 'いちごとバナナのオムレット', '季節を感じる、ひとときのお菓子作り。',
			"旬の素材を取り入れた、季節のお菓子を作ります。\n製菓衛生師の講師が、少人数でコツまでていねいにお伝えします。\n甘い香りに包まれながら、自分のための時間をゆっくりと。",
			'詳細を見る', '#', '', '' ),
		3 => array( '', 'こども料理', 'kryori.jpg', 'おにぎり弁当', '「きょうのごはん、わたしがつくるね。」',
			"小学1年生から通える、毎月の料理クラスです。\n食材にふれ、自分の手で料理する経験を通して、\n食べることへの興味と、暮らしに役立つ力を育みます。\n「自分で作れた」という自信が、ひとつずつふくらんでいきます。",
			'詳細を見る', '#', '', '' ),
		4 => array( '', 'こどもお菓子', 'kokashi.jpg', 'うさぎの桜もち', '想いをカタチに。「できた」が、ふくらむ。',
			"レシピの手順に沿って、指先をたくさん使いながら、一人ひとりが自分の手でお菓子を作りあげる、毎月通えるお菓子教室です。\n考え、挑戦し、ときには失敗しながら「できた」の喜びを重ねることで、子どもたちの自信と生きる力を育てます。\n学校や家庭とはちがう、ほっとできるもうひとつの居場所として。",
			'詳細を見る', '#', '', '' ),
		5 => array( '', '', '', '', '', '', '', '', '', '' ),
	);
	foreach ( $courses as $n => $c ) {
		$fields[ 'course' . $n ] = array(
			'title'  => 'Lesson：' . ( $c[0] ? $c[0] . $c[1] : $c[1] ) . ( ( $n >= 3 && $n <= 4 ) ? '（緑の背景）' : '' ),
			'fields' => array(
				"course{$n}_kicker"      => array( 'text', '見出しの上の小さな文字（空欄で非表示）', $c[0] ),
				"course{$n}_name"        => array( 'text', '見出し', $c[1] ),
				"course{$n}_img"         => array( 'image', '写真（正方形に近い写真がおすすめ）', $c[2], $c[3] ),
				"course{$n}_head"        => array( 'text', 'キャッチコピー', $c[4] ),
				"course{$n}_body"        => array( 'textarea', '説明文', $c[5] ),
				"course{$n}_btn1_label"  => array( 'text', 'リンク1の文字', $c[6] ),
				"course{$n}_btn1_url"    => array( 'url', 'リンク1のリンク先（空欄で非表示）', $c[7] ),
				"course{$n}_btn2_label"  => array( 'text', 'リンク2の文字', $c[8] ),
				"course{$n}_btn2_url"    => array( 'url', 'リンク2のリンク先（空欄で非表示）', $c[9] ),
			),
		);
	}

	$fields['gallery'] = array(
		'title'       => 'TOPのスライドショー（写真8枚）',
		'description' => 'TOPページのスライドショーの写真です。各レッスンページのスライドショーは、それぞれのページの編集画面で設定します。',
		'fields'      => array(
			'gallery1_img' => array( 'image', '写真1', 'g1.jpg', '和菓子' ),
			'gallery2_img' => array( 'image', '写真2', 'g2.jpg', 'カンパーニュ' ),
			'gallery3_img' => array( 'image', '写真3', 'g3.jpg', 'テーブルコーディネート' ),
			'gallery4_img' => array( 'image', '写真4', 'g4.jpg', 'ハリネズミパン' ),
			'gallery5_img' => array( 'image', '写真5', 'ig2.jpg', 'シナモンロール' ),
			'gallery6_img' => array( 'image', '写真6', 'ig6.jpg', '食パンとサンドイッチ' ),
			'gallery7_img' => array( 'image', '写真7', 'ig9.jpg', 'メロンパン' ),
			'gallery8_img' => array( 'image', '写真8', 'ig12.jpg', 'チョコマーブルパン' ),
		),
	);
	$fields['voice'] = array(
		'title'  => 'Voice（お客様の声）',
		'fields' => array(
			'voice_img'  => array( 'image', '写真（横長がおすすめ）', 'voice.jpg', 'レッスン参加者の笑顔' ),
			'voice_body' => array( 'textarea', '文章', "実際に、手ごねパン教室ラパンにお越しいただいた生徒様の声を紹介します。
以前、他のパン教室を体験されたことのあるHさんと、
独学でパン作りをチャレンジしていたMさんのお二方の感想を紹介しています。" ),
			'voice_link' => array( 'url', '「詳細を見る」のリンク先（空欄で非表示）', home_url( '/voice/' ) ),
		),
	);
	$fields['profile'] = array(
		'title'  => 'Profile（講師について）',
		'fields' => array(
			'profile_img'  => array( 'image', '写真（横長がおすすめ）', 'profile.jpg', '講師の写真' ),
			'profile_body' => array( 'textarea', '文章（空行で段落が分かれます）', "はじめまして、La・Pan主宰のくしま はるなです。

生地にふれて、こねて、発酵をじっくり待つ。
子育てや慌ただしい毎日のなかで、そんなパン作りの時間に、わたし自身が支えられてきました。

パンがふくらむように、心のなかのやさしさも、少しずつふくらんでいく。
そんなひとときを、お届けしています。" ),
			'profile_link' => array( 'url', '「詳細を見る」のリンク先（空欄で非表示）', home_url( '/profile/' ) ),
		),
	);

	$ig_alts = array( 'ソーセージパン', 'シナモンロール', 'シナモンロール', 'バターロール', '粉糖のかかったパン', '食パンとサンドイッチ', 'クロワッサン', '渦巻きパン', 'メロンパン', 'ドーナツ', 'カレーパン', 'チョコマーブルパン' );
	$ig = array();
	foreach ( $ig_alts as $i => $alt ) {
		$ig[ 'ig' . ( $i + 1 ) . '_img' ] = array( 'image', '写真' . ( $i + 1 ), 'ig' . ( $i + 1 ) . '.jpg', $alt );
	}
	$fields['instagram'] = array(
		'title'       => 'Instagram（写真12枚）',
		'description' => '写真をクリックすると、下の「SNS・リンク」で設定したInstagramのURLが開きます。',
		'fields'      => $ig,
	);
	$fields['sns'] = array(
		'title'       => 'SNS・リンク',
		'description' => 'INFORMATION欄のアイコンと、INSTAGRAM欄のリンク先です。空欄のものはアイコンが表示されません。',
		'fields'      => array(
			'sns_x'         => array( 'url', 'X（旧Twitter）のURL', '#' ),
			'sns_instagram' => array( 'url', 'InstagramのURL', '#' ),
			'sns_youtube'   => array( 'url', 'YouTubeのURL', '#' ),
			'sns_note'      => array( 'url', 'noteのURL', '#' ),
		),
	);
	$fields['access'] = array(
		'title'  => 'Access（アクセス）',
		'fields' => array(
			'access_notice'  => array( 'textarea', 'グレーの枠の中の文章（Googleマップを入れる場合は下の欄へ）', "個人宅の開催により、プライバシー保護のため、住所の掲載を控えております。\nレッスン予約後のメールにてお知らせします。" ),
			'access_map'     => array( 'textarea', 'Googleマップの埋め込み（Googleマップの「共有 → 地図を埋め込む」でコピーしたHTMLをそのまま貼り付け）。入れるとグレーの枠が地図に替わります', '' ),
			'access_station' => array( 'text', 'Station（最寄り駅）', '近鉄奈良線 近鉄奈良駅' ),
			'access_place'   => array( 'text', 'Place（場所）', '奈良県奈良市肘塚町' ),
			'access_access'  => array( 'textarea', 'Access（行き方）', "奈良交通バス近鉄奈良駅発天理行きまたは下山行き\n南方町停留場下車徒歩３分" ),
		),
	);
	$fields['contact'] = array(
		'title'       => 'ご予約・お問い合わせ（全ページ共通）',
		'description' => 'ページ下部の「ご予約・お問い合わせ」の部分です。ボタンはページに合わせて自動で切り替わります（こども教室のページ＝こども用LINE／大人のレッスンのページ＝予約サイト＋大人用LINE／それ以外＝両方のLINE）。',
		'fields'      => array(
			'contact_img'       => array( 'image', '背景写真（暗めに表示されます）', 'contact-bg.jpg', '' ),
			'contact_line'      => array( 'url', 'LINE公式アカウント（大人のレッスン）のURL', '#' ),
			'contact_line_kids' => array( 'url', 'LINE公式アカウント（こども教室）のURL', '#' ),
			'contact_reserve'   => array( 'url', '1dayレッスン予約サイトのURL', '#' ),
		),
	);
	return $fields;
}

/** 項目の定義を1件取得 */
function lapan_field( $key ) {
	static $map = null;
	if ( null === $map ) {
		$map = array();
		foreach ( lapan_fields() as $sec ) {
			foreach ( $sec['fields'] as $k => $f ) {
				$map[ $k ] = $f;
			}
		}
	}
	return isset( $map[ $key ] ) ? $map[ $key ] : null;
}

/** 設定値を取得（未設定なら初期値） */
function lapan_get( $key ) {
	$f = lapan_field( $key );
	if ( ! $f ) {
		return '';
	}
	$default = ( 'image' === $f[0] ) ? lapan_img( $f[2] ) : $f[2];
	$val     = get_theme_mod( $key, $default );
	if ( 'image' === $f[0] && '' === $val ) {
		$val = $default; // 画像を削除したときは初期画像に戻す
	}
	return $val;
}

/** 文章を出力（改行 → <br>） */
function lapan_text( $key ) {
	echo nl2br( esc_html( lapan_get( $key ) ), false );
}

/** <img> タグを出力 */
function lapan_image( $key, $lazy = true ) {
	$f   = lapan_field( $key );
	$url = lapan_get( $key );
	$alt = isset( $f[3] ) ? $f[3] : '';
	$id  = attachment_url_to_postid( $url );
	if ( $id ) {
		$media_alt = get_post_meta( $id, '_wp_attachment_image_alt', true );
		$alt       = $media_alt ? $media_alt : '';
		echo wp_get_attachment_image( $id, 'full', false, array( 'alt' => $alt, 'loading' => $lazy ? 'lazy' : 'eager' ) );
		return;
	}
	printf( '<img src="%s" alt="%s"%s>', esc_url( $url ), esc_attr( $alt ), $lazy ? ' loading="lazy"' : '' );
}

/** 「詳しくはこちら」リンクを出力（URLが空なら何も出さない） */
function lapan_more( $url_key, $label = '詳しくはこちら' ) {
	$url = lapan_get( $url_key );
	if ( '' === trim( (string) $url ) ) {
		return;
	}
	$host = wp_parse_url( $url, PHP_URL_HOST );
	$ext  = $host && $host !== wp_parse_url( home_url(), PHP_URL_HOST ); // 外部サイトは別タブで開く
	printf( '<a href="%s" class="more"%s>%s<span class="more__icon">%s</span></a>', esc_url( $url ), $ext ? ' target="_blank" rel="noopener"' : '', esc_html( $label ), lapan_icon( 'arrow' ) ); // phpcs:ignore
}

/** Googleマップ：貼り付けたiframeからURLだけを取り出す */
function lapan_sanitize_map( $value ) {
	$value = trim( (string) $value );
	if ( preg_match( '/src=["\']([^"\']+)["\']/', $value, $m ) ) {
		$value = html_entity_decode( $m[1] );
	}
	if ( '' === $value || false === strpos( $value, 'google.' ) ) {
		return '';
	}
	return esc_url_raw( $value );
}

/** カスタマイザーに登録 */
function lapan_customize_register( $wp_customize ) {
	$wp_customize->add_panel(
		'lapan_front',
		array(
			'title'       => 'TOPページの内容',
			'description' => 'TOPページの文章・写真・リンクを変更できます。右側のプレビューで確認してから「公開」を押してください。',
			'priority'    => 20,
		)
	);
	$priority = 10;
	foreach ( lapan_fields() as $sec_id => $sec ) {
		$section = 'lapan_' . $sec_id;
		$wp_customize->add_section(
			$section,
			array(
				'title'       => $sec['title'],
				'description' => isset( $sec['description'] ) ? $sec['description'] : '',
				'panel'       => 'lapan_front',
				'priority'    => $priority++,
			)
		);
		foreach ( $sec['fields'] as $key => $f ) {
			list( $type, $label ) = $f;
			$default = ( 'image' === $type ) ? lapan_img( $f[2] ) : $f[2];
			$sanitize = array(
				'text'     => 'sanitize_text_field',
				'textarea' => 'sanitize_textarea_field',
				'url'      => 'esc_url_raw',
				'image'    => 'esc_url_raw',
			);
			$wp_customize->add_setting(
				$key,
				array(
					'default'           => $default,
					'sanitize_callback' => ( 'access_map' === $key ) ? 'lapan_sanitize_map' : $sanitize[ $type ],
				)
			);
			if ( 'image' === $type ) {
				$wp_customize->add_control(
					new WP_Customize_Image_Control(
						$wp_customize,
						$key,
						array(
							'label'       => $label,
							'description' => '代替テキスト（alt）はメディアライブラリの画像設定で入力できます。',
							'section'     => $section,
						)
					)
				);
			} else {
				$wp_customize->add_control(
					$key,
					array(
						'label'   => $label,
						'section' => $section,
						'type'    => ( 'url' === $type ) ? 'url' : $type,
					)
				);
			}
		}
	}
}
add_action( 'customize_register', 'lapan_customize_register' );

/**
 * 管理画面の左メニューに「TOPページの編集」を追加
 * （「外観 → カスタマイズ」が表示されない環境でも、ここから編集画面を開けるように）
 */
function lapan_admin_menu() {
	add_menu_page(
		'TOPページの編集',
		'TOPページの編集',
		'edit_theme_options',
		'customize.php?autofocus[panel]=lapan_front',
		'',
		'dashicons-edit-page',
		3
	);
}
add_action( 'admin_menu', 'lapan_admin_menu' );

/** 管理バー（サイト表示中の上部の黒いバー）にもリンクを追加 */
function lapan_admin_bar( $bar ) {
	if ( ! current_user_can( 'edit_theme_options' ) ) {
		return;
	}
	$bar->add_node(
		array(
			'id'    => 'lapan-front-edit',
			'title' => 'TOPページの編集',
			'href'  => admin_url( 'customize.php?autofocus[panel]=lapan_front&url=' . rawurlencode( home_url( '/' ) ) ),
		)
	);
}
add_action( 'admin_bar_menu', 'lapan_admin_bar', 80 );

/** 文章を段落ごとに出力（空行で段落を分け、改行は <br>） */
function lapan_paras( $key, $class = '' ) {
	$text  = str_replace( "\r\n", "\n", (string) lapan_get( $key ) );
	$paras = preg_split( "/\n\s*\n/", trim( $text ) );
	foreach ( $paras as $para ) {
		if ( '' === trim( $para ) ) {
			continue;
		}
		echo '<p' . ( $class ? ' class="' . esc_attr( $class ) . '"' : '' ) . '>' . nl2br( esc_html( trim( $para ) ), false ) . '</p>';
	}
}

/** セクション見出し（英字＋日本語） */
function lapan_ttl( $en, $ja, $mod = 'center' ) {
	$cls = 'ttl';
	foreach ( (array) $mod as $m ) {
		$cls .= ' ttl--' . $m;
	}
	printf( '<h2 class="%s">%s<span class="ttl__ja">%s</span></h2>', esc_attr( $cls ), esc_html( $en ), esc_html( $ja ) );
}
