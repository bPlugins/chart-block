import { useEffect, useState } from 'react';

export const useFrontendDevice = () => {
  const getDevice = () => {
    if (window.innerWidth <= 480) return 'mobile';
    if (window.innerWidth <= 768) return 'tablet';
    return 'desktop';
  };

  const [device, setDevice] = useState(getDevice);

  useEffect(() => {
    const onResize = () => setDevice(getDevice());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return device;
};

//width height function
export const useChartDimensions = (ref, options = {}) => {
  const { barChartHeight = 420 } = options;

  const [dimensions, setDimensions] = useState({
    width: 0,
    height: Number(barChartHeight) || 420,
  });

  useEffect(() => {
    setDimensions((prev) => ({
      ...prev,
      height: Number(barChartHeight) || 420,
    }));
  }, [barChartHeight]);

  // WIDTH observer (wrapper div)
  useEffect(() => {
    if (!ref?.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const newWidth = Math.round(entry.contentRect.width);

      setDimensions((prev) => {
        if (prev.width === newWidth) return prev; // avoid re-render
        return { ...prev, width: newWidth };
      });
    });

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return dimensions;
};

//formating  value [12% and normal=12] function
export const formatValue = (value, maxValue, mode) => {
  if (mode === 'percent') {
    if (!maxValue) return '0%';
    return `${Math.round((value / maxValue) * 100)}%`;
  }
  return value?.toString() ?? '0';
};

export const downloadCSV = (data = [], themeStyle = '', chartType = 'chart') => {
  let headers = [];
  let rows = [];
  if (themeStyle === 'themeThree') {
    headers = ['Label', 'Value', 'Color'];
    rows = data.map((d) => [d.label, d.value, d.color]);
  } else if (themeStyle === 'themeFour') {
    // Scatter chart CSV
    headers = ['name', 'color', 'x', 'y', 'size', 'label', 'singleColor'];
    rows = data.flatMap((series) => series.data.map((point) => [series.name, series.color, point.x, point.y, point.size ?? '', point.label, point.singleColor ?? '']));
  } else if (themeStyle === 'themeFive') {
    headers = ['name', 'color', 'axiosData', 'value'];

    rows = data.flatMap((series) =>
      series?.data?.map((point, i) => {
        const axis = series?.axiosData?.[i]?.axis || '';

        return [series.name, series.color, axis, point.value];
      })
    );
  } else if (themeStyle === 'themeSix') {
    headers = ['label', 'min', 'max', 'color'];
    const thresholdList = data || [];
    rows = thresholdList.map((threshold) => {
      return [threshold.label, threshold.min, threshold.max, threshold.color];
    });
  } else if (themeStyle === 'themeNine') {
    // Candlestick chart CSV
    headers = ['d', 'o', 'h', 'l', 'c'];
    rows = data.map((d) => [d.d, d.o, d.h, d.l, d.c]);
  } else {
    // Normal Bar charts CSV
    headers = ['Label', 'Value', 'Color'];
    rows = data.map((d) => [d.label, d.value, d.color]);
  }

  const fileNames = {
    single: 'single-chart-data.csv',
    bar: 'bar-chart-data.csv',
    pie: 'pie-chart-data.csv',
    scatter: 'scatter-chart-data.csv',
    radar: 'radar-chart-data.csv',
    gauge: 'gauge-chart-data.csv',
    candlestick: 'candlestick-chart-data.csv',
  };
  const csvContent = [headers, ...rows].map((e) => e.join(',')).join('\n');

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileNames[chartType] || 'chart-data.csv';

  link.click();
};

export const downloadJSON = (data, chartType = 'chart') => {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  });
  const fileNames = {
    single: 'single-chart-data.json',
    bar: 'bar-chart-data.json',
    pie: 'pie-chart-data.json',
    scatter: 'scatter-chart-data.json',
    radar: 'radar-chart-data.json',
    gauge: 'gauge-chart-data.json',
    candlestick: 'candlestick-chart-data.json',
    funnel: 'funnel-chart-data.json',
    heatmap: 'heatmap-chart-data.json',
  };
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileNames[chartType] || 'chart-data.json';

  link.click();
};

export const downloadPNG = (svgRef, chartType = 'chart') => {
  const svg = svgRef.current;
  if (!svg) return;

  const rect = svg.getBoundingClientRect();
  const width = svg.width.baseVal.value || rect.width;
  const height = svg.height.baseVal.value || rect.height;

  const serializer = new XMLSerializer();
  let svgStr = serializer.serializeToString(svg);

  if (!svgStr.includes('xmlns="http://www.w3.org/2000/svg"')) {
    svgStr = svgStr.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  }

  const leftPadding = 20;
  const canvas = document.createElement('canvas');
  canvas.width = width + leftPadding;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const img = new Image();
  const svgBlob = new Blob([svgStr], {
    type: 'image/svg+xml;charset=utf-8',
  });
  const url = URL.createObjectURL(svgBlob);

  img.onload = () => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(img, leftPadding, 0, width, height);

    const pngUrl = canvas.toDataURL('image/png');
    const downloadLink = document.createElement('a');
    downloadLink.href = pngUrl;
    // downloadLink.download = "bar-chart.png";
    const fileNames = {
      single: 'single-chart-data.png',
      bar: 'bar-chart-data.png',
      pie: 'pie-chart-data.png',
      scatter: 'sactter-chart-data.png',
      radar: 'radar-chart-data.png',
      gauge: 'gauge-chart-data.png',
    };

    // downloadLink.download = fileName;
    downloadLink.download = fileNames[chartType] || 'chart-data.png';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    URL.revokeObjectURL(url);
  };

  img.src = url;
};

