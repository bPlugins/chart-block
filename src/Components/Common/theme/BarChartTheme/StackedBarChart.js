import { useMemo, useRef, useState, useEffect } from 'react';
import { dedupeData, getFrontendDevice } from '../../../../utils/stackedFunction';
import { downloadCSV, downloadJSON, downloadPNG } from '../../../../utils/groupchartFunction';

const StackedBarChart = ({ attributes, device }) => {
  const { categories = [], series = [], dataPoints = [], options } = attributes;

  const wrapRef = useRef(null);
  const svgRef = useRef(null);
  const tooltipRef = useRef(null);

  const [width, setWidth] = useState(800);
  const [tooltip, setTooltip] = useState(null);

  //widght useEffect
  useEffect(() => {
    if (!wrapRef.current) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.floor(e.contentRect.width)));
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  
  const data = useMemo(() => dedupeData(dataPoints), [dataPoints]);

  const valueMap = useMemo(() => {
    const map = {};
    data.forEach((d) => {
      map[`${d.category_id}_${d.series_id}`] = d.value; //output: "january_electronics": 40,
    });
    return map;
  }, [data]);

  const maxTotal = useMemo(() => {
    const totals = {};
    dataPoints.forEach((p) => {
      totals[p.category_id] = (totals[p.category_id] || 0) + (Number(p.value) || 0);
    });
    return Math.max(...Object.values(totals), 0);
  }, [dataPoints]);

  const stackPadding = { top: 20, right: 20, bottom: 60, left: 50 };
  const currentDevice = device ? device.toLowerCase() : getFrontendDevice();
  const height = Number(options?.groupChartHeight?.[currentDevice]) || 360;
  const chartWidthPercent = Number(options?.groupChartWidth?.[currentDevice]) || 100;
  const innerHeight = height - stackPadding.top - stackPadding.bottom;

  const minGroupW = 70;
  const contentWidth = categories.length * minGroupW + 120;
  const containerBasedWidth = (width * chartWidthPercent) / 100;
  const svgWidth = Math.max(containerBasedWidth, contentWidth);

  const innerWidth = svgWidth - stackPadding.left - stackPadding.right;

  const safeCategoryCount = Math.max(categories.length, 1); //main.max use kar hoyche je categories na thakle error na dei
  const stepX = innerWidth / safeCategoryCount;

  const barWidth = stepX * 0.6;
  const safeMaxTotal = maxTotal > 0 ? maxTotal : 1;
  const scaleY = (value) => innerHeight - (value / safeMaxTotal) * innerHeight;

  const gridCount = 5;

  //stackBarGap
  const GapStackBar = options?.stackBarSpace ? 2 : 0;

  //download
  const [downloadType, setDownloadType] = useState('');
  const handleDownload = () => {
    if (!downloadType) return;

    switch (downloadType) {
      case 'csv':
        downloadCSV(categories, series, dataPoints, 'stack');
        break;

      case 'png':
        downloadPNG(svgRef.current, 'stack');
        break;

      case 'json':
        downloadJSON({ categories, series, dataPoints }, 'stack');
        break;

      default:
        break;
    }
    // reset dropdown after download
    setDownloadType('');
  };

  //Toostip
  const TOOLTIP_WIDTH = 180;
  const TOOLTIP_HEIGHT = 120;

  const handleTooltipMove = (e, category, series, valueMap) => {
    if (!wrapRef.current) return;

    const rect = wrapRef.current.getBoundingClientRect();
    const scrollLeft = wrapRef.current.scrollLeft;

    // মাউসের লোকাল পজিশন বের করা
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // টুলটিপ পজিশন: মাউস থেকে ১২ পিক্সেল ডানে
    let x = mouseX + scrollLeft + 12;
    let y = mouseY - TOOLTIP_HEIGHT - 12;

    // স্ক্রিনের ডান পাশ দিয়ে টুলটিপ বের হয়ে যাচ্ছে কি না চেক করা
    // scrollLeft + rect.width হলো বর্তমান দৃশ্যমান এলাকার শেষ সীমানা
    const visibleRightEdge = scrollLeft + rect.width;

    if (x + TOOLTIP_WIDTH > visibleRightEdge - 10) {
      // যদি ডান পাশে জায়গা না থাকে, তবে বারের বাম পাশে দেখাবে
      x = mouseX + scrollLeft - TOOLTIP_WIDTH - 12;
    }

    // বাম পাশের সীমানা চেক (যদি খুব বেশি বামে চলে যায়)
    if (x < scrollLeft + 5) {
      x = scrollLeft + 5;
    }

    // উপরের সীমানা চেক (যদি উপরে জায়গা না থাকে, মাউসের নিচে দেখাবে)
    if (y < 8) {
      y = mouseY + 20;
    }

    const rows = series.map((s) => ({
      name: s.name,
      color: s.color,
      value: valueMap[`${category.id}_${s.id}`] || 0,
    }));

    setTooltip({
      x,
      y,
      category: category.name,
      rows,
    });
  };
  return (
    <div className="bchart-stacked-main-wapper">
      {/* TITLE */}
      {options?.groupChartTitleShow && <h3 className="stacked-chart-title">{options?.chartTitle}</h3>}
      {/* SUBTILE */}
      {options?.groupSubTitleShow && <h3 className="stacked-subtitle-h3">{options?.chartSubTitle}</h3>}
      {/*LEGEND */}
      {options?.groupShowLegend && (
        <div className="stacked-chart-legend">
          {series.map((s) => (
            <div key={s.id} className="stacked-chart-legend-item">
              <span className="stacked-chart-legend-color" style={{ backgroundColor: s.color }}></span>
              <span className="stacked-chart-legend-label">{s.name}</span>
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
      {/* Svg Wapper */}
      <div style={{ position: 'relative' }}>
        <div ref={wrapRef} className="stack-svg-wapper" style={{ maxWidth: `${chartWidthPercent}%` }}>
          <svg ref={svgRef} width={svgWidth} height={height} xmlns="http://www.w3.org/2000/svg">
            {/* Grid + Y labels */}
            {[...Array(gridCount + 1)].map((_, i) => {
              const value = (maxTotal / gridCount) * i;
              const y = stackPadding.top + scaleY(value);
              return (
                <g key={`grid-${i}`}>
                  {options?.groupGridShow && value !== 0 && (
                    <line
                      x1={stackPadding.left}
                      y1={y}
                      x2={svgWidth - stackPadding.right}
                      y2={y}
                      stroke="#e5e7eb"
                      strokeDasharray="4 4"
                      vectorEffect="non-scaling-stroke"
                      className="stack-grid-line"
                      opacity="0.5"
                    />
                  )}
                  <text x={stackPadding.left - 8} y={y + 4} textAnchor="end" fontSize="12" fill="#6b7280" className="stack-axios">
                    {Math.round(value)}
                  </text>
                </g>
              );
            })}

            {/* Axis */}
            <line x1={stackPadding.left} y1={stackPadding.top - 1} x2={stackPadding.left} y2={height - stackPadding.bottom + 1} stroke="#111" strokeWidth="2" className="stack-axios-line" />
            <line
              x1={stackPadding.left}
              y1={height - stackPadding.bottom}
              x2={svgWidth - stackPadding.right}
              y2={height - stackPadding.bottom}
              stroke="#111"
              strokeWidth="2"
              className="stack-axios-line"
            />

            {/* Bars */}
            {categories.map((c, i) => {
              let stack = 0;
              const x = stackPadding.left + stepX * i + (stepX - barWidth) / 2;
              const categoryTotal = series.reduce((sum, s) => {
                return sum + (valueMap[`${c.id}_${s.id}`] || 0);
              }, 0);

              return (
                <g key={c.id} onMouseLeave={() => setTooltip(null)} onMouseMove={(e) => handleTooltipMove(e, c, series, valueMap)}>
                  {series.map((s) => {
                    const barValue = valueMap[`${c.id}_${s.id}`] || 0;
                    const y0 = stack;
                    stack += barValue;
                    const rawHeight = scaleY(y0) - scaleY(stack);
                    const segHeight = Math.max(rawHeight - GapStackBar, 0);
                    const y = stackPadding.top + scaleY(stack) + GapStackBar / 2;
                    const percent = categoryTotal > 0 ? Math.round((barValue / categoryTotal) * 100) : 0;

                    return (
                      <g key={s.id}>
                        <rect x={x} y={y} width={barWidth} height={segHeight} fill={s.color} ry={Number(options?.stackBorderRadius) || 0} />

                        {/* % INSIDE BAR SEGMENT */}
                        {options?.valueDisplay === 'percent' && segHeight > 14 && options?.stackedValue && (
                          <text x={x + barWidth / 2} y={y + segHeight / 2 + 4} textAnchor="middle" fontSize="11" fill="#fff" fontWeight="500" pointerEvents="none" className="stack-label">
                            {percent}%
                          </text>
                        )}
                      </g>
                    );
                  })}
                  {/* TOTAL VALUE */}
                  {options?.valueDisplay === 'number' && options?.stackedValue && (
                    <text x={x + barWidth / 2} y={stackPadding.top + scaleY(stack) - 6} textAnchor="middle" fontSize="12" fill="#111" fontWeight="600" className="stack-value">
                      {stack}
                    </text>
                  )}
                  {/* X label */}
                  <text x={x + barWidth / 2} y={height - stackPadding.bottom + 20} textAnchor="middle" fontSize="12" fill="#6b7280" className="stack-label" dy="10">
                    {c.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* toostip */}

          {tooltip && (
            <div
              ref={tooltipRef}
              className="stack-tooltip"
              style={{
                left: tooltip.x,
                top: tooltip.y,
              }}
            >
              <div className="stack-tooltip-title">{tooltip.category}</div>

              {tooltip.rows.map((r, i) => (
                <div key={i} className="stack-tooltip-row">
                  <span className="stack-tooltip-dot" style={{ background: r.color }} />
                  <span className="stack-tooltip-name">{r.name}</span>
                  <strong className="stack-tooltip-value">{r.value}</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StackedBarChart;
