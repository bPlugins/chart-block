import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getFrontendDevice } from '../../../utils/stackedFunction';
import { downloadCSV, downloadJSON, downloadPNG } from '../../../utils/barchatFunction';

const RadarChart = ({ max = 100, title = 'Radar Chart', attributes = [], device }) => {
  const { options = {}, themeStyle = '', styles } = attributes;

  const { polygonFill, radarChartSize, pointStyle, pointSize: radarPointSize, radarRotation = 0, concentricGridLines } = options;

  const radarChartData = attributes?.scatterData || [];

  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const rafRef = useRef(null);
  const animTimerRef = useRef(null);
  const [size, setSize] = useState(400);
  const [animated, setAnimated] = useState(false);

  const currentDevice = device ? device.toLowerCase() : getFrontendDevice();
  const height = Number(radarChartSize?.[currentDevice]);

  const [tooltip, setTooltip] = useState(null);
  // console.log(tooltip,"tooltip");

  const [hoveredSeries, setHoveredSeries] = useState(null);
  const [selectedSeries, setSelectedSeries] = useState(null);

  /* -------------------- AXIS LABELS -------------------- */
  const labels = useMemo(() => {
    let index = 0;
    if (selectedSeries !== null) {
      index = selectedSeries;
    } else if (hoveredSeries !== null) {
      index = hoveredSeries;
    }
    return radarChartData[index]?.axiosData?.map((d) => d.axis) || [];
  }, [radarChartData, hoveredSeries, selectedSeries]);

  /* -------------------- FILTERED SERIES -------------------- */
  const filteredRadarData = useMemo(() => {
    if (selectedSeries === null) {
      return radarChartData;
    }
    return [radarChartData[selectedSeries]];
  }, [radarChartData, selectedSeries]);

  const n = labels.length;
  const margin = size < 320 ? 40 : size < 420 ? 48 : 56;
  const center = size / 2;
  const radius = center - margin;
  const fontSize = Math.max(9, Math.min(13, Math.round(size * 0.03)));
  const dotR = size < 320 ? 2.5 : 3.5;
  const angleStep = n > 0 ? (2 * Math.PI) / n : 0;
  const uid = useMemo(() => title.replace(/\W/g, ''), [title]);
  const ringCount = useMemo(() => {
    const parsed = Number(concentricGridLines);
    return Math.max(1, Math.min(10, Math.round(parsed)));
  }, [concentricGridLines]);

  const getRadarRotationInRadian = useCallback(() => (Number(radarRotation) * Math.PI) / 180, [radarRotation]);

  const getAngle = useCallback((i) => i * angleStep - Math.PI / 2 + getRadarRotationInRadian(), [angleStep, getRadarRotationInRadian]);

  //dynamic max value auto
  const dynamicMax = useMemo(() => {
    const allValues = filteredRadarData.flatMap((s) => s.data?.map((d) => d.value) || []);

    const maxValue = Math.max(...allValues, max);

    // একটু padding দিলে chart সুন্দর লাগে // maxValue *1.1
    return Math.ceil(maxValue / 10) * 10;
  }, [filteredRadarData, max]);

  /* -------------------- VALUE → POINT -------------------- */
  const valueToPoint = useCallback(
    (value, index) => {
      const angle = getAngle(index);
      const r = (value / dynamicMax) * radius;
      return {
        x: center + r * Math.cos(angle),
        y: center + r * Math.sin(angle),
      };
    },
    [getAngle, dynamicMax, radius, center]
  );

  /* -------------------- PATH GENERATOR -------------------- */
  const generatePathData = useCallback((pointsArray) => {
    if (!pointsArray || pointsArray.length === 0) return '';
    return (
      `M ${pointsArray[0].x},${pointsArray[0].y} ` +
      pointsArray
        .slice(1)
        .map((p) => `L ${p.x},${p.y}`)
        .join(' ') +
      ' Z'
    );
  }, []);

  /* -------------------- RING DATA -------------------- */
  const ringData = useMemo(() => {
    if (n === 0) return [];
    return Array.from({ length: ringCount }, (_, i) => {
      const r = (radius / ringCount) * (i + 1);
      const val = Math.round((dynamicMax / ringCount) * (i + 1));
      const points = Array.from({ length: n }, (_, j) => {
        const angle = getAngle(j);
        return {
          x: center + r * Math.cos(angle),
          y: center + r * Math.sin(angle),
        };
      });
      return { path: generatePathData(points), radius: r, value: val };
    });
  }, [radius, n, getAngle, center, generatePathData, dynamicMax, ringCount]); //max cilo

  /* -------------------- SERIES PATHS -------------------- */
  const seriesPaths = useMemo(() => {
    return filteredRadarData?.map((s) => {
      const points = s.data?.map((d, i) => valueToPoint(d.value, i)) || [];
      return generatePathData(points);
    });
  }, [filteredRadarData, valueToPoint, generatePathData]);

  /* -------------------- RESIZE -------------------- */
  useEffect(() => {
    // If custom size is set for current device (value > null), use it
    if (height > 0) {
      setSize(height);
      return;
    }

    // Otherwise, use ResizeObserver for responsive sizing
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setSize(Math.max(220, Math.floor(entry.contentRect.width)));
      }
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [currentDevice, height]);

  useEffect(() => {
    setAnimated(false);
    animTimerRef.current = setTimeout(() => setAnimated(true), 150);
    return () => clearTimeout(animTimerRef.current);
  }, [size]);

  /* -------------------- SVG COORDS -------------------- */
  const getSVGCoords = useCallback(
    (clientX, clientY) => {
      if (!svgRef.current) return { mx: 0, my: 0 };
      const rect = svgRef.current.getBoundingClientRect();
      return {
        mx: (clientX - rect.left) * (size / rect.width),
        my: (clientY - rect.top) * (size / rect.height),
      };
    },
    [size]
  );

  /* -------------------- TOOLTIP FIND -------------------- */
  const findClosestThrottled = useCallback(
    (mx, my) => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        let closest = null;
        let minDist = 30;
        filteredRadarData?.forEach((s, si) => {
          // console.log(s,"forEach");
          s.data?.forEach((d, i) => {
            const p = valueToPoint(d.value, i);
            const dist = Math.hypot(p.x - mx, p.y - my);
            if (dist < minDist) {
              minDist = dist;
              closest = {
                si,
                i,
                v: d.value,
                label: s.axiosData?.[i]?.axis,
                x: p.x,
                y: p.y,
              };
            }
          });
        });
        setTooltip(closest);
        rafRef.current = null;
      });
    },
    [filteredRadarData, valueToPoint]
  );

  const handleMouseMove = useCallback(
    (e) => {
      const { mx, my } = getSVGCoords(e.clientX, e.clientY);
      findClosestThrottled(mx, my);
    },
    [getSVGCoords, findClosestThrottled]
  );

  if (!radarChartData.length) return null;

  /* -------------------- Dot Point Style -------------------- */
  const renderPointShape = useCallback(
    (s, p, isActive, key) => {
      const basePointSize = Number.isFinite(Number(radarPointSize)) ? Number(radarPointSize) : dotR;
      const pointSize = isActive ? basePointSize + 1.5 : basePointSize;
      // const pointSize = isActive ? dotR + 2 : dotR;
      const strokeColor = isActive ? '#fff' : 'rgb(244, 239, 237)';
      const commonProps = {
        key,
        fill: s.color,
        stroke: strokeColor,
        strokeWidth: isActive ? 2 : 1.5,
        opacity: animated ? 1 : 0,
        style: {
          transition: 'r 0.15s, stroke 0.15s, stroke-width 0.15s, transform 0.15s',
        },
      };

      switch (pointStyle) {
        case 'square':
          return <rect {...commonProps} x={p.x - pointSize} y={p.y - pointSize} width={pointSize * 2} height={pointSize * 2} />;
        case 'triangle': {
          const h = pointSize * 1.6;
          const points = `${p.x},${p.y - h} ${p.x - pointSize},${p.y + h / 2} ${p.x + pointSize},${p.y + h / 2}`;
          return <polygon {...commonProps} points={points} />;
        }
        case 'star': {
          const outerRadius = pointSize;
          const innerRadius = pointSize * 0.45;
          const starPoints = Array.from({ length: 5 }, (_, i) => {
            const outerAngle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
            const innerAngle = outerAngle + Math.PI / 5;
            return [
              `${p.x + outerRadius * Math.cos(outerAngle)},${p.y + outerRadius * Math.sin(outerAngle)}`,
              `${p.x + innerRadius * Math.cos(innerAngle)},${p.y + innerRadius * Math.sin(innerAngle)}`,
            ];
          })
            .flat()
            .join(' ');
          return <polygon {...commonProps} points={starPoints} />;
        }
        case 'circle':
        default:
          return <circle {...commonProps} cx={p.x} cy={p.y} r={pointSize} />;
      }
    },
    [animated, dotR, pointStyle, radarPointSize]
  );

  //Download Funtion
  const [downloadType, setDownloadType] = useState('');
  const handleDownload = () => {
    if (!downloadType) return;
    switch (downloadType) {
      case 'csv':
        downloadCSV(radarChartData, themeStyle, 'radar');
        break;

      case 'json':
        downloadJSON(radarChartData, 'radar');
        break;

      case 'png':
        downloadPNG(svgRef, 'radar');
        break;

      default:
        break;
    }
  };
  /*** truncate + tooltip  ***/

  const truncateLabel = (text, max = 13) => {
    if (!text) return '';
    const str = String(text);
    return str.length > max ? str.slice(0, max) + '...' : str;
  };

  return (
    <div className="bcRadarChartMainWapper">
      <div ref={containerRef} className="bcSVGMainWapper" style={{ padding: size < 360 ? '6px' : '10px 12px' }}>
        {/* HEADER */}
        <div className="radarScatter-chart-header">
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

        <svg
          ref={svgRef}
          viewBox={`0 0 ${size} ${size}`}
          width="100%"
          height={size}
          className="bcSVGRanderMainWapper"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            setTooltip(null);
            setHoveredSeries(null);
          }}
        >
          <defs>
            {filteredRadarData?.map((s, i) => (
              <filter key={i} id={`glow-${i}-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            ))}
          </defs>
          {/* -------------------- RINGS Line -------------------- */}
          {options?.showGridY && (
            <>
              {ringData.map((ring, i) => (
                <g key={i}>
                  <path d={ring.path} fill={i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.04)'} stroke={styles?.axisLineColor} strokeWidth={1} />
                  <text
                    x={center + ring.radius * Math.cos(getAngle(0)) + 4}
                    y={center + ring.radius * Math.sin(getAngle(0)) - 3}
                    fontSize={Math.max(7, fontSize - 2)}
                    fill="rgba(9, 8, 8, 0.66)"
                    textAnchor="start"
                  >
                    {ring.value}
                  </text>
                </g>
              ))}
            </>
          )}
          {/* -------------------- Ring Line aer moddhe AXIS LINES  -------------------- */}
          {options?.showGridX && (
            <>
              {labels.map((_, i) => {
                const angle = getAngle(i);
                return <line key={i} x1={center} y1={center} x2={center + radius * Math.cos(angle)} y2={center + radius * Math.sin(angle)} stroke={styles?.axisLineColor} strokeWidth={1} />;
              })}
            </>
          )}
          {/* -------------------- Mian chart Rander SERIES -------------------- */}
          {filteredRadarData?.map((s, si) => {
            const isHov = hoveredSeries === si;
            const currentOpacity = polygonFill ? 0.5 : 0.2;
            return (
              <path
                key={si}
                d={seriesPaths[si]}
                fill={s.color}
                fillOpacity={currentOpacity}
                stroke={s.color}
                strokeWidth={isHov ? 2.5 : 1.8}
                opacity={hoveredSeries !== null && !isHov ? 0.3 : 1}
                style={{
                  transition: 'opacity 0.2s, stroke-width 0.2s',
                  transformOrigin: `${center}px ${center}px`,
                  transform: `scale(${animated ? 1 : 0})`,
                  transformBox: 'fill-box',
                }}
                onMouseEnter={() => setHoveredSeries(si)}
              />
            );
          })}

          {/* -------------------- DATA POINTS (● Circles)  -------------------- */}
          {filteredRadarData.map((s, si) => {
            return s.data.map((d, i) => {
              const p = valueToPoint(d.value, i);
              const isActive = tooltip?.si === si && tooltip?.i === i;
              return (
                <g
                  key={`${si}-${i}`}
                  style={{
                    transition: 'opacity 0.6s',
                    transitionDelay: animated ? `${Math.min((si * n + i) * 5, 250)}ms` : '0ms',
                    filter: isActive ? `url(#glow-${si}-${uid})` : 'none',
                  }}
                >
                  {renderPointShape(s, p, isActive, `${si}-${i}`)}
                </g>
              );
            });
          })}
          {/* -------------------- AXIS LABEL Name -------------------- */}
          {labels.map((label, i) => {
            const angle = getAngle(i);
            const dist = radius + (size < 320 ? 18 : 26);
            const fullLabel = String(label);
            return (
              <text key={i} x={center + dist * Math.cos(angle)} y={center + dist * Math.sin(angle)} textAnchor="middle" dominantBaseline="middle" className="bcAxiosLabelName">
                {/* {label} */}
                <title>{fullLabel}</title>
                {truncateLabel(fullLabel, 13)}
              </text>
            );
          })}

          {/* -------------------- Toolstip-------------------- */}
          {tooltip &&
            (() => {
              const s = filteredRadarData[tooltip.si] || {};
              const tw = Math.min(150, size * 0.5); // max width
              const pad = 8;

              // auto height; vertical position adjust
              let tx = tooltip.x + 14;
              let ty = tooltip.y - 40;

              // make sure tooltip doesn't go outside svg
              if (tx + tw > size - 4) tx = tooltip.x - tw - 14;
              if (ty < 2) ty = 2;

              return (
                <foreignObject x={tx} y={ty} width={tw} height={150}>
                  <div
                    className="bcTooltipWapper"
                    style={{
                      border: `2px solid ${s.color || '#999'}`,
                      padding: `${pad}px`,
                    }}
                  >
                    {tooltip.v !== null && tooltip.v !== undefined && (
                      <span
                        style={{
                          color: s.color,
                          fontSize: '14px',
                          fontWeight: '600',
                        }}
                      >
                        {s.name}: {tooltip.v}
                      </span>
                    )}
                    <span
                      style={{
                        color: s.color,
                        fontSize: '12px',
                        fontWeight: '600',
                      }}
                    >
                      {tooltip.label}
                    </span>
                  </div>
                </foreignObject>
              );
            })()}
        </svg>

        {/* -------------------- LEGEND  Name-------------------- */}
        <div className="bcLegendMainWapper" style={{ gap: size < 360 ? 10 : 16 }}>
          {radarChartData.map((s, si) => (
            <div
              className="bcLegendNameText"
              key={si}
              style={{
                opacity: hoveredSeries !== null && hoveredSeries !== si ? 0.35 : 1,
              }}
              onMouseEnter={() => setHoveredSeries(si)}
              onMouseLeave={() => setHoveredSeries(null)}
              onClick={() => setSelectedSeries(selectedSeries === si ? null : si)}
            >
              <div
                className="bcLegendPonit"
                style={{
                  background: s.color,
                  boxShadow: `0 0 5px ${s.color}90`,
                }}
              />
              <span className="bcLegendText">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RadarChart;
