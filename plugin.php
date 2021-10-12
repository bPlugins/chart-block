<?php
/**
 * Plugin Name: Chart Block
 * Description: Represent your data by symbols, such as bars, lines, or pie charts.
 * Version: 1.0.0
 * Author: bPlugins LLC
 * Author URI: http://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-2.0.txt
 * Text Domain: chart-block
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'CB_PLUGIN_VERSION', 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.0' );
define( 'CB_ASSETS_DIR', plugin_dir_url( __FILE__ ) . 'assets/' );

// Generate Styles
class CBStyleGenerator {
    public static $styles = [];
    public static function addStyle($selector, $styles){
        if(array_key_exists($selector, self::$styles)){
           self::$styles[$selector] = wp_parse_args(self::$styles[$selector], $styles);
        }else { self::$styles[$selector] = $styles; }
    }
    public static function renderStyle(){
        $output = '';
        foreach(self::$styles as $selector => $style){
            $new = '';
            foreach($style as $property => $value){
                if($value == ''){ $new .= $property; }else { $new .= " $property: $value;"; }
            }
            $output .= "$selector { $new }";
        }
        return $output;
    }
}

// Chart Block
class CBChartBlock{
    protected static $_instance = null;

    function __construct(){
        add_action( 'enqueue_block_assets', [$this, 'enqueue_block_assets'] );
        add_action( 'init', [$this, 'register'] );
    }

    public static function instance(){
        if(self::$_instance === null){
            self::$_instance = new self();
        }
        return self::$_instance;
    }

    function enqueue_block_assets(){ wp_enqueue_script( 'chart-js', CB_ASSETS_DIR . 'js/chart.min.js', array(), '3.5.1', true ); }

    function register() {
        wp_register_script( 'cb_editor_script', plugins_url( 'dist/editor.js', __FILE__ ), array( 'wp-blob', 'wp-block-editor', 'wp-blocks', 'wp-components', 'wp-compose', 'wp-data', 'wp-element', 'wp-html-entities', 'wp-i18n', 'wp-rich-text', 'chart-js' ), CB_PLUGIN_VERSION, false ); // Backend Script
        wp_register_style( 'cb_editor_style', plugins_url( 'dist/editor.css', __FILE__ ), array( 'wp-edit-blocks' ), CB_PLUGIN_VERSION ); // Backend Style
        wp_register_script( 'cb_script', plugins_url( 'dist/script.js', __FILE__ ), array( 'chart-js' ), CB_PLUGIN_VERSION, true ); // Frontend Script
        wp_register_style( 'cb_style', plugins_url( 'dist/style.css', __FILE__ ), array( 'wp-editor' ), CB_PLUGIN_VERSION ); // Frontend Style

        register_block_type( 'cb/chart', array(
            'editor_script' => 'cb_editor_script',
            'editor_style'  => 'cb_editor_style',
            'script'        => 'cb_script',
            'style'         => 'cb_style',
            'render_callback' => [$this, 'render']
        ) ); // Register Block
        
        wp_set_script_translations( 'cb_editor_script', 'chart-block', plugin_dir_path( __FILE__ ) . 'languages' ); // Translate
    }

    function render($attributes){
        extract( $attributes );
        $align = $align ?? '';
        $cId = $cId ?? '';
        $data = $data ?? array(
            'labels' => array( 'January', 'February', 'March', 'April', 'May', 'June' ),
            'datasets' => array(
                array(
                    'label' => 'T-Shirts Sell 2021',
                    'data' => array( 3, 9, 10, 16, 14, 16 ),
                    'backgroundColor' => array( '#ff638433', '#36a28733', '#ffce5633', '#4bc0c033', '#9966ff33', '#ff9f4033' ),
                    'borderColor' => array( '#ff6384', '#36a287', '#ffce56', '#4bc0c0', '#9966ff', '#ff9f40' ),
                    'borderWidth' => 2,
                    'tension' => 0.3,
                    'pointStyle' => 'triangle'
                ),
                array(
                    'label' => 'Shoes Sell 2021',
                    'data' => array( 5, 7, 12, 14, 13, 17 ),
                    'backgroundColor' => array( '#ff638433', '#36a28733', '#ffce5633', '#4bc0c033', '#9966ff33', '#ff9f4033' ),
                    'borderColor' => array( '#ff6384', '#36a287', '#ffce56', '#4bc0c0', '#9966ff', '#ff9f40' ),
                    'borderWidth' => 2,
                    'tension' => 0.3,
                    'pointStyle' => 'circle'
                )
            )
        );
        $width = $width ?? '80%';
        $background = $background ?? array( 'color' => '#0000' );
        $alignment = $alignment ?? 'center';

        $chartStyle = new CBStyleGenerator(); // Generate Styles
        $chartStyle::addStyle("#cbChart-$cId", array(
            'text-align' => $alignment
        ) );
        $chartStyle::addStyle("#cbChart-$cId .cbChart", array(
            'width' => $width
        ) );
        $chartStyle::addStyle("#cbChart-$cId .cbChart canvas", array(
            $background['styles'] ?? 'background-color: #0000;' => ''
        ) );

        $jsonData = json_encode( array( 'data' => $data, 'type' => $type ?? 'line', 'textColor' => $textColor ?? '#666', 'gridLineColor' => $gridLineColor ?? '#0000001a', 'isTitle' => $isTitle ?? true, 'title' => $title ?? 'Chart Title', 'titleFontSize' => $titleFontSize ?? 22, 'titleColor' => $titleColor ?? '#fe6601', 'isSubtitle' => $isSubtitle ?? false, 'subtitle' => $subtitle ?? 'Chart Subtitle', 'subtitleFontSize' => $subtitleFontSize ?? 13, 'subtitleColor' => $subtitleColor ?? '#fbb040' ) );

        ob_start(); ?>
        <div class='wp-block-cb-chart <?php echo 'align' . esc_attr( $align ); ?>' id='cbChart-<?php echo esc_attr($cId) ?>' data-chart='<?php echo esc_attr($jsonData); ?>'>
            <style><?php echo wp_kses($chartStyle::renderStyle(), []) ?></style>

            <div class='cbChart'>
                <canvas>Your browser does not support the canvas element.</canvas>
            </div>
        </div>

        <?php $chartStyle::$styles = array(); // Empty styles
        return ob_get_clean();
    } // Render
}
CBChartBlock::instance();