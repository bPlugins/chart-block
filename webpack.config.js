const path = require('path');
const webpack = require('webpack');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const StripNoticeHidingRulePlugin = require('./tools/strip-notice-hiding-rule-plugin');
const AssetPhpGuardPlugin = require('./tools/asset-php-guard-plugin');
const ScopeEditorCssPlugin = require('./tools/scope-editor-css-plugin');
const DropUnusedRtlCssPlugin = require('./tools/drop-unused-rtl-css-plugin');

// Bundled Manrope (default chart font), see src/utils/localFonts.js.
const MANROPE = /src[\\/]fonts[\\/]manrope[\\/].*\.woff2$/;

const plugins = defaultConfig.plugins.filter((p) => {
  if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
    return false;
  }
  return true;
});

module.exports = {
  ...defaultConfig,
  entry: {
    ...defaultConfig.entry(),
    'admin/dashboard': './src/admin/dashboard.js',
    'admin-post': './src/admin/shortcode/post.js',
  },
  // bpl-tools (../bpl-tools) is source only: its packages (immer, @dnd-kit) come from this plugin's
  // node_modules, so a clean checkout builds after `npm ci` here and every build bundles the same versions.
  resolve: {
    ...defaultConfig.resolve,
    modules: [path.resolve(__dirname, 'node_modules'), 'node_modules'],
  },
  module: {
    ...defaultConfig.module,
    rules: [
      ...defaultConfig.module.rules.map((rule) => {
        // The Manrope files get their own rule below.
        if (String(rule.test) === String(/\.(woff|woff2|eot|ttf|otf)$/i)) {
          return { ...rule, exclude: MANROPE };
        }
        if (String(rule.test) !== String(/\.(sc|sa)ss$/) || !Array.isArray(rule.use)) {
          return rule;
        }
        // bpl-tools/Admin/style.scss (pulled into src/admin/dashboard.scss) @imports the dashboard's
        // Lato and Roboto from Google Fonts. The same fonts are bundled (src/admin/fonts.scss), so this
        // loader, placed right after sass-loader, drops that @import. See tools/strip-google-fonts-loader.js.
        const use = [...rule.use];
        use.splice(use.length - 1, 0, path.resolve(__dirname, 'tools/strip-google-fonts-loader.js'));
        return { ...rule, use };
      }),
      // bpl-tools strings have no text domain: add 'chart-block' to every __() / _x() / _n() / _nx()
      // call that lacks one (English text unchanged). See tools/add-text-domain-loader.js.
      {
        test: /\.js$/,
        include: path.resolve(__dirname, '../bpl-tools'),
        exclude: /node_modules/,
        enforce: 'pre',
        use: [path.resolve(__dirname, 'tools/add-text-domain-loader.js')],
      },
      // Pricing and Feature Comparison use the product data bundled in src/admin/utils/product-17726.json
      // instead of fetching it from api.bplugins.com. See tools/static-product-data-loader.js.
      {
        test: /bpl-tools[\\/]Admin[\\/](Pricing|FeatureCompare)[\\/]index\.js$/,
        exclude: /node_modules/,
        enforce: 'pre',
        use: [path.resolve(__dirname, 'tools/static-product-data-loader.js')],
      },
      // Prefixed class name for bpl-tools SolidBackground's popover. See tools/rename-bpl-classes-loader.js.
      {
        test: /bpl-tools[\\/]Components[\\/]SolidBackground[\\/]SolidBackground\.js$/,
        exclude: /node_modules/,
        enforce: 'pre',
        use: [path.resolve(__dirname, 'tools/rename-bpl-classes-loader.js')],
      },
      // Neutral upgrade texts instead of bpl-tools' "unlock" wording. See tools/reword-bpl-tools-loader.js.
      {
        test: /bpl-tools[\\/](ProControls[\\/]AdvertiseCard|Admin[\\/]Welcome[\\/]ProAds|Admin[\\/]FeatureCompare)[\\/]index\.js$/,
        exclude: /node_modules/,
        enforce: 'pre',
        use: [path.resolve(__dirname, 'tools/reword-bpl-tools-loader.js')],
      },
      // The bundled Manrope files are imported by src/utils/localFonts.js, which builds their URLs from
      // the build folder URL printed by PHP. An empty publicPath makes each import the plain
      // "fonts/<file>" path, so view.js needs no webpack publicPath runtime.
      {
        test: MANROPE,
        type: 'asset/resource',
        generator: { filename: 'fonts/[name].[hash:8][ext]', publicPath: '' },
      },
    ],
  },
  plugins: [
    ...plugins,
    new ESLintPlugin(),
    // Chart Block never renders bpl-tools' CustomCodeEditor or IconLibrary; replacing them keeps the
    // Ace editor (with remote CDN snippet strings) and the icon sets out of the bundles.
    new webpack.NormalModuleReplacementPlugin(
      /bpl-tools[\\/]Components[\\/]CustomCodeEditor[\\/]CustomCodeEditor(\.js)?$/,
      path.resolve(__dirname, 'tools/empty-component.js')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /bpl-tools[\\/]Components[\\/]IconLibrary[\\/]IconLibrary(\.js)?$/,
      path.resolve(__dirname, 'tools/empty-component.js')
    ),
    // Other plugins' admin notices stay visible on the dashboard page (bpl-tools hides them).
    new StripNoticeHidingRulePlugin(),
    // ABSPATH guard in every generated *.asset.php.
    new AssetPhpGuardPlugin(),
    // bpl-tools' global editor rules scoped to this block. See tools/scope-editor-css-plugin.js.
    new ScopeEditorCssPlugin(),
    // RTL copies of the admin styles are never loaded. See tools/drop-unused-rtl-css-plugin.js.
    new DropUnusedRtlCssPlugin(),
  ],
  optimization: {},
};
