import { useEffect, useMemo, useRef, useState } from 'react';
import { getFrontendDevice } from '../../../../utils/stackedFunction';
import { getUniqueAxes, getHeatmapColor, getContrastTextColor, getHeatmapMetrics, getHeatmapColorStops, calculateHeatmapLayout, handleHeatmapDownload } from './heatmapHelpers';

const HeatmapChart = ({ attributes = {}, device }) => {
  const { columnBarData = [], options = {}, styles = {} } = attributes;

  const currentDevice = device ? device.toLowerCase() : getFrontendDevice();

  const containerRef = useRef(null);
  const scrollRef = useRef(null);
  const svgRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [tooltip, setTooltip] = useState(null);
  const [animate, setAnimate] = useState(false);
  const [downloadType, setDownloadType] = useState('');

  // Colors for gradient (from options or default)
  const colorStops = useMemo(() => getHeatmapColorStops(options), [options?.heatmapColors, options?.colorScale]);

  // Unique ID for gradient to avoid conflicts in editor
  const gradientId = useMemo(() => `heatmapGradient-${Math.random().toString(36).substr(2, 9)}`, [colorStops]);

  // Minimum cell width to keep labels readable
  const MIN_CELL_WIDTH = currentDevice === 'mobile' ? 40 : currentDevice === 'tablet' ? 50 : 60;

  // Min / Max values
  const { minValue, maxValue } = useMemo(() => {
    if (!columnBarData || columnBarData.length === 0) return { minValue: 0, maxValue: 100 };
    const values = columnBarData.map((d) => d.value);
    return {
      minValue: Math.min(...values),
      maxValue: Math.max(...values),
    };
  }, [columnBarData]);

  // Handle duplicate entries for UX: automatically suffix label so they show up as new columns
  const processedData = useMemo(() => {
    const seen = {};
    return (columnBarData || []).map((d) => {
      const key = `${d.label}__${d.group}`;
      if (seen[key]) {
        seen[key]++;
        return { ...d, label: `${d.label} (${seen[key]})` };
      } else {
        seen[key] = 1;
        return d;
      }
    });
  }, [columnBarData]);

  // Extract unique axes using processed data
  const { xCategories, yCategories } = useMemo(() => getUniqueAxes(processedData), [processedData]);

  // Responsive resize
  useEffect(() => {
    const ro = new ResizeObserver((entries) => {
      if (!entries[0]) return;
      setContainerWidth(Math.floor(entries[0].contentRect.width));
    });
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  // Entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Determine if labels should be rotated globally to set padding correctly
  const isRotatedGlobal = useMemo(() => {
    const rawWidth = options?.heatmapWidth?.[currentDevice];
    const isPercentage = typeof rawWidth === 'string' && rawWidth.includes('%');
    const userWidth = parseInt(rawWidth);
    const w = isPercentage || isNaN(userWidth) || userWidth <= 0 ? containerWidth || 600 : userWidth;

    const fs = styles?.legendLabelTypo?.fontSize?.[currentDevice] || (currentDevice === 'desktop' ? 12 : currentDevice === 'tablet' ? 11 : 9);

    const maxLabelLen = Math.max(...xCategories.map((c) => c.toString().length), 0);
    const estLabelW = maxLabelLen * (fs * 0.6);

    const cellW = xCategories.length > 0 ? (w - 100) / xCategories.length : 100;
    return xCategories.length > 8 || cellW < estLabelW + 20;
  }, [xCategories, containerWidth, currentDevice, options?.heatmapWidth, styles?.legendLabelTypo]);

  // Calculate dynamic top padding based on max label length when rotated
  const topPaddingDynamic = useMemo(() => {
    if (!isRotatedGlobal) return null;
    const maxLen = Math.max(...xCategories.map((c) => c.toString().length), 0);
    const fs = styles?.legendLabelTypo?.fontSize?.[currentDevice] || (currentDevice === 'desktop' ? 12 : currentDevice === 'tablet' ? 11 : 9);

    const estimatedWidth = maxLen * (fs * 0.65);
    const neededHeight = Math.ceil(estimatedWidth * 0.707);
    return Math.max(neededHeight + 35, currentDevice === 'desktop' ? 100 : 80);
  }, [xCategories, isRotatedGlobal, currentDevice, styles?.legendLabelTypo]);

  // Responsive helper metrics with dynamic padding support
  const helperMetrics = useMemo(() => getHeatmapMetrics(currentDevice, isRotatedGlobal, topPaddingDynamic), [currentDevice, isRotatedGlobal, topPaddingDynamic]);

  // Determine if scrolling is needed and calculate dimensions
  const { needsScroll, svgWidth, chartHeight, cellWidth, cellHeight, yLabelWidth } = useMemo(
    () =>
      calculateHeatmapLayout({
        options,
        styles,
        currentDevice,
        containerWidth,
        yCategories,
        xCategories,
        helperMetrics,
        MIN_CELL_WIDTH,
      }),
    [containerWidth, helperMetrics, xCategories, yCategories, MIN_CELL_WIDTH, options?.heatmapWidth, options?.heatmapHeight, styles, currentDevice]
  );

  // Build value lookup map
  const valueMap = useMemo(() => {
    const map = {};
    (processedData || []).forEach((d) => {
      map[`${d.label}__${d.group}`] = d;
    });
    return map;
  }, [processedData]);

  // Download logic
  const handleDownload = () => handleHeatmapDownload(downloadType, columnBarData, svgRef);

  // Tooltip handlers
  const handleCellEnter = (xCat, yCat, value, e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setTooltip({
      x,
      y,
      xCat,
      yCat,
      value,
      isRightSide: x > rect.width * 0.7,
      isBottomSide: y > rect.height * 0.7,
      isTopSide: y < 40,
    });
  };

  const handleCellLeave = () => setTooltip(null);

  if (!columnBarData || columnBarData.length === 0) return null;

  const spacing = options?.cellSpacing ?? 2;
  const isCircle = options?.cellShape === 'circle';
  const isRounded = options?.cellShape === 'rounded';

  const valueFormat = options?.valueFormat || 'number';

  // Format cell value based on selected format
  const getFormattedValue = (rawValue) => {
    if (valueFormat === 'percent') {
      const range = maxValue - minValue;
      const pct = range > 0 ? ((rawValue - minValue) / range) * 100 : 0;
      return `${Math.round(pct)}%`;
    }
    return rawValue;
  };

  const showLegend = options?.showLegend !== false;
  const svgHeightTotal = showLegend ? chartHeight + 60 : chartHeight;

  const svgContent = (
    <svg
      ref={svgRef}
      width={svgWidth}
      height={svgHeightTotal}
      viewBox={`0 0 ${svgWidth} ${svgHeightTotal}`}
      preserveAspectRatio="xMinYMid meet"
      className="heatmap-chart-svg"
      style={{ minWidth: svgWidth }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          {colorStops.map((color, i) => (
            <stop key={i} offset={`${(i / (colorStops.length - 1)) * 100}%`} stopColor={color} />
          ))}
        </linearGradient>
      </defs>

      <g transform={`translate(${yLabelWidth}, ${helperMetrics.padding.top})`}>
        {/* Y-Axis Labels */}
        {options?.showYAxis !== false &&
          yCategories.map((yCat, yi) => (
            <text key={`y-${yi}`} x={-10} y={yi * cellHeight + cellHeight / 2} textAnchor="end" dominantBaseline="central" className="heatmap-y-label">
              {yCat}
            </text>
          ))}

        {/* X-Axis Labels */}
        {options?.showXAxis !== false &&
          xCategories.map((xCat, xi) => {
            const labelLength = xCat.toString().length;
            const fs = styles?.legendLabelTypo?.fontSize?.[currentDevice] || helperMetrics.fontSize.axisLabel;
            const estWidth = labelLength * (parseInt(fs) * 0.6);
            const isRotated = xCategories.length > 8 || cellWidth < estWidth + 20;
            const xPos = xi * cellWidth + cellWidth / 2;
            const yPos = isRotated ? -5 : -10;
            return (
              <text
                key={`x-${xi}`}
                x={xPos}
                y={yPos}
                dx={isRotated ? '5' : '0'}
                dy={isRotated ? '-5' : '0'}
                textAnchor={isRotated ? 'start' : 'middle'}
                className="heatmap-x-label"
                transform={isRotated ? `rotate(-45, ${xPos}, ${yPos})` : undefined}
              >
                {xCat}
              </text>
            );
          })}

        {/* Heatmap Cells */}
        {yCategories.map((yCat, yi) =>
          xCategories.map((xCat, xi) => {
            const dataPoint = valueMap[`${xCat}__${yCat}`];
            if (!dataPoint) return null;

            const bgColor = getHeatmapColor(dataPoint, minValue, maxValue, colorStops);

            const contrastTextColor = getContrastTextColor(bgColor);
            const textColor = styles?.valueColor || contrastTextColor;
            const cellIndex = yi * xCategories.length + xi;

            const rectW = cellWidth - spacing;
            const rectH = cellHeight - spacing;
            const rx = isCircle ? Math.min(rectW, rectH) / 2 : isRounded ? 4 : 0;

            const valFs = styles?.valueTypo?.fontSize?.[currentDevice] || helperMetrics.fontSize.cellValue;
            const fontH = parseInt(valFs);
            const displayValue = getFormattedValue(dataPoint.value);
            const fontW = fontH * 0.7 * displayValue.toString().length;

            return (
              <g
                key={`cell-${xi}-${yi}`}
                className="heatmap-cell-group"
                style={{
                  opacity: options?.animation === false || animate ? 1 : 0,
                  transition: options?.animation !== false ? `opacity 0.4s ease ${cellIndex * 15}ms` : 'none',
                }}
                onMouseEnter={(e) => handleCellEnter(xCat, yCat, dataPoint.value, e)}
                onMouseMove={(e) => handleCellEnter(xCat, yCat, dataPoint.value, e)}
                onMouseLeave={handleCellLeave}
              >
                <rect x={xi * cellWidth + spacing / 2} y={yi * cellHeight + spacing / 2} width={Math.max(rectW, 1)} height={Math.max(rectH, 1)} rx={rx} fill={bgColor} className="heatmap-cell" />
                {options?.showValues !== false && rectW > fontW && rectH > fontH + 4 && (
                  <text
                    x={xi * cellWidth + cellWidth / 2}
                    y={yi * cellHeight + cellHeight / 2}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="heatmap-cell-value"
                    style={{ fill: textColor }}
                  >
                    {displayValue}
                  </text>
                )}
              </g>
            );
          })
        )}

        {/* Legend */}
        {showLegend && (
          <g transform={`translate(0, ${yCategories.length * cellHeight + 40})`}>
            <text x={0} y={15} className="heatmap-x-label" textAnchor="start">
              {minValue}
            </text>
            <rect x={40} y={0} width={Math.max(svgWidth - yLabelWidth - 120, 100)} height={15} fill={`url(#${gradientId})`} rx={2} />
            <text x={Math.max(svgWidth - yLabelWidth - 75, 145)} y={15} className="heatmap-x-label" textAnchor="start">
              {maxValue}
            </text>
          </g>
        )}
      </g>
    </svg>
  );

  return (
    <div
      ref={containerRef}
      className="bcHeatmapChartWapper"
      style={{
        width: options?.heatmapWidth?.[currentDevice] || '100%',
        backgroundColor: styles?.backgroundColor || 'transparent',
        padding: currentDevice === 'mobile' ? '20px' : currentDevice === 'tablet' ? '16px' : '24px',
      }}
    >
      <div className="chart-header">
        {options?.groupChartTitleShow && <h2 className="chart-h2">{options?.chartTitle}</h2>}
        {options?.groupSubTitleShow && <h3 className="chart-subtitle-h3">{options?.chartSubTitle}</h3>}

        {options?.downloadButton && (
          <div className="chart-download-row">
            <select className="chart-download-select" value={downloadType} onChange={(e) => setDownloadType(e.target.value)}>
              <option disabled value="">
                Select Format
              </option>
              <option value="csv">CSV</option>
              <option value="png">PNG</option>
              <option value="json">JSON</option>
            </select>
            <button className="chart-download-btn" disabled={!downloadType} onClick={handleDownload}>
              Download
            </button>
          </div>
        )}
      </div>

      {needsScroll ? (
        <div ref={scrollRef} className="heatmap-scroll-container">
          {svgContent}
        </div>
      ) : (
        svgContent
      )}

      {tooltip && (
        <div
          className="heatmap-tooltip"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: `translate(${tooltip.isRightSide ? '-100%' : '0%'}, ${tooltip.isBottomSide ? '-100%' : '0%'}) translate(${tooltip.isRightSide ? -12 : 12}px, ${
              tooltip.isBottomSide ? -12 : tooltip.isTopSide ? 12 : -12
            }px)`,
          }}
        >
          <div className="heatmap-tooltip-row">
            <span className="heatmap-tooltip-label">{tooltip.xCat}</span>
            <span className="heatmap-tooltip-sep">×</span>
            <span className="heatmap-tooltip-label">{tooltip.yCat}</span>
          </div>
          <div className="heatmap-tooltip-value">{getFormattedValue(tooltip.value)}</div>
        </div>
      )}
    </div>
  );
};

export default HeatmapChart;
