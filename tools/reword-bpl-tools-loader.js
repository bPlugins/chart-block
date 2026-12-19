/**
 * Webpack loader (see webpack.config.js) for a few bpl-tools upgrade texts.
 *
 * WordPress.org (review RDM-1) flags "unlock" wording: it suggests that the free plugin has locked
 * features. bpl-tools is shared by other bPlugins products and is not edited here, so this loader
 * swaps only these sentences in Chart Block's build. Markup, classes and styles stay the same.
 * If bpl-tools changes and a sentence is not found, the build prints a warning.
 */
const REWORD = {
	'ProControls/AdvertiseCard/index.js': [
		[ "'Remove barriers and unlock premium features.'", "'More chart options, controls and styles in Chart Block Pro.'" ],
	],
	'Admin/Welcome/ProAds/index.js': [
		[ "'Go %s Pro & Unlock Everything!'", "'What %s Pro adds'" ],
	],
};

module.exports = function rewordBplTools( source ) {
	const file = this.resourcePath.split( /[\\/]/ ).join( '/' );
	const key = Object.keys( REWORD ).find( ( k ) => file.endsWith( '/bpl-tools/' + k ) );
	if ( ! key ) {
		return source;
	}

	let out = source;
	for ( const [ from, to ] of REWORD[ key ] ) {
		if ( ! out.includes( from ) ) {
			this.emitWarning( new Error( `reword-bpl-tools-loader: ${ from } not found in ${ key }` ) );
			continue;
		}
		out = out.split( from ).join( to );
	}
	return out;
};
