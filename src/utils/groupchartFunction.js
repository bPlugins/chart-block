/* eslint-disable no-console */
//group

import { useEffect, useState } from 'react';

const getDeviceByWidth = () => {
  const w = window.innerWidth;
  if (w <= 640) return 'mobile';
  if (w <= 1024) return 'tablet';
  return 'desktop';
};

/* ---------- helpers ---------- */
export const getNiceStep = (rawStep) => {
  // All values zero: there is no step to work out, and 0 would never end the tick loop.
  if (!(rawStep > 0)) return 1;

  const exponent = Math.floor(Math.log10(rawStep));
  const fraction = rawStep / Math.pow(10, exponent);

  if (fraction <= 1) return 1 * Math.pow(10, exponent);
  if (fraction <= 2) return 2 * Math.pow(10, exponent);
  if (fraction <= 5) return 5 * Math.pow(10, exponent);
  return 10 * Math.pow(10, exponent);
};

// Sums of decimals carry rounding noise (0.1 + 0.2 = 0.30000000000000004). It is dropped for display only.
export const cleanNumber = (value) => (Number.isFinite(value) && !Number.isInteger(value) ? parseFloat(value.toPrecision(14)) : value);

export const useUnifiedDevice = (editorDevice) => {
  const [device, setDevice] = useState(editorDevice || getDeviceByWidth());

  // Editor
  useEffect(() => {
    if (editorDevice) {
      setDevice(editorDevice);
    }
  }, [editorDevice]);

  //Frontend
  useEffect(() => {
    if (editorDevice) return;

    const onResize = () => {
      setDevice(getDeviceByWidth());
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [editorDevice]);

  return device;
};

export const downloadCSV = (categories, series, dataPoints, chartType = 'chart') => {
  // Header
  const headers = ['Category', 'Series', 'Value', 'Color'];
  const rows = dataPoints.map((d) => {
    const categoryName = categories.find((c) => c.id === d.category_id)?.name || '';
    const seriesName = series.find((s) => s.id === d.series_id)?.name || '';
    const seriesColor = series.find((s) => s.id === d.series_id)?.color || '';
    return [categoryName, seriesName, d.value, seriesColor];
  });
  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', chartType === 'stack' ? 'single-line-chart.csv' : 'multi-line-chart.csv');

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const downloadJSON = (data, chartType = 'chart') => {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  });

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = chartType === 'stack' ? 'single-line-chart.json' : 'multi-line-chart.json';

  link.click();
};

export const downloadPNG = (svg, chartType = 'chart') => {
  if (!svg) {
    alert('SVG not found');
    return;
  }

  const serializer = new XMLSerializer();
  let svgStr = serializer.serializeToString(svg);

  // xmlns fix (VERY IMPORTANT)
  if (!svgStr.includes('xmlns')) {
    svgStr = svgStr.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }

  const box = svg.getBoundingClientRect();

  const canvas = document.createElement('canvas');
  canvas.width = box.width;
  canvas.height = box.height;

  const ctx = canvas.getContext('2d');
  const img = new Image();

  img.onload = () => {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);

    const link = document.createElement('a');
    const fileNames = {
      stack: 'stack-barchart.png',
      multi: 'multi-line-chart.png',
      group: 'group-barchart.png',
      funnel: 'funnel-chart.png',
      heatmap: 'heatmap-chart.png',
    };
    link.download = fileNames[chartType] || 'chart.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  img.onerror = (e) => {
    console.error('PNG error', e);
  };

  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
};
