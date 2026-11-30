<?php
/**
 * TOPページ
 * 文章・写真・リンクは「TOPページの編集」（外観 → カスタマイズ → TOPページの内容）から変更できます。
 */
get_header();
$lapan_ig_url = lapan_get( 'sns_instagram' );
?>

  <section class="hero">
    <?php lapan_image( 'hero_img', false ); ?>
  </section>

  <section class="section" id="concept">
    <div class="wrap">
      <?php lapan_ttl( 'Concept', 'コンセプト' ); ?>
      <div class="media media--top">
        <div class="media__img rounded"><?php lapan_image( 'concept_img' ); ?></div>
        <div class="media__body">
          <p class="media__ttl"><?php lapan_text( 'concept_title' ); ?></p>
          <?php lapan_paras( 'concept_body', 'lead' ); ?>
          <?php lapan_more( 'concept_link', '詳細を見る' ); ?>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="lesson" style="padding-top:0">
    <div class="wrap">
      <?php lapan_ttl( 'Lesson', 'レッスン' ); ?>
      <article class="course course--row">
        <h3 class="course__name"><?php if ( lapan_get( 'course1_kicker' ) ) : ?><span class="course__kicker"><?php lapan_text( 'course1_kicker' ); ?></span><?php endif; ?><?php lapan_text( 'course1_name' ); ?></h3>
        <div class="course__img rounded"><?php lapan_image( 'course1_img' ); ?></div>
        <div class="course__body">
          <p class="course__ttl"><?php lapan_text( 'course1_head' ); ?></p>
          <?php lapan_paras( 'course1_body', 'course__txt' ); ?>
          <div class="course__links">
            <?php lapan_more( 'course1_btn1_url', lapan_get( 'course1_btn1_label' ) ); ?>
            <?php lapan_more( 'course1_btn2_url', lapan_get( 'course1_btn2_label' ) ); ?>
          </div>
        </div>
      </article>
      <article class="course course--row">
        <h3 class="course__name"><?php if ( lapan_get( 'course2_kicker' ) ) : ?><span class="course__kicker"><?php lapan_text( 'course2_kicker' ); ?></span><?php endif; ?><?php lapan_text( 'course2_name' ); ?></h3>
        <div class="course__img rounded"><?php lapan_image( 'course2_img' ); ?></div>
        <div class="course__body">
          <p class="course__ttl"><?php lapan_text( 'course2_head' ); ?></p>
          <?php lapan_paras( 'course2_body', 'course__txt' ); ?>
          <div class="course__links">
            <?php lapan_more( 'course2_btn1_url', lapan_get( 'course2_btn1_label' ) ); ?>
            <?php lapan_more( 'course2_btn2_url', lapan_get( 'course2_btn2_label' ) ); ?>
          </div>
        </div>
      </article>
      <?php if ( lapan_get( 'course5_name' ) ) : ?>
      <article class="course course--row">
        <h3 class="course__name"><?php if ( lapan_get( 'course5_kicker' ) ) : ?><span class="course__kicker"><?php lapan_text( 'course5_kicker' ); ?></span><?php endif; ?><?php lapan_text( 'course5_name' ); ?></h3>
        <div class="course__img rounded"><?php lapan_image( 'course5_img' ); ?></div>
        <div class="course__body">
          <p class="course__ttl"><?php lapan_text( 'course5_head' ); ?></p>
          <?php lapan_paras( 'course5_body', 'course__txt' ); ?>
          <div class="course__links">
            <?php lapan_more( 'course5_btn1_url', lapan_get( 'course5_btn1_label' ) ); ?>
            <?php lapan_more( 'course5_btn2_url', lapan_get( 'course5_btn2_label' ) ); ?>
          </div>
        </div>
      </article>
      <?php endif; ?>
    </div>
  </section>

  <section class="kids">
    <div class="wrap">
      <article class="course course--row">
        <h3 class="course__name"><?php if ( lapan_get( 'course3_kicker' ) ) : ?><span class="course__kicker"><?php lapan_text( 'course3_kicker' ); ?></span><?php endif; ?><?php lapan_text( 'course3_name' ); ?></h3>
        <div class="course__img rounded"><?php lapan_image( 'course3_img' ); ?></div>
        <div class="course__body">
          <p class="course__ttl"><?php lapan_text( 'course3_head' ); ?></p>
          <?php lapan_paras( 'course3_body', 'course__txt' ); ?>
          <div class="course__links">
            <?php lapan_more( 'course3_btn1_url', lapan_get( 'course3_btn1_label' ) ); ?>
            <?php lapan_more( 'course3_btn2_url', lapan_get( 'course3_btn2_label' ) ); ?>
          </div>
        </div>
      </article>
      <article class="course course--row">
        <h3 class="course__name"><?php if ( lapan_get( 'course4_kicker' ) ) : ?><span class="course__kicker"><?php lapan_text( 'course4_kicker' ); ?></span><?php endif; ?><?php lapan_text( 'course4_name' ); ?></h3>
        <div class="course__img rounded"><?php lapan_image( 'course4_img' ); ?></div>
        <div class="course__body">
          <p class="course__ttl"><?php lapan_text( 'course4_head' ); ?></p>
          <?php lapan_paras( 'course4_body', 'course__txt' ); ?>
          <div class="course__links">
            <?php lapan_more( 'course4_btn1_url', lapan_get( 'course4_btn1_label' ) ); ?>
            <?php lapan_more( 'course4_btn2_url', lapan_get( 'course4_btn2_label' ) ); ?>
          </div>
        </div>
      </article>
    </div>
  </section>

  <section class="strip">
    <?php lapan_slideshow(); ?>
  </section>

  <section class="section" id="voice">
    <div class="wrap">
      <?php lapan_ttl( 'Voice', 'お客様の声', 'left' ); ?>
      <div class="media media--wide">
        <div class="media__img rounded"><?php lapan_image( 'voice_img' ); ?></div>
        <div class="media__body">
          <?php lapan_paras( 'voice_body', 'lead' ); ?>
          <?php lapan_more( 'voice_link', '詳細を見る' ); ?>
        </div>
      </div>
    </div>
  </section>

  <section class="section profile" id="profile">
    <div class="wrap">
      <?php lapan_ttl( 'Profile', '講師について', 'left' ); ?>
      <div class="media media--wide media--rev">
        <div class="media__img rounded"><?php lapan_image( 'profile_img' ); ?></div>
        <div class="media__body">
          <?php lapan_paras( 'profile_body', 'lead' ); ?>
          <?php lapan_more( 'profile_link', '詳細を見る' ); ?>
        </div>
      </div>
    </div>
  </section>

  <section class="section ig" id="instagram">
    <div class="wrap">
      <?php lapan_ttl( 'Instagram', 'インスタグラム', 'left' ); ?>
      <div class="ig__grid">
        <?php for ( $i = 1; $i <= 12; $i++ ) : ?>
        <div class="ig__item"><?php lapan_image( 'ig' . $i . '_img' ); ?></div>
        <?php endfor; ?>
      </div>
      <?php if ( $lapan_ig_url ) : ?>
      <div class="ig__icon"><a href="<?php echo esc_url( $lapan_ig_url ); ?>" target="_blank" rel="noopener" aria-label="Instagram"><?php echo lapan_icon( 'instagram' ); // phpcs:ignore ?></a></div>
      <?php endif; ?>
    </div>
  </section>

  <section class="section info" id="news">
    <div class="wrap info__inner">
      <?php lapan_ttl( 'News', 'お知らせ', array( 'left', 'small' ) ); ?>
      <?php
      // 投稿（ブログ記事）の新しい順に3件。記事がないときは下の仮のお知らせを表示
      $lapan_info = new WP_Query( array( 'post_type' => 'post', 'posts_per_page' => 3, 'ignore_sticky_posts' => true ) );
      if ( $lapan_info->have_posts() ) : ?>
      <ul class="info__list">
        <?php while ( $lapan_info->have_posts() ) : $lapan_info->the_post(); ?>
        <li><time class="info__date" datetime="<?php echo esc_attr( get_the_date( 'Y-m-d' ) ); ?>"><?php echo esc_html( get_the_date( 'Y.m.d' ) ); ?></time><a href="<?php the_permalink(); ?>" class="info__txt"><?php the_title(); ?></a></li>
        <?php endwhile; wp_reset_postdata(); ?>
      </ul>
      <?php else : ?>
      <ul class="info__list">
        <li><time class="info__date" datetime="2025-12-12">2025.12.12</time><a href="#" class="info__txt">お知らせのタイトルが入ります（ブログ記事を投稿すると自動で表示されます）</a></li>
        <li><time class="info__date" datetime="2025-12-12">2025.12.12</time><a href="#" class="info__txt">お知らせのタイトルが入ります</a></li>
        <li><time class="info__date" datetime="2025-12-12">2025.12.12</time><a href="#" class="info__txt">お知らせのタイトルが入ります</a></li>
      </ul>
      <?php endif; ?>
      <div class="sns">
        <?php
        $lapan_sns = array(
          'sns_x'         => array( 'X', 'x' ),
          'sns_instagram' => array( 'Instagram', 'instagram' ),
          'sns_youtube'   => array( 'YouTube', 'youtube' ),
          'sns_note'      => array( 'note', 'note' ),
        );
        foreach ( $lapan_sns as $key => $s ) :
          $url = lapan_get( $key );
          if ( ! $url ) { continue; }
          ?>
        <a href="<?php echo esc_url( $url ); ?>" target="_blank" rel="noopener" aria-label="<?php echo esc_attr( $s[0] ); ?>"><?php echo lapan_icon( $s[1] ); // phpcs:ignore ?></a>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <section class="section access" id="access">
    <div class="wrap access__inner">
      <?php lapan_ttl( 'Access', 'アクセス', array( 'left', 'small' ) ); ?>
      <?php $lapan_map = lapan_get( 'access_map' ); ?>
      <?php if ( $lapan_map ) : ?>
      <div class="map map--embed"><iframe src="<?php echo esc_url( $lapan_map ); ?>" title="地図" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
      <?php else : ?>
      <div class="map">
        <p><?php lapan_text( 'access_notice' ); ?></p>
      </div>
      <?php endif; ?>
      <dl class="access__dl">
        <dt>Station</dt><dd><?php lapan_text( 'access_station' ); ?></dd>
        <dt>Place</dt><dd><?php lapan_text( 'access_place' ); ?></dd>
        <dt>Access</dt><dd><?php lapan_text( 'access_access' ); ?></dd>
      </dl>
    </div>
  </section>
<?php get_footer(); ?>
