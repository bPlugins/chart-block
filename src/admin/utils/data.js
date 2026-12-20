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
    description:
      'Chart Block is a powerful and flexible chart plugin for WordPress that transforms your data into beautiful, interactive visualizations. Chart Block offers over 9 chart types, responsive design, and deep customization—all within the native Gutenberg block editor.',
    tagline: 'Turn any dataset into a beautiful, interactive chart — right inside the block editor, no code required.',
    chartTypes,
    layoutsLabel: 'Chart Types',
    layouts: ['Combo', 'Bar', 'Pie', 'Line', 'Scatter', 'Radar', 'Gauge', 'Funnel', 'Heatmap', 'Candlestick'],
    gettingStartedTabs: [
      {
        key: 'shortcode',
        label: 'ShortCode',
        icon: gsIcons.shortcode,
        steps: [
          {
            num: 1,
            title: 'Create a Chart',
            body: 'Go to <code>Chart &rarr; Add New</code>, build your chart with the Chart block, and publish.',
            link: { url: 'post-new.php?post_type=chart_block', label: 'Add New Chart' },
          },
          {
            num: 2,
            title: 'Copy the Shortcode',
            body: 'From the Chart list, copy the <code>[chart_block id="…"]</code> shortcode for your chart.',
            link: { url: 'edit.php?post_type=chart_block', label: 'View All Charts' },
          },
          { num: 3, title: 'Paste It Anywhere', body: 'Drop the shortcode into any post, page, widget area, or theme template to render your chart.' },
        ],
      },
      {
        key: 'gutenberg',
        label: 'Gutenberg',
        icon: gsIcons.gutenberg,
        steps: [
          { num: 1, title: 'Open the Block Editor', body: 'Edit any post or page where you want your chart to appear.', link: { url: 'post-new.php?post_type=page', label: 'Open Editor' } },
          { num: 2, title: 'Insert the Block', body: 'Click <strong>+</strong> (Add block), search for <code>Chart</code>, and insert it.' },
          { num: 3, title: 'Add Your Data', body: 'Pick a chart type, then edit labels, datasets and colors from the sidebar — every change previews live.' },
        ],
      },
      {
        key: 'elementor',
        label: 'Elementor',
        icon: gsIcons.elementor,
        steps: [
          {
            num: 1,
            title: 'Create a Chart first',
            body: 'Build the chart as a ShortCode entry — it carries the data and design across editors.',
            link: { url: 'post-new.php?post_type=chart_block', label: 'Add New Chart' },
          },
          { num: 2, title: 'Open the Elementor Editor', body: 'Edit any page in Elementor where you want the chart.' },
          { num: 3, title: 'Use the ShortCode Widget', body: 'Drop Elementor\'s ShortCode widget into a section and paste <code>[chart_block id="X"]</code> — your chart renders instantly.' },
        ],
      },
      {
        key: 'theme',
        label: 'Theme / PHP',
        icon: gsIcons.theme,
        steps: [
          { num: 1, title: 'Build the Chart', body: 'Create the ShortCode entry as usual, then copy its ID.', link: { url: 'edit.php?post_type=chart_block', label: 'Manage Charts' } },
          { num: 2, title: 'Drop into a Template File', body: 'In any theme template, call <code>echo do_shortcode(\'[chart_block id="123"]\');</code> where you want the chart.' },
          { num: 3, title: 'Style if Needed', body: 'Wrap the call in your own container to control width, spacing, or background per template.' },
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
      'Advanced Controls: Donut & Semi-circle mode on the Pie chart.',
      'Professional Styling: Show/hide switches for the Legend, Grid and value labels, and a value format, on the new chart types.',
      'Enhanced Visuals: Point Style, Point Size and Fill Area on the new single-line and multi-line charts; Line Color and Curve Type on the single-line chart.',
      'Download Button: Show or hide it on the Bar, Pie, multi-line, Scatter, Radar, Gauge, Funnel, Heatmap and Candlestick charts.',
      'Animation Controls: Turn the gauge needle and value animation on or off.',
      'Customization: Currency Symbols, Heatmap color scales and Advanced Data Editor.',
      'Live Data Connecting (Google Sheets & WooCommerce Orders)'
    ],

    //Dashboard aer Stat now button ta
    startButton: {
      label: 'Create Chart',
      // Built from the admin URL WordPress gives (works in sub-folder installs and on multisite).
      url: `${adminUrl}post-new.php?post_type=chart_block`,
    },
    primaryCtaLabel: 'Create Chart',
  };
};

