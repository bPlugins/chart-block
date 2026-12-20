/**
 * Gives bpl-tools SolidBackground's generic popover class a prefixed name in its markup:
 * `panel-custom-color-control-container` -> `bcbPanelColorContainer`.
 * tools/scope-editor-css-plugin.js renames the same class in the emitted editor CSS.
 * bpl-tools itself is not changed (other products use it).
 */
const { RENAMES } = require('./scope-editor-css-plugin');

module.exports = function renameBplClassesLoader(source) {
	let out = source;
	RENAMES.forEach(([from, to]) => {
		out = out.replace(new RegExp(`(['"\\s])${from}(['"\\s])`, 'g'), `$1${to}$2`);
	});
	return out;
};
