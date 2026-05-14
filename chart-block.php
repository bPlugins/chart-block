<?php

if ( !defined( 'ABSPATH' ) ) { exit; }

if( !class_exists( 'ChartBlock_Plugin' ) ){
	class ChartBlock_Plugin {
		function __construct(){
			add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
			add_action( 'init', [$this, 'onInit'] );
		}
	
		function enqueueBlockAssets(){
			wp_register_script( 'chartJS', BCHART_DIR_URL . 'assets/js/chart.min.js', [], '3.5.1', true );
		}

		function onInit() {
			register_block_type( __DIR__ . '/build' );
		}
	}
	new ChartBlock_Plugin();
}