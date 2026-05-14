import { useEffect, useRef, useState } from 'react';
import { downloadCSV, downloadJSON, downloadPNG, formatValue, useChartDimensions, useFrontendDevice } from '../../../../utils/barchatFunction';

const VerticalBarChart = ({ attributes, device }) => {
  const { columnBarData = [], options = {}, styles = {}, themeStyle } = attributes;

  const wrapperRef = useRef(null);
  const svgRef = useRef(null);
  const tooltipRef = useRef(null);
  const padding = { top: 40, right: 30, bottom: 70, left: 70 };

  const minBarWidth = 60;
  const barGap = 20;

  // RESIZE LOGIC Chat height
  const frontendDevice = useFrontendDevice();
  const devices = device || frontendDevice;
  const dimensions = useChartDimensions(wrapperRef, {
    barChartHeight: options?.barChartHeight?.[devices] ?? options?.barChartHeight?.desktop,
  });

  const [containerWidth, setContainerWidth] = useState(0);
  
  // Container width পরিমাপ করার জন্য ResizeObserver
  useEffect(() => {
    if (!wrapperRef.current) return;

    const ro = new ResizeObserver(([entry]) => {
      setContainerWidth(Math.floor(entry.contentRect.width));
    });

    ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, []);

  const availableWidth = containerWidth - padding.left - padding.right;

  const autoBarWidth = columnBarData.length > 0 ? (availableWidth - barGap * (columnBarData.length - 1)) / columnBarData.length : minBarWidth;

  const barWidth = autoBarWidth > minBarWidth ? autoBarWidth : minBarWidth;
  const labelMaxLength = Math.max(4, Math.min(18, Math.floor((barWidth + barGap) / 7)));
  const maxValue = Math.max(...columnBarData?.map((data) => data.value), 0);
  const chartHeight = Math.max(0, dimensions?.height - padding.top - padding.bottom);
  const totalChartWidth = columnBarData.length * barWidth + (columnBarData.length - 1) * barGap;
  const totalChartContentWidth = totalChartWidth + padding.left + padding.right;
  const svgWidth = Math.max(totalChartContentWidth, containerWidth);

  const chartOffsetX = containerWidth > totalChartContentWidth ? (containerWidth - totalChartContentWidth) / 2 : 0;
  const axisEndX = padding.left + totalChartWidth;

  //grid config
  const gridCount = 10;
  const safeMaxValue = maxValue || 10;
  const gridLines = Array.from({ length: gridCount + 1 }, (_, i) => {
    const value = (safeMaxValue / gridCount) * i;
    const y = padding.top + (chartHeight - (value / safeMaxValue) * chartHeight);
    return { y, value };
  });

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
      {/*Svg */}
      <div
        ref={wrapperRef}
        className="bpl-chart-Width"
        style={{
          position: 'relative',
          overflowX: 'auto',
          overflowY: 'hidden',
          margin: '0 auto',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <svg ref={svgRef} width={svgWidth} height={dimensions?.height} style={{ display: 'block', margin: '0 auto' }}>
          <g transform={`translate(${chartOffsetX}, 0)`}>
            {/* Horizontal Grid Lines */}
            {gridLines.map((g, i) => (
              <g key={i}>
                {options.showGrid && g.value !== 0 && (
                  <line x1={padding.left} y1={g.y} x2={axisEndX + 20} y2={g.y} stroke={styles?.gridColor} strokeDasharray="4 4" opacity="0.4" strokeWidth="1" shapeRendering="crispEdges" />
                )}
                {/* Grid value */}
                <text x={padding.left - 10} y={g.y + 4} textAnchor="end" fontSize="11" fill={styles?.valueColor} className="grid-value">
                  {Math.round(g.value)}
                </text>
              </g>
            ))}

            {/* Y Axis */}
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={dimensions?.height - padding.bottom + 1}
              stroke={styles?.axisLineColor}
              strokeWidth="2"
              opacity="0.3"
              shapeRendering="crispEdges"
            />

            {/* X Axis */}
            <line
              x1={padding.left}
              y1={dimensions?.height - padding.bottom}
              x2={axisEndX + 20}
              y2={dimensions?.height - padding.bottom}
              stroke={styles?.axisLineColor}
              strokeWidth="2"
              opacity="0.3"
              shapeRendering="crispEdges"
            />

            {/* Bars */}
            {columnBarData.map((item, index) => {
              const barHeight = maxValue === 0 ? 0 : (item.value / maxValue) * chartHeight;
              const x = padding.left + index * (barWidth + barGap) + barGap / 2;
              const y = padding.top + (chartHeight - barHeight);
              const centerX = x + barWidth / 2;
              const labelText = String(item?.label ?? '');
              const truncatedLabel = labelText.length > labelMaxLength ? `${labelText.slice(0, Math.max(1, labelMaxLength - 3))}...` : labelText;

              return (
                <g key={index} onMouseMove={(e) => handleMouseMove(e, item)} onMouseLeave={handleMouseLeave}>
                  {/* Bar */}
                  <rect x={x} y={y} width={barWidth} height={barHeight} fill={item.color || '#4f46e5'} rx={Number(options?.borderRadius) || 0} />

                  {/* Value */}
                  {options?.showValues && (
                    <text x={centerX} y={y - 8} textAnchor="middle" fontSize="12" fill={styles?.valueColor} fontWeight="500">
                      {formatValue(item?.value, maxValue, options?.valueDisplay)}
                    </text>
                  )}
                  {/* Label */}
                  <text x={centerX} y={dimensions?.height - padding.bottom + 25} 
									textAnchor="middle" fontSize="12" fill={styles?.valueColor} className="barchartLabel">
                    <title>{labelText}</title>
                    {truncatedLabel}
                  </text>
                </g>
              );
            })}

            {/* X-Axis Label */}
            {options?.chartLabelShow && (
              <text x={padding.left + totalChartWidth / 2} y={dimensions?.height - padding.bottom + 55} 
							textAnchor="middle" fill={styles?.textColor} className="bpbc-barchat-x-axis-label">
                {options?.xAxisLabel}
              </text>
            )}
            {/* Y-Axis Label */}
            {options?.chartLabelShow && (
              <text
                transform={`rotate(-90 ${padding.left - 40} ${padding.top + chartHeight / 2})`}
                x={padding.left - 40}
                y={padding.top + chartHeight / 2}
                textAnchor="middle"
                fill={styles?.textColor}
                className="bpbc-barchat-y-axis-label"
              >
                {options?.yAxisLabel}
              </text>
            )}
          </g>
        </svg>
        {/* frontend Show  Toolstip */}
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

export default VerticalBarChart;
