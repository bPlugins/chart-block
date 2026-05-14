import { useRef, useEffect, useState } from 'react';
import { downloadCSV, downloadJSON, downloadPNG, formatValue, useFrontendDevice } from '../../../../utils/barchatFunction';

const HorizontalBarChart = ({ attributes }) => {
  const { columnBarData = [], options = {}, styles = {}, themeStyle } = attributes;
  const svgRef = useRef(null);
  const wrapperRef = useRef(null);
  const tooltipRef = useRef(null);
  const frontendDevice = useFrontendDevice();
  const isMobile = frontendDevice === 'mobile';
  const isTablet = frontendDevice === 'tablet';
  const padding = {
    top: 50,
    right: isMobile ? 72 : isTablet ? 58 : 40,
    bottom: isMobile ? 76 : 70,
    left: isMobile ? 110 : isTablet ? 130 : 150,
  };
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    if (!wrapperRef.current) return;

    const ro = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });

    ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, []);

  const barThickness = 30;
  const barGap = 16;
  const maxValue = Math.max(...columnBarData.map((d) => d.value), 0);
  const safeMaxValue = maxValue || 1;
  const minPlotWidth = isMobile ? 360 : isTablet ? 450 : 560;
  const svgWidth = Math.max(containerWidth, padding.left + padding.right + minPlotWidth);
  const usableWidth = Math.max(0, svgWidth - padding.left - padding.right);
  const chartHeight = padding.top + columnBarData.length * (barThickness + barGap) + padding.bottom;
  const centerY = padding.top + (chartHeight - padding.top - padding.bottom) / 2;

  const gridCount = isMobile ? 4 : isTablet ? 6 : 10;
  const axisTickFontSize = isMobile ? 10 : 11;
  const categoryLabelMaxLength = isMobile ? 12 : isTablet ? 15 : 20;
  //download
  const [downloadType, setDownloadType] = useState('');
  const handleDownload = () => {
    if (!downloadType) return;

    switch (downloadType) {
      case 'csv':
        downloadCSV(columnBarData, themeStyle, 'bar');
        break;

      case 'json':
        downloadJSON(columnBarData, 'bar');
        break;

      case 'png':
        downloadPNG(svgRef, 'bar');
        break;

      default:
        break;
    }
  };

  //Tooltip Function
  const [tooltip, setTooltip] = useState({
    visible: false,
    x: 0,
    y: 0,
    label: '',
    value: 0,
    color: '#888',
  });

  // Mouse move handler for tooltip positioning
  const handleMouseMove = (e, point) => {
    const wrapper = wrapperRef.current;
    const tooltipEl = tooltipRef.current;
    if (!wrapper) return;

    const rect = wrapper.getBoundingClientRect();

    let x = e.clientX - rect.left + wrapper.scrollLeft + 12;
    let y = e.clientY - rect.top + wrapper.scrollTop - 12;
    let flipped = false;

    if (tooltipEl) {
      const tooltipWidth = tooltipEl.offsetWidth;
      const tooltipHeight = tooltipEl.offsetHeight;

      const maxX = wrapper.scrollLeft + wrapper.clientWidth - tooltipWidth - 8;

      const minX = wrapper.scrollLeft + 8;

      x = Math.max(minX, Math.min(x, maxX));

      if (y - tooltipHeight < 8) {
        y = e.clientY - rect.top + wrapper.scrollTop + 16;
        flipped = true;
      }
    }

    setTooltip({
      visible: true,
      x,
      y,
      flipped,
      label: point.label,
      value: point.value,
      color: point.color,
    });
  };
  const handleMouseLeave = () => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div className="bpl-vertical-wapper">
      {/* header  */}
      {options?.chartTitleShow && <h2 className="bpbc-barchat-title"> {options?.chartTitle}</h2>}
      {/* SUBTILE */}
      {options?.groupSubTitleShow && <h3 className="bar-subtitle-h3">{options?.chartSubTitle}</h3>}
      {/*label Show*/}
      {options?.showLegend && (
        <div className="column-legend">
          {columnBarData?.map((data, index) => (
            <div key={index} className="column-legend-item">
              <div className="column-legend-color" style={{ backgroundColor: data.color }} />
              <span className="column-legend-text">{data.label}</span>
            </div>
          ))}
        </div>
      )}
      {/* Download  */}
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
      <div ref={wrapperRef} style={{ overflowX: 'auto', position: 'relative', margin: '0 auto' }} className="bpl-chart-Width">
        <svg ref={svgRef} width={svgWidth} height={chartHeight}>
          {/* GRID + VALUES */}
          {Array.from({ length: gridCount + 1 }).map((_, i) => {
            const value = (safeMaxValue / gridCount) * i;
            const x = padding.left + (value / safeMaxValue) * usableWidth;

            return (
              <g key={i}>
                {options.showGrid && (
                  <line
                    x1={x}
                    y1={padding.top}
                    x2={x}
                    y2={chartHeight - padding.bottom}
                    stroke={styles?.gridColor}
                    opacity="0.4"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    className="barchartLabel"
                  />
                )}
                <text
                  x={x}
                  y={chartHeight - padding.bottom + 18}
                  textAnchor="middle"
                  fontSize={axisTickFontSize}
                  fill={styles?.valueColor}
                  className="barchartLabel"
                >
                  {Math.round(value)}
                </text>
              </g>
            );
          })}

          {/* AXIS */}
          <line x1={padding.left} y1={padding.top} x2={padding.left} y2={chartHeight - padding.bottom} stroke={styles?.axisLineColor} strokeWidth="2" />

          <line x1={padding.left} y1={chartHeight - padding.bottom} x2={padding.left + usableWidth} y2={chartHeight - padding.bottom} 
					stroke={styles?.axisLineColor} strokeWidth="2" />

          {/* BARS */}
          {columnBarData.map((item, index) => {
            const barLength = maxValue === 0 ? 0 : Math.max(0, (item.value / maxValue) * usableWidth);
            const y = padding.top + index * (barThickness + barGap);
            const labelText = String(item?.label ?? '');
            const categoryLabel = labelText.length > categoryLabelMaxLength ? `${labelText.slice(0, Math.max(1, categoryLabelMaxLength - 3))}...` : labelText;
            const valueX = Math.min(padding.left + barLength + 8, padding.left + usableWidth - 6);
            const valueAnchor = valueX >= padding.left + usableWidth - 6 ? 'end' : 'start';

            return (
              <g key={index} onMouseMove={(e) => handleMouseMove(e, item)} onMouseLeave={handleMouseLeave}>
                {/* LABEL */}
                <text x={padding.left - 10} y={y + barThickness / 2} textAnchor="end" dominantBaseline="middle" 
								fontSize="12" fill={styles?.valueColor} className="barchartLabel">
                  <title>{labelText}</title>
                  {categoryLabel}
                </text>

                {/* BAR */}
                <rect x={padding.left} y={y} width={barLength} height={barThickness} fill={item.color} rx={Number(options?.borderRadius) || 0} />

                {/* VALUE */}
                {options.showValues && (
                  <text x={valueX} y={y + barThickness / 2} textAnchor={valueAnchor} dominantBaseline="middle" fontSize="12" fontWeight="500"
                    className="barchartLabel"
                    fill={styles?.valueColor}>
                    {formatValue(item.value, maxValue, options.valueDisplay)}
                  </text>
                )}
              </g>
            );
          })}

          {/* AXIS LABELS */}
          {options.chartLabelShow && (
            <>
              {/* X Axis Label (bottom center) */}
              <text x={padding.left + usableWidth / 2} y={chartHeight - padding.top + 35} textAnchor="middle" fill={styles.textColor}
                className="bpbc-barchat-x-axis-label"
              >
                {options.xAxisLabel}
              </text>

              {/* Y Axis Label (left, rotated top-bottom) */}
              <text
                x={padding.left - 110}
                y={centerY}
                textAnchor="middle"
                dominantBaseline="middle"
                transform={`rotate(-90 ${padding.left - 110} ${centerY})`}
                fill={styles.textColor}
                className="bpbc-barchat-y-axis-label"
              >
                {options.yAxisLabel}
              </text>
            </>
          )}
        </svg>

        {/* TOOLTIP */}
        <div
          ref={tooltipRef}
          className={`tools-tip-wapper ${!tooltip.visible ? 'hiding' : ''}`}
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: tooltip.flipped ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
          }}
        >
          <div className="tools-top-label">{tooltip.label}</div>
          <div className="tools-top-value-section">
            <div className="tools-top-value-checkBox" style={{ backgroundColor: tooltip.color }} />
            <div>{formatValue(tooltip?.value, maxValue, options?.valueDisplay)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorizontalBarChart;
