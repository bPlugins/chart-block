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
  { label: 'Bar Chart', value: 'themeOne' },
  { label: 'Pie Chart', value: 'themeTwo' },
  { label: 'Line Chart', value: 'themeThree' },
  { label: 'Scatter Chart', value: 'themeFour' },
  { label: 'Radar Chart', value: 'themeFive' },
  { label: 'Gauge Chart', value: 'themeSix' },
  { label: 'Funnel Chart', value: 'themeSeven' },
  { label: 'Heatmap Chart', value: 'themeEight' },
  { label: 'Candlestick Chart', value: 'themeNine' },
  { label: 'Combo Chart', value: 'themeTen' },
];

// ThemePreview
export const themePreview = [
  {
    label: 'Bar Chart',
    value: 'themeOne',
    height: 'auto',
    width: '160px',
  },
  {
    label: 'Pie Chart',
    value: 'themeTwo',
    height: 'auto',
    width: '160px',
  },
  {
    label: 'Line Chart',
    value: 'themeThree',
    height: 'auto',
    width: '160px',
  },
  {
    label: 'Scatter Chart',
    value: 'themeFour',
    height: 'auto',
    width: '160px',
  },
  {
    label: 'Radar Chart',
    value: 'themeFive',
    height: 'auto',
    width: '160px',
  },
  {
    label: 'Gauge Chart',
    value: 'themeSix',
    height: 'auto',
    width: '160px',
  },
  {
    label: 'Funnel Chart',
    value: 'themeSeven',
    height: 'auto',
    width: '160px',
  },
  {
    label: 'Heatmap Chart',
    value: 'themeEight',
    height: 'auto',
    width: '160px',
  },
  {
    label: 'Candlestick Chart',
    value: 'themeNine',
    height: 'auto',
    width: '160px',
  },
  {
    label: 'Combo Chart',
    value: 'themeTen',
    height: 'auto',
    width: '160px',
  },
];

// BarChat Option
export const barChartType = [
	{ label: 'Column ', value: 'column' },
	{ label: 'Grouped ', value: 'grouped' },
	{ label: 'Stacked ', value: 'stacked' },
];
// BarChat Option
export const barChartOptions = [
	{ label: 'Vertical', value: 'vertical' },
	{ label: 'Horizontal', value: 'horizontal' },
];
// BarChat "Value Format"
export const barChartValueFormat = [
	{ label: 'Number', value: 'number' },
	{ label: 'Percent (%)', value: 'percent' },
];

export const pieChartValueFormat = [
	{ label: 'Inside', value: 'inside' },
	{ label: 'Outside', value: 'outside' },
];

export const pieValueDisplayOptions = [
	{ label: 'Number', value: 'number' },
	{ label: 'Percentage', value: 'percentage' }
];

// LineChat Option
export const lineChartType = [
	{ label: 'Simple', value: 'simple' },
	{ label: 'Multi', value: 'multi' },
];
export const lineChartStyle = [
	{ label: 'Solid', value: 'solid' },
	{ label: 'Dashed', value: 'dashed' },
	{ label: 'Dotted', value: 'dotted' },
];
export const curveType = [
	{ label: 'Linear', value: 'linear' },
	{ label: 'Smooth', value: 'smooth' },
	{ label: 'Step', value: 'step' },
];
export const pointStyle = [
	{ label: 'Circle', value: 'circle' },
	{ label: 'Square', value: 'square' },
	{ label: 'Triangle', value: 'triangle' },
	{ label: 'Plus', value: 'plus' },
	{ label: 'Star', value: 'star' },
	{ label: 'None', value: 'none' },
];
export const fillAreaType = [
	{ label: 'None', value: 'none' },
	{ label: 'Start - Fill To Bottom', value: 'start' },
	{ label: 'End - Fill To Top', value: 'end' },
	{ label: 'Between - Fill Between', value: 'between' },
];
export const singleFillAreaType = [
	{ label: 'None', value: 'none' },
	{ label: 'Start - Fill To Bottom', value: 'start' },
	{ label: 'End - Fill To Top', value: 'end' },
];

export const scatterPointStyle = [
	{ label: 'Circle', value: 'circle' },
	{ label: 'Square', value: 'square' },
	{ label: 'Triangle', value: 'triangle' },
	{ label: 'Plus', value: 'plus' },
	{ label: 'Star', value: 'star' },
	{ label: 'Diamond', value: 'diamond' },
];

export const radarPointStyle = [
	{ label: 'Circle', value: 'circle' },
	{ label: 'Square', value: 'square' },
	{ label: 'Triangle', value: 'triangle' },
	{ label: 'Star', value: 'star' },
];

// GaugeChart Option
export const gaugeChartType = [
	{ label: 'Full', value: 'full' },
	{ label: 'Half', value: 'half' },
	{ label: 'Quarter', value: 'quarter' },
	{ label: 'Semi Circular', value: 'semicircular' },
];
// GaugeChart Option
export const needleStyle = [
	{ label: 'Line', value: 'line' },
	{ label: 'Arrow', value: 'arrow' },
	{ label: 'Triangle', value: 'triangle' },
];
// GaugeChart Option
export const showValue = [
	{ label: 'Inside Gauge', value: 'inside' },
	{ label: 'Below Gauge', value: 'below' },
];

//GaugeChart Label Format
export const gaugeChartValueFormat = [
	{ label: 'Number', value: 'number' },
	{ label: 'Percentage', value: 'percentage' },
	{ label: 'Currency', value: 'currency' },
];

// HeatmapChart Option
export const cellShape = [
	{ label: 'Square', value: 'square' },
	{ label: 'Circle', value: 'circle' },
	{ label: 'Rounded', value: 'rounded' },
];
export const colorScale = [
	{ label: 'Sequential', value: 'sequential' },
	{ label: 'Diverging', value: 'diverging' },
	{ label: 'Custom', value: 'custom' },
];
export const heatmapValueFormat = [
	{ label: 'Number', value: 'number' },
	{ label: 'Percent (%)', value: 'percent' },
];