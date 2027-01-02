import React from 'react';

export const wrapText = (text, maxChars) => {
  if (!text) return [''];

  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  words.forEach((word) => {
    const candidate = currentLine ? `${currentLine} ${word}` : word;

    if (candidate.length <= maxChars || !currentLine) {
      currentLine = candidate;
      return;
    }

    lines.push(currentLine);
    currentLine = word;
  });

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines.length ? lines : [text];
};

export const getHorizontalMinWidth = (width, columnBarData) => {
  const longestStageLength = Math.max(...columnBarData?.map((item) => item?.label.length), 0);
  const perStageWidth = Math.max(120, longestStageLength * 7);

  if (width <= 360) return Math.max(width, columnBarData.length * perStageWidth);
  if (width <= 480) return Math.max(width, columnBarData.length * (perStageWidth + 8));
  if (width <= 768) return Math.max(width, columnBarData.length * (perStageWidth + 20));
  return Math.max(width, columnBarData.length * (perStageWidth + 36));
};

export const getResponsiveMetrics = (device, columnBarData, funnelGap) => {
  if (device === 'mobile') {
    const horizontalHeight = Math.max(360, 170 + columnBarData.length * 22);

    return {
      height: 420,
      horizontalHeight,
      padding: { top: 24, right: 16, bottom: 24, left: 16 },
      outsidePadding: { top: 24, right: 110, bottom: 24, left: 16 },
      outsideDropPadding: { top: 24, right: 110, bottom: 24, left: 72 },
      horizontalOutsidePadding: {
        top: 24,
        right: 16,
        bottom: 96,
        left: 16,
      },
      stageGap: funnelGap,
      labelSize: 11,
      valueSize: 14,
      percentageSize: 10,
      showDropRates: true,
      labelLineHeight: 14,
      valueLineHeight: 13,
    };
  }

  if (device === 'tablet') {
    const horizontalHeight = Math.max(400, 185 + columnBarData.length * 20);

    return {
      height: 500,
      horizontalHeight,
      padding: { top: 28, right: 24, bottom: 28, left: 24 },
      outsidePadding: { top: 28, right: 150, bottom: 28, left: 24 },
      outsideDropPadding: { top: 28, right: 150, bottom: 28, left: 72 },
      horizontalOutsidePadding: {
        top: 28,
        right: 24,
        bottom: 108,
        left: 24,
      },
      stageGap: funnelGap,
      labelSize: 12,
      valueSize: 16,
      percentageSize: 11,
      showDropRates: true,
      labelLineHeight: 15,
      valueLineHeight: 14,
    };
  }
  // desktop
  return {
    height: 900,
    horizontalHeight: Math.max(620, 100 + columnBarData.length * 10),
    padding: { top: 40, right: 96, bottom: 40, left: 96 },
    outsidePadding: { top: 40, right: 200, bottom: 40, left: 96 },
    outsideDropPadding: { top: 40, right: 200, bottom: 40, left: 160 },
    horizontalOutsidePadding: {
      top: 40,
      right: 96,
      bottom: 96,
      left: 96,
    },
    stageGap: funnelGap,
    labelSize: 14,
    valueSize: 18,
    percentageSize: 12,
    showDropRates: true,
    labelLineHeight: 18,
    valueLineHeight: 16,
  };
};

// A share of 0 can't be worked out (Infinity or NaN): show 0%.
const finite = (rate) => (Number.isFinite(rate) ? rate : 0);

export const calculateConversionRate = (index, columnBarData) => {
  if (index === 0) return 100;
  return finite((columnBarData[index].value / columnBarData[0].value) * 100);
};

export const calculateDropRate = (index, columnBarData) => {
  if (index === 0) return 0;
  return finite(((columnBarData[index - 1].value - columnBarData[index].value) / columnBarData[index - 1].value) * 100);
};

export const renderLabel = ({ stage, value, conversionRate, x, y, maxChars = 18, reservedStageLines, labelLineHeight, valueLineHeight, anchor = 'middle' }) => {
  const stageLines = wrapText(stage, maxChars);
  const valueText = `${value.toLocaleString()} (${conversionRate.toFixed(1)}%)`;
  const valueLines = wrapText(valueText, Math.max(maxChars, 10));
  const valueY = y + (reservedStageLines || stageLines.length) * labelLineHeight + 8;

  return (
    <React.Fragment>
      <text x={x} y={y} textAnchor={anchor} fill="#111827" className="funnel-label bcb-funnel-label">
        {stageLines.map((line, index) => (
          <tspan key={`${stage}-${index}`} x={x} dy={index === 0 ? 0 : labelLineHeight}>
            {line}
          </tspan>
        ))}
      </text>
      <text x={x} y={valueY} textAnchor={anchor} fill="#374151" className="funnel-value bcb-funnel-value">
        {valueLines.map((line, index) => (
          <tspan key={`${valueText}-${index}`} x={x} dy={index === 0 ? 0 : valueLineHeight}>
            {line}
          </tspan>
        ))}
      </text>
    </React.Fragment>
  );
};
