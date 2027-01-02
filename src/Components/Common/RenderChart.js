import { __ } from '@wordpress/i18n';
import { useEffect, useRef } from 'react';

import { chartConfig } from '../../utils/config';
import { applyLegacyCompat } from '../../utils/chartjsLegacyCompat';
import { resolveCanvasColors } from '../../utils/canvasColor';

const RenderChart = ({ attributes, isBackend = false }) => {
  const {
    data,
    type,
    textColor,
    isXScale,
    isXGridLine,
    isYScale,
    isYGridLine,
    gridLineColor,
    isTitle,
    title,
    titleFontSize,
    titleColor,
    isSubtitle,
    subtitle,
    subtitleFontSize,
    subtitleColor,
    isDownload,
  } = attributes;

  const chartCtxWrap = useRef(null);
  const downloadChart = useRef(null);

  const dependency = isBackend
    ? [data, type, textColor, isXScale, isXGridLine, isYScale, isYGridLine, gridLineColor, isTitle, title, titleFontSize, titleColor, isSubtitle, subtitle, subtitleFontSize, subtitleColor, isDownload]
    : [];

  useEffect(() => {
    if (isBackend) {
      chartCtxWrap.current.innerHTML = '';
      chartCtxWrap.current.innerHTML = `<canvas>Your browser does not support the canvas element.</canvas>`;
    }

    const chartCtx = chartCtxWrap.current.querySelector('canvas');

    // Guard: chart.js crashes if type is empty — use 'line' as safe fallback
    const safeAttributes = type ? attributes : { ...attributes, type: 'line' };
    // applyLegacyCompat keeps Chart.js 4 output identical to the Chart.js 3.5.1 these blocks were made with.
    const bChart = chartCtx && new Chart(chartCtx, applyLegacyCompat(chartConfig(resolveCanvasColors(chartCtx, safeAttributes)), window.Chart));

    isDownload &&
      downloadChart?.current.addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = bChart.toBase64Image();
        a.download = 'chart-block.png';
        a.click();
      });
  }, dependency);

  return (
    <>
      {isDownload && (
        <div className="downloadArea bcb-downloadArea">
          <div className="downloadChart bcb-downloadChart" ref={downloadChart}>
            {__('Download Chart', 'chart-block')}
          </div>
        </div>
      )}

      <div className="bChart" ref={chartCtxWrap}>
        <canvas>Your browser does not support the canvas element.</canvas>
      </div>
    </>
  );
};
export default RenderChart;
