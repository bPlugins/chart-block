import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
  { name: 'general', title: __('General', 'chart-block') },
  { name: 'style', title: __('Style', 'chart-block') },
];

export const types = [
	{ label: __('Line', 'chart-block'), value: 'line' },
	{ label: __('Bar', 'chart-block'), value: 'bar' },
	{ label: __('Pie', 'chart-block'), value: 'pie' },
	{ label: __('Radar', 'chart-block'), value: 'radar' },
	{ label: __('Doughnut', 'chart-block'), value: 'doughnut' },
	{ label: __('Polar Area', 'chart-block'), value: 'polarArea' },
];

export const pointStyles = [
	{ label: __('Circle', 'chart-block'), value: 'circle' },
	{ label: __('Cross', 'chart-block'), value: 'cross' },
	{ label: __('Cross Rot', 'chart-block'), value: 'crossRot' },
	{ label: __('Dash', 'chart-block'), value: 'dash' },
	{ label: __('Line', 'chart-block'), value: 'line' },
	{ label: __('Rect', 'chart-block'), value: 'rect' },
	{ label: __('Rect Rounded', 'chart-block'), value: 'rectRounded' },
	{ label: __('Rect Rot', 'chart-block'), value: 'rectRot' },
	{ label: __('Star', 'chart-block'), value: 'star' },
	{ label: __('Triangle', 'chart-block'), value: 'triangle' },
];



//my code 
export const themeOptions = [
  { label: __('Combo Chart', 'chart-block'), value: 'themeTen' },
  { label: __('Bar Chart', 'chart-block'), value: 'themeOne' },
  { label: __('Pie Chart', 'chart-block'), value: 'themeTwo' },
  { label: __('Line Chart', 'chart-block'), value: 'themeThree' },
  { label: __('Scatter Chart', 'chart-block'), value: 'themeFour' },
  { label: __('Radar Chart', 'chart-block'), value: 'themeFive' },
  { label: __('Gauge Chart', 'chart-block'), value: 'themeSix' },
  { label: __('Funnel Chart', 'chart-block'), value: 'themeSeven' },
  { label: __('Heatmap Chart', 'chart-block'), value: 'themeEight' },
  { label: __('Candlestick Chart', 'chart-block'), value: 'themeNine' },
];

// ThemePreview
export const themePreview = [
  {
    label: __('Combo Chart', 'chart-block'),
    value: 'themeTen',
    height: 'auto',
    width: '160px',
  },
  {
    label: __('Bar Chart', 'chart-block'),
    value: 'themeOne',
    height: 'auto',
    width: '160px',
  },
  {
    label: __('Pie Chart', 'chart-block'),
    value: 'themeTwo',
    height: 'auto',
    width: '160px',
  },
  {
    label: __('Line Chart', 'chart-block'),
    value: 'themeThree',
    height: 'auto',
    width: '160px',
  },
  {
    label: __('Scatter Chart', 'chart-block'),
    value: 'themeFour',
    height: 'auto',
    width: '160px',
  },
  {
    label: __('Radar Chart', 'chart-block'),
    value: 'themeFive',
    height: 'auto',
    width: '160px',
  },
  {
    label: __('Gauge Chart', 'chart-block'),
    value: 'themeSix',
    height: 'auto',
    width: '160px',
  },
  {
    label: __('Funnel Chart', 'chart-block'),
    value: 'themeSeven',
    height: 'auto',
    width: '160px',
  },
  {
    label: __('Heatmap Chart', 'chart-block'),
    value: 'themeEight',
    height: 'auto',
    width: '160px',
  },
  {
    label: __('Candlestick Chart', 'chart-block'),
    value: 'themeNine',
    height: 'auto',
    width: '160px',
  },
];

// BarChat Option
export const barChartType = [
	{ label: __('Column ', 'chart-block'), value: 'column' },
	{ label: __('Grouped ', 'chart-block'), value: 'grouped' },
	{ label: __('Stacked ', 'chart-block'), value: 'stacked' },
];
// BarChat Option
export const barChartOptions = [
	{ label: __('Vertical', 'chart-block'), value: 'vertical' },
	{ label: __('Horizontal', 'chart-block'), value: 'horizontal' },
];
// BarChat "Value Format"
export const barChartValueFormat = [
	{ label: __('Number', 'chart-block'), value: 'number' },
	{ label: __('Percent (%)', 'chart-block'), value: 'percent' },
];

export const pieChartValueFormat = [
	{ label: __('Inside', 'chart-block'), value: 'inside' },
	{ label: __('Outside', 'chart-block'), value: 'outside' },
];

