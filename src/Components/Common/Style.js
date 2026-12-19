import { mobileBreakpoint, tabBreakpoint } from '../../../../bpl-tools/utils/data';
import { getBackgroundCSS, getTypoCSS, isValidCSS } from '../../../../bpl-tools/utils/getCSS';
import { sanitizeCSSValue } from '../../../../bpl-tools/utils/common';
import { googleFontImport, localFontFaces } from '../../utils/localFonts';

// Every saved style or option value printed into the <style> below goes through css(), so a
// value can't close its rule or the <style> element ({ } < > ; \ and control characters are dropped).
// Valid colours, gradients and sizes contain none of these, so their output is unchanged.
const css = (value) => sanitizeCSSValue(value);

const Style = ({ attributes, id }) => {
  const { background, width, height, alignment, styles, options } = attributes;

  const mainSl = `#${id}`;
  const chartSl = `${mainSl} .bChart`;

  const blockSl = `${mainSl} .bp-bchart-block`;
  const bplVerticalWapper = `${blockSl} .bpl-vertical-wapper`;
  const barchatTitle = `${bplVerticalWapper} .bpbc-barchat-title`;
  const barChartSubtitleH3 = `${bplVerticalWapper} .bar-subtitle-h3`;
  const bplChartWidth = `${bplVerticalWapper} .bpl-chart-Width`;
  const barchartLabel = `${bplChartWidth} .barchartLabel`;
  const gridValue = `${bplChartWidth} .grid-value`;
  const columnLegend = `${bplVerticalWapper} .column-legend`;
  const columnLegendItem = `${columnLegend} .column-legend-item`;
  const columnLegendText = `${columnLegendItem} .column-legend-text`;
  const bpbcYAxisLabel = `${bplVerticalWapper} .bpbc-barchat-y-axis-label`;
  const bpbcXAxisLabel = `${bplVerticalWapper} .bpbc-barchat-x-axis-label`;

  //group
  const groupTwoWrapper = `${blockSl} .group-two-wrapper`;
  const chartContainer = `${groupTwoWrapper} .chart-container`;
  const groupSvgWrapper = `${chartContainer} .group-svg-wrapper`;
  const chartHeader = `${chartContainer} .chart-header`;
  const chartH2 = `${chartHeader} .chart-h2`;
  const chartSubtitleH3 = `${chartHeader} .chart-subtitle-h3`;
  const legend = `${chartHeader} .legend`;
  const legendItem = `${legend} .legend-item`;
  const legendSeriesName = `${legendItem} .legend-series-name`;
  const yLabel = `${groupSvgWrapper} .y-label`;
  const categoryLabel = `${groupSvgWrapper} .category-label`;
  const groupValue = `${groupSvgWrapper} .group-value`;
  const axisLine = `${groupSvgWrapper} .axis-line`;
  const gridLine = `${groupSvgWrapper} .grid-line`;

  const bchartStackedMainWapper = `${blockSl} .bchart-stacked-main-wapper`;
  const stackedChartTitle = `${bchartStackedMainWapper} .stacked-chart-title`;
  const stackedSubtitleH3 = `${bchartStackedMainWapper} .stacked-subtitle-h3`;
  const stackedChartLegend = `${bchartStackedMainWapper} .stacked-chart-legend`;
  const stackedChartLegendItem = `${stackedChartLegend} .stacked-chart-legend-item`;
  const stackedChartLegendLabel = `${stackedChartLegendItem} .stacked-chart-legend-label`;

  const stackSvgWapper = `${bchartStackedMainWapper} .stack-svg-wapper`;
  const stackAxios = `${stackSvgWapper} .stack-axios`;
  const stackLabel = `${stackSvgWapper} .stack-label`;
  const stackValue = `${stackSvgWapper} .stack-value`;
  const stackAxiosLine = `${stackSvgWapper} .stack-axios-line`;
  const stackGridLine = `${stackSvgWapper} .stack-grid-line`;

  //Pie Chat ClassName
  const bcPieChartswrapper = `${blockSl} .bc-PieChartswrapper`;

  const pieChartSection = `${bcPieChartswrapper} .pieChartSection`;
  const pieChartSvg = `${pieChartSection} .pieChartSvg`;
  const bcLegendLabel = `${pieChartSvg} .bc-legend-label`;
  const tspanValue = `${bcLegendLabel} .tspanValue`;
  const bclegendlabeltext = `${bcLegendLabel} .bc-legend-label-text`;
  const bcPieChartsLegend = `${bcPieChartswrapper} .bc-PieChartsLegend`;
  const bcPieChartsLegendHeader = `${bcPieChartsLegend} .bc-PieChartsLegendHeader`;
  const bcPieChartsLegendH2 = `${bcPieChartsLegendHeader} .bc-PieChartsLegendH2`;
  const bcPieChartsLegendSub = `${bcPieChartsLegendHeader} .bc-PieChartsLegendSub`;
  const bcPieChartsLegendScroll = `${bcPieChartsLegend} .bc-PieChartsLegendScroll`;
  const bcPieChartsLegendlist = `${bcPieChartsLegendScroll} .bc-PieChartsLegendlist`;
  const bcLegendSection = `${bcPieChartsLegendlist} .bc-legendSection`;
  const bcLegendSectionLabel = `${bcLegendSection} .bc-legendSectionLabel`;
  const bcLegendSectionValue = `${bcPieChartsLegendlist} .bc-legendSectionValue`;

  //line Chart Mult Css
  const bclineChartMinWapper = `${blockSl} .bclineChartMinWapper`;
  const lineChartHeader = `${bclineChartMinWapper} .line-chart-header`;
  const lineChartH2 = `${lineChartHeader} .line-chart-h2`;
  const lineChartSubtitleH3 = `${lineChartHeader} .line-chart-subtitle-h3`;
  const lineColumnLegend = `${bclineChartMinWapper} .line-column-legend`;
  const lineColumnLegendItem = `${lineColumnLegend} .column-legend-item`;
  const lineColumnLegendText = `${lineColumnLegendItem} .column-legend-text`;

  const lineChartSvgWapper = `${bclineChartMinWapper} .lineChartSvgWapper`;
  const lineChartSvg = `${lineChartSvgWapper} .lineChartSvg`;
  const lineChartAxios = `${lineChartSvg} .lineChartAxios`;
  const lineChartAxisText = `${lineChartSvg} .lineChartAxisText`;

  //line Chart Simple Css
  const bcSingleLineChartwapper = `${blockSl} .bcSingleLineChartwapper`;
  const singleLineChartHeader = `${bcSingleLineChartwapper} .line-chart-header`;
  const singleLineChartH2 = `${singleLineChartHeader} .line-chart-h2`;
  const singleLineChartSubtitleH3 = `${singleLineChartHeader} .line-chart-subtitle-h3`;
  const singleLineColumnLegend = `${bcSingleLineChartwapper} .line-column-legend`;
  const singleLineColumnLegendItem = `${singleLineColumnLegend} .column-legend-item`;
  const singleLineColumnLegendText = `${singleLineColumnLegendItem} .column-legend-text`;
  //svg css
  const bcSingleSvgWapper = `${bcSingleLineChartwapper} .bcSingleSvgWapper`;
  const bcSingleValue = `${bcSingleSvgWapper} .bcSingleValue`;

  //Scatter Chat Css
  const bcScatterChartMainWapper = `${blockSl} .bcScatterChartMainWapper`;
  const bcSvgScatterMainWapper = `${bcScatterChartMainWapper} .bcSvgScatterMainWapper`;
  const bcSvgSection = `${bcSvgScatterMainWapper} .bcSvgSection`;
  const bcScatterGridLine = `${bcSvgSection} .bcScatterGridLine`;
  const bcScatterLabelText = `${bcSvgSection} .bcScatterLabelText`;

  const scatterChartHeader = `${bcScatterChartMainWapper} .scatter-chart-header`;
  const scatterLineChartH2 = `${scatterChartHeader} .line-chart-h2`;
  const scatterLineChartSubtitleH3 = `${scatterChartHeader} .line-chart-subtitle-h3`;
  const bcScatterColumnlegend = `${bcScatterChartMainWapper} .bcScatterColumnlegend`;
  const scatterColumnLegendItem = `${bcScatterColumnlegend} .column-legend-item`;
  const scatterColumnLegendText = `${scatterColumnLegendItem} .column-legend-text`;

  //Radar Chat CSS
  const bcRadarChartMainWapper = `${blockSl} .bcRadarChartMainWapper`;
  const bcSVGMainWapper = `${bcRadarChartMainWapper} .bcSVGMainWapper`;
  //Header
  const radarScatterChartHeader = `${bcSVGMainWapper} .radarScatter-chart-header`;
  const radarLineChartH2 = `${radarScatterChartHeader} .line-chart-h2`;
  const radarLineChartSubtitleh3 = `${radarScatterChartHeader} .line-chart-subtitle-h3`;
  //SVG
  const bcSVGRanderMainWapper = `${bcSVGMainWapper} .bcSVGRanderMainWapper`;
  const bcAxiosLabelName = `${bcSVGRanderMainWapper} .bcAxiosLabelName`;
  //Legend
  const bcLegendMainWapper = `${bcSVGMainWapper} .bcLegendMainWapper`;
  const bcLegendNameText = `${bcLegendMainWapper} .bcLegendNameText`;
  const bcLegendText = `${bcLegendNameText} .bcLegendText`;

  //GaugeChartClassname
  const bcGaugeChartWapper = `${blockSl} .bcGaugeChartWapper`;
  const bpbcGaugeChatTitle = `${bcGaugeChartWapper} .bpbcGaugeChatTitle`;
  const bpbcGaugeChatSubtitleH3 = `${bcGaugeChartWapper} .bpbcGaugeChatSubtitleH3`;
  const bcGaugeChartlegend = `${bcGaugeChartWapper} .bcGaugeChartlegend`;
  const bcGaugeChartlegendWapper = `${bcGaugeChartlegend} .bcGaugeChartlegendWapper`;
  const bcGaugeChartlegendLabel = `${bcGaugeChartlegendWapper} .bcGaugeChartlegendLabel`;

  const bcGaugeChartAnimated = `${bcGaugeChartWapper} .bcGaugeChartAnimated`;
  const bcGaugeChartlegendAnimated = `${bcGaugeChartAnimated} .bcGaugeChartlegendAnimated`;
  const bcGaugeChartSvg = `${bcGaugeChartWapper} .bcGaugeChartSvg`;
  const bcActualValue = `${bcGaugeChartSvg} .bcActualValue`;
  const bcGaugeChartlegendText = `${bcGaugeChartSvg} .bcGaugeChartlegendText`;

  //Funnel Chart CSS
  const bcFunnelChartWapper = `${blockSl} .bcFunnelChartWapper`;
  const funnelChartHeader = `${bcFunnelChartWapper} .chart-header`;
  const funnelChartH2 = `${funnelChartHeader} .chart-h2`;
  const funnelChartSubtitleH3 = `${funnelChartHeader} .chart-subtitle-h3`;
  const funnelChartSvg = `${bcFunnelChartWapper} .funnel-chart-svg`;
  const funnelChartLabel = `${funnelChartSvg} .funnel-label`;
  const funnelChartValue = `${funnelChartSvg} .funnel-value`;
  const funnelDropRate = `${funnelChartSvg} .funnel-drop-rate`;

  //Heatmap Chart CSS
  const bcHeatmapChartWapper = `${blockSl} .bcHeatmapChartWapper`;
  const heatmapChartHeader = `${bcHeatmapChartWapper} .chart-header`;
  const heatmapChartH2 = `${heatmapChartHeader} .chart-h2`;
  const heatmapChartSubtitleH3 = `${heatmapChartHeader} .chart-subtitle-h3`;
  const heatmapChartSvg = `${bcHeatmapChartWapper} .heatmap-chart-svg`;
  const heatmapXLabel = `${heatmapChartSvg} .heatmap-x-label`;
  const heatmapYLabel = `${heatmapChartSvg} .heatmap-y-label`;
  const heatmapCellValue = `${heatmapChartSvg} .heatmap-cell-value`;

  //Candlestick Chart CSS
  const bcCandlestickWapper = `${blockSl} .chart-candlestick-wrap`;
  const bcCandlestickChartHeader = `${bcCandlestickWapper} .chart-header`;
  const bcCandlestickChartH2 = `${bcCandlestickChartHeader} .chart-h2`;
  const bcCandlestickChartSubtitleH3 = `${bcCandlestickChartHeader} .chart-subtitle-h3`;

  const bcChartStats = `${bcCandlestickWapper} .stats`;
  const bcChartStat = `${bcChartStats} .stat`;
  const bcChartStatLabel = `${bcChartStat} .stat-label`;
  const bcChartStatVal = `${bcChartStat} .stat-val`;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
${googleFontImport(getTypoCSS('', styles?.titleTypo)?.googleFontLink)}
		${googleFontImport(getTypoCSS('', styles?.groupSubTitleTypo)?.googleFontLink)}
		${localFontFaces(styles?.titleTypo, styles?.groupSubTitleTypo)}
    ${getTypoCSS('', styles?.valueTypo)?.styles}
    ${getTypoCSS('', styles?.valueTypo)?.styles}
    ${getTypoCSS('', styles?.textTypo)?.styles}
    ${getTypoCSS('', styles?.textTypo)?.styles}
    ${getTypoCSS('', styles?.textTypo)?.styles}

		${getTypoCSS('', styles?.titleTypo)?.styles}
		${getTypoCSS('', styles?.groupSubTitleTypo)?.styles}
		${getTypoCSS('', styles?.gridLabelTypo)?.styles}
	  ${getTypoCSS('', styles?.gridLabelTypo)?.styles}
	  ${getTypoCSS('', styles?.gridLabelTypo)?.styles}

		${googleFontImport(getTypoCSS('', styles?.titleTypo)?.googleFontLink)}
		${googleFontImport(getTypoCSS('', styles?.groupSubTitleTypo)?.googleFontLink)}
		${getTypoCSS('', styles?.gridLabelTypo)?.styles}
		${getTypoCSS('', styles?.gridLabelTypo)?.styles}

		${getTypoCSS('', styles?.pieLabelTypo)?.styles}
		${getTypoCSS('', styles?.pieValueTypo)?.styles}
		${getTypoCSS('', styles?.titleTypo)?.styles}
	  ${getTypoCSS('', styles?.groupSubTitleTypo)?.styles}
	  ${getTypoCSS('', styles?.gridLabelTypo)?.styles}
	  ${getTypoCSS('', styles?.gridLabelTypo)?.styles}


		${googleFontImport(getTypoCSS('', styles?.titleTypo)?.googleFontLink)}
		${googleFontImport(getTypoCSS('', styles?.groupSubTitleTypo)?.googleFontLink)}
		${getTypoCSS('', styles?.legendLabelTypo)?.styles}
    ${getTypoCSS('', styles?.gridLabelTypo)?.styles}

		${getTypoCSS('', styles?.titleTypo)?.styles}
	  ${getTypoCSS('', styles?.groupSubTitleTypo)?.styles}
	  ${getTypoCSS('', styles?.legendLabelTypo)?.styles}
		${getTypoCSS('', styles?.valueTypo)?.styles}


		${getTypoCSS('', styles?.titleTypo)?.styles}
	  ${getTypoCSS('', styles?.groupSubTitleTypo)?.styles}
		${getTypoCSS('', styles?.legendLabelTypo)?.styles}
    ${getTypoCSS('', styles?.valueTypo)?.styles}
		${getTypoCSS('', styles?.legendValueTypo)?.styles}


		${getTypoCSS('', styles?.statTextTypo)?.styles}
		${getTypoCSS('', styles?.statValueTypo)?.styles}


		${getTypoCSS(barchatTitle, styles?.titleTypo)?.styles}
		${getTypoCSS(barChartSubtitleH3, styles?.groupSubTitleTypo)?.styles}
		${getTypoCSS(barchartLabel, styles?.valueTypo)?.styles}
		${getTypoCSS(gridValue, styles?.valueTypo)?.styles}
		${getTypoCSS(columnLegendText, styles?.valueTypo)?.styles}
		${getTypoCSS(bpbcYAxisLabel, styles?.textTypo)?.styles}
		${getTypoCSS(bpbcXAxisLabel, styles?.textTypo)?.styles}


	  ${getTypoCSS(chartH2, styles?.titleTypo)?.styles}
	  ${getTypoCSS(chartSubtitleH3, styles?.groupSubTitleTypo)?.styles}
	  ${getTypoCSS(yLabel, styles?.gridLabelTypo)?.styles}
	  ${getTypoCSS(categoryLabel, styles?.gridLabelTypo)?.styles}
	  ${getTypoCSS(legendSeriesName, styles?.gridLabelTypo)?.styles}


		${getTypoCSS(stackedChartTitle, styles?.titleTypo)?.styles}
		${getTypoCSS(stackedSubtitleH3, styles?.groupSubTitleTypo)?.styles}
		${getTypoCSS(stackAxios, styles?.gridLabelTypo)?.styles}
		${getTypoCSS(stackLabel, styles?.gridLabelTypo)?.styles}


		${getTypoCSS(bclegendlabeltext, styles?.pieLabelTypo)?.styles}
		${getTypoCSS(tspanValue, styles?.pieValueTypo)?.styles}
		${getTypoCSS(bcPieChartsLegendH2, styles?.titleTypo)?.styles}
		${getTypoCSS(bcPieChartsLegendSub, styles?.groupSubTitleTypo)?.styles}
		${getTypoCSS(bcLegendSectionLabel, styles?.gridLabelTypo)?.styles}
		${getTypoCSS(bcLegendSectionValue, styles?.gridLabelTypo)?.styles}



	  ${getTypoCSS(lineChartH2, styles?.titleTypo)?.styles}
	  ${getTypoCSS(lineChartSubtitleH3, styles?.groupSubTitleTypo)?.styles}
	  ${getTypoCSS(lineColumnLegendText, styles?.legendLabelTypo)?.styles}
	  ${getTypoCSS(lineChartAxisText, styles?.gridLabelTypo)?.styles}



	  ${getTypoCSS(singleLineChartH2, styles?.titleTypo)?.styles}
	  ${getTypoCSS(singleLineChartSubtitleH3, styles?.groupSubTitleTypo)?.styles}
	  ${getTypoCSS(singleLineColumnLegendText, styles?.legendLabelTypo)?.styles}
	  ${getTypoCSS(bcSingleValue, styles?.valueTypo)?.styles}


		${getTypoCSS(scatterLineChartH2, styles?.titleTypo)?.styles}
	  ${getTypoCSS(scatterLineChartSubtitleH3, styles?.groupSubTitleTypo)?.styles}
    ${getTypoCSS(scatterColumnLegendText, styles?.legendLabelTypo)?.styles}
    ${getTypoCSS(bcScatterLabelText, styles?.valueTypo)?.styles}



		${getTypoCSS(radarLineChartH2, styles?.titleTypo)?.styles}
	  ${getTypoCSS(radarLineChartSubtitleh3, styles?.groupSubTitleTypo)?.styles}
		${getTypoCSS(bcLegendText, styles?.legendLabelTypo)?.styles}
		${getTypoCSS(bcAxiosLabelName, styles?.valueTypo)?.styles}



		${getTypoCSS(bpbcGaugeChatTitle, styles?.titleTypo)?.styles}
    ${getTypoCSS(bpbcGaugeChatSubtitleH3, styles?.groupSubTitleTypo)?.styles}
    ${getTypoCSS(bcGaugeChartlegend, styles?.legendLabelTypo)?.styles}
		${getTypoCSS(bcGaugeChartlegendText, styles?.legendValueTypo)?.styles}
		${getTypoCSS(bcGaugeChartlegendAnimated, styles?.valueTypo)?.styles}
		${getTypoCSS(bcActualValue, styles?.valueTypo)?.styles}



    ${getTypoCSS(funnelChartH2, styles?.titleTypo)?.styles}
    ${getTypoCSS(funnelChartSubtitleH3, styles?.groupSubTitleTypo)?.styles}
    ${getTypoCSS(funnelChartLabel, styles?.legendLabelTypo)?.styles}
		${getTypoCSS(funnelChartValue, styles?.legendValueTypo)?.styles}
		${getTypoCSS(funnelDropRate, styles?.valueTypo)?.styles}


    ${getTypoCSS(heatmapChartH2, styles?.titleTypo)?.styles}
    ${getTypoCSS(heatmapChartSubtitleH3, styles?.groupSubTitleTypo)?.styles}
    ${getTypoCSS(heatmapXLabel, styles?.legendLabelTypo)?.styles}
		${getTypoCSS(heatmapYLabel, styles?.legendLabelTypo)?.styles}
		${getTypoCSS(heatmapCellValue, styles?.valueTypo)?.styles}
	


		${getTypoCSS(bcCandlestickChartH2, styles?.titleTypo)?.styles}
    ${getTypoCSS(bcCandlestickChartSubtitleH3, styles?.groupSubTitleTypo)?.styles}
    ${getTypoCSS(bcChartStat, styles?.statTextTypo)?.styles}
    ${getTypoCSS(bcChartStatVal, styles?.statValueTypo)?.styles}

		${mainSl}{
			text-align: ${css(alignment)};
		}
		${chartSl}{
			height: ${css(height)};
			margin-left: ${alignment === 'right' ? 'auto' : alignment === 'center' ? 'auto' : '0'};
			margin-right: ${alignment === 'left' ? 'auto' : alignment === 'center' ? 'auto' : '0'};
		}

		${chartSl},
		${mainSl} .downloadArea{
			width: ${css(width)};
		}
		${chartSl} canvas{
			${getBackgroundCSS(background)};
		}


    ${bplVerticalWapper}{
		  background: ${css(styles?.backgroundColor)};
		}
		${bplChartWidth}{
		  width: ${css(options?.barChartWidth?.desktop)};
		}
		${barchatTitle}{
			color:${css(styles?.titleColor)};
		}
		${barChartSubtitleH3}{
			color:${css(styles?.groupSubTitleColor)};
		}
		${columnLegendText}{
			color:${css(styles?.valueColor)};
		}

    ${groupTwoWrapper}{
		  background: ${css(styles?.backgroundColor)};
		}
    ${groupSvgWrapper}{
		  width: ${css(options?.groupChartWidth?.desktop)}%;
		}
    ${chartH2}{
      color:${css(styles?.titleColor)};
		}
    ${chartSubtitleH3}{
		  color:${css(styles?.groupSubTitleColor)};
		}
    ${legendSeriesName}{
      color:${css(styles?.gridLabelColor)};
		}
    ${yLabel}{
      fill:${css(styles?.gridLabelColor)};
		}
    ${categoryLabel}{
      fill:${css(styles?.gridLabelColor)};
		}
    ${groupValue}{
			fill:${css(styles?.gridLabelColor)};
		}
		${axisLine}{
      stroke:${css(styles?.groupAxisLineColor)};
		}
    ${gridLine}{
		  stroke:${css(styles?.groupGridLineColor)};
		}



		${bchartStackedMainWapper}{
		  background: ${css(styles?.backgroundColor)};
		}
    ${stackedChartTitle}{
		  color:${css(styles?.titleColor)};
	  }
		${stackedSubtitleH3}{
		  color:${css(styles?.groupSubTitleColor)};
		}
		${stackedChartLegendLabel}{
		  color:${css(styles?.gridLabelColor)};
		}
		${stackAxios}{
		  fill:${css(styles?.gridLabelColor)};
		}
		${stackLabel}{
		  fill:${css(styles?.gridLabelColor)};
		}
		${stackValue}{
		  fill:${css(styles?.gridLabelColor)};
		}
	  ${stackAxiosLine}{
		  stroke:${css(styles?.groupAxisLineColor)};
		}
		${stackGridLine}{
		  stroke:${css(styles?.groupGridLineColor)};
		}



    ${bcPieChartswrapper}{
		  max-width:${css(options?.pieWidth?.desktop)};
		}
		${bcPieChartsLegendH2}{
		  color:${css(styles?.titleColor)};
		}
		${bcPieChartsLegendSub}{
		  color:${css(styles?.groupSubTitleColor)};
		}
    ${bcPieChartsLegendlist}{
		  background: ${css(styles?.backgroundColor)};
		}
		${bcLegendSectionLabel}{
		  color:${css(styles?.gridLabelColor)};
		}
		${bcLegendSectionValue}{
		  color:${css(styles?.gridLabelColor)};
		}



		${bclineChartMinWapper}{
				background: ${css(styles?.backgroundColor)};
		}
		${lineChartH2}{
			color:${css(styles?.titleColor)};
		}
		${lineChartSubtitleH3}{
			color:${css(styles?.groupSubTitleColor)};
		}
		${lineColumnLegendText}{
			color:${css(styles?.legendLabelColor)};
		}
		${lineChartSvgWapper}{
		  width:${css(options?.multiChartWidth?.desktop)}%;
		}
    ${lineChartAxios}{
		 stroke:${css(styles?.groupAxisLineColor)};
		}
    ${lineChartAxisText}{
		 fill:${css(styles?.gridLabelColor)};
		}



    ${bcSingleLineChartwapper}{
		  width:${css(options?.multiChartWidth?.desktop)}%;
			background: ${css(styles?.backgroundColor)};
		}
		${singleLineChartH2}{
			color:${css(styles?.titleColor)};
		}
		${singleLineChartSubtitleH3}{
			color:${css(styles?.groupSubTitleColor)};
		}
		${singleLineColumnLegendText}{
			color:${css(styles?.legendLabelColor)};
		}
    ${bcSingleValue}{
		  fill:${css(styles?.valueColor)};
		}

    ${bcScatterChartMainWapper}{
			background: ${css(styles?.backgroundColor)};
		}

    ${bcSvgScatterMainWapper}{
		  width:${css(options?.multiChartWidth?.desktop)}%;
		}
		${scatterLineChartH2}{
     color:${css(styles?.titleColor)};
		}
    ${scatterLineChartSubtitleH3}{
		 color:${css(styles?.groupSubTitleColor)};
		}
		${scatterColumnLegendText}{
		  color:${css(styles?.legendLabelColor)};
		}
    ${bcScatterGridLine}{
		 stroke: ${css(styles?.axisLineColor)};
		}
		${bcScatterLabelText}{
		 fill:${css(styles?.valueColor)};
		}



		${bcSVGMainWapper}{
			background: ${css(styles?.backgroundColor)};
		}
    ${radarLineChartH2}{
		 color:${css(styles?.titleColor)};
		}
		${radarLineChartSubtitleh3}{
		  color:${css(styles?.groupSubTitleColor)};
		}

    ${bcLegendText}{
		  color:${css(styles?.legendLabelColor)};
		}
    ${bcAxiosLabelName}{
		 fill: ${css(styles?.valueColor)};
		}

		${bcGaugeChartWapper}{
			background: ${css(styles?.backgroundColor)};
		}
    ${bpbcGaugeChatTitle}{
		 color:${css(styles?.titleColor)};
		}
    ${bpbcGaugeChatSubtitleH3}{
		 color:${css(styles?.groupSubTitleColor)};
		}
    ${bcGaugeChartlegendLabel}{
		  color:${css(styles?.legendLabelColor)};
		}
    ${bcGaugeChartlegendAnimated}{
		 color: ${css(styles?.valueColor)};
		}
    ${bcActualValue}{
		 fill: ${css(styles?.valueColor)};
		}

    ${bcGaugeChartlegendText}{
		 fill:${css(styles?.legendValueColor)};
		}



		${bcFunnelChartWapper}{
			background: ${css(styles?.backgroundColor)};
		}
	
		${funnelChartH2}{
			color:${css(styles?.titleColor)};
		}
		${funnelChartSubtitleH3}{
			color:${css(styles?.groupSubTitleColor)};
		}
    ${funnelChartLabel}{
      fill:${css(styles?.legendLabelColor)};
    }
    ${funnelChartValue}{
      fill:${css(styles?.legendValueColor)};
    }
    ${funnelDropRate}{
      fill:${css(styles?.valueColor)};
    }


		${bcHeatmapChartWapper}{
			background: ${css(styles?.backgroundColor)};
		}
		${heatmapChartH2}{
			color:${css(styles?.titleColor)};
		}
		${heatmapChartSubtitleH3}{
			color:${css(styles?.groupSubTitleColor)};
		}
		${heatmapXLabel}{
			fill:${css(styles?.gridLabelColor)};
		}
		${heatmapYLabel}{
			fill:${css(styles?.gridLabelColor)};
		}
		${heatmapCellValue}{
			font-size:${css(styles?.valueTypo?.fontSize?.desktop)}px;
		}


    ${bcCandlestickWapper}{
			background: ${css(styles?.backgroundColor)};
		}

		${bcCandlestickChartH2}{
			color:${css(styles?.titleColor)};
		}
		${bcCandlestickChartSubtitleH3}{
			color:${css(styles?.groupSubTitleColor)};
		}

		${bcChartStat}{
			background: ${css(styles?.statBgColor)};
		}
		


		${bcChartStatLabel}{
			color: ${css(styles?.statTextColor)};
		}
		${bcChartStatVal}{
			color: ${css(styles?.statTextColor)};
		}


		${tabBreakpoint}{

			${groupSvgWrapper}{
				width: ${css(options?.groupChartWidth?.tablet)}%;
			}

			${bplChartWidth}{
				width: ${css(options?.barChartWidth?.tablet)};
			}

			${bcPieChartswrapper}{
		    ${isValidCSS('max-width', options?.pieWidth?.tablet)};
		  }
			${lineChartSvgWapper}{
			  width:${css(options?.multiChartWidth?.tablet)}%;
			}
			${bcSingleLineChartwapper}{
				width:${css(options?.multiChartWidth?.tablet)}%;
			}

		  ${bcSvgScatterMainWapper}{
		    width:${css(options?.multiChartWidth?.tablet)}%;
		  }
		}

		${mobileBreakpoint}{
			${groupSvgWrapper}{
				width: ${css(options?.groupChartWidth?.mobile)}%;
			}
			${bplChartWidth}{
 			  width: ${css(options?.barChartWidth?.mobile)};
			}
			${bcPieChartswrapper}{
				${isValidCSS('max-width', options?.pieWidth?.mobile)};
		  }
			${lineChartSvgWapper}{
			  width:${css(options?.multiChartWidth?.mobile)}%;
			}
			${bcSingleLineChartwapper}{
				width:${css(options?.multiChartWidth?.mobile)}%;
			}
		  ${bcSvgScatterMainWapper}{
		    width:${css(options?.multiChartWidth?.mobile)}%;
		  }
		}


		`.replace(/\s+/g, ' '),
      }}
    />
  );
};
export default Style;
