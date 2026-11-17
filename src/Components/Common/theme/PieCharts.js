import { useMemo, useRef, useState } from 'react';
import { downloadCSV, downloadJSON, downloadPNG } from '../../../utils/barchatFunction';

const PieCharts = ({ attributes }) => {
  const svgRef = useRef(null);

  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, data: null });

  const { options = {}, columnBarData = [], styles, themeStyle } = attributes;
  const chartSize = options?.pieChartSize || 250;

  const padding = 125;
  const totalSize = (chartSize + padding) * 2;

  const chartDimensions = {
    width: totalSize,
    height: totalSize,
    centerX: chartSize + padding,
    centerY: chartSize + padding,
  };

  const radius = chartSize;
  const innerRadius = options?.donutMode ? radius * (options?.donutThickness / 100) : 0;

  const total = useMemo(() => columnBarData?.reduce((sum, item) => sum + item.value, 0), [columnBarData]);

  // --- Tooltip Logic Start ---

  const handleMouseMove = (e, item) => {
    // svgRef সরাসরি ব্যবহার করা সবচেয়ে নিরাপদ
    const container = svgRef.current?.closest('.bc-PieChartswrapper');
    if (!container) return;

    const rect = container.getBoundingClientRect();

    // মাউস এবং টাচ উভয় ক্ষেত্রেই clientX/Y পাওয়া যায়
    // যদি e.touches থাকে (মোবাইল), তবে প্রথম টাচ পয়েন্ট নিবে
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    setTooltip({
      show: true,
      x: clientX - rect.left,
      y: clientY - rect.top,
      data: item,
      color: item.color,
    });
  };

  const handleMouseLeave = () => {
    setTooltip({ ...tooltip, show: false });
  };
  // --- Tooltip Logic End ---

  const totalItems = columnBarData?.length;
  const isInside = options?.labelPosition === 'inside';
  const showOnlyPercentageInside = isInside && totalItems > 5;

  const segments = useMemo(() => {
    let currentAngle = options?.isSemiCircle ? -Math.PI : ((options?.startAngle || 0) * Math.PI) / 180; //  -Math.PI /2 dilei kaj hobe veritacal

    const angleSpan = options?.isSemiCircle ? Math.PI : 2 * Math.PI;

    return columnBarData?.map((item, index) => {
      const percentage = total ? (item.value / total) * 100 : 0;
      const angle = (percentage / 100) * angleSpan;

      const startAngle = currentAngle;
      const endAngle = startAngle + angle;
      const midAngle = startAngle + angle / 2;

      const isExploded = options?.explodedSegments?.includes(index);
      const explodeOffset = isExploded ? options?.explodeDistance : 0;

      const offsetX = Math.cos(midAngle) * explodeOffset;
      const offsetY = Math.sin(midAngle) * explodeOffset;

      currentAngle += angle;
      return {
        ...item,
        percentage,
        startAngle,
        endAngle,
        midAngle,
        offsetX,
        offsetY,
      };
    });
  }, [columnBarData, total, options?.startAngle, options?.explodeDistance, options?.explodedSegments, options?.isSemiCircle]);

  const createArc = (startAngle, endAngle, outerR, innerR, offsetX, offsetY) => {
    const cx = chartDimensions.centerX + offsetX;
    const cy = chartDimensions.centerY + offsetY;

    const x1 = cx + outerR * Math.cos(startAngle);
    const y1 = cy + outerR * Math.sin(startAngle);
    const x2 = cx + outerR * Math.cos(endAngle);
    const y2 = cy + outerR * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

    if (innerR <= 0) {
      return `M ${cx} ${cy} L ${x1} ${y1} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    }

    const x3 = cx + innerR * Math.cos(endAngle);
    const y3 = cy + innerR * Math.sin(endAngle);
    const x4 = cx + innerR * Math.cos(startAngle);
    const y4 = cy + innerR * Math.sin(startAngle);

    return `M ${x1} ${y1} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 ${largeArc} 0 ${x4} ${y4} Z`;
  };

  const getLabelPosition = (midAngle, offsetX, offsetY, isOutside) => {
    const labelRadius = isOutside ? radius + 45 : (radius + innerRadius) / 2;

    let x = chartDimensions.centerX + offsetX + labelRadius * Math.cos(midAngle);
    let y = chartDimensions.centerY + offsetY + labelRadius * Math.sin(midAngle);

    if (options?.isSemiCircle && !isOutside) {
      const topLimit = chartDimensions.centerY - radius + 20;
      const bottomLimit = chartDimensions.centerY - 20;

      if (y > bottomLimit) y = bottomLimit;
      if (y < topLimit) y = topLimit;
    }

    return { x, y };
  };

  const [downloadType, setDownloadType] = useState('');
  const handleDownload = () => {
    if (!downloadType) return;

    switch (downloadType) {
      case 'csv':
        downloadCSV(columnBarData, themeStyle, 'pie');
        break;

      case 'json':
        downloadJSON(columnBarData, 'pie');
        break;

      case 'png':
        downloadPNG(svgRef, 'pie');
        break;

      default:
        break;
    }
  };

  const viewBoxHeight = options?.isSemiCircle ? totalSize / 2 + padding : totalSize;

  return (
    <div className="bc-PieChartswrapper">
      <div className="pieChartSection" style={{ maxWidth: `${totalSize}px` }}>
        <svg ref={svgRef} viewBox={`0 0 ${totalSize} ${viewBoxHeight}`} className="pieChartSvg">
          {segments.map((segment, index) => {
            return (
              <g
                key={index}
                onMouseMove={(e) => handleMouseMove(e, segment)}
                onMouseLeave={handleMouseLeave}
                onTouchStart={(e) => handleMouseMove(e, segment)}
                onTouchEnd={handleMouseLeave}
                className="pieChartSvgbar"
              >
                <path
                  d={createArc(segment.startAngle, segment.endAngle, radius, innerRadius, segment.offsetX, segment.offsetY)}
                  fill={segment.color}
                  stroke="#fff"
                  strokeWidth={options?.borderSpacing}
                  className="pieChartPath"
                />
                {options?.labelPosition !== 'none' && (
                  <g>
                    {options?.labelPosition === 'outside' && (
                      <line
                        x1={chartDimensions.centerX + segment.offsetX + radius * 0.95 * Math.cos(segment.midAngle)}
                        y1={chartDimensions.centerY + segment.offsetY + radius * 0.95 * Math.sin(segment.midAngle)}
                        x2={chartDimensions.centerX + segment.offsetX + (radius + 25) * Math.cos(segment.midAngle)}
                        y2={chartDimensions.centerY + segment.offsetY + (radius + 25) * Math.sin(segment.midAngle)}
                        stroke={segment.color}
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    )}

                    {(() => {
                      const labelPos = getLabelPosition(segment.midAngle, segment.offsetX, segment.offsetY, options?.labelPosition === 'outside');

                      const renderDisplayValue = (value, percentage) => {
                        const displayMode = options?.pieValueDisplay || 'percentage';
                        if (displayMode === 'number') {
                          return value;
                        }
                        if (displayMode === 'both') {
                          return `${value} (${percentage.toFixed(1)}%)`;
                        }
                        return `${percentage.toFixed(1)}%`;
                      };

                      return (
                        <text x={labelPos.x} y={labelPos.y} textAnchor="middle" fill={`${styles?.pieLabelColor}`} className="bc-legend-label">
                          {options?.showlabel && !showOnlyPercentageInside && (
                            <tspan x={labelPos.x + Math.cos(segment.midAngle) * 10} dy="-0.2em" className="bc-legend-label-text">
                              {segment.label}
                            </tspan>
                          )}
                          <tspan x={labelPos.x} dy="1.2em" className="tspanValue">
                            {renderDisplayValue(segment.value, segment.percentage)}
                          </tspan>
                        </text>
                      );
                    })()}
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* --- Tooltip UI --- */}
      {tooltip.show && (
        <div
          className="pie-custom-tooltip"
          style={{
            top: tooltip.y - 10, // মাউসের ১০ পিক্সেল উপরে
            left: tooltip.x,
          }}
        >
          <div className="pie-tooltip-data">{tooltip.data?.label}</div>
          <div className="tools-top-value-section">
            <div className="tools-top-value-pie-checkBox" style={{ backgroundColor: tooltip.color }} />
            <div className="toolstip-value">
              {(() => {
                const displayMode = options?.pieValueDisplay || 'percentage';
                if (displayMode === 'number') return tooltip.data?.value;
                if (displayMode === 'both') return `${tooltip.data?.value} (${tooltip.data?.percentage.toFixed(1)}%)`;
                return `${tooltip.data?.percentage.toFixed(1)}%`;
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Legend section */}
      <div className="bc-PieChartsLegend">
        <div className="bc-PieChartsLegendHeader">
          {options?.chartTitleShow && <h3 className="bc-PieChartsLegendH2">{options?.chartTitle} </h3>}
          {options?.groupSubTitleShow && <p className="bc-PieChartsLegendSub">{options?.chartSubTitle}</p>}
          {/* Download  */}
          {options?.downloadButton && (
            <div className="chart-download-row row">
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
        {options?.pieShowLegend && (
          <div className="bc-PieChartsLegendScroll">
            {columnBarData?.map((item, index) => (
              <div className="bc-PieChartsLegendlist" key={index}>
                <div className="bc-legendSection">
                  <div
                    className="bc-legendSectionColor"
                    style={{
                      backgroundColor: item.color,
                    }}
                  />
                  <div className="bc-legendSectionText">
                    <span className="bc-legendSectionLabel">{item.label}</span>
                    <span className="bc-legendSectionValue">
                      {(() => {
                        const displayMode = options?.pieValueDisplay || 'percentage';
                        const percentage = total ? (item.value / total) * 100 : 0;
                        if (displayMode === 'number') return item.value;
                        if (displayMode === 'percentage') return `${percentage.toFixed(1)}%`;
                        return `${percentage.toFixed(1)}%`;
                      })()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PieCharts;
