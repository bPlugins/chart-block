<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$id = wp_unique_id( 'bChart-' );
?>
<div
	<?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
	<?php echo get_block_wrapper_attributes(); ?>
	id='<?php echo esc_attr( $id ); ?>'
	<?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped with esc_attr() in chart_block_data_attribute() ?>
	data-attributes='<?php echo ChartBlock_Plugin::chart_block_data_attribute( $attributes ); ?>'
></div>