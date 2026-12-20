/**
 * Drops the RTL copies of the admin stylesheets from the build.
 *
 * @wordpress/scripts writes an `-rtl.css` file next to every stylesheet. WordPress loads the block's
 * index-rtl.css / view-rtl.css itself (block.json), but the dashboard (`chart-block-admin-dashboard-style`)
 * and chart-list (`chart-block-admin-post`) styles are plain wp_enqueue_style() handles without RTL
 * data, so their RTL files were never loaded. They are not emitted, so the zip only holds files in use.
 */
const UNUSED = ['admin/dashboard-rtl.css', 'admin-post-rtl.css'];

class DropUnusedRtlCssPlugin {
	apply(compiler) {
		const { Compilation } = compiler.webpack;
		compiler.hooks.thisCompilation.tap('DropUnusedRtlCssPlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{ name: 'DropUnusedRtlCssPlugin', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE },
				(assets) => {
					UNUSED.filter((name) => assets[name]).forEach((name) => compilation.deleteAsset(name));
				}
			);
		});
	}
}

module.exports = DropUnusedRtlCssPlugin;
