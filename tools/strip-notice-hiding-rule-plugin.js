/**
 * Removes the rule that hides admin notices from the emitted dashboard CSS.
 *
 * The shared bpl-tools Admin stylesheet has `.notice, .fs-notice, … { display: none !important; … }`.
 * It hid every other plugin's (and WordPress's) admin notices on this plugin's dashboard page,
 * which the WordPress.org guidelines do not allow. The plugin's own UI does not use these classes.
 * bpl-tools itself is not changed (other products use it). Only a rule whose selector list contains
 * the plain `.notice` selector and whose declarations set `display:none` is removed.
 * bpl-tools 2.0.1 dropped that rule itself, so today nothing is found and the CSS is left as it is.
 * The plugin stays as a safety net in case the rule comes back; finding nothing is not a warning.
 *
 * Runs after minification (same stage as StripUnusedCssRulesPlugin).
 */
const RULE = /(?<=^|[{}])([^{}@][^{}]*)\{([^{}]*)\}/g;

const isNoticeHidingRule = (selectors, declarations) =>
	selectors.split(',').some((selector) => selector.trim() === '.notice') && /display:\s*none/.test(declarations);

class StripNoticeHidingRulePlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('StripNoticeHidingRulePlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{ name: 'StripNoticeHidingRulePlugin', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE },
				(assets) => {
					Object.keys(assets)
						.filter((name) => name === 'admin/dashboard.css')
						.forEach((name) => {
							const css = assets[name].source().toString();
							const stripped = css.replace(RULE, (rule, selectors, declarations) => (isNoticeHidingRule(selectors, declarations) ? '' : rule));
							if (stripped !== css) {
								compilation.updateAsset(name, new sources.RawSource(stripped));
							}
						});
				}
			);
		});
	}
}

module.exports = StripNoticeHidingRulePlugin;
