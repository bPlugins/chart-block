import { useMemo, useState, useEffect, useRef } from 'react';
import { downloadCSV, downloadJSON, downloadPNG } from '../../../../utils/barchatFunction';
import { getFrontendDevice } from '../../../../utils/stackedFunction';

const SimpleLineChart = ({ columnBarData, attributes, device }) => {
  const { options, styles, themeStyle } = attributes;
  const containerRef = useRef(null);
  const svgRef = useRef(null);

  const [containerWidth, setContainerWidth] = useState(700);

  // To track container size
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

  // Settings and configuration
  // const chartHeight = 800;
  const currentDevice = device ? device.toLowerCase() : getFrontendDevice();
  const chartHeight = Number(options?.multChartHeight?.[currentDevice] ?? 400);

  const padding = {
    top: 30,
    right: 50,
    bottom: columnBarData.length > 8 ? 100 : 50,
    left: 60,
  };

  const minPointGap = 80; // akta label sate aer akta label aer gap ata
  const requiredWidth = columnBarData.length * minPointGap;
  const finalSvgWidth = Math.max(containerWidth, requiredWidth);
  const innerHeight = chartHeight - padding.top - padding.bottom;
  const innerWidth = finalSvgWidth - padding.left - padding.right;

  //  Scale Calculation (Min/Max Value ber Kora)
  const { minValue, maxValue } = useMemo(() => {
    const values = columnBarData?.map((d) => d.value);
    const min = Math.min(...values, 0);
    const max = Math.max(...values) * 1.1;
    return { minValue: min, maxValue: max };
  }, [columnBarData]);

  // grid line borabor  jodi value ta lage tahole aey funtion ta
  // const { minValue, maxValue } = useMemo(() => {
  //   const values = columnBarData?.map(d => d.value);
  //   const min = Math.min(...values, 0);
  //   const max = Math.max(...values); // ✅ NO multiplier
  //   return { minValue: min, maxValue: max };
  // }, [columnBarData]);

  const xScale = columnBarData.length > 1 ? innerWidth / (columnBarData.length - 1) : innerWidth / 2;
  const yScale = innerHeight / (maxValue - minValue || 1);

  //Path Generate (Line Path)
  const generatePath = () => {
    if (columnBarData.length === 0) return '';
    const points = columnBarData?.map((d, i) => ({
      x: i * xScale,
      y: innerHeight - (d.value - minValue) * yScale,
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
      const tension = options?.tension || 0.4;
      for (let i = 0; i < points.length - 1; i++) {
        const curr = points[i],
          next = points[i + 1];
        const cX1 = curr.x + (next.x - curr.x) * tension;
        const cX2 = next.x - (next.x - curr.x) * tension;
        path += ` C ${cX1} ${curr.y}, ${cX2} ${next.y}, ${next.x} ${next.y}`;
      }
      return path;
    }
    // Default Linear Path
    return points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
  };

  // Area Fill Generate
  // const generateFillPath = () => {
  //   if (config.fillArea === 'none' || columnBarData.length === 0) return '';
  //   const linePath = generatePath();
  //   const lastX = (columnBarData.length - 1) * xScale;
  //   return `${linePath} L ${lastX} ${innerHeight} L 0 ${innerHeight} Z`;
  // };

  const generateFillPath = () => {
    if (options?.fillArea === 'none' || !columnBarData.length) return '';

    //  same points logic as line
    const points = columnBarData.map((d, i) => ({
      x: i * xScale,
      y: innerHeight - (d.value - minValue) * yScale,
    }));

    const linePath = generatePath();
    const firstX = points[0].x;
    const lastX = points[points.length - 1].x;

    //  Fill from line to bottom
    if (options?.fillArea === 'start') {
      return `
        ${linePath}
        L ${lastX} ${innerHeight}
        L ${firstX} ${innerHeight}
        Z
      `;
    }

    //  Fill from line to top
    if (options?.fillArea === 'end') {
      return `
        ${linePath}
        L ${lastX} 0
        L ${firstX} 0
        Z
      `;
    }

    return '';
  };

  //Grid Value
  const gridCount = 5;
  const yGridValues = Array.from({ length: gridCount + 1 }, (_, i) => minValue + ((maxValue - minValue) / gridCount) * i);

  //Point Style Funtion
  const getPointX = (i) => {
    return i * xScale;
  };
  const getPointY = (value) => {
    return innerHeight - (value - minValue) * yScale;
  };
  const renderPoint = (x, y, color, key) => {
    if (options?.pointStyle === 'none') return null;

    const size = options?.pointSize || 5;

    switch (options?.pointStyle) {
      case 'square':
        return <rect key={key} x={x - size} y={y - size} width={size * 2} height={size * 2} fill={color} stroke="#fff" strokeWidth="2" />;

      case 'triangle': {
        const h = size * 1.5;
        const points = `${x},${y - h} ${x - size},${y + h / 2} ${x + size},${y + h / 2}`;
        return <polygon key={key} points={points} fill={color} stroke="#fff" strokeWidth="2" />;
      }

      case 'plus':
        return (
          <g key={key}>
            <line x1={x - size} y1={y} x2={x + size} y2={y} stroke={color} strokeWidth="3" strokeLinecap="round" />
            <line x1={x} y1={y - size} x2={x} y2={y + size} stroke={color} strokeWidth="3" strokeLinecap="round" />
          </g>
        );

      case 'star': {
        const outer = size;
        const inner = size * 0.4;
        const star = Array.from({ length: 5 }, (_, i) => {
          const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          const b = a + Math.PI / 5;
          return [`${x + outer * Math.cos(a)},${y + outer * Math.sin(a)}`, `${x + inner * Math.cos(b)},${y + inner * Math.sin(b)}`];
        })
          .flat()
          .join(' ');
        return <polygon key={key} points={star} fill={color} stroke={color} strokeWidth="2" />;
      }

      case 'circle':
      default:
        return <circle key={key} cx={x} cy={y} r={size} fill={color} stroke="#fff" strokeWidth="2" />;
    }
  };

  /*  DOWNLOAD  */
  const [downloadType, setDownloadType] = useState('');
  const handleDownload = () => {
    if (!downloadType) return;

    switch (downloadType) {
      case 'csv':
        downloadCSV(columnBarData, themeStyle, 'single');
        break;

      case 'json':
        downloadJSON(columnBarData, 'single');
        break;

      case 'png':
        downloadPNG(svgRef, 'single');
        break;

      default:
        break;
    }
  };

  //Toolstip Function
  const [tooltip, setTooltip] = useState({
    show: false,
    x: 0,
    y: 0,
    data: null,
  });

  const handleMouseMove = (e) => {
    if (!columnBarData || columnBarData.length === 0) return;

    // SVG এর সাপেক্ষে মাউসের পজিশন বের করা
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - padding.left;

    // মাউসের সবথেকে কাছের ডাটা ইনডেক্স বের করা
    const index = Math.round(mouseX / xScale);

    if (index >= 0 && index < columnBarData?.length) {
      const d = columnBarData[index];
      // const xPos = index * xScale + padding.left;
      const xPos = Math.round(index * xScale + padding.left);
      // এখানে রাউন্ড করে নিলে টুলটিপ এবং লাইন সবসময় পূর্ণসংখ্যায় (Integer) থাকবে
      const yPos = innerHeight - (d.value - minValue) * yScale + padding.top;

      setTooltip({
        show: true,
        x: xPos,
        y: yPos,
        data: d,
      });
    }
  };

  const handleMouseLeave = () => setTooltip({ ...tooltip, show: false });

  return (
    <div className="bcSingleLineChartwapper" ref={containerRef}>
      {/* HEADER */}
      <div className="line-chart-header">
        {options?.groupChartTitleShow && (
          <>
            <h2 className="line-chart-h2">{options?.chartTitle}</h2>
          </>
        )}
        {/* SUBTILE */}
        {options?.groupSubTitleShow && <h3 className="line-chart-subtitle-h3">{options?.chartSubTitle}</h3>}
      </div>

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

      {/* Legend */}
      {options?.showLegend && (
        <div className="line-column-legend">
          {columnBarData?.map((data, index) => (
            <div key={index} className="column-legend-item">
              <div className="column-legend-color" style={{ backgroundColor: data.color }} />
              <span className="column-legend-text">{data.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="bcSingleSvgWapper">
        <svg ref={svgRef} width={finalSvgWidth} height={chartHeight} viewBox={`0 0 ${finalSvgWidth} ${chartHeight}`}>
          <g transform={`translate(${padding.left}, ${padding.top})`}>
            {/* Y-Axis Grid Lines */}
            {yGridValues.map((val, i) => {
              const yPos = innerHeight - (val - minValue) * yScale;
              return (
                <g key={i}>
                  <line x1={0} y1={yPos} x2={innerWidth} y2={yPos} stroke={styles?.axisLineColor} strokeWidth="1" opacity="0.5" />
                  <text className="bcSingleValue" x={-10} y={yPos} textAnchor="end" alignmentBaseline="middle">
                    {Math.round(val)}
                  </text>
                </g>
              );
            })}

            {/* X-Axis Labels */}
            {columnBarData?.map((d, i) => {
              const x = i * xScale;
              const shouldRotate = columnBarData?.length > 8;
              return (
                <g key={i}>
                  <line x1={Math.round(x) + 0.5} y1={0} x2={Math.round(x) + 0.5} y2={innerHeight} stroke={styles?.axisLineColor} strokeWidth="1" opacity="0.5" />
                  <text className="bcSingleValue" x={x} y={innerHeight + 25} textAnchor={shouldRotate ? 'end' : 'middle'} transform={shouldRotate ? `rotate(-45, ${x}, ${innerHeight + 25})` : ''}>
                    {d.label}
                  </text>
                </g>
              );
            })}

            {/* Area Fill */}
            {options?.fillArea !== 'none' && <path d={generateFillPath()} fill={options?.lineColor || '#4f46e5'} opacity={options?.fillOpacity} />}

            {/* Main LinePath  */}
            <path
              d={generatePath()}
              fill="none"
              stroke={options?.lineColor || '#4f46e5'}
              strokeWidth={options?.lineWidth || 3}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              strokeDasharray={options?.lineChartStyle === 'dashed' ? '8,4' : options?.lineChartStyle === 'dotted' ? '2,4' : 'none'}
            />

            {/* Points on the line */}
            {columnBarData?.map((d, i) => {
              const x = Math.round(getPointX(i)) + 0.5;
              const y = Math.round(getPointY(d.value)) + 0.5;

              return renderPoint(x, y, d.color || '#4f46e5', i);
            })}

            <rect
              width={finalSvgWidth}
              height={chartHeight}
              fill="transparent"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onTouchMove={(e) => handleMouseMove(e.touches[0])} // Mobile aer Jonno
            />

            {/* Vertical Indicator Line */}
            {tooltip.show && (
              <line
                x1={Math.floor(tooltip.x - padding.left)}
                y1={0}
                x2={Math.floor(tooltip.x - padding.left)}
                y2={innerHeight}
                stroke="#717176"
                strokeWidth="1"
                strokeDasharray="4 2"
                pointerEvents="none"
                shapeRendering="crispEdges"
                vectorEffect="non-scaling-stroke"
              />
            )}
          </g>
        </svg>

        {tooltip.show && (
          <div
            className="bcSingleToolsWapper"
            style={{
              left: `${tooltip.x}px`,
              top: `${tooltip.y}px`,
              transform: `translate(
              ${tooltip.x - padding.left > innerWidth - 100 ? '-110%' : '10%'},
              ${tooltip.y < 100 ? '10%' : '-110%'}
            )`,
              border: `1px solid ${options?.lineColor || '#4f46e5'}`,
            }}
          >
            <div className="bcSingleToolsLabel">{tooltip.data.label}</div>

            <div className="bcSingleToolsPointWapper">
              <div
                className="bcSingleToolsPoint"
                style={{
                  background: tooltip.data.color || '#4f46e5',
                }}
              ></div>
              <span className="bcSingleToolsValue">Value:</span>
              <strong className="bcSingleToolsValueText">{tooltip.data.value}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimpleLineChart;
