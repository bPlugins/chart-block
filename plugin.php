<?php
/**
 * Plugin Name: Chart Block
 * Description: Represent your data by symbols, such as bars, lines, or pie charts.
 * Version: 1.1.4
 * Author: bPlugins LLC
 * Author URI: http://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: chart-block
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'BCHART_PLUGIN_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.1.4' );
define( 'BCHART_ASSETS_DIR', plugin_dir_url( __FILE__ ) . 'assets/' );

// Chart Block
class BChartBlock{
	function __construct(){
		add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
		add_action( 'init', [$this, 'onInit'] );
	}

	function enqueueBlockAssets(){
		wp_register_script( 'chartJS', BCHART_ASSETS_DIR . 'js/chart.min.js', [], '3.5.1', true );
	}

	function onInit(){
		wp_register_style( 'b-chart-chart-style', plugins_url( 'dist/style.css', __FILE__ ), [], BCHART_PLUGIN_VERSION ); // Style
		wp_register_style( 'b-chart-chart-editor-style', plugins_url( 'dist/editor.css', __FILE__ ), [ 'b-chart-chart-style' ], BCHART_PLUGIN_VERSION ); // Backend Style

		register_block_type( __DIR__, [
			'editor_style'		=> 'b-chart-chart-editor-style',
			'style'				=> 'b-chart-chart-style',
			'render_callback'	=> [$this, 'render']
		] ); // Register Block

		wp_set_script_translations( 'b-chart-chart-editor-script', 'chart-block', plugin_dir_path( __FILE__ ) . 'languages' );
	}

	function render( $attributes ){
		extract( $attributes );

		wp_set_script_translations( 'b-chart-chart-editor-script', 'chart-block', plugin_dir_path( __FILE__ ) . 'languages' );

		$className = $className ?? '';
		$blockClassName = "wp-block-b-chart-chart $className align$align";

		ob_start(); ?>
		<div class='<?php echo esc_attr( $blockClassName ); ?>' id='bChart-<?php echo esc_attr( $cId ) ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'></div>

		<?php return ob_get_clean();
	} // Render
}
new BChartBlock;