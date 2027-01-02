import { __ } from '@wordpress/i18n';
import { useState, useEffect, useRef, useMemo } from 'react';
import { generateDummyData, getHeikinAshiData, UP, DOWN, PAD } from './CandlestickUtils';
import { drawChart } from './CandlestickRenderer';
import { useUnifiedDevice } from '../../../../utils/groupchartFunction';

const ChartExplorer = ({ attributes, device }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const options = attributes?.options || {};
  const currentType = options.candlestickChartType || 'candlestick';
  const candlestickData = attributes?.candlestickData || [];
  const upCol = options?.upColor || UP;
  const downCol = options?.downColor || DOWN;
  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const [data, setData] = useState([]);
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, d: null });
  const [containerWidth, setContainerWidth] = useState(0);

  // Dynamic Height based on device
  // Charts saved before `candlestickResponsive` existed always used their desktop size on the page. They keep that
  // look until their author sets a tablet or mobile size (or picks the chart again) in the editor.
  const visitorDevice = useUnifiedDevice();
  const pageDevice = options.candlestickResponsive ? visitorDevice : 'desktop';
  const currentDevice = device ? device.toLowerCase() : pageDevice;
  const defaultHeight = currentDevice === 'mobile' ? 300 : currentDevice === 'tablet' ? 400 : 500;
  const chartHeight = options?.candlestickChartHeight?.[currentDevice] || defaultHeight;
  const chartWidth = options?.candlestickChartWidth?.[currentDevice] || '100%';

  const MIN_CELL_WIDTH = currentDevice === 'mobile' ? 14 : currentDevice === 'tablet' ? 18 : 22;
  const minCanvasWidth = data.length > 0 ? Math.max(containerWidth || 0, data.length * MIN_CELL_WIDTH + 80) : containerWidth || 600;

  // Parse date from multiple formats (YYYY-MM-DD, MM/DD/YYYY, DD/MM/YYYY, DD-MM-YYYY, etc.)
  const parseDate = (str) => {
    if (!str) return new Date(NaN);
    const s = String(str).trim();

    // Try YYYY-MM-DD or YYYY/MM/DD first
    if (/^\d{4}[-/]\d{1,2}[-/]\d{1,2}$/.test(s)) {
      return new Date(s.replace(/\//g, '-'));
    }

    // Handle DD/MM/YYYY, DD-MM-YYYY, MM/DD/YYYY, MM-DD-YYYY
    const parts = s.split(/[/\-.]/);
    if (parts.length === 3) {
      let [a, b, c] = parts.map(Number);
      // If third part is 4-digit year
      if (c > 31) {
        // a could be month or day — if a > 12, it's DD/MM/YYYY
        if (a > 12) return new Date(c, b - 1, a);
        // Otherwise treat as MM/DD/YYYY
        return new Date(c, a - 1, b);
      }
    }

    // Fallback: try native parsing
    return new Date(s);
  };

  // Map JSON strings to JS Dates for rendering, or fallback to dummy if none
  useEffect(() => {
    if (candlestickData && candlestickData.length > 0 && candlestickData[0].d) {
      const parsedData = candlestickData.map((item) => ({
        t: parseDate(item.d),
        o: parseFloat(item.o),
        h: parseFloat(item.h),
        l: parseFloat(item.l),
        c: parseFloat(item.c),
      }));
      setData(parsedData);
    } else {
      // Made-up prices are only an example for the editor, never for visitors.
      setData(device ? generateDummyData(40) : []);
    }
  }, [candlestickData]);

  // Heikin-Ashi calculation
  const plotData = useMemo(() => {
    return getHeikinAshiData(data, currentType);
  }, [data, currentType]);

  // Responsive resize using ResizeObserver
  useEffect(() => {
    const ro = new ResizeObserver((entries) => {
      if (!entries[0]) return;
      setContainerWidth(Math.floor(entries[0].contentRect.width));
    });
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const styles = attributes?.styles || {};

  useEffect(() => {
    drawChart(canvasRef.current, plotData, currentType, hoveredIdx, options, styles, currentDevice);
  }, [plotData, hoveredIdx, currentType, chartWidth, chartHeight, containerWidth, options, styles, currentDevice]);

  const handleMouseMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const bw = (rect.width - PAD.l - PAD.r) / plotData.length;
    const idx = Math.floor((mx - PAD.l) / bw);

    if (idx >= 0 && idx < plotData.length) {
      setHoveredIdx(idx);
      const d = plotData[idx];
      const my = e.clientY - rect.top;
      const tooltipH = 160;
      const tooltipY = my + tooltipH > rect.height ? my - tooltipH - 10 : my + 15;
      setTooltip({
        show: true,
        x: mx > rect.width - 160 ? mx - 150 : mx + 15,
        y: tooltipY < 0 ? 5 : tooltipY,
        d,
      });
    } else {
      setHoveredIdx(-1);
      setTooltip({ ...tooltip, show: false });
    }
  };

  const last = plotData[plotData.length - 1] || {};
  const prev = plotData[plotData.length - 2] || {};
  const change = last.c && prev.c ? (((last.c - prev.c) / prev.c) * 100).toFixed(2) : 0;


  return (
    <div className="chart-candlestick-wrap bcb-chart-candlestick-wrap" ref={containerRef}>
      <div className="chart-header bcb-chart-header">
        {options?.groupChartTitleShow !== false && <h2 className="chart-h2 bcb-chart-h2">{options?.chartTitle ?? 'Product Sales Comparison'}</h2>}
        {options?.groupSubTitleShow !== false && <h3 className="chart-subtitle-h3 bcb-chart-subtitle-h3">{options?.chartSubTitle ?? 'Comparison of Electronics, Clothing, and Home products'}</h3>}
      </div>

      {/* canvas */}
      <div className="chart-area bcb-chart-area" style={{ height: `${chartHeight}px`, width: chartWidth }}>
        <div className="canvas-wapper bcb-canvas-wapper" style={{ width: `${minCanvasWidth}px` }}>
          <canvas
            ref={canvasRef}
            className="canvas-svg bcb-canvas-svg"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              setHoveredIdx(-1);
              setTooltip({ ...tooltip, show: false });
            }}
          />
          {/* tooltip */}
          {tooltip.show && (
            <div className="tooltip bcb-tooltip" style={{ left: tooltip.x, top: tooltip.y, display: 'block' }}>
              <div className="tt-date bcb-tt-date">{tooltip.d.t.toLocaleDateString()}</div>
              <div className="tt-row bcb-tt-row">
                <span className="tt-label bcb-tt-label">{__('Open', 'chart-block')}</span>
                <span className="tt-val bcb-tt-val">{tooltip.d.o}</span>
              </div>
              <div className="tt-row bcb-tt-row">
                <span className="tt-label bcb-tt-label">{__('High', 'chart-block')}</span>
                <span className="tt-val bcb-tt-val" style={{ color: upCol }}>
                  {tooltip.d.h}
                </span>
              </div>
              <div className="tt-row bcb-tt-row">
                <span className="tt-label bcb-tt-label">{__('Low', 'chart-block')}</span>
                <span className="tt-val bcb-tt-val" style={{ color: downCol }}>
                  {tooltip.d.l}
                </span>
              </div>
              <div className="tt-row bcb-tt-row">
                <span className="tt-label bcb-tt-label">{__('Close', 'chart-block')}</span>
                <span className="tt-val bcb-tt-val">{tooltip.d.c}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="stats bcb-stats">
        <div className="stat bcb-stat">
          <div className="stat-label bcb-stat-label">{__('Open', 'chart-block')}</div>
          <div className="stat-val bcb-stat-val">{last.o}</div>
        </div>
        <div className="stat bcb-stat">
          <div className="stat-label bcb-stat-label">{__('High', 'chart-block')}</div>
          <div className="stat-val bcb-stat-val" style={{ color: upCol }}>
            {last.h}
          </div>
        </div>
        <div className="stat bcb-stat">
          <div className="stat-label bcb-stat-label">{__('Low', 'chart-block')}</div>
          <div className="stat-val bcb-stat-val" style={{ color: downCol }}>
            {last.l}
          </div>
        </div>
        <div className="stat bcb-stat">
          <div className="stat-label bcb-stat-label">{__('Close / Change', 'chart-block')}</div>
          <div className="stat-val bcb-stat-val" style={{ color: last.c >= last.o ? upCol : downCol }}>
            {last.c} <span className="closeChangeValue bcb-closeChangeValue">({change}%)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartExplorer;
