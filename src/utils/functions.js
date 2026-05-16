import { produce } from 'immer';

export const updateData = (attr, value, ...props) => {
  if (props.length === 0) {
    return value;
  }
  const [currentProp, ...remainingProps] = props;
  if (remainingProps.length === 0) {
    return produce(attr, (draft) => {
      draft[currentProp] = value;
    });
  }
  return produce(attr, (draft) => {
    if (!Object.prototype.hasOwnProperty.call(draft, currentProp)) {
      draft[currentProp] = {};
    }
    draft[currentProp] = updateData(draft[currentProp], value, ...remainingProps);
  });
};

// allStyles
export const updateStyle = (newStyle, attributes, setAttributes, allStyles) => {
  if (newStyle === 'themeOne') {
    setAttributes({
      themeStyle: 'themeOne',
      type: '', // clear legacy chart.js type so migration doesn't re-trigger
      columnBarData: allStyles[newStyle]?.columnBarData || attributes.columnBarData || [],
      categories: allStyles[newStyle]?.categories || attributes.categories || [],
      series: allStyles[newStyle]?.series || attributes.series || [],
      dataPoints: allStyles[newStyle]?.dataPoints || attributes.dataPoints || [],
      options: allStyles[newStyle]?.options || attributes.options || {},
      styles: allStyles[newStyle]?.styles || attributes.styles || {},
    });
  } else if (newStyle === 'themeTwo') {
    setAttributes({
      themeStyle: 'themeTwo',
      type: '',
      columnBarData: allStyles[newStyle]?.columnBarData || attributes.columnBarData || [],
      options: allStyles[newStyle]?.options || attributes.options || {},
      styles: allStyles[newStyle]?.styles || attributes.styles || {},
    });
  } else if (newStyle === 'themeThree') {
    setAttributes({
      themeStyle: 'themeThree',
      type: '',
      columnBarData: allStyles[newStyle]?.columnBarData || attributes.columnBarData || [],
      categories: allStyles[newStyle]?.categories || attributes.categories || [],
      series: allStyles[newStyle]?.series || attributes.series || [],
      dataPoints: allStyles[newStyle]?.dataPoints || attributes.dataPoints || [],
      options: allStyles[newStyle]?.options || attributes.options || {},
      styles: allStyles[newStyle]?.styles || attributes.styles || {},
    });
  } else if (newStyle === 'themeFour') {
    setAttributes({
      themeStyle: 'themeFour',
      type: '',
      scatterData: allStyles[newStyle]?.scatterData || attributes.scatterData || [],
      options: allStyles[newStyle]?.options || attributes.options || {},
      styles: allStyles[newStyle]?.styles || attributes.styles || {},
    });
  } else if (newStyle === 'themeFive') {
    setAttributes({
      themeStyle: 'themeFive',
      type: '',
      scatterData: allStyles[newStyle]?.scatterData || attributes.scatterData || [],
      options: allStyles[newStyle]?.options || attributes.options || {},
      styles: allStyles[newStyle]?.styles || attributes.styles || {},
    });
  } else if (newStyle === 'themeSix') {
    setAttributes({
      themeStyle: 'themeSix',
      type: '',
      gaugeChartData: allStyles[newStyle]?.gaugeChartData || attributes.gaugeChartData || [],
      gaugeChartOptions: allStyles[newStyle]?.gaugeChartOptions || attributes.gaugeChartOptions || {},
      options: allStyles[newStyle]?.options || attributes.options || {},
      styles: allStyles[newStyle]?.styles || attributes.styles || {},
    });
  } else if (newStyle === 'themeSeven') {
    setAttributes({
      themeStyle: 'themeSeven',
      type: '',
      columnBarData: allStyles[newStyle]?.columnBarData || attributes.columnBarData || [],
      options: allStyles[newStyle]?.options || attributes.options || {},
      styles: allStyles[newStyle]?.styles || attributes.styles || {},
    });
  } else if (newStyle === 'themeEight') {
    setAttributes({
      themeStyle: 'themeEight',
      type: '',
      columnBarData: allStyles[newStyle]?.columnBarData || attributes.columnBarData || [],
      options: allStyles[newStyle]?.options || attributes.options || {},
      styles: allStyles[newStyle]?.styles || attributes.styles || {},
    });
  } else if (newStyle === 'themeNine') {
    setAttributes({
      themeStyle: 'themeNine',
      type: '',
      candlestickData: allStyles[newStyle]?.candlestickData || attributes.candlestickData || [],
      options: allStyles[newStyle]?.options || attributes.options || {},
      styles: allStyles[newStyle]?.styles || attributes.styles || {},
    });
  }
  if (newStyle === 'themeTen') {
    // themeTen IS the legacy chart.js renderer — type must be a valid chart.js type.
    // If type was cleared ('') by a previous new-format theme, fall back to 'line'.
    setAttributes({
      themeStyle: 'themeTen',
      data: attributes?.data,
      type: attributes?.type || 'line',
      width: attributes?.width,
      height: attributes?.height,
      background: attributes?.background,
      textColor: attributes?.textColor,
      isXScale: attributes?.isXScale,
      isXGridLine: attributes?.isXGridLine,
      isYScale: attributes?.isYScale,
      isYGridLine: attributes?.isYGridLine,
      gridLineColor: attributes?.gridLineColor,
      alignment: attributes?.alignment,
      isTitle: attributes?.isTitle,
      title: attributes?.title,
      titleFontSize: attributes?.titleFontSize,
      titleColor: attributes?.titleColor,
      isSubtitle: attributes?.isSubtitle,
      subtitle: attributes?.subtitle,
      subtitleFontSize: attributes?.subtitleFontSize,
      subtitleColor: attributes?.subtitleColor,
      isDownload: attributes?.isDownload,
    });
  }
};
