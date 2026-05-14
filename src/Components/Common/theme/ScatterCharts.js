import { useMemo, useRef, useState, useEffect } from 'react';
import { downloadCSV, downloadJSON, downloadPNG } from '../../../utils/barchatFunction';
import { getFrontendDevice } from '../../../utils/stackedFunction';

const ScatterCharts = ({ attributes, device }) => {
  const { options = {}, scatterData = [], themeStyle = '' } = attributes;
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const currentDevice = device ? device.toLowerCase() : getFrontendDevice();
  const height = Number(options?.multChartHeight?.[currentDevice] ?? 400);

  const padding = { top: 20, right: 40, bottom: 70, left: 80 };

  // Responsive width
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setWidth(entry.contentRect.width);
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  //xMin, xMax, yMin, yMax Function
  const { xMin, xMax, yMin, yMax } = useMemo(() => {
    const allPoints = scatterData?.flatMap((s) => s.data);
    return {
      xMin: Math.min(...allPoints.map((p) => p.x)),
      xMax: Math.max(...allPoints.map((p) => p.x)),
      yMin: Math.min(...allPoints.map((p) => p.y)),
      yMax: Math.max(...allPoints.map((p) => p.y)),
    };
  }, [scatterData]);

  //Point Position X
  const scaleX = (value) => {
    if (options?.xAxisType === 'logarithmic') {
      const logMin = Math.log10(xMin || 1);
      const logMax = Math.log10(xMax || 1);
      const logValue = Math.log10(value || 1);
      return ((logValue - logMin) / (logMax - logMin)) * innerWidth;
    }
    return ((value - xMin) / (xMax - xMin)) * innerWidth;
  };

  //Point Position Y
  const scaleY = (value) => {
    if (options?.yAxisType === 'logarithmic') {
      const logMin = Math.log10(yMin || 1); //10^8  = 40
      const logMax = Math.log10(yMax || 1);
      const logValue = Math.log10(value || 1);
      return innerHeight - ((logValue - logMin) / (logMax - logMin)) * innerHeight;
    }
    return innerHeight - ((value - yMin) / (yMax - yMin)) * innerHeight;
  };

  //!single Line Art
  const combinedLineData = useMemo(() => {
    if (!options?.showLines) return [];

    return scatterData
      .flatMap((s) =>
        s.data.map((p) => ({
          ...p,
          seriesName: s.name,
          seriesColor: s.color,
        }))
      )
      .sort((a, b) => a.x - b.x);
  }, [scatterData, options?.showLines]);

  //Point type Function
  const renderPoint = (x, y, singleColor, size) => {
    const actualSize = options?.bubbleMode && size ? size * options?.bubbleScale : options?.pointSize;

    switch (options?.pointStyle) {
      case 'circle':
        return <circle cx={x} cy={y} r={actualSize} fill={singleColor} fillOpacity={0.8} stroke="white" strokeWidth="2" />;

      case 'square':
        return <rect x={x - actualSize} y={y - actualSize} width={actualSize * 2} height={actualSize * 2} fill={singleColor} fillOpacity={0.8} stroke="white" strokeWidth="2" />;

      case 'triangle': {
        const h = actualSize * 1.5;
        return <polygon points={`${x},${y - h} ${x - actualSize},${y + h / 2} ${x + actualSize},${y + h / 2}`} fill={singleColor} fillOpacity={0.8} stroke="white" strokeWidth="2" />;
      }

      case 'plus': {
        return (
          <g>
            <line x1={x - actualSize} y1={y} x2={x + actualSize} y2={y} stroke={singleColor} strokeWidth="3" strokeLinecap="round" />
            <line x1={x} y1={y - actualSize} x2={x} y2={y + actualSize} stroke={singleColor} strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      }
      case 'star': {
        const outerRadius = actualSize;
        const innerRadius = actualSize * 1.8;

        const starPoints = Array.from({ length: 5 }, (_, i) => {
          const outerAngle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
          const innerAngle = ((i * 4 + 2) * Math.PI) / 5 - Math.PI / 2;
          return [`${x + outerRadius * Math.cos(outerAngle)},${y + outerRadius * Math.sin(outerAngle)}`, `${x + innerRadius * Math.cos(innerAngle)},${y + innerRadius * Math.sin(innerAngle)}`];
        })
          .flat()
          .join(' ');

        return <polygon points={starPoints} fill={singleColor} fillOpacity={0.8} stroke="white" strokeWidth="2" />;
      }

      case 'diamond': {
        return <polygon points={`${x},${y - actualSize} ${x + actualSize},${y} ${x},${y + actualSize} ${x - actualSize},${y}`} fill={singleColor} fillOpacity={0.8} stroke="white" strokeWidth="2" />;
      }

      default:
        return null;
    }
  };

  //Horizantal Line(Left/Right)
  const xGridLines = useMemo(() => {
    const steps = 5;
    return Array.from({ length: steps + 1 }, (_, i) => xMin + ((xMax - xMin) / steps) * i);
  }, [xMin, xMax]);

  //Vertical Line(top/bottom)
  const yGridLines = useMemo(() => {
    const steps = 5;
    return Array.from(
      { length: steps + 1 },
      (_, i) => yMin + ((yMax - yMin) / steps) * i //70+((100-70) / 0/1/2/3/4/5 ) * 0/1/2/3/4/5 = [70,76]
    );
  }, [yMin, yMax]);

  //FormatNumber
  const formatNumber = (value) => {
    if (value >= 1_000_000) {
      return (value / 1_000_000).toFixed(0) + 'M';
    }
    if (value >= 1_000) {
      return (value / 1_000).toFixed(0) + 'K';
    }
    return value.toFixed(0);
  };

  //Download Funtion
  const [downloadType, setDownloadType] = useState('');
  const handleDownload = () => {
    if (!downloadType) return;

    switch (downloadType) {
      case 'csv':
        downloadCSV(scatterData, themeStyle, 'scatter');
        break;

      case 'json':
        downloadJSON(scatterData, 'scatter');
        break;

      case 'png':
        downloadPNG(svgRef, 'scatter');
        break;

      default:
        break;
    }
  };

  //Tooltip Position Calculator with Boundary Check
  const calculateTooltipPos = (mouseX, mouseY, tooltipWidth = 200, tooltipHeight = 100) => {
    const offset = 15;
    let x = mouseX + offset;
    let y = mouseY - offset;

    // Get container dimensions
    const container = containerRef.current;
    if (!container) return { x, y };

    const containerRect = container.getBoundingClientRect();
    const tooltipRight = x + tooltipWidth;
    const tooltipBottom = y + tooltipHeight;

    // Adjust for right overflow
    if (tooltipRight > containerRect.width) {
      x = mouseX - tooltipWidth - offset;
    }

    // Adjust for bottom overflow
    if (tooltipBottom > containerRect.height) {
      y = mouseY - tooltipHeight - offset;
    }

    // Adjust for left overflow
    if (x < 0) {
      x = offset;
    }

    // Adjust for top overflow
    if (y < 0) {
      y = offset;
    }

    return { x: Math.max(0, x), y: Math.max(0, y) };
  };

  //Handle Mouse Move for Tooltip
  const handlePointMouseMove = (e, point, seriesName, seriesColor) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const containerRect = containerRef.current?.getBoundingClientRect();

    if (!containerRect) return;

    const mouseX = rect.left - containerRect.left + rect.width / 2;
    const mouseY = rect.top - containerRect.top + rect.height / 2;

    const pos = calculateTooltipPos(mouseX, mouseY);

    setHoveredPoint({
      x: point.x,
      y: point.y,
      label: point.label,
      seriesName,
      seriesColor,
    });
    setTooltipPos(pos);
  };

  //Handle Mouse Leave
  const handlePointMouseLeave = () => {
    setHoveredPoint(null);
  };

  return (
    <div className="bcScatterChartMainWapper">
      {/* HEADER */}
      <div className="scatter-chart-header">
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
        <div className="bcScatterColumnlegend">
          {scatterData?.map((item, index) => (
            <div key={index} className="column-legend-item">
              <div className="column-legend-color" style={{ backgroundColor: item.color }} />
              <span className="column-legend-text">{item.name}</span>
              {item?.data?.map((singleData, index) => (
                <span key={index} className="column-legend-text">
                  ({singleData.x}, {singleData.y})
                </span>
              ))}
            </div>
          ))}
        </div>
      )}

      <div ref={containerRef} className="bcSvgScatterMainWapper" style={{ position: 'relative' }}>
        <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} ref={svgRef} className="bcSvgSection">
          <g transform={`translate(${padding.left}, ${padding.top})`}>
            {/* Axis Top/Bottom Line and value */}
            {yGridLines?.map((v, i) => {
              const y = scaleY(v);
              return (
                <g key={i}>
                  {options?.showGridY && <line className="bcScatterGridLine" x1={0} y1={y} x2={innerWidth} y2={y} stroke="#e5e7eb" />}

                  <text x={-15} y={y} textAnchor="end" alignmentBaseline="middle" fontSize="12" className="bcScatterLabelText">
                    {/* {v.toFixed(0)} */}
                    {formatNumber(v)}
                    {/*{v.toFixed(1)} */}
                  </text>
                </g>
              );
            })}

            {/* Axis Left/right Line and value */}
            {xGridLines.map((v, i) => {
              const x = scaleX(v);
              return (
                <g key={i}>
                  {options?.showGridX && <line className="bcScatterGridLine" x1={x} y1={0} x2={x} y2={innerHeight} stroke="#e5e7eb" />}
                  <text x={x} y={innerHeight + 25} textAnchor="middle" fontSize="12" className="bcScatterLabelText">
                    {/* {v.toFixed(0)} */}
                    {formatNumber(v)}
                    {/* {v.toFixed(1)} */}
                  </text>
                </g>
              );
            })}

            {scatterData?.map((s, si) => {
              const data = options?.showLines ? [...s.data].sort((a, b) => a.x - b.x) : s.data;
              return (
                <g key={si}>
                  {/* showLines code  */}
                  {options?.showLines === true && options?.lineShow === true && data.length > 1 && (
                    <path
                      d={data.map((p, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`).join(' ')}
                      fill="none"
                      stroke={s.color}
                      strokeWidth={options?.lineWidth || 2}
                      strokeOpacity={0.5}
                    />
                  )}

                  {/* Chart 🔹 Point code */}
                  {s?.data.map((p, pi) => (
                    <g
                      key={pi}
                      style={{ cursor: 'pointer' }}
                      onMouseMove={(e) => handlePointMouseMove(e, p, s.name, s.color)}
                      onMouseLeave={handlePointMouseLeave}
                      onTouchMove={(e) => {
                        const touch = e.touches[0];
                        const containerRect = containerRef.current?.getBoundingClientRect();
                        if (containerRect && touch) {
                          const mouseX = touch.clientX - containerRect.left;
                          const mouseY = touch.clientY - containerRect.top;
                          const pos = calculateTooltipPos(mouseX, mouseY);
                          setHoveredPoint({
                            x: p.x,
                            y: p.y,
                            seriesName: s.name,
                            seriesColor: s.color,
                          });
                          setTooltipPos(pos);
                        }
                      }}
                      onTouchEnd={handlePointMouseLeave}
                    >
                      {renderPoint(scaleX(p.x), scaleY(p.y), options?.pointColor === true && p.singleColor ? p.singleColor : s.color, p.size || 1)}
                    </g>
                  ))}
                </g>
              );
            })}
            {/* Combined line across all series */}
            {options?.showLines === true && options?.lineShow === false && combinedLineData.length > 1 && (
              <path
                d={combinedLineData.map((p, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`).join(' ')}
                fill="none"
                stroke={options?.singleLinecolor}
                strokeWidth={options?.lineWidth || 2}
                strokeOpacity={0.5}
              />
            )}
          </g>

          {/* Y Axis Label */}
          <text
            x={padding.left / 2 - 30}
            y={padding.top + innerHeight / 2}
            textAnchor="middle"
            transform={`rotate(-90, ${padding.left / 2 - 30}, ${padding.top + innerHeight / 2})`}
            className="bcScatterYAxisLabel"
          >
            {options?.yAxisLabel}
          </text>

          {/* X Axis Label */}
          <text x={padding.left + innerWidth / 2} y={height - 10} textAnchor="middle" className="bcScatterXAxisLabel">
            {options?.xAxisLabel}
          </text>
        </svg>

        {/* Tooltip */}
        {hoveredPoint && (
          <div
            className="scatter-tooltip"
            style={{
              position: 'absolute',
              left: `${tooltipPos.x + 10}px`,
              top: `${tooltipPos.y}px`,
              pointerEvents: 'none',
            }}
          >
            <div className="scatter-tooltip-content">
              <div className="scatter-tooltip-series">
                <span
                  className="scatter-tooltip-color"
                  style={{
                    backgroundColor: hoveredPoint.seriesColor,
                  }}
                />
                <span className="scatter-tooltip-name"> {hoveredPoint.seriesName}</span>
                <span className="scatter-tooltip-name">{hoveredPoint.label}</span>
              </div>
              <div className="scatter-tooltip-values">
                <div className="scatter-tooltip-row">
                  <span className="scatter-tooltip-label">X:</span>
                  <span className="scatter-tooltip-value">{formatNumber(hoveredPoint.x)}</span>
                </div>
                <div className="scatter-tooltip-row">
                  <span className="scatter-tooltip-label">Y:</span>
                  <span className="scatter-tooltip-value">{formatNumber(hoveredPoint.y)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default ScatterCharts;
