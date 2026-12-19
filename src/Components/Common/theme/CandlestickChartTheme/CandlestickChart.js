import { useState, useEffect, useRef, useMemo } from 'react';
import { generateDummyData, getHeikinAshiData, UP, DOWN, PAD } from './CandlestickUtils';
import { drawChart } from './CandlestickRenderer';
import { sanitizeMarkup } from '../../../../utils/sanitizeMarkup';
import { downloadCSV, downloadJSON } from '../../../../utils/barchatFunction';

const ChartExplorer = ({ attributes, device }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const options = attributes?.options || {};
  const currentType = options.candlestickChartType || 'candlestick';
  const candlestickData = attributes?.candlestickData || [];
  const upCol = options?.upColor || UP;
  const downCol = options?.downColor || DOWN;
  const currencySymbol = options?.currencySymbol || '';

  // Render SVG icon from IconLibrary
  // sanitizeMarkup keeps text, entities and SVG icons but drops anything that can run script.
  const CurrencyIcon = () => currencySymbol ? <span className="currency-icon" dangerouslySetInnerHTML={{ __html: sanitizeMarkup(currencySymbol) }} /> : null;

  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const [data, setData] = useState([]);
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, d: null });
  const [containerWidth, setContainerWidth] = useState(0);
  const [downloadType, setDownloadType] = useState('');

  // Dynamic Height based on device
  const currentDevice = device ? device.toLowerCase() : 'desktop';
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
      setData(generateDummyData(40));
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
  const change = last.c ? (((last.c - prev.c) / prev.c) * 100).toFixed(2) : 0;

  // Download function
  const handleDownload = () => {
    if (!downloadType) return;
    switch (downloadType) {
      case 'csv':
        downloadCSV(candlestickData, 'themeNine', 'candlestick');
        break;
      case 'json':
        downloadJSON(candlestickData, 'candlestick');
        break;
      case 'png': {
        const cv = canvasRef.current;
        if (!cv) return;
        const pngUrl = cv.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = 'candlestick-chart-data.png';
        link.click();
        break;
      }
      default:
        break;
    }
  };

  return (
    <div className="chart-candlestick-wrap" ref={containerRef}>
      <div className="chart-header">
        {options?.groupChartTitleShow !== false && <h2 className="chart-h2">{options?.chartTitle || 'Product Sales Comparison'}</h2>}
        {options?.groupSubTitleShow !== false && <h3 className="chart-subtitle-h3">{options?.chartSubTitle || 'Comparison of Electronics, Clothing, and Home products'}</h3>}
        {/* Download */}
        {options?.downloadButton && (
          <div className="chart-download-row row">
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

      {/* canvas */}
      <div className="chart-area" style={{ height: `${chartHeight}px`, width: chartWidth }}>
        <div className="canvas-wapper" style={{ width: `${minCanvasWidth}px` }}>
          <canvas
            ref={canvasRef}
            className="canvas-svg"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              setHoveredIdx(-1);
              setTooltip({ ...tooltip, show: false });
            }}
          />
          {/* tooltip */}
          {tooltip.show && (
            <div className="tooltip" style={{ left: tooltip.x, top: tooltip.y, display: 'block' }}>
              <div className="tt-date">{tooltip.d.t.toLocaleDateString()}</div>
              <div className="tt-row">
                <span className="tt-label">Open</span>
                <span className="tt-val"><CurrencyIcon />{tooltip.d.o}</span>
              </div>
              <div className="tt-row">
                <span className="tt-label">High</span>
                <span className="tt-val" style={{ color: upCol }}>
                  <CurrencyIcon />{tooltip.d.h}
                </span>
              </div>
              <div className="tt-row">
                <span className="tt-label">Low</span>
                <span className="tt-val" style={{ color: downCol }}>
                  <CurrencyIcon />{tooltip.d.l}
                </span>
              </div>
              <div className="tt-row">
                <span className="tt-label">Close</span>
                <span className="tt-val"><CurrencyIcon />{tooltip.d.c}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {options?.showStats !== false && (
        <div className="stats">
          <div className="stat">
            <div className="stat-label">Open</div>
            <div className="stat-val"><CurrencyIcon />{last.o}</div>
          </div>
          <div className="stat">
            <div className="stat-label">High</div>
            <div className="stat-val" style={{ color: upCol }}>
              <CurrencyIcon />{last.h}
            </div>
          </div>
          <div className="stat">
            <div className="stat-label">Low</div>
            <div className="stat-val" style={{ color: downCol }}>
              <CurrencyIcon />{last.l}
            </div>
          </div>
          <div className="stat">
            <div className="stat-label">Close / Change</div>
            <div className="stat-val" style={{ color: last.c >= last.o ? upCol : downCol }}>
              <CurrencyIcon />{last.c} <span className="closeChangeValue">({change}%)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChartExplorer;
