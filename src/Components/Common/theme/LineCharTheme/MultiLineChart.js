import { useMemo, useState, useEffect, useRef } from 'react';
import { getFrontendDevice } from '../../../../utils/stackedFunction';

const MultiLineChart = ({ categories, series, dataPoints, attributes, device }) => {
  const { options = {}, styles = {} } = attributes;
  const containerRef = useRef(null);
  const svgRef = useRef(null);

  const [tooltip, setTooltip] = useState({
    show: false,
    x: 0,
    y: 0,
    data: null,
  });
  const [containerWidth, setContainerWidth] = useState(0);

  // ResizeObserver
  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Data processing (Sorting and Mapping)
  const processedData = useMemo(() => {
    return [...categories]
      .sort((a, b) => a.order - b.order)
      .map((cat) => {
        const values = [...series]
          .sort((a, b) => a.order - b.order)
          .map((s) => {
            const point = dataPoints.find((p) => p.category_id === cat.id && p.series_id === s.id);
            return point ? point.value : 0;
          });
        return { categoryName: cat.name, values, id: cat.id };
      });
  }, [categories, series, dataPoints]);

  const currentDevice = device ? device.toLowerCase() : getFrontendDevice();

  const height = Number(options?.multChartHeight?.[currentDevice] ?? 400);

  const padding = {
    top: 20,
    right: 50,
    bottom: currentDevice === 'mobile' ? (processedData.length >= 5 ? 110 : 60) : processedData.length > 8 ? 110 : 60,
    left: 50,
  };

  const minPointGap = 60;
  const requiredWidth = processedData.length * minPointGap;
  const finalSvgWidth = Math.max(containerWidth, requiredWidth);
  const innerHeight = height - padding.top - padding.bottom;

  const { minValue, maxValue } = useMemo(() => {
    const allValues = (dataPoints ?? [])?.map((p) => p.value);
    return {
      minValue: Math.min(0, ...allValues),
      maxValue: Math.max(10, ...allValues),
    };
  }, [dataPoints]);

  const innerWidth = finalSvgWidth - padding.left - padding.right;
  const xScale = processedData.length > 1 ? innerWidth / (processedData.length - 1) : innerWidth / 2;

  const range = maxValue - minValue || 1;
  const yScale = innerHeight / range;

  // Line Style Function (Dashed/Dotted)
  const getStrokeDashArray = () => {
    switch (options?.lineChartStyle) {
      case 'dashed':
        return '8,4';
      case 'dotted':
        return '2,4';
      default:
        return 'none';
    }
  };

  // Path generatePath (Linear, Step, Smooth)
  const generatePath = (values) => {
    if (values.length === 0) return '';
    const points = values.map((value, index) => ({
      x: index * xScale,
      y: innerHeight - (value - minValue) * yScale,
    }));

    if (options?.curveType === 'step') {
      return points
        .map((point, i) => {
          if (i === 0) return `M ${point.x} ${point.y}`;
          return `H ${point.x} V ${point.y}`;
        })
        .join(' ');
    }

    if (options?.curveType === 'smooth') {
      let path = `M ${points[0].x} ${points[0].y}`;
      for (let i = 0; i < points.length - 1; i++) {
        const curr = points[i];
        const next = points[i + 1];
        const cX1 = curr.x + (next.x - curr.x) * (options?.tension || 0.4);
        const cX2 = next.x - (next.x - curr.x) * (options?.tension || 0.4);
        path += ` C ${cX1} ${curr.y}, ${cX2} ${next.y}, ${next.x} ${next.y}`;
      }
      return path;
    }

    return points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
  };

  const renderPoint = (x, y, color, key) => <circle key={key} cx={x} cy={y} r={5} fill={color} stroke="#fff" strokeWidth="2" />;

  //Grid value
  const gridCount = 5;

  const yGridValues = useMemo(() => {
    const range = maxValue - minValue;
    const step = range / gridCount;

    return Array.from({ length: gridCount + 1 }, (_, i) => minValue + step * i);
  }, [minValue, maxValue]);


  //ToolsTip
  const handleMouseMove = (e) => {
    if (!svgRef.current || !containerRef.current || !xScale || processedData.length === 0) return;

    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    const mouseX = clientX - rect.left;
    const mouseY = clientY - rect.top;

    // পজিশন ক্যালকুলেশন (Padding বাদ দিয়ে)
    let index = Math.round((mouseX - padding.left) / xScale);

    // ইন্ডেক্স লিমিট চেক
    if (index < 0) index = 0;
    if (index >= processedData.length) index = processedData.length - 1;

    const data = processedData[index];

    // গ্রিড লাইনের সাথে হুবহু মিল রাখার জন্য snapX
    const snapX = Math.round(index * xScale) + 0.5;

    // Tooltip position logic
    const tooltipWidth = 150;
    const tooltipHeight = series.length * 20 + 50;
    let xPos = mouseX + 15;
    let yPos = mouseY + 15;

    if (mouseX + tooltipWidth + 30 > finalSvgWidth) {
      xPos = mouseX - tooltipWidth - 20;
    }
    if (yPos + tooltipHeight > innerHeight + padding.top) {
      yPos = mouseY - tooltipHeight - 15;
    }

    setTooltip({
      show: true,
      x: xPos,
      y: yPos,
      centerX: snapX, // এটি এখন গ্রিড লাইনের সাথে এলাইন হবে
      data,
    });
  };

  // metood 2
  // const handleMouseMove = (e) => {
  //   if (!svgRef.current || !containerRef.current || !xScale || processedData.length === 0) return;

  //   const svg = svgRef.current;
  //   const rect = svg.getBoundingClientRect();
  //   const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  //   // mouseY আর প্রয়োজন নেই কারণ আমরা পজিশন ফিক্সড করে দেব

  //   const mouseX = clientX - rect.left;
  //   let index = Math.round((mouseX - padding.left) / xScale);

  //   if (index < 0) index = 0;
  //   if (index >= processedData.length) index = processedData.length - 1;

  //   const data = processedData[index];
  //   const snapX = Math.round(index * xScale); // পয়েন্টের একদম মাঝখানে স্ন্যাপ করবে

  //   // টুলটিপের X পজিশন ফিক্সড করা (পয়েন্টের ডানে বা বামে)
  //   const tooltipWidth = 160;
  //   let xPos = snapX + padding.left + 20; // পয়েন্ট থেকে ২০ পিক্সেল ডানে

  //   // যদি চার্টের একদম শেষে থাকে, তবে টুলটিপ বামে দেখাবে
  //   if (xPos + tooltipWidth > finalSvgWidth) {
  //     xPos = snapX + padding.left - tooltipWidth - 20;
  //   }

  //   // --- গুরুত্বপূর্ণ অংশ: Y পজিশন ফিক্সড করা ---
  //   // মাউস যেখানেই থাকুক, টুলটিপ বক্সটি চার্টের উপরের অংশে স্থির থাকবে
  //   const yPos = padding.top + 10;

  //   setTooltip({
  //     show: true,
  //     x: xPos,
  //     y: yPos,
  //     centerX: snapX,
  //     data,
  //   });
  // };

  const handleMouseLeave = () => {
    setTooltip({ ...tooltip, show: false });
  };

  return (
    <div className="bclineChartMinWapper" ref={containerRef}>
      {/* HEADER */}
      <div className="line-chart-header bcb-line-chart-header">
        {options?.groupChartTitleShow && (
          <>
            <h2 className="line-chart-h2 bcb-line-chart-h2">{options?.chartTitle}</h2>
          </>
        )}
        {/* SUBTILE */}
        {options?.groupSubTitleShow && <h3 className="line-chart-subtitle-h3 bcb-line-chart-subtitle-h3">{options?.chartSubTitle}</h3>}
      </div>


      {/* Legend */}
      <div className="line-column-legend bcb-line-column-legend">
        {series?.map((data, index) => (
          <div key={index} className="column-legend-item bcb-column-legend-item">
            <div className="column-legend-color bcb-column-legend-color" style={{ backgroundColor: data.color }} />
            <span className="column-legend-text bcb-column-legend-text">{data.name}</span>
          </div>
        ))}
      </div>

      <div
        className="lineChartSvgWapper bcb-lineChartSvgWapper"
        style={{
          position: 'relative',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${finalSvgWidth} ${height}`}
          width={finalSvgWidth}
          height={height}
          preserveAspectRatio="xMidYMid meet"
          className="lineChartSvg bcb-lineChartSvg"
          // Mouse event
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onTouchMove={handleMouseMove}
          onTouchStart={handleMouseMove}
          onTouchEnd={handleMouseLeave}
        >
          <g transform={`translate(${padding.left}, ${padding.top})`}>
            {/* Y-Axis Grid & Labels */}
            {yGridValues.map((val, i) => {
              const y = Math.round(innerHeight - (val - minValue) * yScale + 0.5);
              return (
                <g key={i}>
                  <line
                    x1={0}
                    y1={y}
                    x2={Math.round(innerWidth)}
                    y2={y}
                    stroke="#a7acb0"
                    strokeWidth="1"
                    opacity="1"
                    vectorEffect="non-scaling-stroke"
                    shapeRendering="crispEdges"
                    className="lineChartAxios bcb-lineChartAxios"
                  />
                  <text x={-15} y={y} textAnchor="end" alignmentBaseline="middle" className="lineChartAxisText bcb-lineChartAxisText">
                    {Math.round(val)}
                  </text>
                </g>
              );
            })}

            {/* X-Axis Labels & Vertical Lines */}
            {processedData.map((d, i) => {
              const x = Math.round(i * xScale) + 0.5;
              const shouldRotate = currentDevice === 'mobile' ? processedData.length >= 5 : processedData.length > 8;
              return (
                <g key={d.id}>
                  <line
                    x1={x}
                    y1={0}
                    x2={x}
                    y2={innerHeight}
                    stroke="#a7acb0"
                    strokeWidth="1"
                    opacity="1"
                    className="lineChartAxios bcb-lineChartAxios"
                    vectorEffect="non-scaling-stroke"
                    shapeRendering="crispEdges"
                  />
                  <text
                    x={x}
                    y={innerHeight + 30}
                    textAnchor={shouldRotate ? 'end' : 'middle'}
                    transform={shouldRotate ? `rotate(-45, ${x}, ${innerHeight + 20})` : ''}
                    className="lineChartAxisText bcb-lineChartAxisText"
                  >
                    {shouldRotate && d.categoryName.length > 12 //12 word aer basi hole ... hobe
                      ? `${d.categoryName.substring(0, 15)}...`
                      : d.categoryName}
                  </text>
                </g>
              );
            })}

            {/* Vertical Guide Line when hovering */}
            {tooltip.show && (
              <line
                x1={tooltip.centerX}
                y1={0}
                x2={tooltip.centerX}
                y2={innerHeight}
                // stroke="#898888"
                stroke={styles?.toolTipLineColor}
                strokeWidth="1.5"
                strokeDasharray="4,1"
                pointerEvents="none"
                shapeRendering="geometricPrecision"
              />
            )}

            {/* Data Series Drawing */}
            {series.map((s, sIdx) => {
              const seriesValues = processedData.map((d) => d.values[sIdx]);
              const pathData = generatePath(seriesValues);
              return (
                <g key={`series-lines-${s.id}`}>
                  {/* Main Line */}
                  <path d={pathData} fill="none" stroke={s.color} strokeWidth={options?.lineWidth}
                    strokeDasharray={getStrokeDashArray()} strokeLinecap="round" strokeLinejoin="round" />
                  {/* Dots/Points */}
                  {seriesValues.map((v, pIdx) => renderPoint(pIdx * xScale, innerHeight - (v - minValue) * yScale, s.color, `point-${s.id}-${pIdx}`))}
                </g>
              );
            })}
          </g>
        </svg>

        {/* --- Tooltip UI --- */}
        {tooltip?.show && tooltip?.data && (
          <div style={{ top: tooltip.y, left: tooltip.x }} className="bcToolstipShowWapper">
            {series.map((s, idx) => (
              <div
                className="bctoolstipData"
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  gap: '10px',
                }}
              >
                <span style={{ color: s.color }}>● {s.name}:</span>
                <span style={{ fontWeight: '600' }}>{tooltip.data.values[idx]}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiLineChart;

