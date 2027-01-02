<?php

if ( !defined( 'ABSPATH' ) ) { exit; }

	class ChartBlock_Plugin {
		function __construct(){
			add_action( 'init', [$this, 'chart_block_onInit'] );
			add_action( 'enqueue_block_assets', [$this, 'chart_block_enqueueBlockAssets'] );
			add_action( 'enqueue_block_editor_assets', [$this, 'chart_block_enqueueBlockEditorAssets'] );
		}

		/**
		 * Registers Chart.js (used by the legacy Combo chart) under this plugin's own handle.
		 */
		function chart_block_registerChartJS(){
			if ( ! wp_script_is( 'chart-block-chartjs', 'registered' ) ) {
				wp_register_script( 'chart-block-chartjs', CHART_BLOCK_DIR_URL . 'assets/js/chart.min.js', [], '4.6.3', true );
			}

			// The old unprefixed handle "chartJS" is off by default; the block uses "chart-block-chartjs".
			// Custom code that still enqueues "chartJS" can turn the alias back on (it is only added when
			// nothing else registered that name, so another plugin's Chart.js is never replaced):
			// add_filter( 'chart_block_register_chartjs_alias', '__return_true' );
			if ( apply_filters( 'chart_block_register_chartjs_alias', false ) && ! wp_script_is( 'chartJS', 'registered' ) ) {
				wp_register_script( 'chartJS', false, [ 'chart-block-chartjs' ], '4.6.3', true );
			}
		}

		/**
		 * The saved settings of a chart as the value of its data-attributes attribute, escaped.
		 *
		 * Two kinds of text inside a chart used to break this value, and the chart was left out of the page:
		 * - A typed entity such as &quot;. The browser turns it into a real quote, which ends the JSON text.
		 *   Entities for a quote, a backslash or a control character are written the JSON way. Others stay.
		 * - A shortcode that prints HTML ([caption], [audio], [chart_block id=6]): WordPress runs shortcodes
		 *   inside the value. Then "[" is written as an entity, so that none runs. A shortcode that prints plain
		 *   text, such as a year, keeps working in a chart title.
		 *
		 * @param array $attributes Block attributes.
		 * @return string
		 */
		public static function chart_block_data_attribute( $attributes ) {
			$json = preg_replace_callback( '/&(?:#\d+|#x[0-9a-f]+|[a-z][a-z0-9]*);/i', static function ( $match ) {
				$char = html_entity_decode( $match[0], ENT_QUOTES | ENT_HTML5, 'UTF-8' );
				return preg_match( '/^["\\\\\x00-\x1F]$/', $char ) ? substr( wp_json_encode( $char ), 1, -1 ) : $match[0];
			}, (string) wp_json_encode( $attributes ) );
			$value = esc_attr( $json );

			return self::chart_block_shortcodes_break( $value ) ? str_replace( '[', '&#091;', $value ) : $value;
		}

		/**
		 * Whether running the shortcodes found in an escaped data-attributes value makes its JSON unreadable.
		 *
		 * @param string $value Escaped attribute value.
		 * @return bool
		 */
		private static function chart_block_shortcodes_break( $value ) {
			static $is_checking = false;

			if ( empty( $GLOBALS['shortcode_tags'] ) || ! preg_match( '/' . get_shortcode_regex() . '/', $value ) ) {
				return false;
			}

			// A chart inside the text of a chart.
			if ( $is_checking ) {
				return true;
			}

			$is_checking = true;
			$tags        = new WP_HTML_Tag_Processor( do_shortcode( "<div data-attributes='" . $value . "'></div>" ) );
			$is_checking = false;
			$result      = $tags->next_tag( 'div' ) ? $tags->get_attribute( 'data-attributes' ) : null;

			return ! is_string( $result ) || null === json_decode( $result );
		}

		function chart_block_enqueueBlockAssets(){
			$this->chart_block_registerChartJS();
		}

		function chart_block_enqueueBlockEditorAssets(){
			wp_add_inline_script( 'b-chart-chart-editor-script', sprintf(
					'window.chart_block_pricing_url = %s;',
					wp_json_encode( admin_url( 'edit.php?post_type=chart_block&page=chart-block-dashboard#/pricing' ) )
			), 'before' );
		}


		function chart_block_onInit() {
			$this->chart_block_registerChartJS();

			register_block_type( __DIR__ . '/build' );

			// The chart scripts load the bundled Manrope font from build/fonts/ (it used to come from
			// Google Fonts). Give them the build folder URL, so the files are found even when an
			// optimisation plugin combines or moves the scripts.
			$chart_block_build_url = 'window.chartBlockBuildUrl = ' . wp_json_encode( CHART_BLOCK_DIR_URL . 'build/' ) . ';';
			wp_add_inline_script( 'b-chart-chart-editor-script', $chart_block_build_url, 'before' );
			wp_add_inline_script( 'b-chart-chart-view-script', $chart_block_build_url, 'before' );

			// "Load Google Fonts" setting (src/utils/googleFonts.js). While it is off, nothing is loaded
			// from Google; in the editor the Typography note links administrators to the Settings page.
			$chart_block_google_fonts = class_exists( 'ChartBlock_Options' ) && ChartBlock_Options::chart_block_google_fonts();

			wp_add_inline_script( 'b-chart-chart-view-script', 'window.chartBlockGoogleFonts = ' . wp_json_encode( [
				'enabled' => $chart_block_google_fonts,
			] ) . ';', 'before' );

			wp_add_inline_script( 'b-chart-chart-editor-script', 'window.chartBlockGoogleFonts = ' . wp_json_encode( [
				'enabled'     => $chart_block_google_fonts,
				'settingsUrl' => ! $chart_block_google_fonts && current_user_can( 'manage_options' ) ? admin_url( 'edit.php?post_type=chart_block&page=chart-block-dashboard#/settings' ) : '',
			] ) . ';', 'before' );
		}
	}
	new ChartBlock_Plugin();
