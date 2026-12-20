/**
 * Scopes the shared bpl-tools editor rules in the block's editor stylesheet to this plugin.
 *
 * build/index.css is the block's editorStyle, so it loads on every block editor screen. bpl-tools'
 * Components/style.scss (and Components/SolidBackground/style.css) bring rules with generic or
 * global selectors. bpl-tools itself is not changed (other products use it); the emitted
 * index.css / index-rtl.css are rewritten instead:
 *
 * - `svg.bPlBlockIcon` (block icon colour) only for this block's icon (`.bcChartBlockIcon`, see src/utils/icons.js).
 * - `.edit-post-visual-editor .editor-styles-wrapper { max-width }` is dropped (it changed every post's canvas).
 * - `[data-align=full]` max-width only for this block's wrapper (`.wp-block-b-chart-chart`).
 * - The `.gap*` / `.mt*` / `.mb*` / `.ml*` / `.mr*` utilities and `.components-button.has-icon .dashicon`
 *   only inside the block's inspector tabs and bpl-tools popovers. `:where()` keeps their specificity.
 * - bpl-tools' unused sale rules (`.bPlInspectorInfo` / `.onSale`) are dropped: nothing in this plugin renders them.
 * - SolidBackground's `.panel-custom-*` / `.custom-single-tab` / `.active` names get a `bcb` prefix; the
 *   same rename is applied to its markup by tools/rename-bpl-classes-loader.js.
 *
 * Runs after minification and RTL generation (same stage as StripNoticeHidingRulePlugin).
 */
const postcss = require('postcss');

const FILES = ['index.css', 'index-rtl.css'];
const INSIDE = ':where(.bPlTabPanel,.bPlDropdownPopover)';
const UTILITY = /^\.(gap|mt|mb|ml|mr)\d+$/;
const RENAMES = [
	['panel-custom-color-control-container', 'bcbPanelColorContainer'],
	['panel-custom-tab', 'bcbPanelColorTab'],
	['custom-single-tab', 'bcbPanelColorSingleTab'],
];

const scopeSelector = (sel) => {
	const s = sel.trim();
	if (/svg\.bPlBlockIcon$/.test(s)) return `${s}.bcChartBlockIcon`;
	if (s === '.edit-post-visual-editor .editor-styles-wrapper') return null;
	if (/\.bPlInspectorInfo\b|\.onSale\b/.test(s)) return null;
	if (s === '.block-editor-block-list__block[data-align=full]' || s === '.wp-block[data-align=full]') return '.wp-block-b-chart-chart[data-align=full]';
	if (UTILITY.test(s) || s === '.components-button.has-icon .dashicon') return `${INSIDE} ${s}`;
	if (/\.panel-custom-color-control-container\b/.test(s)) {
		let out = s;
		RENAMES.forEach(([from, to]) => { out = out.replace(new RegExp(`\\.${from}\\b`, 'g'), `.${to}`); });
		return out.replace(/\.active\b/g, '.bcbPanelColorActive');
	}
	return s;
};

const scopeCss = (css) => {
	const root = postcss.parse(css);
	root.walkRules((rule) => {
		if (rule.parent?.type === 'atrule' && /keyframes/i.test(rule.parent.name)) return;
		const next = [...new Set(rule.selectors.map(scopeSelector).filter(Boolean))];
		if (!next.length) rule.remove();
		else rule.selectors = next;
	});
	return root.toString();
};

class ScopeEditorCssPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		compiler.hooks.thisCompilation.tap('ScopeEditorCssPlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{ name: 'ScopeEditorCssPlugin', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE },
				(assets) => {
					FILES.filter((name) => assets[name]).forEach((name) => {
						const css = assets[name].source().toString();
						const scoped = scopeCss(css);
						if (scoped !== css) compilation.updateAsset(name, new sources.RawSource(scoped));
					});
				}
			);
		});
	}
}

module.exports = ScopeEditorCssPlugin;
module.exports.RENAMES = RENAMES;
