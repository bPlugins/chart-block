/**
 * Manrope, bundled with the plugin (SIL Open Font License 1.1, see src/fonts/manrope/OFL.txt).
 *
 * The default chart styles use Manrope. It used to be loaded from Google Fonts with an
 * @import that getTypoCSS() builds (bpl-tools/utils/getCSS.js). These are the same files
 * and the same @font-face rules Google Fonts serves for that URL (fonts.googleapis.com
 * css2, Manrope v23, one static file per weight and subset), so text renders the same
 * and no request goes to Google.
 *
 * Only the faces that the Google URL would have loaded are declared:
 * - "family=Manrope" (no fontVariant, or 400) loads only the 400 face, so a 600 title
 *   keeps its synthesised bold, exactly as before;
 * - "family=Manrope:wght@NNN" loads only the NNN face;
 * - italic variants ("400i", "600i"…) make Google answer 400 Bad Request (Manrope has no
 *   italic), so nothing was loaded and nothing is declared here either.
 *
 * Each import below is the plain "fonts/<file>" path inside build/ (see webpack.config.js).
 * The build folder URL comes from PHP (window.chartBlockBuildUrl, chart-block.php), so the
 * files are found even when an optimisation plugin combines or moves the scripts. The
 * folder of this script is the fallback.
 *
 * The faces are worked out from the typography itself (typoFontLink below), not from the
 * googleFontLink of getTypoCSS(), which is empty while the "Load Google Fonts" setting is
 * off (src/utils/googleFonts.js). So Manrope works whether that setting is on or off.
 */
import { sanitizeCSSValue } from '../../../bpl-tools/utils/common';
import m200CyrillicExt from '../fonts/manrope/manrope-200-cyrillic-ext.woff2';
import m200Cyrillic from '../fonts/manrope/manrope-200-cyrillic.woff2';
import m200Greek from '../fonts/manrope/manrope-200-greek.woff2';
import m200Vietnamese from '../fonts/manrope/manrope-200-vietnamese.woff2';
import m200LatinExt from '../fonts/manrope/manrope-200-latin-ext.woff2';
import m200Latin from '../fonts/manrope/manrope-200-latin.woff2';
import m300CyrillicExt from '../fonts/manrope/manrope-300-cyrillic-ext.woff2';
import m300Cyrillic from '../fonts/manrope/manrope-300-cyrillic.woff2';
import m300Greek from '../fonts/manrope/manrope-300-greek.woff2';
import m300Vietnamese from '../fonts/manrope/manrope-300-vietnamese.woff2';
import m300LatinExt from '../fonts/manrope/manrope-300-latin-ext.woff2';
import m300Latin from '../fonts/manrope/manrope-300-latin.woff2';
import m400CyrillicExt from '../fonts/manrope/manrope-400-cyrillic-ext.woff2';
import m400Cyrillic from '../fonts/manrope/manrope-400-cyrillic.woff2';
import m400Greek from '../fonts/manrope/manrope-400-greek.woff2';
import m400Vietnamese from '../fonts/manrope/manrope-400-vietnamese.woff2';
import m400LatinExt from '../fonts/manrope/manrope-400-latin-ext.woff2';
import m400Latin from '../fonts/manrope/manrope-400-latin.woff2';
import m500CyrillicExt from '../fonts/manrope/manrope-500-cyrillic-ext.woff2';
import m500Cyrillic from '../fonts/manrope/manrope-500-cyrillic.woff2';
import m500Greek from '../fonts/manrope/manrope-500-greek.woff2';
import m500Vietnamese from '../fonts/manrope/manrope-500-vietnamese.woff2';
import m500LatinExt from '../fonts/manrope/manrope-500-latin-ext.woff2';
import m500Latin from '../fonts/manrope/manrope-500-latin.woff2';
import m600CyrillicExt from '../fonts/manrope/manrope-600-cyrillic-ext.woff2';
import m600Cyrillic from '../fonts/manrope/manrope-600-cyrillic.woff2';
import m600Greek from '../fonts/manrope/manrope-600-greek.woff2';
import m600Vietnamese from '../fonts/manrope/manrope-600-vietnamese.woff2';
import m600LatinExt from '../fonts/manrope/manrope-600-latin-ext.woff2';
import m600Latin from '../fonts/manrope/manrope-600-latin.woff2';
import m700CyrillicExt from '../fonts/manrope/manrope-700-cyrillic-ext.woff2';
import m700Cyrillic from '../fonts/manrope/manrope-700-cyrillic.woff2';
import m700Greek from '../fonts/manrope/manrope-700-greek.woff2';
import m700Vietnamese from '../fonts/manrope/manrope-700-vietnamese.woff2';
import m700LatinExt from '../fonts/manrope/manrope-700-latin-ext.woff2';
import m700Latin from '../fonts/manrope/manrope-700-latin.woff2';
import m800CyrillicExt from '../fonts/manrope/manrope-800-cyrillic-ext.woff2';
import m800Cyrillic from '../fonts/manrope/manrope-800-cyrillic.woff2';
import m800Greek from '../fonts/manrope/manrope-800-greek.woff2';
import m800Vietnamese from '../fonts/manrope/manrope-800-vietnamese.woff2';
import m800LatinExt from '../fonts/manrope/manrope-800-latin-ext.woff2';
import m800Latin from '../fonts/manrope/manrope-800-latin.woff2';

