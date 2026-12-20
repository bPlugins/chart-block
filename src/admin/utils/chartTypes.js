import { barChartIcon, candlestickChartIcon, comboChartIcon, funnelChartIcon, gaugeChartIcon, heatmapChartIcon, lineChartIcon, pieChartIcon, radarChartIcon, scatterChartIcon } from './icons';

const allDemos = 'https://bblockswp.com/demo/chart-block-all-demo/';

/**
 * Chart types shipped by the Chart block, shown on the dashboard "Chart Types"
 * card. `value` matches the `themeStyle` attribute value used by the block, so
 * the card stays in sync with `themeOptions` in src/utils/options.js.
 */
export default [
	{
		value: 'themeTen',
		title: 'Combo Chart',
		note: 'Line, bar, pie, radar, doughnut or polar area (Chart.js)',
		icon: comboChartIcon,
		demo: allDemos
	},
	{
		value: 'themeOne',
		title: 'Bar Chart',
		note: 'Vertical, grouped & stacked',
		icon: barChartIcon,
		demo: 'https://bblockswp.com/demo/bar-chart/'
	},
	{
		value: 'themeTwo',
		title: 'Pie Chart',
		note: 'Labels, start angle, separated segments',
		icon: pieChartIcon,
		demo: 'https://bblockswp.com/demo/pie-chart/'
	},
	{
		value: 'themeThree',
		title: 'Line Chart',
		note: 'Single & multi-series',
		icon: lineChartIcon,
		demo: 'https://bblockswp.com/demo/multiple-line-chart/'
	},
	{
		value: 'themeFour',
		title: 'Scatter Chart',
		note: 'Plot X/Y data points',
		icon: scatterChartIcon,
		demo: 'https://bblockswp.com/demo/scatter-chart/'
	},
	{
		value: 'themeFive',
		title: 'Radar Chart',
		note: 'Compare multiple metrics',
		icon: radarChartIcon,
		demo: 'https://bblockswp.com/demo/radar-chart/'
	},
	{
		value: 'themeSix',
		title: 'Gauge Chart',
		note: 'Full, half & quarter circle',
		icon: gaugeChartIcon,
		demo: 'https://bblockswp.com/demo/full-gauge-chart/'
	},
	{
		value: 'themeSeven',
		title: 'Funnel Chart',
		note: 'Vertical & horizontal',
		icon: funnelChartIcon,
		demo: 'https://bblockswp.com/demo/vertical-funnel-chart/'
	},
	{
		value: 'themeEight',
		title: 'Heatmap Chart',
		note: 'Density across a matrix',
		icon: heatmapChartIcon,
		demo: 'https://bblockswp.com/demo/heatmap-chart/'
	},
	{
		value: 'themeNine',
		title: 'Candlestick Chart',
		note: 'OHLC, HLC & Heikin-Ashi',
		icon: candlestickChartIcon,
		demo: 'https://bblockswp.com/demo/candlestick-chart/'
	}
];
