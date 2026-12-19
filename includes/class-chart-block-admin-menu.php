<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'ChartBlock_Admin_Menu' ) ) {

	class ChartBlock_Admin_Menu {

		public function __construct() {
			add_action( 'admin_menu', [ $this, 'chart_block_register_admin_menu' ] );
			add_action( 'admin_enqueue_scripts', [ $this, 'chart_block_enqueue_admin_scripts' ] );
		}

		/**
		 * Registers the admin menu.
		 */
		public function chart_block_register_admin_menu() {
			add_submenu_page(
				'edit.php?post_type=chart_block',
				__( 'Help And Demo', 'chart-block' ),
				__( 'Help And Demo', 'chart-block' ),
				'manage_options',
				'block-dashboard',
				[ $this, 'chart_block_render_dashboard_page' ],
				100
			);
		}

		/**
		 * Dashboard page render.
		 */
		public function chart_block_render_dashboard_page() {
			$chart_block_options = ChartBlock_Options::chart_block_get_options();
			?>
			<div id='ChartBlockDashboard'
				data-info='<?php echo esc_attr( wp_json_encode( [
					'version'               => CHART_BLOCK_VERSION,
					'isPremium'             => false,
					'hasPro'                => false,
					'adminUrl'              => admin_url(),
					'pluginUrl'             => CHART_BLOCK_DIR_URL,
					'deleteDataOnUninstall' => $chart_block_options['delete_data_on_uninstall'],
					'uninstallNonce'        => wp_create_nonce( 'chart_block_uninstall_nonce' ),
					'googleFonts'           => (bool) $chart_block_options['google_fonts'],
					'googleFontsNonce'      => wp_create_nonce( 'chart_block_google_fonts_nonce' ),
				] ) ); ?>'
			>
			</div>
			<?php
		}


		public function chart_block_enqueue_admin_scripts( $screen ) {
			if ( 'chart_block_page_block-dashboard' === $screen ) {
				$asset = require CHART_BLOCK_DIR_PATH . 'build/admin/dashboard.asset.php';

				wp_enqueue_style( 'chart-block-admin-dashboard-style', CHART_BLOCK_DIR_URL . 'build/admin/dashboard.css', [], $asset['version'] );

				// Take the dependency list from the generated asset file so every
				// package the bundle actually imports is present. `wp-core-data`
				// is added explicitly: the Welcome card reads the site and the
				// current user from the `core` store, which nothing else pulls in.
				wp_enqueue_script(
					'chart-block-admin-dashboard-script',
					CHART_BLOCK_DIR_URL . 'build/admin/dashboard.js',
					array_merge( $asset['dependencies'], [ 'wp-core-data', 'wp-util' ] ),
					$asset['version'],
					true
				);
			}
		}
	}
	new ChartBlock_Admin_Menu();
}
