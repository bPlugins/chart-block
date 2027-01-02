import { useRef, useState, useCallback, useMemo, useEffect } from 'react';
import { cleanNumber, getNiceStep, useUnifiedDevice } from '../../../../utils/groupchartFunction';

const GroupChart = ({ attributes, device }) => {
  const { options, categories = [], series = [], dataPoints = [] } = attributes;

  const wrapperRef = useRef(null);
  const svgRef = useRef(null);
  const tooltipRef = useRef(null);

  /*SORT*/
  const sortedCategories = useMemo(() => [...categories].sort((a, b) => a.order - b.order), [categories]);

  const sortedSeries = useMemo(() => [...series].sort((a, b) => a.order - b.order), [series]);


  /* DIMENSIONS  */
  const currentDevice = useUnifiedDevice(device);

  const svgHeight = options?.groupChartHeight?.[currentDevice] ?? options?.groupChartHeight?.desktop ?? 500;

  const [containerWidth, setContainerWidth] = useState(800);

  useEffect(() => {
    if (!wrapperRef.current) return;
    const ro = new ResizeObserver(([e]) => setContainerWidth(Math.floor(e.contentRect.width)));
    ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, []);

  const padding = {
    top: Math.max(20, svgHeight * 0.08),
    right: 50,
    bottom: Math.max(40, svgHeight * 0.16),
    left: 50,
  };

  const containerInnerWidth = containerWidth - padding.left - padding.right;

  const innerHeight = svgHeight - padding.top - padding.bottom;

  /* FIXED BAR CONFIG  */
  const fixedBarWidth = 35;
  const barGap = 12;

  const barsPerCategory = sortedSeries.length;
  const requiredInnerWidth = sortedCategories.length * (barsPerCategory * fixedBarWidth + barGap);
  const isScrollable = requiredInnerWidth > containerInnerWidth;

  const innerWidth = isScrollable ? requiredInnerWidth : containerInnerWidth;

  /* SCALE */
  const safeBarsPerCategory = Math.max(barsPerCategory || 0, 1);
  const maxValue = dataPoints.length > 0 ? Math.max(...dataPoints.map((d) => d.value)) : 100;
  // Negative values hang below the zero line. Without any, yAxisMin is 0 and the axis starts at the bottom.
  const minValue = Math.min(0, ...dataPoints.map((d) => d.value));
  const tickStep = getNiceStep(Math.max(maxValue, -minValue) / 10);
  const yAxisMin = minValue < 0 ? Math.floor(minValue / tickStep) * tickStep : 0;
  const yAxisTop = maxValue > 0 ? Math.ceil(maxValue / tickStep) * tickStep : 0;
  const yAxisMax = yAxisTop === yAxisMin ? tickStep : yAxisTop;

  const yScale = (v) => innerHeight - ((v - yAxisMin) / (yAxisMax - yAxisMin)) * innerHeight;

  const yTicks = useMemo(() => {
    const t = [];
    for (let v = yAxisMin; v <= yAxisMax; v += tickStep) t.push(v);
    return t;
  }, [yAxisMin, yAxisMax, tickStep]);

  /* DATA MAP */
  const dataMap = useMemo(() => {
    const map = {};
    dataPoints.forEach((d) => (map[`${d.category_id}-${d.series_id}`] = d.value));
    return map;
  }, [dataPoints]);

  /* TOOLTIP  */
  const [tooltip, setTooltip] = useState({
    visible: false,
    x: 0,
    y: 0,
  });

  const onMove = useCallback((e, payload) => {
    const wrapper = wrapperRef.current;
    const tooltipEl = tooltipRef.current;
    if (!wrapper) return;

    const rect = wrapper.getBoundingClientRect();

    // মাউসের লোকাল পজিশন (স্ক্রল সহ)
    const mouseX = e.clientX - rect.left + wrapper.scrollLeft;
    const mouseY = e.clientY - rect.top + wrapper.scrollTop;

    // ডিফল্ট পজিশন: মাউস থেকে ডানে ১০px এবং উপরে ১০px
    let x = mouseX + 10;
    let y = mouseY - 10;

    if (tooltipEl) {
      const tooltipWidth = tooltipEl.offsetWidth;
      const tooltipHeight = tooltipEl.offsetHeight;
      const containerWidth = wrapper.clientWidth;
      const containerHeight = wrapper.clientHeight;
      const scrollL = wrapper.scrollLeft;
      const scrollT = wrapper.scrollTop;

      // ১. ডান পাশের লিমিট চেক (যদি ডানে জায়গা না থাকে, বামে সরান)
      if (x + tooltipWidth > scrollL + containerWidth) {
        x = mouseX - tooltipWidth - 10;
      }

      // ২. বাম পাশের লিমিট চেক (যদি বামেও জায়গা না থাকে, তবে একদম শুরুতে আটকে দিন)
      if (x < scrollL) {
        x = scrollL + 5;
      }

      // ৩. উপরের লিমিট চেক (মাউসের উপরে জায়গা না থাকলে মাউসের নিচে দেখান)
      if (y < scrollT) {
        y = mouseY + 20;
      }

      if (y + tooltipHeight > scrollT + containerHeight) {
        y = mouseY - tooltipHeight - 10;
      }

      // Top clamp after bottom adjustment
      if (y < scrollT) {
        y = scrollT + 5;
      }
    }

    setTooltip({
      visible: true,
      x,
      y,
      categoryId: payload.categoryId,
      ...payload,
    });
  }, []);

  const onLeave = () => setTooltip({ visible: false });

  return (
    <div className="group-two-wrapper bcb-group-two-wrapper">
      <div className="chart-container bcb-chart-container">
        {/* HEADER */}
        <div className="chart-header bcb-chart-header">
          {options?.groupChartTitleShow && (
            <>
              <h2 className="chart-h2 bcb-chart-h2">{options?.chartTitle}</h2>
            </>
          )}
          {/* SUBTILE */}
          {options?.groupSubTitleShow && <h3 className="chart-subtitle-h3 bcb-chart-subtitle-h3">{options?.chartSubTitle}</h3>}
          {/* LEGEND */}
          <>
            <div className="legend bcb-legend">
              {sortedSeries.map((series) => (
                <div key={series.id} className="legend-item bcb-legend-item">
                  <div
                    className="legend-color bcb-legend-color"
                    style={{
                      backgroundColor: series.color,
                    }}
                  />
                  <span className="legend-series-name bcb-legend-series-name">{series.name}</span>
                </div>
              ))}
            </div>
          </>
        </div>

        {/* SVG WRAPPER */}
        <div
          ref={wrapperRef}
          className="group-svg-wrapper bcb-group-svg-wrapper"
          style={{
            height: svgHeight,
            overflowX: isScrollable ? 'auto' : 'hidden',
            overflowY: 'hidden',
            position: 'relative',
          }}
        >
          <svg
            ref={svgRef}
            width={innerWidth + padding.left + padding.right}
            height={svgHeight}
            viewBox={`0 0 ${innerWidth + padding.left + padding.right} ${svgHeight}`}
            preserveAspectRatio="xMinYMin meet"
          >
            <g transform={`translate(${padding.left},${padding.top})`}>
              {/* AXIS */}
              <line className="axis-line bcb-axis-line" x1="0" y1={innerHeight} x2={innerWidth} y2={innerHeight} stroke="#e5e7eb" strokeWidth="2" />
              <line className="axis-line bcb-axis-line" x1="0" y1="0" x2="0" y2={innerHeight} stroke="#e5e7eb" strokeWidth="2" />

              {/* GRID + Y LABEL */}
              {yTicks.map((v) => (
                <g key={v}>
                  {v !== 0 && (
                    <line className="grid-line bcb-grid-line" x1="0" x2={innerWidth} y1={yScale(v)} y2={yScale(v)} stroke="#9da6b9" strokeDasharray="4 4" opacity="0.4" strokeWidth="1.5" />
                  )}
                  <text className="y-label bcb-y-label" x={-6} y={yScale(v)} textAnchor="end" dominantBaseline="middle" fontSize="12">
                    {cleanNumber(v)}
                  </text>
                </g>
              ))}

              {/* ZERO LINE, when bars hang below it */}
              {yAxisMin < 0 && <line className="axis-line bcb-axis-line" x1="0" y1={yScale(0)} x2={innerWidth} y2={yScale(0)} stroke="#e5e7eb" strokeWidth="2" />}

              {/* BARS */}
              {sortedCategories.map((cat, ci) => {
                const categoryWidth = isScrollable ? safeBarsPerCategory * fixedBarWidth + barGap : innerWidth / sortedCategories.length;

                const barWidth = isScrollable ? fixedBarWidth : (categoryWidth * 0.7) / safeBarsPerCategory;

                const totalGroupWidth = barWidth * safeBarsPerCategory;
                const groupOffset = (categoryWidth - totalGroupWidth) / 2;

                const labelMaxLength = Math.max(4, Math.min(20, Math.floor(categoryWidth / 7)));
                const labelText = String(cat.name || '');
                const truncatedLabel = labelText.length > labelMaxLength ? `${labelText.slice(0, Math.max(1, labelMaxLength - 3))}...` : labelText;

                return (
                  <g key={cat.id}>
                    {sortedSeries.map((s, si) => {
                      const value = dataMap[`${cat.id}-${s.id}`] ?? 0;

                      const x = ci * categoryWidth + groupOffset + si * barWidth;

                      return (
                        <>
                          <rect
                            key={s.id}
                            x={x}
                            y={yScale(Math.max(value, 0))}
                            width={barWidth}
                            height={Math.abs(yScale(0) - yScale(value))}
                            fill={s.color}
                            style={{ cursor: 'pointer' }}
                            rx={options?.groupBorderRadius}
                            onMouseMove={(e) =>
                              onMove(e, {
                                category: cat.name,
                                categoryId: cat.id,
                                label: s.name,
                                value,
                                color: s.color,
                              })
                            }
                            onMouseLeave={onLeave}
                          />

                          {/* VALUE ON TOP */}
                        </>
                      );
                    })}

                    {/* CATEGORY LABEL */}
                    <text className="category-label bcb-category-label" x={ci * categoryWidth + categoryWidth / 2} y={innerHeight + 28} textAnchor="middle" fontSize="13">
                      <title>{labelText}</title>
                      {truncatedLabel}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {tooltip.visible && (
            <div
              ref={tooltipRef}
              className="group-tooltip bcb-group-tooltip"
              style={{
                position: 'absolute',
                left: tooltip.x,
                top: tooltip.y,
                pointerEvents: 'none',
                zIndex: 999,
              }}
            >
              <div className="group-tools-wapper bcb-group-tools-wapper">
                <span className="group-tooltip-checkbox bcb-group-tooltip-checkbox" style={{ background: tooltip.color }} />
                <span className="group-tooltip-title bcb-group-tooltip-title">{tooltip.category}</span>
              </div>

              <span className="group-labelsValue bcb-group-labelsValue">
                {tooltip.label}: {tooltip.value}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupChart;
