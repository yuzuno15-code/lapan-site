<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>try{if(sessionStorage.getItem("lpLoaded"))document.documentElement.className+=" lp-no-loader"}catch(e){}if("IntersectionObserver"in window&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))document.documentElement.className+=" fx-on";</script>
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<?php if ( ! is_customize_preview() ) : ?>
<div class="lp-loader" aria-hidden="true"><div class="lp-loader__dough"></div><div class="lp-loader__mark"><?php echo lapan_icon( 'usagi' ); // phpcs:ignore ?></div></div>
<script>try{sessionStorage.setItem("lpLoaded","1")}catch(e){}setTimeout(function(){var l=document.querySelector(".lp-loader");if(l)l.remove()},3800);</script>
<?php endif; ?>
<header class="header" id="top">
  <div class="header__inner">
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="logo" aria-label="La・Pan ラパン">
      <span class="logo__mark"><?php echo lapan_icon( 'usagi' ); // phpcs:ignore ?></span>
      <span class="logo__en">La・Pan</span>
      <span class="logo__sep" aria-hidden="true"></span>
      <span class="logo__ja">ラパン</span>
    </a>
    <button class="menu-btn" type="button" aria-label="メニューを開く" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav class="nav" aria-label="メインメニュー">
      <?php
      if ( has_nav_menu( 'header' ) ) {
        wp_nav_menu( array( 'theme_location' => 'header', 'container' => false, 'depth' => 3 ) );
      } else { ?>
      <ul>
        <li><a href="#contact">ご予約</a></li>
        <li><a href="<?php echo esc_url( home_url( '/profile/' ) ); ?>">講師について</a></li>
        <li class="menu-item-has-children"><a href="<?php echo esc_url( home_url( '/lesson/' ) ); ?>">レッスン</a>
          <ul class="sub-menu">
            <li><a href="<?php echo esc_url( home_url( '/lesson/' ) ); ?>">シーズナブル</a></li>
            <li><a href="#">オーダーメイド</a></li>
            <li><a href="#">プライベート</a></li>
            <li><a href="#">こどもお菓子</a></li>
            <li><a href="#">こども料理</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">レッスンポリシー（大人）</a></li>
          <li><a href="#">レッスンポリシー（こども）</a></li>
          </ul>
        </li>
        <li><a href="<?php echo esc_url( home_url( '/#access' ) ); ?>">アクセス</a></li>
        <li><a href="#contact">お問い合わせ</a></li>
        <li><a href="<?php echo esc_url( lapan_blog_url() ); ?>">ブログ</a></li>
      </ul>
      <?php } ?>
    </nav>
  </div>
</header>
<main>
