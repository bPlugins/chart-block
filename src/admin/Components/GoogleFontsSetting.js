import { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';

import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';

/**
 * "Load Google Fonts" card on the dashboard Settings page (same look as the "Delete Data on Uninstall" card).
 * Off on a new site: a Google font chosen for a chart title or subtitle loads from Google only after an
 * administrator turns this on. A site that already showed a Google font before this setting existed starts
 * with it on (includes/class-chart-block-options.php), so its charts look the same after the update.
 * Saved by the AJAX action chart_block_save_google_fonts.
 */
const GoogleFontsSetting = ( { googleFonts = false, googleFontsNonce = '' } ) => {
	const [ enabled, setEnabled ] = useState( true === googleFonts );
	const [ notice, setNotice ] = useState( '' );

	const { data, saveData, isLoading, error } = useWPAjax( 'chart_block_save_google_fonts', { nonce: googleFontsNonce }, false ) || {};

	useEffect( () => {
		if ( data ) {
			setEnabled( true === data.enabled );
			setNotice( data.message || '' );
		}
	}, [ data ] );

	useEffect( () => {
		if ( error ) {
			setNotice( __( 'Failed to save setting.', 'chart-block' ) );
		}
	}, [ error ] );

	const toggle = () => {
		if ( isLoading || ! saveData ) {
			return;
		}
		setNotice( '' );
		saveData( { enabled: String( ! enabled ) } );
	};

	return <div className='bPlBcDashboardSettings bPlDashboardCard' style={ { marginTop: '24px' } }>
		<h2>{ __( 'Load Google Fonts', 'chart-block' ) }</h2>

		<p>{ __( 'When this is on, a Google font chosen for a chart title or subtitle in the block\'s Typography is loaded from Google Fonts (fonts.googleapis.com and fonts.gstatic.com) on the pages that show the chart and in the editor. Each visitor\'s browser then sends its IP address and the requested font to Google. When it is off, nothing is loaded from Google and the text uses the font only if the theme or the visitor\'s device has it. The default chart font, Manrope, is bundled with the plugin and always works.', 'chart-block' ) }</p>

		<div className='settingsControl'>
			<label className='toggleControl'>
				<input type='checkbox' checked={ enabled } onChange={ toggle } disabled={ isLoading } aria-label={ __( 'Load Google Fonts', 'chart-block' ) } />

				<span className='toggleSlider' />
			</label>

			<span className='toggleLabel'>{ enabled ? __( 'Google Fonts are on: chosen fonts load from Google', 'chart-block' ) : __( 'Google Fonts are off: nothing is loaded from Google', 'chart-block' ) }</span>
		</div>

		{ notice && <div className='settingsNotice success'>{ notice }</div> }
	</div>;
};

export default GoogleFontsSetting;
