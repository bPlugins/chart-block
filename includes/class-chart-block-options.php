<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'ChartBlock_Options' ) ) {
	/**
	 * Options class
	 * Handles plugin options and related AJAX requests.
	 *
	 * @package chart-block
	 */
	class ChartBlock_Options {
		/**
		 * Constructor.
		 * Registers options-related hooks.
		 */
		public function __construct() {
			add_action( 'wp_ajax_chart_block_save_uninstall_option', [ $this, 'chart_block_save_uninstall_option' ] );

			// "Load Google Fonts" setting (off by default): first value, and the dashboard toggle.
			add_action( 'init', [ $this, 'chart_block_maybe_add_google_fonts_option' ], 5 );
			add_action( 'wp_ajax_chart_block_save_google_fonts', [ $this, 'chart_block_save_google_fonts' ] );
		}

		/**
		 * Retrieves all plugin options, merged with defaults.
		 * Strictly follows Rule 2 naming consistency using chart_block_ prefix.
		 *
		 * @return array The plugin options.
		 */
		public static function chart_block_get_options() {
			$defaults = [
				'delete_data_on_uninstall' => false,
				// Whether a Google font chosen in a chart's Typography loads from Google. Off on a new site;
				// see chart_block_maybe_add_google_fonts_option() for sites updated from an earlier version.
				'google_fonts'             => false,
			];

			$options = get_option( 'chart_block_settings', [] );

			return wp_parse_args( is_array( $options ) ? $options : [], $defaults );
		}

		/**
		 * Updates plugin options.
		 * Strictly follows Rule 2 naming consistency using chart_block_ prefix.
		 *
		 * @param array $new_options The options to update.
		 * @return bool True on success, false on failure.
		 */
		public static function chart_block_update_options( $new_options ) {
			$options = self::chart_block_get_options();
			$updated_options = array_merge( $options, $new_options );
			return update_option( 'chart_block_settings', $updated_options );
		}

		/**
		 * Saves the "delete data on uninstall" option via AJAX.
		 *
		 * @return void
		 */
		public function chart_block_save_uninstall_option() {
			check_ajax_referer( 'chart_block_uninstall_nonce', 'nonce' );

			if ( ! current_user_can( 'manage_options' ) ) {
				wp_send_json_error( __( 'Permission denied.', 'chart-block' ) );
			}

			$enabled = isset( $_POST['enabled'] ) && 'true' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );

			// Save to the settings array option
			self::chart_block_update_options( [ 'delete_data_on_uninstall' => $enabled ] );

			wp_send_json_success( [
				'enabled' => $enabled,
				'message' => $enabled
					? __( 'All plugin data will be deleted when uninstalled.', 'chart-block' )
					: __( 'Plugin data will be preserved when uninstalled.', 'chart-block' )
			] );
		}

		/**
		 * Whether a Google font chosen in a chart's Typography loads from Google (fonts.googleapis.com).
		 * Off unless an administrator turned it on (Chart > Help And Demo > Settings). The bundled Manrope
		 * never comes from Google, whatever this says.
		 *
		 * @return bool
		 */
		public static function chart_block_google_fonts() {
			return (bool) self::chart_block_get_options()['google_fonts'];
		}

		/**
		 * Gives the "Load Google Fonts" setting its first value, once per site (runs until the key exists).
		 *
		 * A new site starts with Google Fonts off. A site that used Chart Block before the setting existed and
		 * already shows a Google font in a chart starts with it on, so its pages look the same after the update.
		 *
		 * @return void
		 */
		public function chart_block_maybe_add_google_fonts_option() {
			$stored = get_option( 'chart_block_settings', [] );

			if ( is_array( $stored ) && array_key_exists( 'google_fonts', $stored ) ) {
				return;
			}

			self::chart_block_update_options( [ 'google_fonts' => $this->chart_block_site_shows_google_font() ] );
		}

		/**
		 * True when a saved Chart Block block (post, page, chart, pattern, template or block widget) loads a Google font.
		 *
		 * @return bool
		 */
		private function chart_block_site_shows_google_font() {
			global $wpdb;

			// One-time scan when the setting is first added, so no cache.
			// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
			$ids = $wpdb->get_col( $wpdb->prepare(
				"SELECT ID FROM {$wpdb->posts} WHERE post_content LIKE %s AND post_type <> 'revision' AND post_status NOT IN ( 'trash', 'auto-draft' )",
				'%' . $wpdb->esc_like( '<!-- wp:b-chart/chart' ) . '%'
			) );

			foreach ( $ids as $id ) {
				$post = get_post( $id );
				if ( $post && $this->chart_block_blocks_show_google_font( parse_blocks( $post->post_content ) ) ) {
					return true;
				}
			}

			foreach ( (array) get_option( 'widget_block', [] ) as $widget ) {
				if ( is_array( $widget ) && ! empty( $widget['content'] ) && is_string( $widget['content'] ) && $this->chart_block_blocks_show_google_font( parse_blocks( $widget['content'] ) ) ) {
					return true;
				}
			}

			return false;
		}

		/**
		 * Same test as the chart styles (src/Components/Common/Style.js): only the title and subtitle
		 * typographies print a Google Fonts import, when a family other than Default and Manrope (bundled)
		 * is chosen and "Load Google Font" was not turned off. A block without saved styles uses the
		 * block.json defaults, which are Manrope.
		 *
		 * @param array $blocks Parsed blocks.
		 * @return bool
		 */
		private function chart_block_blocks_show_google_font( $blocks ) {
			foreach ( (array) $blocks as $block ) {
				if ( ! is_array( $block ) ) {
					continue;
				}

				if ( 'b-chart/chart' === ( $block['blockName'] ?? '' ) && isset( $block['attrs']['styles'] ) && is_array( $block['attrs']['styles'] ) ) {
					foreach ( [ 'titleTypo', 'groupSubTitleTypo' ] as $key ) {
						$typo = $block['attrs']['styles'][ $key ] ?? null;
						if ( ! is_array( $typo ) ) {
							continue;
						}

						$family = array_key_exists( 'fontFamily', $typo ) ? $typo['fontFamily'] : 'Default';
						$upload = array_key_exists( 'isUploadFont', $typo ) ? $typo['isUploadFont'] : true;

						if ( $upload && is_string( $family ) && '' !== $family && ! in_array( $family, [ 'Default', 'Manrope' ], true ) ) {
							return true;
						}
					}
				}

				if ( ! empty( $block['innerBlocks'] ) && $this->chart_block_blocks_show_google_font( $block['innerBlocks'] ) ) {
					return true;
				}
			}

			return false;
		}

		/**
		 * Saves the dashboard "Load Google Fonts" toggle via AJAX: reads $_POST['nonce'] and $_POST['enabled'].
		 *
		 * @return void
		 */
		public function chart_block_save_google_fonts() {
			check_ajax_referer( 'chart_block_google_fonts_nonce', 'nonce' );

			if ( ! current_user_can( 'manage_options' ) ) {
				wp_send_json_error( __( 'Permission denied.', 'chart-block' ), 403 );
			}

			$enabled = isset( $_POST['enabled'] ) && 'true' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );

			self::chart_block_update_options( [ 'google_fonts' => $enabled ] );

			wp_send_json_success( [
				'enabled' => $enabled,
				'message' => $enabled
					? __( 'Google Fonts are on. Fonts chosen in a chart now load from Google.', 'chart-block' )
					: __( 'Google Fonts are off. Nothing is loaded from Google.', 'chart-block' ),
			] );
		}

	}
	new ChartBlock_Options();
}

