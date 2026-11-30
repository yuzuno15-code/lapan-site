<?php get_header(); ?>
  <div class="entry">
    <h1 class="ttl ttl--sm">BLOG</h1>
    <?php if ( have_posts() ) : ?>
      <ul class="post-list">
      <?php while ( have_posts() ) : the_post(); ?>
        <li><a href="<?php the_permalink(); ?>">
          <time class="entry__date" datetime="<?php echo esc_attr( get_the_date( 'Y-m-d' ) ); ?>"><?php echo esc_html( get_the_date( 'Y.m.d' ) ); ?></time>
          <span><?php the_title(); ?></span>
        </a></li>
      <?php endwhile; ?>
      </ul>
      <div class="pager"><?php previous_posts_link( '&larr; 新しい記事' ); ?><?php next_posts_link( '古い記事 &rarr;' ); ?></div>
    <?php else : ?>
      <p>記事がありません。</p>
    <?php endif; ?>
  </div>
<?php get_footer(); ?>