export const pieValueDisplayOptions = [
	{ label: __('Number', 'chart-block'), value: 'number' },
	{ label: __('Percentage', 'chart-block'), value: 'percentage' }
];

// LineChat Option
export const lineChartType = [
	{ label: __('Simple', 'chart-block'), value: 'simple' },
	{ label: __('Multi', 'chart-block'), value: 'multi' },
];
export const lineChartStyle = [
	{ label: __('Solid', 'chart-block'), value: 'solid' },
	{ label: __('Dashed', 'chart-block'), value: 'dashed' },
	{ label: __('Dotted', 'chart-block'), value: 'dotted' },
];
export const curveType = [
	{ label: __('Linear', 'chart-block'), value: 'linear' },
	{ label: __('Smooth', 'chart-block'), value: 'smooth' },
	{ label: __('Step', 'chart-block'), value: 'step' },
];
export const pointStyle = [
	{ label: __('Circle', 'chart-block'), value: 'circle' },
	{ label: __('Square', 'chart-block'), value: 'square' },
	{ label: __('Triangle', 'chart-block'), value: 'triangle' },
	{ label: __('Plus', 'chart-block'), value: 'plus' },
	{ label: __('Star', 'chart-block'), value: 'star' },
	{ label: __('None', 'chart-block'), value: 'none' },
];
export const fillAreaType = [
	{ label: __('None', 'chart-block'), value: 'none' },
	{ label: __('Start - Fill To Bottom', 'chart-block'), value: 'start' },
	{ label: __('End - Fill To Top', 'chart-block'), value: 'end' },
	{ label: __('Between - Fill Between', 'chart-block'), value: 'between' },
];
export const singleFillAreaType = [
	{ label: __('None', 'chart-block'), value: 'none' },
	{ label: __('Start - Fill To Bottom', 'chart-block'), value: 'start' },
	{ label: __('End - Fill To Top', 'chart-block'), value: 'end' },
];

export const scatterPointStyle = [
	{ label: __('Circle', 'chart-block'), value: 'circle' },
	{ label: __('Square', 'chart-block'), value: 'square' },
	{ label: __('Triangle', 'chart-block'), value: 'triangle' },
	{ label: __('Plus', 'chart-block'), value: 'plus' },
	{ label: __('Star', 'chart-block'), value: 'star' },
	{ label: __('Diamond', 'chart-block'), value: 'diamond' },
];

export const radarPointStyle = [
	{ label: __('Circle', 'chart-block'), value: 'circle' },
	{ label: __('Square', 'chart-block'), value: 'square' },
	{ label: __('Triangle', 'chart-block'), value: 'triangle' },
	{ label: __('Star', 'chart-block'), value: 'star' },
];

// GaugeChart Option
export const gaugeChartType = [
	{ label: __('Full', 'chart-block'), value: 'full' },
	{ label: __('Half', 'chart-block'), value: 'half' },
	{ label: __('Quarter', 'chart-block'), value: 'quarter' },
	{ label: __('Semi Circular', 'chart-block'), value: 'semicircular' },
];
// GaugeChart Option
export const needleStyle = [
	{ label: __('Line', 'chart-block'), value: 'line' },
	{ label: __('Arrow', 'chart-block'), value: 'arrow' },
	{ label: __('Triangle', 'chart-block'), value: 'triangle' },
];
// GaugeChart Option
export const showValue = [
	{ label: __('Inside Gauge', 'chart-block'), value: 'inside' },
	{ label: __('Below Gauge', 'chart-block'), value: 'below' },
];

//GaugeChart Label Format
export const gaugeChartValueFormat = [
	{ label: __('Number', 'chart-block'), value: 'number' },
	{ label: __('Percentage', 'chart-block'), value: 'percentage' },
	{ label: __('Currency', 'chart-block'), value: 'currency' },
];

// HeatmapChart Option
export const cellShape = [
	{ label: __('Square', 'chart-block'), value: 'square' },
	{ label: __('Circle', 'chart-block'), value: 'circle' },
	{ label: __('Rounded', 'chart-block'), value: 'rounded' },
];
export const colorScale = [
	{ label: __('Sequential', 'chart-block'), value: 'sequential' },
	{ label: __('Diverging', 'chart-block'), value: 'diverging' },
	{ label: __('Custom', 'chart-block'), value: 'custom' },
];
export const heatmapValueFormat = [
	{ label: __('Number', 'chart-block'), value: 'number' },
	{ label: __('Percent (%)', 'chart-block'), value: 'percent' },
];