//Local  aer png download korle console a akta issue de seta fixed hobe
// export const ScatterdownloadPNGFixed = (containerEl, chartType = "scatter") => {
//   if (!containerEl) return;

//   const svg = containerEl.querySelector("svg");
//   if (!svg) {
//     console.error("SVG element not found!");
//     return;
//   }

//   const rect = svg.getBoundingClientRect();
//   const width = svg.width?.baseVal?.value || rect.width || 700;
//   const height = svg.height?.baseVal?.value || rect.height || 400;

//   const serializer = new XMLSerializer();
//   let svgStr = serializer.serializeToString(svg);

//   if (!svgStr.includes('xmlns="http://www.w3.org/2000/svg"')) {
//     svgStr = svgStr.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
//   }

//   const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
//   const url = URL.createObjectURL(blob);

//   const img = new Image();
//   img.onload = () => {
//     const canvas = document.createElement("canvas");
//     canvas.width = width;
//     canvas.height = height;
//     const ctx = canvas.getContext("2d");

//     ctx.fillStyle = "#ffffff";
//     ctx.fillRect(0, 0, width, height);
//     ctx.drawImage(img, 0, 0, width, height);

//     canvas.toBlob((pngBlob) => {
//       if (!pngBlob) {
//         console.error("Failed to create PNG blob!");
//         URL.revokeObjectURL(url);
//         return;
//       }

//       const pngUrl = URL.createObjectURL(pngBlob);
//       const link = document.createElement("a");
//       const fileNames = {
//         single: "single-chart-data.png",
//         bar: "bar-chart-data.png",
//         pie: "pie-chart-data.png",
//         scatter: "scatter-chart-data.png",
//       };
//       link.download = fileNames[chartType] || "chart.png";
//       link.href = pngUrl;
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       URL.revokeObjectURL(pngUrl);
//       URL.revokeObjectURL(url);
//     }, "image/png");
//   };

//   img.onerror = (err) => {
//     console.error("Image load failed:", err);
//     URL.revokeObjectURL(url);
//   };

//   img.src = url;
// };
