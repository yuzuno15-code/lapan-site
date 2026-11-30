<?php get_header(); ?>
<?php while ( have_posts() ) : the_post(); ?>
  <article class="entry">
    <time class="entry__date" datetime="<?php echo esc_attr( get_the_date( 'Y-m-d' ) ); ?>"><?php echo esc_html( get_the_date( 'Y.m.d' ) ); ?></time>
    <h1 class="entry__ttl"><?php the_title(); ?></h1>
    <div class="entry__body"><?php the_content(); ?></div>
  </article>
<?php endwhile; ?>
<?php get_footer(); ?>
