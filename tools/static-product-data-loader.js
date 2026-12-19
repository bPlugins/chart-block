/**
 * Webpack loader (see webpack.config.js) for bpl-tools/Admin/Pricing and bpl-tools/Admin/FeatureCompare.
 *
 * Both components fetch the product's plans and prices from https://api.bplugins.com in the admin's
 * browser as soon as the Pricing or Feature Comparison page opens, with no opt-in (WordPress.org
 * guideline 7). This loader swaps that fetch() for the same data bundled with the plugin
 * (src/admin/utils/product-17726.json), so the pages render exactly as before and make no request.
 * Update the JSON when prices or plans change. A product id without bundled data behaves like a
 * failed request (the components already handle that). bpl-tools itself is not changed.
 *
 * If bpl-tools changes and the fetch is not found, the build prints a warning.
 */
const path = require( 'path' );

const DATA_FILE = path.resolve( __dirname, '../src/admin/utils/product-17726.json' );

// fetch(`https://api.bplugins.com/wp-json/bpl/v1/products/${id}`, { …options… })
const FETCH = /fetch\(\s*`https:\/\/api\.bplugins\.com\/wp-json\/bpl\/v1\/products\/\$\{(\w+)\}`\s*,\s*\{[^}]*\}\s*\)/g;

module.exports = function staticProductData( source ) {
	let found = 0;
	const out = source.replace( FETCH, ( match, idVar ) => {
		found++;
		return `Promise.resolve( ( { '17726': chartBlockBundledProduct17726 } )[ String( ${ idVar } ) ] ).then( ( data ) => ( data ? { ok: true, json: () => Promise.resolve( data ) } : { ok: false, status: 404, statusText: 'No bundled product data' } ) )`;
	} );

	if ( ! found ) {
		this.emitWarning( new Error( `static-product-data-loader: no api.bplugins.com fetch found in ${ this.resourcePath }` ) );
		return source;
	}

	return `import chartBlockBundledProduct17726 from ${ JSON.stringify( DATA_FILE.split( path.sep ).join( '/' ) ) };\n${ out }`;
};
