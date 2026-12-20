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

$chart_block_settings	= get_option( 'chart_block_settings', [] );
$chart_block_delete_data	= isset( $chart_block_settings['delete_data_on_uninstall'] ) ? $chart_block_settings['delete_data_on_uninstall'] : false;

if ( ! $chart_block_delete_data ) {
	return;
}

// Chart Block Pro uses the same charts and settings: keep them while Pro is still installed.
if ( is_dir( WP_PLUGIN_DIR . '/chart-block-pro' ) ) {
	return;
}

global $wpdb;

// 1. Delete all 'chart_block' custom post type posts and their meta/revisions efficiently.
// One-time cleanup on uninstall: no cache to use.
$chart_block_post_ids = $wpdb->get_col( // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
	 $wpdb->prepare( "SELECT ID FROM $wpdb->posts WHERE post_type = %s", 'chart_block' ) );

if ( ! empty( $chart_block_post_ids ) ) {
	foreach ( $chart_block_post_ids as $chart_block_post_id ) {
		wp_delete_post( $chart_block_post_id, true ); // Force delete (bypass trash).
	}
}

// 2. Delete plugin options.
delete_option( 'chart_block_settings' );