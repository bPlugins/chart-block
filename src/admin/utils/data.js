import { __ } from '@wordpress/i18n';
import chartTypes from './chartTypes';
import { gsIcons } from '../Components/GettingStartedTabs';
import { ReactComponent as BannerArt } from '../assets/banner.svg';
import proThumbnail from '../assets/pro-features.svg';
// Plugin icon bundled with the plugin (no request to ps.w.org).
import pluginIcon from '../assets/icon-128x128.png';

const slug = 'chart-block';

export const dashboardInfo = (info) => {
  const { version, adminUrl = '', deleteDataOnUninstall = false, uninstallNonce = '', googleFonts = false, googleFontsNonce = '' } = info;

  return {
    slug,
    version,
    deleteDataOnUninstall,
    uninstallNonce,
    googleFonts,
    googleFontsNonce,
    // Product and plan ids for the Feature Comparison buy links (Freemius hosted checkout, opened in a new tab on click).
    freemius: {
      product_id: '17726',
      plan_id: '29466',
    },
    name: `Chart Block `,
    displayName: `Chart Block - Interactive Data Visualization `,
    description: __(
      'Chart Block is a powerful and flexible chart plugin for WordPress that transforms your data into beautiful, interactive visualizations. Chart Block offers over 9 chart types, responsive design, and deep customization—all within the native Gutenberg block editor.',
      'chart-block'
    ),
    tagline: __('Turn any dataset into a beautiful, interactive chart — right inside the block editor, no code required.', 'chart-block'),
    chartTypes,
    layoutsLabel: __('Chart Types', 'chart-block'),
    layouts: [__('Combo', 'chart-block'), __('Bar', 'chart-block'), __('Pie', 'chart-block'), __('Line', 'chart-block'), __('Scatter', 'chart-block'), __('Radar', 'chart-block'), __('Gauge', 'chart-block'), __('Funnel', 'chart-block'), __('Heatmap', 'chart-block'), __('Candlestick', 'chart-block')],
    gettingStartedTabs: [
      {
        key: 'shortcode',
        label: __('ShortCode', 'chart-block'),
        icon: gsIcons.shortcode,
        steps: [
          {
            num: 1,
            title: __('Create a Chart', 'chart-block'),
            body: __('Go to <code>Chart → Add New</code>, build your chart with the Chart block, and publish.', 'chart-block'),
            link: { url: 'post-new.php?post_type=chart_block', label: __('Add New Chart', 'chart-block') },
          },
          {
            num: 2,
            title: __('Copy the Shortcode', 'chart-block'),
            body: __('From the Chart list, copy the <code>[chart_block id="…"]</code> shortcode for your chart.', 'chart-block'),
            link: { url: 'edit.php?post_type=chart_block', label: __('View All Charts', 'chart-block') },
          },
          { num: 3, title: __('Paste It Anywhere', 'chart-block'), body: __('Drop the shortcode into any post, page, widget area, or theme template to render your chart.', 'chart-block') },
        ],
      },
      {
        key: 'gutenberg',
        label: __('Gutenberg', 'chart-block'),
        icon: gsIcons.gutenberg,
        steps: [
          { num: 1, title: __('Open the Block Editor', 'chart-block'), body: __('Edit any post or page where you want your chart to appear.', 'chart-block'), link: { url: 'post-new.php?post_type=page', label: __('Open Editor', 'chart-block') } },
          { num: 2, title: __('Insert the Block', 'chart-block'), body: __('Click <strong>+</strong> (Add block), search for <code>Chart</code>, and insert it.', 'chart-block') },
          { num: 3, title: __('Add Your Data', 'chart-block'), body: __('Pick a chart type, then edit labels, datasets and colors from the sidebar — every change previews live.', 'chart-block') },
        ],
      },
      {
        key: 'elementor',
        label: __('Elementor', 'chart-block'),
        icon: gsIcons.elementor,
        steps: [
          {
            num: 1,
            title: __('Create a Chart first', 'chart-block'),
            body: __('Build the chart as a ShortCode entry — it carries the data and design across editors.', 'chart-block'),
            link: { url: 'post-new.php?post_type=chart_block', label: __('Add New Chart', 'chart-block') },
          },
          { num: 2, title: __('Open the Elementor Editor', 'chart-block'), body: __('Edit any page in Elementor where you want the chart.', 'chart-block') },
          { num: 3, title: __('Use the ShortCode Widget', 'chart-block'), body: __('Drop Elementor\'s ShortCode widget into a section and paste <code>[chart_block id="X"]</code> — your chart renders instantly.', 'chart-block') },
        ],
      },
      {
        key: 'theme',
        label: __('Theme / PHP', 'chart-block'),
        icon: gsIcons.theme,
        steps: [
          { num: 1, title: __('Build the Chart', 'chart-block'), body: __('Create the ShortCode entry as usual, then copy its ID.', 'chart-block'), link: { url: 'edit.php?post_type=chart_block', label: __('Manage Charts', 'chart-block') } },
          { num: 2, title: __('Drop into a Template File', 'chart-block'), body: __('In any theme template, call <code>echo do_shortcode(\'[chart_block id="123"]\');</code> where you want the chart.', 'chart-block') },
          { num: 3, title: __('Style if Needed', 'chart-block'), body: __('Wrap the call in your own container to control width, spacing, or background per template.', 'chart-block') },
        ],
      },
    ],
    media: {
      logo: pluginIcon,
      // Fully-editable inline vector banner (src/admin/assets/banner.svg), rendered
      // inline so it stays crisp and uncropped at any size.
      svg: BannerArt,
      // Bundled artwork (src/admin/assets/pro-features.svg) — the remote
      // `${slug}-pro.png` on bplugins.com doesn't exist, so the ProAds card was
      // rendering a broken image.
      proThumbnail,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      // landing: `https://bplugins.com/products/${slug}/`, //Learn More button aer jonno
      // docs: `https://bplugins.com/docs/${slug}/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`, //Buy Now button aer jonno  Learn More aer pase
    },
    changelogs: [
      {
        type: 'update',
        version: '1.2.3 - 19 December, 2026',
        list: [
          'Security: Values saved in a chart\'s settings are now escaped and sanitised before they are printed.',
          'Privacy: No requests to bPlugins servers; pricing data is bundled. Google Fonts stay on for sites that already use them in a chart; on new sites an administrator turns them on in Settings > Load Google Fonts.',
          'Update: The default chart font (Manrope) and the dashboard fonts are bundled with the plugin.',
          'Update: Chart.js updated from 3.5.1 to 4.6.3; charts made with earlier versions look the same.',
          'Removed: Freemius SDK, the promotional banner, the Black Friday deal page and the Our Plugins page.',
          'Fix: The Free and Pro feature lists now match what each version includes.',
      'Update: The unprefixed chartJS script handle is no longer registered (the block uses chart-block-chartjs); custom code can turn it back on with the chart_block_register_chartjs_alias filter.',
        ],
      },
          {
        type: 'new',
        version: '1.2.2 - 02 December, 2026',
        list: ["New: Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it."],
      },
          {
        type: 'update',
        version: '1.2.1 - 17 November, 2026',
        list: ["Update: Added Black Friday & Cyber Monday (BFCM) promotional banner."],
      },
          {
        type: 'new',
        version: '1.2.0 - 09 September, 2026',
        list: ['(Pro) Live Data Connecting (Google Sheets & WooCommerce Orders)'],
      },
      {
        type: 'fix',
        version: '1.1.9 - 20 August, 2026',
        list: ['Fix the JavaScript conflict.'],
      },
      {
        type: 'update',
        version: '1.1.8 - 12 August, 2026',
        list: ['Improved the admin dashboard UI.'],
      },
      {
        type: 'new',
        version: '1.1.7 - 18 May, 2026',
        list: ['Added nine new chart types: Bar, Pie, Line, Grouped Bar, Funnel, Stacked, Heatmap, Candle Stick, and Radar Chart.', 'Added ShortCode and Admin Dashboard.'],
      },
      {
        type: 'update',
        version: '1.0.1',
        list: ['Added Pie Chart Option, Improved Settings Panel, More organized Options, Added new Screenshots,Fix mirror issues'],
      },
      {
        type: 'new',
        version: '1.0.0',
        list: [' Initial Release'],
      },
    ],
    proFeatures: [
      __('Advanced Controls: Donut & Semi-circle mode on the Pie chart.', 'chart-block'),
      __('Professional Styling: Show/hide switches for the Legend, Grid and value labels, and a value format, on the new chart types.', 'chart-block'),
      __('Enhanced Visuals: Point Style, Point Size and Fill Area on the new single-line and multi-line charts; Line Color and Curve Type on the single-line chart.', 'chart-block'),
      __('Front-end Download Button: A download button for visitors, shown or hidden on the Bar, Pie, multi-line, Scatter, Radar, Gauge, Funnel, Heatmap and Candlestick charts.', 'chart-block'),
      __('Animation Controls: Turn the gauge needle and value animation on or off.', 'chart-block'),
      __('Customization: Currency Symbols, Heatmap color scales and custom Low/Medium/High heatmap colors.', 'chart-block'),
      __('Live Data Connecting (Google Sheets & WooCommerce Orders)', 'chart-block')
    ],

    //Dashboard aer Stat now button ta
    startButton: {
      label: __('Create Chart', 'chart-block'),
      // Built from the admin URL WordPress gives (works in sub-folder installs and on multisite).
      url: `${adminUrl}post-new.php?post_type=chart_block`,
    },
    primaryCtaLabel: __('Create Chart', 'chart-block'),
  };
};

