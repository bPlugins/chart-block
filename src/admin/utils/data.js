const slug = 'chart-block';

export const dashboardInfo = (info) => {
  const { version, isPremium, hasPro, pluginUrl = '', licenseActiveNonce, deleteDataOnUninstall = false, uninstallNonce = '' } = info;
  const proSuffix = isPremium ? ' Pro' : '';
  return {
    slug,
    version,
    isPremium,
    hasPro,
    displayOurPlugins: true,
    licenseActiveNonce,
    deleteDataOnUninstall,
    uninstallNonce,
    name: `Chart Block ${proSuffix}`,
    displayName: `Chart Block - Interactive Data Visualization ${proSuffix}`,
    description:
      'Chart Block is a powerful and flexible chart plugin for WordPress that transforms your data into beautiful, interactive visualizations. Chart Block offers over 9 chart types, responsive design, and deep customization—all within the native Gutenberg block editor.',
    media: {
      logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
      banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
      thumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}.png`,
      proThumbnail: `${pluginUrl}assets/chart-block.jpg`,
      // video: 'https://www.youtube.com/watch?v=milYZrqLJsE',
      isYoutube: false,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      landing: `https://bplugins.com/products/${slug}/`, //Learn More button aer jonno
      // docs: `https://bplugins.com/docs/${slug}/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`, //Buy Now button aer jonno  Learn More aer pase
    },
    freemius: {
      product_id: '17726',
      plan_id: '29466',
      public_key: 'pk_e8ee503e1b981e8777e10621d3f8a',
    },

    //Dashboard aer Stat now button ta
    startButton: {
      label: 'Start Now',
      url: `wp-admin/post-new.php?post_type=chart_block`,
    },
  };
};

const gutenbergTabIcon = (
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round' style={{ width: 18, height: 18 }}>
    <rect x='3' y='3' width='7' height='7' rx='1' />
    <rect x='14' y='3' width='7' height='7' rx='1' />
    <rect x='3' y='14' width='7' height='7' rx='1' />
    <rect x='14' y='14' width='7' height='7' rx='1' />
  </svg>
);

const shortcodeTabIcon = (
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round' style={{ width: 18, height: 18 }}>
    <polyline points='16 18 22 12 16 6' />
    <polyline points='8 6 2 12 8 18' />
  </svg>
);

export const welcomeInfo = () => ({
  gettingStarted: {
    tabs: [
      {
        key: 'gutenberg',
        label: 'Gutenberg',
        icon: gutenbergTabIcon,
        steps: [
          {
            num: 1,
            title: 'Insert the Block',
            body: 'Click <strong>+</strong> in the editor and search for <strong>Chart Block</strong>.',
            link: { url: 'post-new.php?post_type=page', label: 'Open Editor' },
          },
          {
            num: 2,
            title: 'Configure Data',
            body: 'Use the block settings panel and data editor to input your chart values.',
          },
          {
            num: 3,
            title: 'Publish',
            body: 'Hit publish to render the interactive chart on your website.',
          },
        ],
      },
      {
        key: 'shortcode',
        label: 'ShortCode',
        icon: shortcodeTabIcon,
        steps: [
          {
            num: 1,
            title: 'Create Chart',
            body: 'Go to <strong>Chart Block › Add New</strong> to design your chart.',
            link: { url: 'post-new.php?post_type=chart_block', label: 'Create Chart' },
          },
          {
            num: 2,
            title: 'Configure options',
            body: 'Configure chart colors, values, and styling from the editor settings.',
          },
          {
            num: 3,
            title: 'Copy & Paste',
            body: 'Publish and copy the generated shortcode (e.g. <code>[chart-block id="123"]</code>) and paste it anywhere.',
          },
        ],
      },
    ],
  },

  changelogs: [
    {
      type: 'update',
      version: '1.1.8 - 17 June, 2026',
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
    'Advanced Controls: Segments Separate, Donut & Semi-circle mode.',
    'Professional Styling: Toggle Legend, Grid & Axis for all charts.',
    'Enhanced Visuals: Customize Point Styles, Fill Area and Curve Types.',
    'Download Button: Toggle show/hide for charts in the frontend UI.',
    'Animation Controls: Full control over chart animations and speed.',
    'Advanced Typography: Custom Google Fonts and multi-device sizing.',
    'Customization: Currency Symbols and Advanced Data Editor.',
  ],
});

export const settingsInfo = {
  ajaxAction: 'chart_block_save_uninstall_option',
  cleanupItems: [
    'All shortcode posts (chart_block post type)',
    'Post view tracking data',
  ],
};

export const demoInfo = {
  allInOneLabel: 'See All Demos',
  allInOneLink: 'https://bblockswp.com/demo/chart/',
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
  logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`, // Optional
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
