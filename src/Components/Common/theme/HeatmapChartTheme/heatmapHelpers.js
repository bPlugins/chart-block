import { downloadPNG } from '../../../../utils/groupchartFunction';

/**
 * Heatmap Chart Helper Functions
 */

/**
 * Extract unique X and Y axis categories from data
 */
export const getUniqueAxes = (data) => {
  const xSet = new Set();
  const ySet = new Set();

  (data || []).forEach((d) => {
    if (d.label !== undefined) xSet.add(d.label);
    if (d.group !== undefined) ySet.add(d.group);
  });

  return {
    xCategories: [...xSet],
    yCategories: [...ySet],
  };
};

/**
 * Parse any color string (Hex, RGB, RGBA) to RGB object
 */
const parseToRgb = (color) => {
  if (!color) return { r: 0, g: 0, b: 0 };

  const c = color.toString().trim().toLowerCase();

  // Handle RGB/RGBA
  if (c.startsWith('rgb')) {
    const match = c.match(/(\d+\.?\d*)/g);
    if (match && match.length >= 3) {
      return {
        r: parseInt(match[0]),
        g: parseInt(match[1]),
        b: parseInt(match[2]),
      };
    }
  }

  // Handle Hex
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(c);
  if (result) {
    return {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16),
    };
  }

  // Handle short Hex (#fff)
  const shortResult = /^#?([a-f\d])([a-f\d])([a-f\d])$/i.exec(c);
  if (shortResult) {
    return {
      r: parseInt(shortResult[1] + shortResult[1], 16),
      g: parseInt(shortResult[2] + shortResult[2], 16),
      b: parseInt(shortResult[3] + shortResult[3], 16),
    };
  }

  return { r: 0, g: 0, b: 0 };
};

/**
 * Interpolate between a list of color stops based on value
 */
export const getHeatmapColor = (value, min, max, colors) => {
  const val = typeof value === 'object' ? value.value : value;

  if (!colors || colors.length === 0) return '#cccccc';
  if (colors.length === 1) return colors[0];

  const range = max - min || 1;
  const ratio = Math.max(0, Math.min(1, (val - min) / range));
  const segment = (colors.length - 1) * ratio;
  const idx = Math.floor(segment);
  const t = segment - idx;

  const c1 = parseToRgb(colors[Math.min(idx, colors.length - 1)]);
  const c2 = parseToRgb(colors[Math.min(idx + 1, colors.length - 1)]);

  const r = Math.round(c1.r + (c2.r - c1.r) * t);
  const g = Math.round(c1.g + (c2.g - c1.g) * t);
  const b = Math.round(c1.b + (c2.b - c1.b) * t);

  return `rgb(${r}, ${g}, ${b})`;
};

/**
 * Determine if text on a given background color should be light or dark
 */
export const getContrastTextColor = (bgColor) => {
  const { r, g, b } = parseToRgb(bgColor);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#1f2937' : '#ffffff';
};

/**
 * Get responsive metrics based on device
 */
export const getHeatmapMetrics = (device, isRotated = false, topPadding = null) => {
  const isDesktop = device === 'desktop';
  const isTablet = device === 'tablet';

  const padding = isDesktop
    ? { top: topPadding || (isRotated ? 100 : 45), right: 30, bottom: 10, left: 85 }
    : isTablet
    ? { top: topPadding || (isRotated ? 80 : 40), right: 20, bottom: 10, left: 65 }
    : { top: topPadding || (isRotated ? 80 : 40), right: 30, bottom: 10, left: 50 };

  const minCellSize = isDesktop ? 36 : isTablet ? 28 : 22;
  const maxCellSize = isDesktop ? 60 : isTablet ? 48 : 36;

  const fontSize = {
    axisLabel: isDesktop ? 12 : isTablet ? 11 : 9,
    cellValue: isDesktop ? 12 : isTablet ? 10 : 8,
    title: isDesktop ? 20 : isTablet ? 17 : 15,
    subtitle: isDesktop ? 14 : isTablet ? 13 : 12,
  };

  return {
    padding,
    minCellSize,
    maxCellSize,
    fontSize,
  };
};

