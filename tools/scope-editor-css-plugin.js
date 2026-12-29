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
 * - Other bpl-tools rules for components this plugin does not render (UNUSED below) are dropped from
 *   index.css and admin/dashboard.css, but only when the class name does not occur in the matching
 *   built JS (index.js / admin/dashboard.js), so a class that starts being used keeps its rules.
 * - SolidBackground's `.panel-custom-*` / `.custom-single-tab` / `.active` names get a `bcb` prefix; the
 *   same rename is applied to its markup by tools/rename-bpl-classes-loader.js.
 * - bpl-tools' keyframes get the plugin's `bcb` prefix (KEYFRAMES below), here and in admin/dashboard.css.
 *
 * Runs after minification and RTL generation (same stage as StripNoticeHidingRulePlugin).
 */
const postcss = require('postcss');

const FILES = ['index.css', 'index-rtl.css'];

// bpl-tools classes whose rules ship although the plugin renders none of them (checked against the JS).
const UNUSED = {
	'index.js': /^(bPlNowEditing|CalendarDay\w*|DayPickerNavigation\w*|helpItem|helpTooltip|rateUs|bPlMediaArea\w*|mediaAreaContainer|mediaPlusBtnWrapper|mediaPlusBtnCircle|mediaButton|mediaDelete|mediaImage|bplMediaAreaErrorMessage|bPlMediaPlaceholder\w*|bPlUrlInput|bPlToolbar|bPlColorPopover|bPlCustomPopover\w*|bPlAutoTab|bcbPanelColorTab|bcbPanelColorSingleTab|bcbPanelColorActive|(gap|mt|mb|ml|mr)\d+|flex\d+)$/,
	'admin/dashboard.js': /^(bPlDashboardButtons|bPlDashboardContainer|bPlDashboardDemosGallery|bPlVideoPlayer|bPlVideoModal\w*|closeModal|linkButton|pricingLicense\w*|pricingMultiPlanFeatures|pricingFeatureCheck)$/,
};
const UNUSED_FILES = { 'index.css': 'index.js', 'index-rtl.css': 'index.js', 'admin/dashboard.css': 'admin/dashboard.js', 'admin/dashboard-rtl.css': 'admin/dashboard.js' };

const usedIn = (js, cls) => new RegExp(`(^|[^\\w-])${cls}($|[^\\w-])`).test(js);

// Removes every selector that names an UNUSED class missing from the JS; a rule left with no selector goes.
const dropUnused = (css, js, pattern) => {
	const root = postcss.parse(css);
	root.walkRules((rule) => {
		if (rule.parent?.type === 'atrule' && /keyframes/i.test(rule.parent.name)) return;
		const keep = rule.selectors.filter((sel) => ![...sel.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].some(([, cls]) => pattern.test(cls) && !usedIn(js, cls)));
		if (!keep.length) rule.remove();
		else if (keep.length !== rule.selectors.length) rule.selectors = keep;
	});
	root.walkAtRules((at) => { if (at.nodes && !at.nodes.length) at.remove(); });
	return root.toString();
};
const INSIDE = ':where(.bPlTabPanel,.bPlDropdownPopover)';
const UTILITY = /^\.(gap|mt|mb|ml|mr)\d+$/;
const RENAMES = [
	['panel-custom-color-control-container', 'bcbPanelColorContainer'],
	['panel-custom-tab', 'bcbPanelColorTab'],
	['custom-single-tab', 'bcbPanelColorSingleTab'],
];

// bpl-tools keyframes, renamed together with the `animation` values that use them.
const KEYFRAMES = {
	bPlDeviceControlReveal: 'bcbDeviceControlReveal',
	bplPricingSpin: 'bcbPricingSpin',
	bplFeatureCompareSpin: 'bcbFeatureCompareSpin',
};
const renameKeyframes = (css) => css.replace(new RegExp(`\\b(${Object.keys(KEYFRAMES).join('|')})\\b`, 'g'), (name) => KEYFRAMES[name]);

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
					Object.entries(UNUSED_FILES).filter(([name, jsName]) => assets[name] && assets[jsName]).forEach(([name, jsName]) => {
						const css = assets[name].source().toString();
						const cleaned = dropUnused(css, assets[jsName].source().toString(), UNUSED[jsName]);
						const renamed = renameKeyframes(cleaned);
						if (renamed !== css) compilation.updateAsset(name, new sources.RawSource(renamed));
					});
				}
			);
		});
	}
}

module.exports = ScopeEditorCssPlugin;
module.exports.RENAMES = RENAMES;
