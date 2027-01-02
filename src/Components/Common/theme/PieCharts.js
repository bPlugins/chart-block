import { useMemo, useRef, useState } from 'react';

const PieCharts = ({ attributes }) => {
  const svgRef = useRef(null);

  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, data: null });

  const { options = {}, columnBarData = [], styles } = attributes;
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
    let currentAngle = ((options?.startAngle || 0) * Math.PI) / 180; //  -Math.PI /2 dilei kaj hobe veritacal

    const angleSpan = 2 * Math.PI;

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
  }, [columnBarData, total, options?.startAngle, options?.explodeDistance, options?.explodedSegments]);

  const createArc = (startAngle, segmentEnd, outerR, offsetX, offsetY) => {
    // An arc that ends where it starts draws nothing, so a 100% part stops a hair before the full circle.
    const endAngle = Math.min(segmentEnd, startAngle + 2 * Math.PI - 0.0001);
    const cx = chartDimensions.centerX + offsetX;
    const cy = chartDimensions.centerY + offsetY;

    const x1 = cx + outerR * Math.cos(startAngle);
    const y1 = cy + outerR * Math.sin(startAngle);
    const x2 = cx + outerR * Math.cos(endAngle);
    const y2 = cy + outerR * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

    return `M ${cx} ${cy} L ${x1} ${y1} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  };

  const getLabelPosition = (midAngle, offsetX, offsetY, isOutside) => {
    const labelRadius = isOutside ? radius + 45 : radius / 2;

    const x = chartDimensions.centerX + offsetX + labelRadius * Math.cos(midAngle);
    const y = chartDimensions.centerY + offsetY + labelRadius * Math.sin(midAngle);

    return { x, y };
  };


  const viewBoxHeight = totalSize;

  return (
    <div className="bc-PieChartswrapper">
      <div className="pieChartSection bcb-pieChartSection" style={{ maxWidth: `${totalSize}px` }}>
        <svg ref={svgRef} viewBox={`0 0 ${totalSize} ${viewBoxHeight}`} className="pieChartSvg bcb-pieChartSvg">
          {segments.map((segment, index) => {
            return (
              <g
                key={index}
                onMouseMove={(e) => handleMouseMove(e, segment)}
                onMouseLeave={handleMouseLeave}
                onTouchStart={(e) => handleMouseMove(e, segment)}
                onTouchEnd={handleMouseLeave}
                className="pieChartSvgbar bcb-pieChartSvgbar"
              >
                <path
                  d={createArc(segment.startAngle, segment.endAngle, radius, segment.offsetX, segment.offsetY)}
                  fill={segment.color}
                  stroke="#fff"
                  strokeWidth={options?.borderSpacing}
                  className="pieChartPath bcb-pieChartPath"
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

                      const renderDisplayValue = (percentage) => `${percentage.toFixed(1)}%`;

                      return (
                        <text x={labelPos.x} y={labelPos.y} textAnchor="middle" fill={`${styles?.pieLabelColor}`} className="bc-legend-label">
                          {!showOnlyPercentageInside && (
                            <tspan x={labelPos.x + Math.cos(segment.midAngle) * 10} dy="-0.2em" className="bc-legend-label-text">
                              {segment.label}
                            </tspan>
                          )}
                          <tspan x={labelPos.x} dy="1.2em" className="tspanValue bcb-tspanValue">
                            {renderDisplayValue(segment.percentage)}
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
          className="pie-custom-tooltip bcb-pie-custom-tooltip"
          style={{
            top: tooltip.y - 10, // মাউসের ১০ পিক্সেল উপরে
            left: tooltip.x,
          }}
        >
          <div className="pie-tooltip-data bcb-pie-tooltip-data">{tooltip.data?.label}</div>
          <div className="tools-top-value-section bcb-tools-top-value-section">
            <div className="tools-top-value-pie-checkBox bcb-tools-top-value-pie-checkBox" style={{ backgroundColor: tooltip.color }} />
            <div className="toolstip-value bcb-toolstip-value">
              {`${tooltip.data?.percentage.toFixed(1)}%`}
            </div>
          </div>
        </div>
      )}

      {/* Legend section */}
      <div className="bc-PieChartsLegend">
        <div className="bc-PieChartsLegendHeader">
          {options?.chartTitleShow && <h3 className="bc-PieChartsLegendH2">{options?.chartTitle} </h3>}
          {options?.groupSubTitleShow && <p className="bc-PieChartsLegendSub">{options?.chartSubTitle}</p>}
        </div>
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
                    {`${(total ? (item.value / total) * 100 : 0).toFixed(1)}%`}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PieCharts;
