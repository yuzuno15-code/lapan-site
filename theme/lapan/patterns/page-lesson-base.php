<?php
/**
 * Title: 【ページ一式】レッスンページ（基本形）
 * Slug: lapan/page-lesson-base
 * Description: 全レッスンページ共通の骨組み：写真 → 導入文 → 特徴3つ → メニュー → ご予約 → 写真の帯。新しいレッスンページはここから作ります。
 * Categories: lapan-pages
 * Keywords: lapan, ラパン
 * Block Types: core/post-content
 * Post Types: page
 * Inserter: yes
 */
?>
<!-- wp:image {"align":"full","className":"lp-hero"} -->
<figure class="wp-block-image alignfull lp-hero"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:heading {"className":"lp-line"} -->
<h2 class="wp-block-heading lp-line">キャッチコピーを入れてください</h2>
<!-- /wp:heading -->

<!-- wp:group {"className":"lp-prose"} -->
<div class="wp-block-group lp-prose"><!-- wp:paragraph -->
<p>ここにレッスンの紹介文を入れます。</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>段落を分けるときは Enter を押します。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"lp-panel"} -->
<div class="wp-block-group alignfull lp-panel"><!-- wp:columns {"className":"lp-feat"} -->
<div class="wp-block-columns lp-feat"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-label"} -->
<p class="lp-label">特徴 01</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-feat-ttl"} -->
<h3 class="wp-block-heading lp-feat-ttl">見出しを入れてください</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>ここに説明文を入れます。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->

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

<!-- wp:columns {"className":"lp-feat"} -->
<div class="wp-block-columns lp-feat"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:paragraph {"className":"lp-label"} -->
<p class="lp-label">特徴 03</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-feat-ttl"} -->
<h3 class="wp-block-heading lp-feat-ttl">見出しを入れてください</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>ここに説明文を入れます。</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"lp-past"} -->
<div class="wp-block-group lp-past"><!-- wp:heading {"level":3,"className":"lp-bar"} -->
<h3 class="wp-block-heading lp-bar">選べるメニュー</h3>
<!-- /wp:heading -->

<!-- wp:columns {"className":"lp-cards"} -->
<div class="wp-block-columns lp-cards"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/past1.jpg' ) ); ?>" alt="マルゲリータ＆味噌マヨれんこんピザ"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"className":"lp-card-name"} -->
<p class="lp-card-name">マルゲリータ＆味噌マヨれんこんピザ</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/past2.jpg' ) ); ?>" alt="バターロール＆塩バターロール"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"className":"lp-card-name"} -->
<p class="lp-card-name">バターロール＆塩バターロール</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/past3.jpg' ) ); ?>" alt="にんじんブレッド（パニムール・丸パン）"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"className":"lp-card-name"} -->
<p class="lp-card-name">にんじんブレッド（パニムール・丸パン）</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/past4.jpg' ) ); ?>" alt="フィグ・オランジェ"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"className":"lp-card-name"} -->
<p class="lp-card-name">フィグ・オランジェ</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->

<!-- wp:columns {"className":"lp-cards"} -->
<div class="wp-block-columns lp-cards"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/past5.jpg' ) ); ?>" alt="ベーコンエピ"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"className":"lp-card-name"} -->
<p class="lp-card-name">ベーコンエピ</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/past6.jpg' ) ); ?>" alt="いちごの渦巻き食パン"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"className":"lp-card-name"} -->
<p class="lp-card-name">いちごの渦巻き食パン</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/past7.jpg' ) ); ?>" alt="メロンパン"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"className":"lp-card-name"} -->
<p class="lp-card-name">メロンパン</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/past8.jpg' ) ); ?>" alt="メロンパン"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"className":"lp-card-name"} -->
<p class="lp-card-name">メロンパン</p>
<!-- /wp:paragraph --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"lp-reserve"} -->
<div class="wp-block-group lp-reserve"><!-- wp:heading {"className":"lp-line"} -->
<h2 class="wp-block-heading lp-line">ご予約</h2>
<!-- /wp:heading -->

<!-- wp:group {"className":"lp-steps"} -->
<div class="wp-block-group lp-steps"><!-- wp:group {"className":"lp-step"} -->
<div class="wp-block-group lp-step"><!-- wp:paragraph {"className":"lp-step-num"} -->
<p class="lp-step-num">01</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-step-ttl"} -->
<h3 class="wp-block-heading lp-step-ttl">レッスンポリシー</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>レッスンのご予約前に必ずレッスンポリシーをご確認ください。</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"lp-more"} -->
<p class="lp-more"><a href="#">レッスンポリシーはこちら</a></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"lp-step"} -->
<div class="wp-block-group lp-step"><!-- wp:paragraph {"className":"lp-step-num"} -->
<p class="lp-step-num">02</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":3,"className":"lp-step-ttl"} -->
<h3 class="wp-block-heading lp-step-ttl">LINE公式アカウントから申し込む</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>LINE公式アカウントからお申し込みください。</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"lp-btns lp-btns-left lp-btns-line"} -->
<div class="wp-block-buttons lp-btns lp-btns-left lp-btns-line"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#line">レッスンを予約する</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:gallery {"linkTo":"none","className":"lp-slideshow"} -->
<figure class="wp-block-gallery has-nested-images columns-default is-cropped lp-slideshow"><!-- wp:image {"linkDestination":"none"} -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:image {"linkDestination":"none"} -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:image {"linkDestination":"none"} -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:image {"linkDestination":"none"} -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:image {"linkDestination":"none"} -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:image {"linkDestination":"none"} -->
<figure class="wp-block-image"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/placeholder.jpg' ) ); ?>" alt=""/></figure>
<!-- /wp:image --></figure>
<!-- /wp:gallery -->
