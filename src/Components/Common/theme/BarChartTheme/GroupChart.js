import { useRef, useState, useCallback, useMemo, useEffect } from 'react';
import { downloadCSV, downloadJSON, downloadPNG, getNiceStep, useUnifiedDevice } from '../../../../utils/groupchartFunction';

const GroupChart = ({ attributes, device }) => {
  const { options, categories = [], series = [], dataPoints = [] } = attributes;

  const wrapperRef = useRef(null);
  const svgRef = useRef(null);
  const tooltipRef = useRef(null);

  /*SORT*/
  const sortedCategories = useMemo(() => [...categories].sort((a, b) => a.order - b.order), [categories]);

  const sortedSeries = useMemo(() => [...series].sort((a, b) => a.order - b.order), [series]);

  /*  DOWNLOAD  */
  const [downloadType, setDownloadType] = useState('');
  const handleDownload = () => {
    if (!downloadType) return;

    if (downloadType === 'csv') downloadCSV(sortedCategories, sortedSeries, dataPoints, 'group');
    if (downloadType === 'png') downloadPNG(svgRef.current, 'group');
    if (downloadType === 'json') downloadJSON({ categories, series, dataPoints }, 'group');
  };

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
  const tickStep = getNiceStep(maxValue / 10);
  const yAxisMax = maxValue === 0 ? tickStep : Math.ceil(maxValue / tickStep) * tickStep;

  const yScale = (v) => innerHeight - (v / yAxisMax) * innerHeight;

  const yTicks = useMemo(() => {
    const t = [];
    for (let v = 0; v <= yAxisMax; v += tickStep) t.push(v);
    return t;
  }, [yAxisMax, tickStep]);

  /* DATA MAP */
  const dataMap = useMemo(() => {
    const map = {};
    dataPoints.forEach((d) => (map[`${d.category_id}-${d.series_id}`] = d.value));
    return map;
  }, [dataPoints]);

  const categoryTotals = useMemo(() => {
    const totals = {};
    dataPoints.forEach((d) => {
      totals[d.category_id] = (totals[d.category_id] || 0) + d.value;
    });
    return totals;
  }, [dataPoints]);

  const formatDisplayValue = (value, categoryId) => {
    const mode = options?.valueDisplay || 'number';
    if (mode === 'percent') {
      const total = categoryTotals[categoryId] || 0;
      return total === 0 ? '0%' : `${((value / total) * 100).toFixed(1)}%`;
    }
    return value;
  };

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
    <div className="group-two-wrapper">
      <div className="chart-container">
        {/* HEADER */}
        <div className="chart-header">
          {options?.groupChartTitleShow && (
            <>
              <h2 className="chart-h2">{options?.chartTitle}</h2>
            </>
          )}
          {/* SUBTILE */}
          {options?.groupSubTitleShow && <h3 className="chart-subtitle-h3">{options?.chartSubTitle}</h3>}
          {/* LEGEND */}
          {options?.groupShowLegend && (
            <>
              <div className="legend">
                {sortedSeries.map((series) => (
                  <div key={series.id} className="legend-item">
                    <div
                      className="legend-color"
                      style={{
                        backgroundColor: series.color,
                      }}
                    />
                    <span className="legend-series-name">{series.name}</span>
                  </div>
                ))}
              </div>
            </>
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
        </div>

        {/* SVG WRAPPER */}
        <div
          ref={wrapperRef}
          className="group-svg-wrapper"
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
              <line className="axis-line" x1="0" y1={innerHeight} x2={innerWidth} y2={innerHeight} stroke="#e5e7eb" strokeWidth="2" />
              <line className="axis-line" x1="0" y1="0" x2="0" y2={innerHeight} stroke="#e5e7eb" strokeWidth="2" />

              {/* GRID + Y LABEL */}
              {yTicks.map((v) => (
                <g key={v}>
                  {options?.groupGridShow && v !== 0 && (
                    <line className="grid-line" x1="0" x2={innerWidth} y1={yScale(v)} y2={yScale(v)} stroke="#9da6b9" strokeDasharray="4 4" opacity="0.4" strokeWidth="1.5" />
                  )}
                  <text className="y-label" x={-6} y={yScale(v)} textAnchor="end" dominantBaseline="middle" fontSize="12">
                    {v}
                  </text>
                </g>
              ))}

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
                            y={yScale(value)}
                            width={barWidth}
                            height={innerHeight - yScale(value)}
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
                          {options?.groupValue && (
                            <text className="group-value" x={x + barWidth / 2} y={yScale(value) - 6} textAnchor="middle" fontSize="12" fill="#111" fontWeight="500" pointerEvents="none">
                              {formatDisplayValue(value, cat.id)}
                            </text>
                          )}
                        </>
                      );
                    })}

                    {/* CATEGORY LABEL */}
                    <text className="category-label" x={ci * categoryWidth + categoryWidth / 2} y={innerHeight + 28} textAnchor="middle" fontSize="13">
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
              className="group-tooltip"
              style={{
                position: 'absolute',
                left: tooltip.x,
                top: tooltip.y,
                pointerEvents: 'none',
                zIndex: 999,
              }}
            >
              <div className="group-tools-wapper">
                <span className="group-tooltip-checkbox" style={{ background: tooltip.color }} />
                <span className="group-tooltip-title">{tooltip.category}</span>
              </div>

              <span className="group-labelsValue">
                {tooltip.label}: {formatDisplayValue(tooltip.value, tooltip.categoryId)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupChart;