/**
 * Determine color stops based on scale type
 */
export const getHeatmapColorStops = (options) => {
  const scale = (options?.colorScale || 'sequential').toLowerCase();

  if (scale === 'sequential') {
    return ['#dbeafe', '#93c5fd', '#1d4ed8'];
  }

  if (scale === 'diverging') {
    return ['#3b82f6', '#D4D4D4', '#ef4444'];
  }

  if (scale === 'custom') {
    if (options?.heatmapColors && options.heatmapColors.length >= 3) {
      return options.heatmapColors;
    }
    // Fallback if no custom colors are set yet
    return ['#3b82f6', '#8EF527', '#7043f0'];
  }

  return ['#dbeafe', '#93c5fd', '#3b82f6', '#1d4ed8', '#1e3a5f'];
};

/**
 * Calculate all dimensions for the heatmap layout
 */
export const calculateHeatmapLayout = ({ options, styles, currentDevice, containerWidth, yCategories, xCategories, helperMetrics, MIN_CELL_WIDTH }) => {
  const rawWidth = options?.heatmapWidth?.[currentDevice];
  const isPercentage = typeof rawWidth === 'string' && rawWidth.includes('%');
  const userWidth = parseInt(rawWidth);
  const w = isPercentage || isNaN(userWidth) || userWidth <= 0 ? containerWidth || 600 : userWidth;

  const fs = styles?.legendLabelTypo?.fontSize?.[currentDevice] || helperMetrics.fontSize.axisLabel;

  const longestYCat = [...yCategories].sort((a, b) => b.length - a.length)[0] || '';
  const estimatedYWidth = Math.max(helperMetrics.padding.left, longestYCat.length * (parseInt(fs) * 0.6) + 20);

  const yLabelWidth = estimatedYWidth;
  const availableWidth = w - yLabelWidth - helperMetrics.padding.right;

  const naturalCellW = xCategories.length > 0 ? availableWidth / xCategories.length : 0;
  const needsScroll = naturalCellW < MIN_CELL_WIDTH && xCategories.length > 0;
  const cellWidth = needsScroll ? MIN_CELL_WIDTH : naturalCellW;
  const totalInnerW = cellWidth * xCategories.length;
  const svgWidth = needsScroll ? yLabelWidth + totalInnerW + helperMetrics.padding.right : w;

  const userHeight = parseInt(options?.heatmapHeight?.[currentDevice]);

  const cellHeight =
    yCategories.length > 0
      ? userHeight
        ? (userHeight - helperMetrics.padding.top - helperMetrics.padding.bottom) / yCategories.length
        : Math.min(Math.max(totalInnerW / (xCategories.length || 1), helperMetrics.minCellSize), helperMetrics.maxCellSize)
      : 40;

  const calculatedInnerH = yCategories.length > 0 ? yCategories.length * cellHeight : 200;

  const chartHeight = userHeight || calculatedInnerH + helperMetrics.padding.top + helperMetrics.padding.bottom;

  return {
    needsScroll,
    svgWidth,
    chartHeight,
    cellWidth,
    cellHeight,
    innerWidth: totalInnerW > 0 ? totalInnerW : Math.max(availableWidth, 20),
    innerHeight: Math.max(calculatedInnerH, 20),
    yLabelWidth,
  };
};

/**
 * Handle different download types
 */
export const handleHeatmapDownload = (downloadType, columnBarData, svgRef) => {
  if (!downloadType) return;

  if (downloadType === 'csv') {
    const headers = ['label', 'group', 'value'];
    const rows = (columnBarData || []).map((d) => [
      `"${(d.label || '').toString().replace(/"/g, '""')}"`,
      `"${(d.group || '').toString().replace(/"/g, '""')}"`,
      `"${(d.value || '').toString().replace(/"/g, '""')}"`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'heatmap-chart.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  if (downloadType === 'png') {
    downloadPNG(svgRef.current, 'heatmap');
  }

  if (downloadType === 'json') {
    const blob = new Blob([JSON.stringify({ columnBarData }, null, 2)], {
      type: 'application/json',
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'heatmap-chart.json';
    link.click();
  }
};
