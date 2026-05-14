import { useEffect, useMemo, useRef, useState } from 'react';
import { getHorizontalMinWidth, getResponsiveMetrics } from './funnelHelpers';
import VerticalFunnel from './renderVerticalFunnel';
import HorizontalFunnel from './renderHorizontalFunnel';
import { getFrontendDevice } from '../../../../utils/stackedFunction';
import { downloadPNG } from '../../../../utils/groupchartFunction';

const FunnelChart = ({ attributes = {}, device }) => {
  const { columnBarData, options, styles } = attributes;
  const { valueColor } = styles;

  const currentDevice = device ? device.toLowerCase() : getFrontendDevice();
  const userHeight = options?.multChartHeight?.[currentDevice];
  const userWidth = options?.multiChartWidth?.[currentDevice] || 100;

  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 600 });

  const [animate, setAnimate] = useState(false);
  const funnelOrientation = options?.funnelOrientation?.toLowerCase() === 'vertical' ? 'vertical' : 'horizontal';
  const neckWidth = Number(options?.neckWidth ?? 5);
  const funnelGap = Number(options?.funnelGap ?? 1);

  useEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries[0]) return;

      const nextWidth = Math.max(Math.floor(entries[0].contentRect.width), 1);
      const metrics = getResponsiveMetrics(currentDevice, columnBarData, funnelGap);

      setSize({
        width: nextWidth,
        height: funnelOrientation === 'vertical' ? metrics.height : metrics.horizontalHeight,
      });
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, [funnelOrientation, funnelGap, columnBarData, currentDevice]);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const metrics = useMemo(() => getResponsiveMetrics(currentDevice, columnBarData, funnelGap), [currentDevice, funnelGap, columnBarData]);

  const chartWidth = useMemo(() => (funnelOrientation === 'horizontal' ? getHorizontalMinWidth(size.width || 500, columnBarData) : size.width || 500), [funnelOrientation, size.width, columnBarData]);

  if (!columnBarData || columnBarData.length === 0) {
    return null;
  }

  const maxValue = Math.max(...columnBarData.map((d) => d.value));

  const chartDimensions = useMemo(() => {
    let rawPadding =
      funnelOrientation === 'vertical' && currentDevice === 'mobile'
        ? {
            ...metrics.padding,
            left: 8,
            right: 8,
          }
        : funnelOrientation === 'horizontal'
        ? metrics.horizontalOutsidePadding
        : funnelOrientation === 'vertical' && metrics.showDropRates
        ? metrics.outsideDropPadding
        : funnelOrientation === 'vertical'
        ? metrics.outsidePadding
        : metrics.padding;

    const totalH = rawPadding.left + rawPadding.right;
    const maxH = chartWidth * 0.65; // ensure funnel gets at least 35% of space
    const scaleH = totalH > maxH ? maxH / totalH : 1;

    return {
      width: chartWidth,
      height: userHeight ? Number(userHeight) : size.height,
      padding: {
        ...rawPadding,
        left: rawPadding.left * scaleH,
        right: rawPadding.right * scaleH,
      },
    };
  }, [
    metrics.outsideDropPadding,
    metrics.outsidePadding,
    metrics.horizontalOutsidePadding,
    metrics.padding,
    metrics.showDropRates,
    chartWidth,
    size.height,
    size.width,
    funnelOrientation,
    userHeight,
  ]);

  const innerWidth = Math.max(chartDimensions.width - chartDimensions.padding.left - chartDimensions.padding.right, 20);
  const innerHeight = Math.max(chartDimensions.height - chartDimensions.padding.top - chartDimensions.padding.bottom, 20);

  /* DOWNLOAD */
  const [downloadType, setDownloadType] = useState('');

  const handleDownload = () => {
    if (!downloadType) return;

    if (downloadType === 'csv') {
      const headers = ['Label', 'Value', 'Color'];
      const rows = columnBarData.map((d) => [`"${(d.label || '').replace(/"/g, '""')}"`, d.value, d.color]);
      const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
      const blob = new Blob([csvContent], {
        type: 'text/csv;charset=utf-8;',
      });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.setAttribute('download', 'funnel-chart.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    if (downloadType === 'png') {
      downloadPNG(svgRef.current, 'funnel');
    }

    if (downloadType === 'json') {
      const blob = new Blob([JSON.stringify({ funnelData: columnBarData }, null, 2)], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'funnel-chart.json';
      link.click();
    }
  };

  return (
    <div
      ref={containerRef}
      className="bcFunnelChartWapper"
      style={{
        width: `${userWidth}%`,
        minWidth: 0,
        padding: currentDevice === 'mobile' ? '12px' : currentDevice === 'tablet' ? '16px' : '24px',
        overflowX: funnelOrientation === 'horizontal' ? 'auto' : 'visible',
        overflowY: 'visible',
        margin: '0 auto',
      }}
    >
      {/* HEADER */}
      <div className="chart-header">
        {options?.groupChartTitleShow && (
          <>
            <h2 className="chart-h2">{options?.chartTitle}</h2>
          </>
        )}
        {/* SUBTILE */}
        {options?.groupSubTitleShow && <h3 className="chart-subtitle-h3">{options?.chartSubTitle}</h3>}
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
      <svg
        ref={svgRef}
        width={chartDimensions.width}
        height={chartDimensions.height}
        viewBox={`0 0 ${chartDimensions.width} ${chartDimensions.height}`}
        preserveAspectRatio="xMinYMid meet"
        className="funnel-chart-svg"
      >
        <g transform={`translate(${chartDimensions.padding.left}, ${chartDimensions.padding.top})`}>
          {funnelOrientation === 'horizontal' ? (
            <HorizontalFunnel
              columnBarData={columnBarData}
              metrics={metrics}
              innerHeight={innerHeight}
              innerWidth={innerWidth}
              maxValue={maxValue}
              neckWidth={neckWidth}
              size={size}
              animate={animate}
              options={options}
              currentDevice={currentDevice}
              valueColor={valueColor}
            />
          ) : (
            <VerticalFunnel
              columnBarData={columnBarData}
              metrics={metrics}
              innerHeight={innerHeight}
              innerWidth={innerWidth}
              maxValue={maxValue}
              neckWidth={neckWidth}
              size={size}
              animate={animate}
              options={options}
              currentDevice={currentDevice}
              valueColor={valueColor}
            />
          )}
        </g>
      </svg>
    </div>
  );
};

export default FunnelChart;