export const demoInfo = {
  allInOneLabel: __('See All Demos', 'chart-block'),
  allInOneLink: 'https://bblockswp.com/demo/chart-block-all-demo/',
  demos: [
    {
      icon: '',
      title: __('Bar Charts', 'chart-block'),
      children: [
        {
          title: __('Vertical Bar Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/b-chart/',
        },
        {
          title: __('Horizontal Bar Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/horizontal-bar-chart/',
        },
        {
          title: __('Grouped Bar Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/grouped-bar-chart/',
        },
        {
          title: __('Stacked Bar Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/stacked-bar-chart/',
        },
      ],
    },
    {
      icon: '',
      title: __('Pie Chart', 'chart-block'),
      url: 'https://bblockswp.com/demo/pie-chart/',
    },
    {
      icon: '',
      title: __('Line Charts', 'chart-block'),
      children: [
        {
          title: __('Multiple Line Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/multiple-line-chart/',
        },
        {
          title: __('Single Line Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/single-line-chart/',
        },
      ],
    },
    {
      icon: '',
      title: __('Scatter Chart', 'chart-block'),
      url: 'https://bblockswp.com/demo/scatter-chart/',
    },
    {
      icon: '',
      title: __('Radar Chart', 'chart-block'),
      url: 'https://bblockswp.com/demo/radar-chart/',
    },
    {
      icon: '',
      title: __('Gauge Chart', 'chart-block'),
      children: [
        {
          title: __('Full Gauge Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/full-gauge-chart/',
        },
        {
          title: __('Half Circle Gauge Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/half-circle-gauge-chart/',
        },
        {
          title: __('Quarter Circle Gauge Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/quarter-circle-gauge-chart/',
        },
        {
          title: __('Semi Circle Gauge Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/semi-circle-gauge-chart/',
        },
      ],
    },
    {
      icon: '',
      title: __('Funnel Chart', 'chart-block'),
      children: [
        {
          title: __('Vertical Funnel Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/vertical-funnel-chart/',
        },
        {
          title: __('Horizontal Funnel Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/horizontal-funnel-chart/',
        },
      ],
    },
    {
      icon: '',
      title: __('Heatmap Chart', 'chart-block'),
      url: 'https://bblockswp.com/demo/heatmap-chart/',
    },
    {
      icon: '',
      title: __('Candlestick Chart', 'chart-block'),
      children: [
        {
          title: __('Candlestick Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/candlestick-chart/',
        },
        {
          title: __('Hollow Candlestick Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/hollow-candlestick-chart/',
        },
        {
          title: __('OHLC Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/ohlc-chart/',
        },
        {
          title: __('Heikin-Ashi Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/heikin-ashi-chart/',
        },
        {
          title: __('HLC Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/hlc-chart/',
        },
        {
          title: __('Line Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/line-chart/',
        },
        {
          title: __('Area Chart', 'chart-block'),
          url: 'https://bblockswp.com/demo/area-chart/',
        },
      ],
    },
    {
      icon: '',
      title: __('Line-chart', 'chart-block'),
      url: 'https://bblockswp.com/demo/line-chart-2/',
    },
    {
      icon: '',
      title: __('Bar Chart', 'chart-block'),
      url: 'https://bblockswp.com/demo/bar-chart/',
    },
    {
      icon: '',
      title: __('Pie Chart', 'chart-block'),
      url: 'https://bblockswp.com/demo/pie-chart-2/',
    },
    {
      icon: '',
      title: __('Rader Chart', 'chart-block'),
      url: 'https://bblockswp.com/demo/radar-chart-2/',
    },
    {
      title: __(' Doughnut Chart', 'chart-block'),
      url: 'https://bblockswp.com/demo/doughnut-chart/',
    },
    {
      icon: '',
      title: __('Polar Area Chart', 'chart-block'),
      url: 'https://bblockswp.com/demo/polar-area-chart/',
    },
  ],
};

export const pricingInfo = {
  pluginId: 17726,
  planId: 29466,
  licenses: [1, 3, null],
  button: {
    label: __('Buy Now ➜', 'chart-block'),
  },
  featured: {
    selected: 3, // choose from licenses item
  },
};
