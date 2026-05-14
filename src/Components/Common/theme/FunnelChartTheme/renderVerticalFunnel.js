import React from 'react';
import { calculateConversionRate, calculateDropRate, renderLabel } from './funnelHelpers';

const VerticalFunnel = ({ columnBarData, metrics, innerHeight, innerWidth, maxValue, neckWidth, animate, options, currentDevice, valueColor }) => {
  const [tooltip, setTooltip] = React.useState({
    show: false,
    data: null,
  });
  const tooltipRef = React.useRef(null);
  const mousePos = React.useRef({ x: 0, y: 0 });

  const totalGap = (columnBarData.length - 1) * metrics.stageGap;
  const availableHeight = innerHeight - totalGap;
  const stageHeight = availableHeight / columnBarData.length;

  let currentY = 0;

  return (
    <>
      {columnBarData.map((stage, index) => {
        const isLast = index === columnBarData.length - 1;
        const topWidth = (stage.value / maxValue) * innerWidth;
        const bottomWidth = isLast ? (neckWidth / 100) * innerWidth : ((columnBarData[index + 1]?.value || stage.value) / maxValue) * innerWidth;

        const height = stageHeight;

        const topLeft = (innerWidth - topWidth) / 2;
        const bottomLeft = (innerWidth - bottomWidth) / 2;
        const compact = currentDevice === 'mobile';
        const compactChartOffsetX = compact ? -10 : 0;
        const centerY = currentY + height / 2;
        const conversionRate = calculateConversionRate(index, columnBarData);
        const dropRate = calculateDropRate(index, columnBarData);

        const points = `${topLeft + compactChartOffsetX},${currentY} ${topLeft + topWidth + compactChartOffsetX},${currentY} ${bottomLeft + bottomWidth + compactChartOffsetX},${currentY + height} ${
          bottomLeft + compactChartOffsetX
        },${currentY + height}`;
        const chartRightEdge = topLeft + topWidth + compactChartOffsetX;
        const compactLabelX = Math.min(chartRightEdge + 10, innerWidth - 60);

        const labelX = compact ? compactLabelX : innerWidth + 12;
        const labelY = centerY - 6;
        const dropTextX = -8;

        const element = (
          <g
            key={index}
            style={{
              opacity: animate ? 1 : 0,
              transform: animate ? 'translateY(0px)' : 'translateY(-20px)',
              transition: `all 0.4s ease ${index * 0.1}s`,
            }}
          >
            <polygon
              points={points}
              fill={stage.color}
              stroke="white"
              strokeWidth="2"
              style={{
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                opacity: 0.9,
              }}
              onMouseEnter={(e) => {
                e.target.style.opacity = 1;
                setTooltip({
                  show: true,
                  data: {
                    index,
                    stage,
                    conversionRate,
                    dropRate,
                  },
                });
              }}
              onMouseMove={(e) => {
                const parentG = e.target.parentElement.parentElement;
                if (!parentG) return;
                const ctm = parentG.getScreenCTM();
                if (!ctm) return;
                const svg = e.target.ownerSVGElement;
                if (!svg) return;
                const point = svg.createSVGPoint();
                point.x = e.clientX;
                point.y = e.clientY;
                const svgPoint = point.matrixTransform(ctm.inverse());
                mousePos.current = { x: svgPoint.x, y: svgPoint.y };

                if (tooltipRef.current) {
                  const hasDrop = index > 0 && options?.funnelShowPercentages;
                  const tw = 140;
                  const th = hasDrop ? 66 : 50;
                  let ox = svgPoint.x + 20;
                  if (ox + tw > innerWidth) ox = svgPoint.x - tw - 20;
                  if (ox < 0) ox = 4;
                  let oy = svgPoint.y - th - 20;
                  if (oy < 0) oy = svgPoint.y + 24;
                  if (oy + th > innerHeight) oy = innerHeight - th - 4;
                  tooltipRef.current.style.transform = `translate(${ox}px, ${oy}px)`;
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.opacity = 0.9;
                setTooltip({
                  show: false,
                  data: null,
                });
              }}
            />

            {!compact &&
              renderLabel({
                stage: stage.label,
                value: stage.value,
                conversionRate,
                x: labelX,
                y: labelY,
                maxChars: compact ? 14 : 18,
                anchor: 'start',
                labelSize: metrics.labelSize,
                valueSize: metrics.percentageSize,
                labelLineHeight: metrics.labelLineHeight,
                valueLineHeight: metrics.valueLineHeight,
                options,
              })}

            {options?.funnelShowPercentages && index > 0 && metrics.showDropRates && currentDevice !== 'mobile' && (
              <text x={dropTextX} y={currentY - 6} textAnchor="end" className="funnel-drop-rate">
                {`${options?.funnelDownText} ${dropRate.toFixed(1)}%`}
              </text>
            )}
          </g>
        );

        currentY += height + metrics.stageGap;
        return element;
      })}

      {/* Shared Smooth Responsive Tooltip */}
      {tooltip.data &&
        (() => {
          const hasDrop = tooltip.data.index > 0 && options?.funnelShowPercentages;
          const tooltipWidth = 140;
          const tooltipHeight = hasDrop ? 66 : 50;

          // Initial position from last known mouse pos
          const mX = mousePos.current.x;
          const mY = mousePos.current.y;
          let offsetX = mX + 20;
          if (offsetX + tooltipWidth > innerWidth) offsetX = mX - tooltipWidth - 20;
          if (offsetX < 0) offsetX = 4;
          let offsetY = mY - tooltipHeight - 20;
          if (offsetY < 0) offsetY = mY + 24;
          if (offsetY + tooltipHeight > innerHeight) offsetY = innerHeight - tooltipHeight - 4;

          return (
            <g
              ref={tooltipRef}
              style={{
                pointerEvents: 'none',
                opacity: tooltip.show ? 1 : 0,
                transform: `translate(${offsetX}px, ${offsetY}px)`,
                transition: 'opacity 0.18s ease-out, transform 0.1s ease-out',
              }}
            >
              <rect width={tooltipWidth} height={tooltipHeight} rx={6} ry={6} fill="rgba(17,24,39,0.92)" />
              <text x={tooltipWidth / 2} y={20} textAnchor="middle" fill="#f9fafb" style={{ fontSize: '12px', fontWeight: 700 }}>
                {tooltip.data.stage.label}
              </text>
              <text x={tooltipWidth / 2} y={38} textAnchor="middle" fill="#d1d5db" style={{ fontSize: '11px', fontWeight: 500 }}>
                {tooltip.data.stage.value.toLocaleString()}
                {options?.funnelShowPercentages ? ` (${tooltip.data.conversionRate.toFixed(1)}%)` : ''}
              </text>
              {hasDrop && (
                <text
                  x={tooltipWidth / 2}
                  y={54}
                  textAnchor="middle"
                  fill={valueColor}
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                  }}
                >
                  {`${options?.funnelDownText} ${tooltip.data.dropRate.toFixed(1)}%`}
                </text>
              )}
            </g>
          );
        })()}
    </>
  );
};

export default VerticalFunnel;
