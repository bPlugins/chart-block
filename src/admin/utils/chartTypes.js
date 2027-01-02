import { __ } from '@wordpress/i18n';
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
		title: __('Combo Chart', 'chart-block'),
		note: __('Line, bar, pie, radar, doughnut or polar area (Chart.js)', 'chart-block'),
		icon: comboChartIcon,
		demo: allDemos
	},
	{
		value: 'themeOne',
		title: __('Bar Chart', 'chart-block'),
		note: __('Vertical, grouped & stacked', 'chart-block'),
		icon: barChartIcon,
		demo: 'https://bblockswp.com/demo/bar-chart/'
	},
	{
		value: 'themeTwo',
		title: __('Pie Chart', 'chart-block'),
		note: __('Labels, start angle, separated segments', 'chart-block'),
		icon: pieChartIcon,
		demo: 'https://bblockswp.com/demo/pie-chart/'
	},
	{
		value: 'themeThree',
		title: __('Line Chart', 'chart-block'),
		note: __('Single & multi-series', 'chart-block'),
		icon: lineChartIcon,
		demo: 'https://bblockswp.com/demo/multiple-line-chart/'
	},
	{
		value: 'themeFour',
		title: __('Scatter Chart', 'chart-block'),
		note: __('Plot X/Y data points', 'chart-block'),
		icon: scatterChartIcon,
		demo: 'https://bblockswp.com/demo/scatter-chart/'
	},
	{
		value: 'themeFive',
		title: __('Radar Chart', 'chart-block'),
		note: __('Compare multiple metrics', 'chart-block'),
		icon: radarChartIcon,
		demo: 'https://bblockswp.com/demo/radar-chart/'
	},
	{
		value: 'themeSix',
		title: __('Gauge Chart', 'chart-block'),
		note: __('Full, half & quarter circle', 'chart-block'),
		icon: gaugeChartIcon,
		demo: 'https://bblockswp.com/demo/full-gauge-chart/'
	},
	{
		value: 'themeSeven',
		title: __('Funnel Chart', 'chart-block'),
		note: __('Vertical & horizontal', 'chart-block'),
		icon: funnelChartIcon,
		demo: 'https://bblockswp.com/demo/vertical-funnel-chart/'
	},
	{
		value: 'themeEight',
		title: __('Heatmap Chart', 'chart-block'),
		note: __('Density across a matrix', 'chart-block'),
		icon: heatmapChartIcon,
		demo: 'https://bblockswp.com/demo/heatmap-chart/'
	},
	{
		value: 'themeNine',
		title: __('Candlestick Chart', 'chart-block'),
		note: __('OHLC, HLC & Heikin-Ashi', 'chart-block'),
		icon: candlestickChartIcon,
		demo: 'https://bblockswp.com/demo/candlestick-chart/'
	}
];
