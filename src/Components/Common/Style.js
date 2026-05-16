import { mobileBreakpoint, tabBreakpoint } from '../../../../bpl-tools/utils/data';
import { getBackgroundCSS, getTypoCSS, isValidCSS } from '../../../../bpl-tools/utils/getCSS';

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

  // const bcCandlestickChartSvg = `${bcCandlestickWapper} .candlestick-chart-svg`;
  // const bcCandlestickChartLabel = `${bcCandlestickChartSvg} .candlestick-label`;
  // const bcCandlestickChartValue = `${bcCandlestickChartSvg} .candlestick-value`;
  // const bcCandlestickChartDropRate = `${bcCandlestickChartSvg} .candlestick-drop-rate`;

  // const bcChartArea = `${bcCandlestickWapper} .chart-area`;

  const bcChartStats = `${bcCandlestickWapper} .stats`;
  const bcChartStat = `${bcChartStats} .stat`;
  const bcChartStatLabel = `${bcChartStat} .stat-label`;
  const bcChartStatVal = `${bcChartStat} .stat-val`;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
${getTypoCSS('', styles?.titleTypo)?.googleFontLink}
		${getTypoCSS('', styles?.groupSubTitleTypo)?.googleFontLink}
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

		${getTypoCSS('', styles?.titleTypo)?.googleFontLink}
		${getTypoCSS('', styles?.groupSubTitleTypo)?.googleFontLink}
		${getTypoCSS('', styles?.gridLabelTypo)?.styles}
		${getTypoCSS('', styles?.gridLabelTypo)?.styles}

		${getTypoCSS('', styles?.pieLabelTypo)?.styles}
		${getTypoCSS('', styles?.pieValueTypo)?.styles}
		${getTypoCSS('', styles?.titleTypo)?.styles}
	  ${getTypoCSS('', styles?.groupSubTitleTypo)?.styles}
	  ${getTypoCSS('', styles?.gridLabelTypo)?.styles}
	  ${getTypoCSS('', styles?.gridLabelTypo)?.styles}


		${getTypoCSS('', styles?.titleTypo)?.googleFontLink}
		${getTypoCSS('', styles?.groupSubTitleTypo)?.googleFontLink}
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


		${blockSl}{
			display: flex;
			justify-content: ${ alignment === 'left' ? 'flex-start' : alignment === 'right' ? 'flex-end' : 'center' };
		}
		${chartSl}{
			height: ${height};
			margin-left: ${ alignment === 'right' ? 'auto' : alignment === 'center' ? 'auto' : '0' };
			margin-right: ${ alignment === 'left' ? 'auto' : alignment === 'center' ? 'auto' : '0' };
		}
		${bplVerticalWapper}{
			margin-left: ${ alignment === 'right' ? 'auto' : alignment === 'center' ? 'auto' : '0' };
			margin-right: ${ alignment === 'left' ? 'auto' : alignment === 'center' ? 'auto' : '0' };
		}
		${chartSl},
		${mainSl} .downloadArea{
			width: ${width};
		}
		${chartSl} canvas{
			${getBackgroundCSS(background)};
		}


    ${bplVerticalWapper}{
		  background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}
		${bplChartWidth}{
		  width: ${options?.barChartWidth?.desktop};
		}
		${barchatTitle}{
			color:${styles?.titleColor};
		}
		${barChartSubtitleH3}{
			color:${styles?.groupSubTitleColor};
		}
		${columnLegendText}{
			color:${styles?.valueColor};
		}


    ${groupTwoWrapper}{
		  background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}
    ${groupSvgWrapper}{
		  width: ${options?.groupChartWidth?.desktop}%;
		}
    ${chartH2}{
      color:${styles?.titleColor};
		}
    ${chartSubtitleH3}{
		  color:${styles?.groupSubTitleColor};
		}
    ${legendSeriesName}{
      color:${styles?.gridLabelColor};
		}
    ${yLabel}{
      fill:${styles?.gridLabelColor};
		}
    ${categoryLabel}{
      fill:${styles?.gridLabelColor};
		}
    ${groupValue}{
			fill:${styles?.gridLabelColor};
		}
		${axisLine}{
      stroke:${styles?.groupAxisLineColor};
		}
    ${gridLine}{
		  stroke:${styles?.groupGridLineColor};
		}



		${bchartStackedMainWapper}{
		  background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}
    ${stackedChartTitle}{
		  color:${styles?.titleColor};
	  }
		${stackedSubtitleH3}{
		  color:${styles?.groupSubTitleColor};
		}
		${stackedChartLegendLabel}{
		  color:${styles?.gridLabelColor};
		}
		${stackAxios}{
		  fill:${styles?.gridLabelColor};
		}
		${stackLabel}{
		  fill:${styles?.gridLabelColor};
		}
		${stackValue}{
		  fill:${styles?.gridLabelColor};
		}
	  ${stackAxiosLine}{
		  stroke:${styles?.groupAxisLineColor};
		}
		${stackGridLine}{
		  stroke:${styles?.groupGridLineColor};
		}



    ${bcPieChartswrapper}{
		  max-width:${options?.pieWidth?.desktop};
		}
		${bcPieChartsLegendH2}{
		  color:${styles?.titleColor};
		}
		${bcPieChartsLegendSub}{
		  color:${styles?.groupSubTitleColor};
		}
    ${bcPieChartsLegendlist}{
		  background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}
		${bcLegendSectionLabel}{
		  color:${styles?.gridLabelColor};
		}
		${bcLegendSectionValue}{
		  color:${styles?.gridLabelColor};
		}



		${bclineChartMinWapper}{
				background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}
		${lineChartH2}{
			color:${styles?.titleColor};
		}
		${lineChartSubtitleH3}{
			color:${styles?.groupSubTitleColor};
		}
		${lineColumnLegendText}{
			color:${styles?.legendLabelColor};
		}
		${lineChartSvgWapper}{
		  width:${options?.multiChartWidth?.desktop}%;
		}
    ${lineChartAxios}{
		 stroke:${styles?.groupAxisLineColor};
		}
    ${lineChartAxisText}{
		 fill:${styles?.gridLabelColor};
		}



    ${bcSingleLineChartwapper}{
		  width:${options?.multiChartWidth?.desktop}%;
			background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}
		${singleLineChartH2}{
			color:${styles?.titleColor};
		}
		${singleLineChartSubtitleH3}{
			color:${styles?.groupSubTitleColor};
		}
		${singleLineColumnLegendText}{
			color:${styles?.legendLabelColor};
		}
    ${bcSingleValue}{
		  fill:${styles?.valueColor};
		}

    ${bcScatterChartMainWapper}{
			background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}

    ${bcSvgScatterMainWapper}{
		  width:${options?.multiChartWidth?.desktop}%;
		}
		${scatterLineChartH2}{
     color:${styles?.titleColor};
		}
    ${scatterLineChartSubtitleH3}{
		 color:${styles?.groupSubTitleColor};
		}
		${scatterColumnLegendText}{
		  color:${styles?.legendLabelColor};
		}
    ${bcScatterGridLine}{
		 stroke: ${styles?.axisLineColor};
		}
		${bcScatterLabelText}{
		 fill:${styles?.valueColor};
		}



		${bcSVGMainWapper}{
			background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}
    ${radarLineChartH2}{
		 color:${styles?.titleColor};
		}
		${radarLineChartSubtitleh3}{
		  color:${styles?.groupSubTitleColor};
		}

    ${bcLegendText}{
		  color:${styles?.legendLabelColor};
		}
    ${bcAxiosLabelName}{
		 fill: ${styles?.valueColor};
		}

		${bcGaugeChartWapper}{
			background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}
    ${bpbcGaugeChatTitle}{
		 color:${styles?.titleColor};
		}
    ${bpbcGaugeChatSubtitleH3}{
		 color:${styles?.groupSubTitleColor};
		}
    ${bcGaugeChartlegendLabel}{
		  color:${styles?.legendLabelColor};
		}
    ${bcGaugeChartlegendAnimated}{
		 color: ${styles?.valueColor};
		}
    ${bcActualValue}{
		 fill: ${styles?.valueColor};
		}

    ${bcGaugeChartlegendText}{
		 fill:${styles?.legendValueColor};
		}



		${bcFunnelChartWapper}{
			background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}
	
		${funnelChartH2}{
			color:${styles?.titleColor};
		}
		${funnelChartSubtitleH3}{
			color:${styles?.groupSubTitleColor};
		}
    ${funnelChartLabel}{
      fill:${styles?.legendLabelColor};
    }
    ${funnelChartValue}{
      fill:${styles?.legendValueColor};
    }
    ${funnelDropRate}{
      fill:${styles?.valueColor};
    }


		${bcHeatmapChartWapper}{
			background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}
		${heatmapChartH2}{
			color:${styles?.titleColor};
		}
		${heatmapChartSubtitleH3}{
			color:${styles?.groupSubTitleColor};
		}
		${heatmapXLabel}{
			fill:${styles?.gridLabelColor};
		}
		${heatmapYLabel}{
			fill:${styles?.gridLabelColor};
		}
		${heatmapCellValue}{
			font-size:${styles?.valueTypo?.fontSize?.desktop}px;
		}


    ${bcCandlestickWapper}{
			background: ${styles?.backgroundColor?.includes('gradient') ? styles?.backgroundColor : `${styles?.backgroundColor}`};
		}

		${bcCandlestickChartH2}{
			color:${styles?.titleColor};
		}
		${bcCandlestickChartSubtitleH3}{
			color:${styles?.groupSubTitleColor};
		}

		${bcChartStat}{
			background: ${styles?.statBgColor?.includes('gradient') ? styles?.statBgColor : `${styles?.statBgColor}`};
		}
		


		${bcChartStatLabel}{
			color: ${styles?.statTextColor};
		}
		${bcChartStatVal}{
			color: ${styles?.statTextColor};
		}



		${tabBreakpoint}{

			${groupSvgWrapper}{
				width: ${options?.groupChartWidth?.tablet}%;
			}

			${bplChartWidth}{
				width: ${options?.barChartWidth?.tablet};
			}

			${bcPieChartswrapper}{
		    ${isValidCSS('max-width', options?.pieWidth?.tablet)};
		  }
			${lineChartSvgWapper}{
			  width:${options?.multiChartWidth?.tablet}%;
			}
			${bcSingleLineChartwapper}{
				width:${options?.multiChartWidth?.tablet}%;
			}

		  ${bcSvgScatterMainWapper}{
		    width:${options?.multiChartWidth?.tablet}%;
		  }
		}

		${mobileBreakpoint}{
			${groupSvgWrapper}{
				width: ${options?.groupChartWidth?.mobile}%;
			}
			${bplChartWidth}{
 			  width: ${options?.barChartWidth?.mobile};
			}
			${bcPieChartswrapper}{
				${isValidCSS('max-width', options?.pieWidth?.mobile)};
		  }
			${lineChartSvgWapper}{
			  width:${options?.multiChartWidth?.mobile}%;
			}
			${bcSingleLineChartwapper}{
				width:${options?.multiChartWidth?.mobile}%;
			}
		  ${bcSvgScatterMainWapper}{
		    width:${options?.multiChartWidth?.mobile}%;
		  }
		}

		`.replace(/\s+/g, ' '),
      }}
    />
  );
};
export default Style;
