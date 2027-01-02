import { __ } from '@wordpress/i18n';
import { useState, useRef, useEffect, useMemo } from 'react';
import './Dowload.scss';
import { downloadCSV, downloadJSON, downloadPNG } from '../barchatFunction';
import { downloadCSV as downloadGroupCSV, downloadJSON as downloadGroupJSON, downloadPNG as downloadGroupPNG } from '../../utils/groupchartFunction'; 
import { downloadPNG as downloadFunnelPNG } from '../../utils/groupchartFunction';


const DownloadButton = ({ columnBarData, categories, series, dataPoints, themeStyle, options, scatterData, gaugeChartData, candlestickData}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /*------Group Chart Functionality Start--------*/
  /*SORT*/
  const sortedCategories = useMemo(() => (categories ? [...categories].sort((a, b) => a.order - b.order) : []), [categories]);

  const sortedSeries = useMemo(() => (series ? [...series].sort((a, b) => a.order - b.order) : []), [series]);

  /*------Group Chart Functionality End--------*/

  const handleDownloadCSV = () => {
    if (themeStyle === 'themeOne' && options.chartType === 'column') {
      downloadCSV(columnBarData, themeStyle, 'bar');
    } else if (themeStyle === 'themeOne' && options.chartType === 'grouped') {
      downloadGroupCSV(sortedCategories, sortedSeries, dataPoints, 'group');
    } else if (themeStyle === 'themeOne' && options.chartType === 'stacked') {
      downloadGroupCSV(sortedCategories, sortedSeries, dataPoints, 'stack');
    } else if (themeStyle === 'themeTwo') {
      downloadCSV(columnBarData, themeStyle, 'pie');
    } else if (themeStyle === 'themeThree' && options?.lineChartType === 'multi') {
      downloadGroupCSV(categories, series, dataPoints, 'multi');
    } else if (themeStyle === 'themeThree' && options?.lineChartType === 'simple') {
      downloadCSV(columnBarData, themeStyle, 'single');
    } else if (themeStyle === 'themeFour') {
      downloadCSV(scatterData, themeStyle, 'scatter');
    } else if (themeStyle === 'themeFive') {
      downloadCSV(scatterData, themeStyle, 'radar');
    } else if (themeStyle === 'themeSix') {
      downloadCSV(gaugeChartData, themeStyle, 'gauge');
    } else if (themeStyle === 'themeSeven') {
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
    } else if (themeStyle === 'themeEight') {
      const headers = ['label', 'group', 'value'];
      const rows = (columnBarData || []).map((d) => [
        `"${(d.label || '').toString().replace(/"/g, '""')}"`,
        `"${(d.group || '').toString().replace(/"/g, '""')}"`,
        `"${(d.value || '').toString().replace(/"/g, '""')}"`,
      ]);
      const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.setAttribute('download', 'heatmap-chart.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (themeStyle === 'themeNine') {
      downloadCSV(candlestickData, themeStyle, 'candlestick');
    }
    setIsOpen(false);
  };

  const handleDownloadJSON = () => {
    if (themeStyle === 'themeOne' && options.chartType === 'column') {
      downloadJSON(columnBarData, 'bar');
    } else if (themeStyle === 'themeOne' && options.chartType === 'grouped') {
      downloadGroupJSON({ categories, series, dataPoints }, 'group');
    } else if (themeStyle === 'themeOne' && options.chartType === 'stacked') {
      downloadGroupJSON({ categories, series, dataPoints }, 'stack');
    } else if (themeStyle === 'themeTwo') {
      downloadJSON(columnBarData, 'pie');
    } else if (themeStyle === 'themeThree' && options?.lineChartType === 'multi') {
      downloadGroupJSON({ categories, series, dataPoints }, 'multi');
    } else if (themeStyle === 'themeThree' && options?.lineChartType === 'simple') {
      downloadJSON(columnBarData, 'single');
    } else if (themeStyle === 'themeFour') {
      downloadJSON(scatterData, 'scatter');
    } else if (themeStyle === 'themeFive') {
      downloadJSON(scatterData, 'radar');
    } else if (themeStyle === 'themeSix') {
      downloadJSON(gaugeChartData, 'gauge');
    } else if (themeStyle === 'themeSeven') {
      downloadJSON(columnBarData, 'funnel');
    } else if (themeStyle === 'themeEight') {
      downloadJSON(columnBarData, 'heatmap');
    }else if (themeStyle === 'themeNine') {
      downloadJSON(candlestickData, 'candlestick');
    }
    setIsOpen(false);
  };

  const handleDownloadPNG = () => {
    // Check if we are in the block editor iframe
    const iframe = document.querySelector('iframe[name="editor-canvas"]');
    const targetDoc = iframe ? iframe.contentDocument : document;
    let selector = '';

    if (options?.chartType === 'column') {
      selector = '.bp-bchart-block svg, .bpl-chart-Width svg, .bpl-vertical-wapper svg';
    } else if (options?.chartType === 'grouped') {
      selector = '.group-svg-wrapper svg, .group-two-wrapper svg, .chart-container svg';
    } else if (options?.chartType === 'stacked') {
      selector = '.bchart-stacked-main-wapper svg, .stack-svg-wapper svg';
    } else if (themeStyle === 'themeTwo') {
      selector = '.bc-PieChartswrapper svg, .pieChartSection svg';
    } else if (themeStyle === 'themeThree' && options?.lineChartType === 'multi') {
      selector = '.bclineChartMinWapper svg, .lineChartSvgWapper svg';
    } else if (themeStyle === 'themeThree' && options?.lineChartType === 'simple') {
      selector = '.bcSingleLineChartwapper svg, .bcSingleSvgWapper svg';
    } else if (themeStyle === 'themeFour') {
      selector = '.bcScatterChartMainWapper svg, .bcSvgScatterMainWapper svg';
    } else if (themeStyle === 'themeFive') {
      selector = '.bcRadarChartMainWapper svg, .bcSVGMainWapper svg';
    } else if (themeStyle === 'themeSix') {
      selector = '.bcGaugeChartWapper svg';
    } else if (themeStyle === 'themeSeven') {
      selector = '.bcFunnelChartWapper svg';
    } else if (themeStyle === 'themeEight') {
      selector = '.bcHeatmapChartWapper svg, .heatmap-scroll-container svg';
    } 
    else if (themeStyle === 'themeNine') {
      selector = '.chart-candlestick-wrap canvas, .chart-area canvas, .canvas-wapper canvas ';
    }
    else {
      selector = 'svg';
    }

    const svgElement = targetDoc.querySelector(selector);

    if (!svgElement) {
      alert(__('Chart SVG not found! Make sure the chart is rendering in the editor.', 'chart-block'));
      return;
    }

    const fakeRef = { current: svgElement };
    if (themeStyle === 'themeOne' && options?.chartType === 'column') {
      downloadPNG(fakeRef, 'bar');
    } else if (themeStyle === 'themeOne' && options?.chartType === 'grouped') {
      downloadGroupPNG(svgElement, 'group');
    } else if (themeStyle === 'themeOne' && options?.chartType === 'stacked') {
      downloadGroupPNG(svgElement, 'stack');
    } else if (themeStyle === 'themeTwo') {
      downloadPNG(fakeRef, 'pie');
    } else if (themeStyle === 'themeThree' && options?.lineChartType === 'multi') {
      downloadGroupPNG(svgElement, 'multi');
    } else if (themeStyle === 'themeThree' && options?.lineChartType === 'simple') {
      downloadPNG(fakeRef, 'single');
    } else if (themeStyle === 'themeFour') {
      downloadPNG(fakeRef, 'scatter');
    } else if (themeStyle === 'themeFive') {
      downloadPNG(fakeRef, 'radar');
    } else if (themeStyle === 'themeSix') {
      downloadPNG(fakeRef, 'gauge');
    } else if (themeStyle === 'themeSeven') {
      downloadFunnelPNG(svgElement, 'funnel');
    } else if (themeStyle === 'themeEight') {
      downloadGroupPNG(svgElement, 'heatmap');
    }
    else if (themeStyle === 'themeNine') {
      const cv = svgElement;
      if (!cv) return;
      const pngUrl = cv.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = 'candlestick-chart-data.png';
      link.click();
    }
    setIsOpen(false);
  };

  return (
    <div className="download-dropdown-container bcb-download-dropdown-container" ref={dropdownRef}>
      <button className="download-button bcb-download-button" onClick={() => setIsOpen(!isOpen)}>
        <div className="button-flex bcb-button-flex">
          <span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </span>
          <span className="download-text bcb-download-text">{__('Download Sample', 'chart-block')}</span>
        </div>
        <svg className={`download-icon bcb-download-icon ${isOpen ? 'open bcb-open' : ''}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      {isOpen && (
        <div className="dropdown-menu bcb-dropdown-menu">
          <button className="dropdown-item bcb-dropdown-item" onClick={handleDownloadCSV}>
            <span className="item-text bcb-item-text">CSV</span>
          </button>
          <button className="dropdown-item bcb-dropdown-item" onClick={handleDownloadJSON}>
            <span className="item-text bcb-item-text">JSON</span>
          </button>
          <button className="dropdown-item bcb-dropdown-item" onClick={handleDownloadPNG}>
            <span className="item-text bcb-item-text">PNG</span>
          </button>
        </div>
      )}
    </div>
  );
};
export default DownloadButton;
