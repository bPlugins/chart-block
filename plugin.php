<?php
/**
 * Plugin Name: Chart Block
 * Description: Represent your data by symbols, such as bars, lines, or pie charts.
 * Version: 1.2.2
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: chart-block
 */


// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

if ( ! function_exists( 'chart_block_is_pro_active' ) ) {
    /**
     * Whether Chart Block Pro is active on this site (single site or network-wide).
     * Pro replaces this free plugin, so while it is active the free code does not load.
     * (Earlier versions did this through the Freemius SDK, which is no longer bundled.)
     *
     * @return bool
     */
    function chart_block_is_pro_active() {
        $chart_block_active = (array) get_option( 'active_plugins', [] );

        if ( is_multisite() ) {
            $chart_block_active = array_merge( $chart_block_active, array_keys( (array) get_site_option( 'active_sitewide_plugins', [] ) ) );
        }

        foreach ( $chart_block_active as $chart_block_plugin ) {
            if ( is_string( $chart_block_plugin ) && 0 === strpos( $chart_block_plugin, 'chart-block-pro/' ) ) {
                return true;
            }
        }

        return false;
    }
}

if ( ! function_exists( 'chart_block_fs' ) && ! defined( 'CHART_BLOCK_VERSION' ) && ! chart_block_is_pro_active() ) {
    // Constant
    define( 'CHART_BLOCK_VERSION', '1.2.2' );
    define( 'CHART_BLOCK_DIR_URL', plugin_dir_url( __FILE__ ) );
    define( 'CHART_BLOCK_DIR_PATH', plugin_dir_path( __FILE__ ) );

    // Old constant names, kept for code that still uses them.
    if ( ! defined( 'BCHART_VERSION' ) ) {
        define( 'BCHART_VERSION', CHART_BLOCK_VERSION );
    }
    if ( ! defined( 'BCHART_DIR_URL' ) ) {
        define( 'BCHART_DIR_URL', CHART_BLOCK_DIR_URL );
    }
    if ( ! defined( 'BCHART_DIR_PATH' ) ) {
        define( 'BCHART_DIR_PATH', CHART_BLOCK_DIR_PATH );
    }

    require_once CHART_BLOCK_DIR_PATH . 'includes/class-chart-block-dependencies.php';

    /**
     * Adds the "Upgrade to Pro" link to this plugin's row on the Plugins screen.
     *
     * @param array  $links Action links.
     * @param string $file  Plugin basename of the row.
     * @return array
     */
    function chart_block_plugin_action_links( $links, $file ) {
        if ( plugin_basename( __FILE__ ) === $file ) {
            $links['help-and-demos'] = sprintf(
                '<a href="%s" target="_blank" rel="noopener noreferrer" style="%s">%s</a>',
                esc_url( 'https://bplugins.com/products/chart-block/pricing/?utm_source=admin&utm_medium=plugins' ),
                esc_attr( 'color:#d63638;font-weight:bold;' ),
                esc_html__( 'Upgrade to Pro', 'chart-block' )
            );
        }

        return $links;
    }

    add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'chart_block_plugin_action_links', 10, 2 );
}
