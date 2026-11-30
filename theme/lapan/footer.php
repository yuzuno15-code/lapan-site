  <?php
  $lp_cta  = lapan_cta_type();
  $lp_slug = is_page() ? get_post_field( 'post_name', get_queried_object_id() ) : '';
  $lp_ico  = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>';
  $lp_btn  = array(
    'adult'   => '<a href="' . esc_url( lapan_line_url( 'adult' ) ) . '" class="btn-line" target="_blank" rel="noopener">LINEで相談する（大人）</a>',
    'kids'    => '<a href="' . esc_url( lapan_line_url( 'kids' ) ) . '" class="btn-line" target="_blank" rel="noopener">LINEで相談する（こども教室）</a>',
    'reserve' => '<a href="' . esc_url( lapan_reserve_url() ) . '" class="btn-line btn-reserve" target="_blank" rel="noopener">1dayレッスン（大人）を予約する' . $lp_ico . '</a>',
  );
  if ( 'kids' === $lp_cta ) {
    $lp_txt  = '体験レッスンのお申し込みやご相談は、<span class="sp-br"></span>こども教室専用のLINEで受け付けています。';
    $lp_list = array( 'kids' );
  } elseif ( 'adult' === $lp_cta && in_array( $lp_slug, array( '1day-lesson', '1day-lesson-flow', '1day-lesson-sweets' ), true ) ) {
    // 1dayレッスンは予約サイトのみで受付（LINEでは受け付けない）
    $lp_txt  = 'ご希望のレッスンと日時を選んで、<span class="sp-br"></span>予約サイトから24時間いつでもご予約いただけます。';
    $lp_list = array( 'reserve' );
  } elseif ( 'adult' === $lp_cta ) {
    $lp_txt  = '新メニューや最新のレッスン情報は、<span class="sp-br"></span>LINE公式アカウントでお知らせしています。';
    $lp_list = in_array( $lp_slug, array( 'order-lesson', 'order-lesson-flow', 'order-lesson-sweets' ), true ) ? array( 'adult', 'reserve' ) : array( 'reserve', 'adult' );
  } else {
    $lp_txt  = '大人のレッスンとこども教室では、<span class="sp-br"></span>お問い合わせ先のLINEが異なります。';
    $lp_list = array( 'adult', 'kids' );
  }
  ?>
  <section class="cta cta--<?php echo esc_attr( $lp_cta ); ?>" id="contact">
    <div class="cta__bg"><img src="<?php echo esc_url( lapan_get( 'contact_img' ) ); ?>" alt="" loading="lazy"></div>
    <h2 class="cta__ttl"><?php echo ( 'both' === $lp_cta ) ? '各種ご予約・' : 'ご予約・'; ?><br class="sp-only">お問い合わせはこちら</h2>
    <p class="cta__txt"><?php echo $lp_txt; // phpcs:ignore ?></p>
    <div class="cta__btns">
      <?php foreach ( $lp_list as $lp_k ) { echo $lp_btn[ $lp_k ]; } // phpcs:ignore ?>
    </div>
    <?php if ( 'both' === $lp_cta ) : ?>
    <a href="<?php echo esc_url( lapan_reserve_url() ); ?>" class="cta__sub" target="_blank" rel="noopener">1dayレッスン（大人）のご予約はこちら</a>
    <?php endif; ?>
  </section>
</main>
<footer class="footer">
  <div class="wrap">
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="flogo" aria-label="La・Pan ラパン">
      <span class="flogo__mark"><?php echo lapan_icon( 'usagi' ); // phpcs:ignore ?></span>
      <span class="flogo__en">La・Pan</span>
      <span class="flogo__ja">ラパン</span>
    </a>
    <?php
    if ( has_nav_menu( 'footer' ) ) {
      wp_nav_menu( array( 'theme_location' => 'footer', 'container' => false, 'menu_class' => 'footer__nav', 'depth' => 3 ) );
    } else { ?>
    <ul class="footer__nav">
      <li><a href="#contact">ご予約</a></li>
      <li><a href="<?php echo esc_url( home_url( '/profile/' ) ); ?>">講師について</a></li>
      <li>
        <a href="<?php echo esc_url( home_url( '/lesson/' ) ); ?>">レッスン</a>
        <ul class="footer__sub">
          <li><a href="<?php echo esc_url( home_url( '/lesson/' ) ); ?>">-シーズナブル</a></li>
          <li><a href="#">-オーダーメイド</a></li>
          <li><a href="#">-プライベート</a></li>
          <li><a href="#">-こどもお菓子</a></li>
          <li><a href="#">-こども料理</a></li>
          <li><a href="#">-FAQ</a></li>
          <li><a href="#">-レッスンポリシー（大人）</a></li>
          <li><a href="#">-レッスンポリシー（こども）</a></li>
        </ul>
      </li>
      <li><a href="<?php echo esc_url( home_url( '/#access' ) ); ?>">アクセス</a></li>
      <li><a href="#contact">お問い合わせ</a></li>
      <li><a href="<?php echo esc_url( lapan_blog_url() ); ?>">ブログ</a></li>
      <li><a href="#">プライバシーポリシー</a></li>
    </ul>
    <?php } ?>
    <p class="copy">&copy;<?php echo esc_html( date( 'Y' ) ); ?> lapan</p>
  </div>
</footer>
<a href="#top" class="totop" aria-label="ページの先頭へ戻る"><span class="totop__arrow" aria-hidden="true"></span><span class="totop__txt">TOP</span></a>
<?php wp_footer(); ?>
</body>
</html>
