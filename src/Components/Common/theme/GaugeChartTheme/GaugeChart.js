import { useEffect, useState, useRef } from 'react';
import { getFrontendDevice } from '../../../../utils/stackedFunction';
import { downloadCSV, downloadJSON, downloadPNG } from '../../../../utils/barchatFunction';
import { sanitizeMarkup } from '../../../../utils/sanitizeMarkup';

export function GaugeChart({ attributes, device }) {
  const { gaugeChartOptions, gaugeChartData, themeStyle, options } = attributes;
  if (!gaugeChartOptions) return null;
  const resolvedConfig = gaugeChartOptions;
  const resolvedValue = resolvedConfig?.actualValue;
  const svgRef = useRef(null);

  const mergedConfig = {
    ...resolvedConfig,
    thresholds: Array.isArray(gaugeChartData) ? gaugeChartData : [],
  };

  const safeMin = Number.isFinite(mergedConfig.minValue) ? mergedConfig.minValue : 0;
  const safeMax = Number.isFinite(mergedConfig.maxValue) ? mergedConfig.maxValue : 100;
  const safeValue = Number.isFinite(resolvedValue) ? resolvedValue : safeMin;
  const [animatedValue, setAnimatedValue] = useState(safeMin);
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    if (mergedConfig.animation) {
      const duration = 1000;
      const steps = 60;
      const increment = (safeValue - animatedValue) / steps;
      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        if (currentStep >= steps) {
          setAnimatedValue(safeValue);
          clearInterval(timer);
        } else {
          setAnimatedValue((prev) => prev + increment);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    } else {
      setAnimatedValue(safeValue);
    }
  }, [safeValue, mergedConfig.animation]);

  const currentDevice = device ? device.toLowerCase() : getFrontendDevice();
  const sizeConfig = mergedConfig.chartSize || mergedConfig.gaugeChartSize;
  const sizeFromConfig = Number.isFinite(sizeConfig) ? sizeConfig : Number(sizeConfig?.[currentDevice] ?? sizeConfig?.desktop);
  const size = Number.isFinite(sizeFromConfig) ? sizeFromConfig : 400;
  const effectiveSize = containerWidth > 0 ? Math.min(size, containerWidth) : size;
  const chartDimensions = {
    width: effectiveSize,
    height: mergedConfig.gaugeType === 'semicircular' ? effectiveSize / 2 + 70 : effectiveSize,
    centerX: effectiveSize / 2,
    centerY: effectiveSize / 2,
    radius: effectiveSize * 0.4,
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const next = el.clientWidth || 0;
      setContainerWidth(next);
    };

    update();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const getGaugeAngles = () => {
    switch (mergedConfig.gaugeType) {
      case 'full':
        return { startAngle: 0, endAngle: 360, displayAngle: 360 };
      case 'half':
        return { startAngle: 180, endAngle: 360, displayAngle: 180 };
      case 'semicircular':
        return { startAngle: 270, endAngle: 450, displayAngle: 180 };
      case 'quarter':
        return { startAngle: 225, endAngle: 315, displayAngle: 90 };
      default:
        return { startAngle: 0, endAngle: 360, displayAngle: 360 };
    }
  };

  const { startAngle, displayAngle } = getGaugeAngles();

  const normalizeValue = (val) => {
    return Math.max(safeMin, Math.min(safeMax, val));
  };

  const valueToAngle = (val) => {
    const normalized = normalizeValue(val);
    const range = safeMax - safeMin;
    const safeRange = range === 0 ? 1 : range;
    const percentage = (normalized - safeMin) / safeRange;
    return startAngle + percentage * displayAngle;
  };

  const angleToRadians = (angle) => {
    return ((angle - 90) * Math.PI) / 180;
  };

  const getNeedleCoordinates = () => {
    const angle = valueToAngle(animatedValue);
    const radians = angleToRadians(angle);
    const needleLength = chartDimensions.radius - 20;

    return {
      x: chartDimensions.centerX + needleLength * Math.cos(radians),
      y: chartDimensions.centerY + needleLength * Math.sin(radians),
      angle: radians,
    };
  };

  const arrowWidth = 8;
  const arrowLength = chartDimensions.radius - 20;

  const triangleWidth = 10;
  const triangleLength = chartDimensions.radius - 20;

  const renderNeedle = () => {
    const { x, y, angle } = getNeedleCoordinates();
    switch (mergedConfig.needleStyle) {
      case 'arrow':
        return (
          <g transform={`rotate(${(angle * 180) / Math.PI}, ${chartDimensions.centerX}, ${chartDimensions.centerY})`}>
            <path
              d={`M ${chartDimensions.centerX} ${chartDimensions.centerY - arrowWidth}
                  L ${chartDimensions.centerX + arrowLength} ${chartDimensions.centerY}
                  L ${chartDimensions.centerX} ${chartDimensions.centerY + arrowWidth}
                  Z`}
              fill="#1f2937"
            />
            <circle cx={chartDimensions.centerX} cy={chartDimensions.centerY} r={12} fill="#1f2937" />
            <circle cx={chartDimensions.centerX} cy={chartDimensions.centerY} r={8} fill="white" />
          </g>
        );

      case 'line':
        return (
          <g>
            <line x1={chartDimensions.centerX} y1={chartDimensions.centerY} x2={x} y2={y} stroke="#1f2937" strokeWidth="4" strokeLinecap="round" />
            <circle cx={chartDimensions.centerX} cy={chartDimensions.centerY} r={10} fill="#1f2937" />
            <circle cx={chartDimensions.centerX} cy={chartDimensions.centerY} r={6} fill="white" />
          </g>
        );

      case 'triangle':
        return (
          <g transform={`rotate(${(angle * 180) / Math.PI}, ${chartDimensions.centerX}, ${chartDimensions.centerY})`}>
            <path
              d={`M ${chartDimensions.centerX} ${chartDimensions.centerY - triangleWidth}
                  L ${chartDimensions.centerX + triangleLength} ${chartDimensions.centerY}
                  L ${chartDimensions.centerX} ${chartDimensions.centerY + triangleWidth}
                  L ${chartDimensions.centerX + 10} ${chartDimensions.centerY}
                  Z`}
              fill="#1f2937"
            />
            <circle cx={chartDimensions.centerX} cy={chartDimensions.centerY} r={10} fill="#1f2937" />
            <circle cx={chartDimensions.centerX} cy={chartDimensions.centerY} r={6} fill="white" />
          </g>
        );

      default:
        return null;
    }
  };

  const currencySymbol = mergedConfig?.currencySymbol || '';
  const isIcon = typeof currencySymbol === 'string' && currencySymbol.toLowerCase().includes('<svg');

  // Render SVG icon from IconLibrary
  const CurrencyIcon = () => {
    if (!currencySymbol || !isIcon) return null;
    // sanitizeMarkup keeps the SVG icon but drops anything that can run script.
    return <span className="currency-icon" dangerouslySetInnerHTML={{ __html: sanitizeMarkup(currencySymbol) }} />;
  };

  const formatValue = (val, showSymbol = true) => {
    const safeVal = Number.isFinite(val) ? val : 0;
    const formattedNum = safeVal.toFixed(0);

    if (mergedConfig.valueFormat === 'percentage') return `${formattedNum}%`;
    if (mergedConfig.valueFormat === 'currency') {
      if (!showSymbol) return formattedNum;
      // If it's an icon, we don't return the symbol as text
      if (isIcon) return formattedNum;
      // Fallback to text symbol (default to $)
      return `${currencySymbol || '$'}${formattedNum}`;
    }
    return formattedNum;
  };

  const renderArc = (startAngle, endAngle, color) => {
    const startRad = angleToRadians(startAngle);
    const endRad = angleToRadians(endAngle);
    const outerRadius = chartDimensions.radius;
    const innerRadius = chartDimensions.radius - 62;

    const x1 = chartDimensions.centerX + outerRadius * Math.cos(startRad);
    const y1 = chartDimensions.centerY + outerRadius * Math.sin(startRad);
    const x2 = chartDimensions.centerX + outerRadius * Math.cos(endRad);
    const y2 = chartDimensions.centerY + outerRadius * Math.sin(endRad);
    const x3 = chartDimensions.centerX + innerRadius * Math.cos(endRad);
    const y3 = chartDimensions.centerY + innerRadius * Math.sin(endRad);
    const x4 = chartDimensions.centerX + innerRadius * Math.cos(startRad);
    const y4 = chartDimensions.centerY + innerRadius * Math.sin(startRad);

    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    return (
      <path
        d={`M ${x1} ${y1}
            A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x2} ${y2}
            L ${x3} ${y3}
            A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4}
            Z`}
        fill={color}
      />
    );
  };
  //download
  const [downloadType, setDownloadType] = useState('');
  const handleDownload = () => {
    if (!downloadType) return;

    switch (downloadType) {
      case 'csv':
        downloadCSV(gaugeChartData, themeStyle, 'gauge');
        break;

      case 'json':
        downloadJSON(gaugeChartData, 'gauge');
        break;

      case 'png':
        downloadPNG(svgRef, 'gauge');
        break;

      default:
        break;
    }
  };

  return (
    <div ref={containerRef} className="bcGaugeChartWapper" style={{ maxWidth: size }}>
      {/* header  */}
      {options?.groupChartTitleShow && <h2 className="bpbcGaugeChatTitle"> {options?.chartTitle}</h2>}
      {/* SUBTILE */}
      {options?.groupSubTitleShow && <h3 className="bpbcGaugeChatSubtitleH3">{options?.chartSubTitle}</h3>}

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
        width={chartDimensions.width}
        height={chartDimensions.height}
        viewBox={`0 0 ${chartDimensions.width} ${chartDimensions.height}`}
        preserveAspectRatio="xMidYMid meet"
        className="bcGaugeChartSvg"
      >
        <g>
          {mergedConfig?.thresholds?.map((threshold, index) => {
            const thresholdStartAngle = valueToAngle(threshold.min);
            const thresholdEndAngle = valueToAngle(threshold.max);

            return <g key={index}>{renderArc(thresholdStartAngle, thresholdEndAngle, threshold.color)}</g>;
          })}
        </g>

        {renderNeedle()}

        {mergedConfig.showValue === 'inside' && (
          <g>
            {isIcon && mergedConfig.valueFormat === 'currency' ? (
              <foreignObject x={chartDimensions.centerX - 100} y={chartDimensions.centerY + 25} width="200" height="60">
                <div className="bcActualValue" style={{ height: '100%' }}>
                  <CurrencyIcon />
                  <span style={{ marginLeft: '4px' }}>{formatValue(animatedValue)}</span>
                </div>
              </foreignObject>
            ) : (
              <text x={chartDimensions.centerX} y={chartDimensions.centerY + 60} textAnchor="middle" className="bcActualValue">
                {formatValue(animatedValue)}
              </text>
            )}
          </g>
        )}

        {mergedConfig.gaugeType === 'semicircular' ? (
          <>
            <text x={chartDimensions.centerX - chartDimensions.radius + 20} y={chartDimensions.centerY + 25} textAnchor="start" className="bcGaugeChartlegendText">
              {formatValue(safeMin)}
            </text>
            <text x={chartDimensions.centerX + chartDimensions.radius - 10} y={chartDimensions.centerY + 25} textAnchor="end" className="bcGaugeChartlegendText">
              {formatValue(safeMax)}
            </text>
          </>
        ) : (
          <>
            <text
              x={chartDimensions.centerX - chartDimensions.radius + 10}
              y={chartDimensions.centerY + (mergedConfig.gaugeType === 'full' ? 0 : chartDimensions.radius + 30)}
              textAnchor="start"
              className="bcGaugeChartlegendText"
            >
              {formatValue(safeMin)}
            </text>
            <text
              x={chartDimensions.centerX + chartDimensions.radius - 10}
              y={chartDimensions.centerY + (mergedConfig.gaugeType === 'full' ? 0 : chartDimensions.radius + 30)}
              textAnchor="end"
              className="bcGaugeChartlegendText"
            >
              {formatValue(safeMax)}
            </text>
          </>
        )}
      </svg>

      {mergedConfig.showValue === 'below' && (
        <div className="bcGaugeChartAnimated">
          <div className=" bcGaugeChartlegendAnimated">
            {mergedConfig.valueFormat === 'currency' && <CurrencyIcon />}
            {formatValue(animatedValue)}
          </div>
        </div>
      )}

      {mergedConfig.thresholds.length > 0 && (
        <div className="bcGaugeChartlegend">
          {mergedConfig.thresholds.map((threshold, index) => (
            <div key={index} className="bcGaugeChartlegendWapper">
              <div className="bcGaugeChartlegendthreshold" style={{ backgroundColor: threshold.color }} />
              <span className="bcGaugeChartlegendLabel">{threshold.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