// Google's subset order and unicode ranges (the same for every weight).
const SUBSET_RANGES = {
	'cyrillic-ext': 'U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F',
	'cyrillic': 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116',
	'greek': 'U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF',
	'vietnamese': 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB',
	'latin-ext': 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF',
	'latin': 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
};

// One file per subset, in SUBSET_RANGES order.
const FILES = {
	200: [ m200CyrillicExt, m200Cyrillic, m200Greek, m200Vietnamese, m200LatinExt, m200Latin ],
	300: [ m300CyrillicExt, m300Cyrillic, m300Greek, m300Vietnamese, m300LatinExt, m300Latin ],
	400: [ m400CyrillicExt, m400Cyrillic, m400Greek, m400Vietnamese, m400LatinExt, m400Latin ],
	500: [ m500CyrillicExt, m500Cyrillic, m500Greek, m500Vietnamese, m500LatinExt, m500Latin ],
	600: [ m600CyrillicExt, m600Cyrillic, m600Greek, m600Vietnamese, m600LatinExt, m600Latin ],
	700: [ m700CyrillicExt, m700Cyrillic, m700Greek, m700Vietnamese, m700LatinExt, m700Latin ],
	800: [ m800CyrillicExt, m800Cyrillic, m800Greek, m800Vietnamese, m800LatinExt, m800Latin ],
};

// Folder of the running bundle (build/), read while it executes: the fallback base URL.
const SCRIPT_DIR = 'undefined' !== typeof document && document.currentScript?.src ? document.currentScript.src.replace( /[?#].*$/, '' ).replace( /[^/]*$/, '' ) : '';

// Absolute URL of a bundled font file, safe inside a quoted CSS url().
const fontUrl = ( file ) => `${ window.chartBlockBuildUrl || SCRIPT_DIR }${ file }`.replace( /['"\\\s<>]/g, encodeURIComponent );

const GOOGLE_MANROPE = /^@import url\(https:\/\/fonts\.googleapis\.com\/css2\?family=Manrope(:[^&]*)?&display=swap\);$/;

/**
 * Weight of the Manrope face a getTypoCSS() googleFontLink would load.
 *
 * @param {string} link googleFontLink from getTypoCSS().
 * @return {number|null|false} the weight, null when Google would load nothing (italic or
 *                               unknown weight), false when the link is not a Manrope link.
 */
const manropeWeight = ( link ) => {
	const match = 'string' === typeof link ? link.match( GOOGLE_MANROPE ) : null;
	if ( ! match ) {
		return false;
	}
	const query = match[ 1 ] || '';
	if ( '' === query ) {
		return 400;
	}
	const weight = query.match( /^:wght@(\d+)$/ );
	return weight && FILES[ weight[ 1 ] ] ? Number( weight[ 1 ] ) : null;
};

/**
 * The googleFontLink to print, with the Manrope link removed (it is served locally).
 * Links of any other Google font stay exactly as getTypoCSS() built them.
 *
 * @param {string} link googleFontLink from getTypoCSS().
 * @return {string} CSS
 */
export const googleFontImport = ( link ) => ( false === manropeWeight( link ) ? link : '' );

/**
 * The googleFontLink getTypoCSS() builds for a typography while Google Fonts are on, built here
 * whether they are on or off. Same code as bpl-tools/utils/getCSS.js getTypoCSS().
 *
 * @param {Object} typo A typography value (styles.titleTypo, …).
 * @return {string} CSS
 */
const typoFontLink = ( typo ) => {
	const { fontFamily = 'Default', fontVariant = 400, isUploadFont = true } = typo || {};

	if ( ! isUploadFont || ! fontFamily || 'Default' === fontFamily ) {
		return '';
	}

	const linkQuery = ! fontVariant || 400 === fontVariant ? '' : '400i' === fontVariant ? ':ital@1' : fontVariant?.includes?.( '00i' ) ? `: ital, wght@1, ${ fontVariant?.replace( '00i', '00' ) } ` : `: wght@${ fontVariant } `;
	const link = `https://fonts.googleapis.com/css2?family=${ fontFamily?.split( ' ' ).join( '+' ) }${ linkQuery.replace( / /g, '' ) }&display=swap`;

	return `@import url(${ sanitizeCSSValue( link ).replace( /[()'"\\\s]/g, '' ) });`;
};

/**
 * Local @font-face rules for the Manrope faces the given typographies use.
 * Print them after every @import (an @import is ignored once another rule precedes it).
 *
 * @param {...Object} typos Typography values (styles.titleTypo, …).
 * @return {string} CSS
 */
export const localFontFaces = ( ...typos ) => {
	const weights = [ ...new Set( typos.map( typoFontLink ).map( manropeWeight ).filter( Boolean ) ) ];

	return weights
		.map( ( weight ) =>
			Object.entries( SUBSET_RANGES )
				.map( ( [ , range ], i ) => `@font-face{font-family:'Manrope';font-style:normal;font-weight:${weight};font-display:swap;src:url('${ fontUrl( FILES[ weight ][ i ] ) }') format('woff2');unicode-range:${range};}` )
				.join( '' )
		)
		.join( '' );
};
