<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

  class ChartBlock_ShortCode{
    public function __construct(){
      add_shortcode('chart_block', [$this, 'chart_block_shortcode']);
      add_action('admin_enqueue_scripts', [$this, 'chart_block_adminEnqueueScripts']);
    }

    /**
     * [chart_block id="123"]: shows the chart block saved in a Chart (chart_block) post.
     *
     * Only content a visitor may see is shown: the post must be published (or the current user
     * must be able to read it) and not password protected. Posts of other public post types keep
     * working as before; posts of private post types are not shown.
     *
     * @param array|string $atts Shortcode attributes.
     * @return string
     */
    public function chart_block_shortcode($atts) {
      $atts    = shortcode_atts([ 'id' => 0 ], (array) $atts, 'chart_block');
      $post_id = absint($atts['id']);

      if (! $post_id) {
        return '';
      }

      $post = get_post($post_id);

      if (! $post || ! ('chart_block' === $post->post_type || is_post_type_viewable($post->post_type))) {
        return $this->chart_block_shortcodeNotice(__('Post not found or invalid post type.', 'chart-block'));
      }

      if ('publish' !== $post->post_status && ! current_user_can('read_post', $post->ID)) {
        return $this->chart_block_shortcodeNotice(__('This chart is not published yet.', 'chart-block'));
      }

      if (post_password_required($post) && ! current_user_can('edit_post', $post->ID)) {
        return $this->chart_block_shortcodeNotice(__('This chart is password protected.', 'chart-block'));
      }

      foreach (parse_blocks($post->post_content) as $block) {
        if ($block['blockName'] === 'b-chart/chart') {
          return render_block($block);
        }
      }

      return '';
    }

    /**
     * Shortcode problems are an authoring mistake, so the message goes to users who can act on it.
     * Visitors get an empty string rather than broken-looking text.
     *
     * @param string $message Notice for editors.
     * @return string
     */
    private function chart_block_shortcodeNotice($message) {
      if (! current_user_can('edit_posts')) {
        return '';
      }

      return '<p class="chartBlockShortcodeNotice">' . esc_html($message) . '</p>';
    }

    public function chart_block_adminEnqueueScripts( $hook ){
      if( 'edit.php' === $hook || 'post.php' === $hook ){
        // Only the chart list and chart edit screens use the shortcode copy script.
        $screen = function_exists('get_current_screen') ? get_current_screen() : null;
        if ( ! $screen || 'chart_block' !== $screen->post_type ) {
          return;
        }

        // Dependencies (wp-i18n for the copy tooltip) and version come from the build's asset file.
        $chart_block_asset = file_exists( CHART_BLOCK_DIR_PATH . 'build/admin-post.asset.php' ) ? include CHART_BLOCK_DIR_PATH . 'build/admin-post.asset.php' : [];
        $chart_block_deps  = array_unique( array_merge( [ 'wp-i18n' ], $chart_block_asset['dependencies'] ?? [] ) );
        $chart_block_ver   = $chart_block_asset['version'] ?? CHART_BLOCK_VERSION;

        wp_enqueue_style( 'chart-block-admin-post', CHART_BLOCK_DIR_URL . 'build/admin-post.css', [], $chart_block_ver );
        wp_enqueue_script( 'chart-block-admin-post', CHART_BLOCK_DIR_URL . 'build/admin-post.js', $chart_block_deps, $chart_block_ver, true );
        wp_set_script_translations( 'chart-block-admin-post', 'chart-block', CHART_BLOCK_DIR_PATH . 'languages' );
      }
	  }
  }
  new ChartBlock_ShortCode();