export const demoInfo = {
  allInOneLabel: 'See All Demos',
  allInOneLink: 'https://bblockswp.com/demo/chart-block-all-demo/',
  demos: [
    {
      icon: '',
      title: 'Bar Charts',
      children: [
        {
          title: 'Vertical Bar Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/b-chart/',
        },
        {
          title: 'Horizontal Bar Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/horizontal-bar-chart/',
        },
        {
          title: 'Grouped Bar Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/grouped-bar-chart/',
        },
        {
          title: 'Stacked Bar Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/stacked-bar-chart/',
        },
      ],
    },
    {
      icon: '',
      title: 'Pie Chart',
      type: 'iframe',
      url: 'https://bblockswp.com/demo/pie-chart/',
    },
    {
      icon: '',
      title: 'Line Charts',
      children: [
        {
          title: 'Multiple Line Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/multiple-line-chart/',
        },
        {
          title: 'Single Line Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/single-line-chart/',
        },
      ],
    },
    {
      icon: '',
      title: 'Scatter Chart',
      type: 'iframe',
      url: 'https://bblockswp.com/demo/scatter-chart/',
    },
    {
      icon: '',
      title: 'Radar Chart',
      type: 'iframe',
      url: 'https://bblockswp.com/demo/radar-chart/',
    },
    {
      icon: '',
      title: 'Gauge Chart',
      children: [
        {
          title: 'Full Gauge Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/full-gauge-chart/',
        },
        {
          title: 'Half Circle Gauge Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/half-circle-gauge-chart/',
        },
        {
          title: 'Quarter Circle Gauge Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/quarter-circle-gauge-chart/',
        },
        {
          title: 'Semi Circle Gauge Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/semi-circle-gauge-chart/',
        },
      ],
    },
    {
      icon: '',
      title: 'Funnel Chart',
      children: [
        {
          title: 'Vertical Funnel Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/vertical-funnel-chart/',
        },
        {
          title: 'Horizontal Funnel Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/horizontal-funnel-chart/',
        },
      ],
    },
    {
      icon: '',
      title: 'Heatmap Chart',
      type: 'iframe',
      url: 'https://bblockswp.com/demo/heatmap-chart/',
    },
    {
      icon: '',
      title: 'Candlestick Chart',
      children: [
        {
          title: 'Candlestick Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/candlestick-chart/',
        },
        {
          title: 'Hollow Candlestick Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/hollow-candlestick-chart/',
        },
        {
          title: 'OHLC Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/ohlc-chart/',
        },
        {
          title: 'Heikin-Ashi Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/heikin-ashi-chart/',
        },
        {
          title: 'HLC Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/hlc-chart/',
        },
        {
          title: 'Line Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/line-chart/',
        },
        {
          title: 'Area Chart',
          type: 'iframe',
          url: 'https://bblockswp.com/demo/area-chart/',
        },
      ],
    },
    {
      icon: '',
      title: 'Line-chart',
      type: 'iframe',
      url: 'https://bblockswp.com/demo/line-chart-2/',
    },
    {
      icon: '',
      title: 'Bar Chart',
      type: 'iframe',
      url: 'https://bblockswp.com/demo/bar-chart/',
    },
    {
      icon: '',
      title: 'Pie Chart',
      type: 'iframe',
      url: 'https://bblockswp.com/demo/pie-chart-2/',
    },
    {
      icon: '',
      title: 'Rader Chart',
      type: 'iframe',
      url: 'https://bblockswp.com/demo/radar-chart-2/',
    },
    {
      title: ' Doughnut Chart',
      type: 'iframe',
      url: 'https://bblockswp.com/demo/doughnut-chart/',
    },
    {
      icon: '',
      title: 'Polar Area Chart',
      type: 'iframe',
      url: 'https://bblockswp.com/demo/polar-area-chart/',
    },
  ],
};

export const pricingInfo = {
  pluginId: 17726,
  planId: 29466,
  licenses: [1, 3, null],
  button: {
    label: 'Buy Now ➜',
  },
  featured: {
    selected: 3, // choose from licenses item
  },
};
