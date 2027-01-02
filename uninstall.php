<?php
/**
 * Uninstall handler for chart_block.
 *
 * Cleans up plugin data when the plugin is deleted from the admin.
 * Only runs if the user has opted in via the "Delete data on uninstall" setting.
 *
 * @package chart_block
 */

// Exit if not called by WordPress.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// Chart Block Pro uses the same charts and settings: keep them while Pro is still installed.
if ( is_dir( WP_PLUGIN_DIR . '/chart-block-pro' ) ) {
	return;
}

// Another copy of Chart Block (or Pro in a renamed folder) uses them too. When several copies are deleted at
// once, each folder is gone before the next copy's turn, so only the last one cleans up.
if ( ! function_exists( 'get_plugins' ) ) {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
}

foreach ( get_plugins() as $chart_block_file => $chart_block_plugin ) {
	$chart_block_is_this_copy = plugin_basename( __FILE__ ) === dirname( $chart_block_file ) . '/uninstall.php';
	$chart_block_is_a_copy    = 0 === strpos( $chart_block_plugin['Name'], 'Chart Block' ) || 0 === strpos( $chart_block_plugin['TextDomain'], 'chart-block' );

	if ( $chart_block_is_a_copy && ! $chart_block_is_this_copy && file_exists( WP_PLUGIN_DIR . '/' . $chart_block_file ) ) {
		return;
	}
}

/*
 * Cleans up the current site, if its administrator turned "Delete data on uninstall" on.
 */
$chart_block_clean_site = static function () {
	global $wpdb;

	$settings = get_option( 'chart_block_settings', [] );

	if ( empty( $settings['delete_data_on_uninstall'] ) ) {
		return;
	}

	// 1. Delete all 'chart_block' custom post type posts and their meta/revisions efficiently.
	// One-time cleanup on uninstall: no cache to use.
	$post_ids = $wpdb->get_col( // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
		$wpdb->prepare( "SELECT ID FROM $wpdb->posts WHERE post_type = %s", 'chart_block' ) );

	foreach ( $post_ids as $post_id ) {
		wp_delete_post( $post_id, true ); // Force delete (bypass trash).
	}

	// 2. Delete plugin options.
	delete_option( 'chart_block_settings' );
};

if ( is_multisite() ) {
	// Each site of a network has its own setting.
	foreach ( get_sites( [ 'fields' => 'ids', 'number' => 0 ] ) as $chart_block_site_id ) {
		switch_to_blog( $chart_block_site_id );
		$chart_block_clean_site();
		restore_current_blog();
	}
} else {
	$chart_block_clean_site();
}
