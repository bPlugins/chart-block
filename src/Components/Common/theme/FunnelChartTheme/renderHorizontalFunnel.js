import React from 'react';
import { calculateConversionRate, calculateDropRate, renderLabel, wrapText } from './funnelHelpers';

const HorizontalFunnel = ({ columnBarData, metrics, innerHeight, innerWidth, maxValue, neckWidth, size, animate, options, currentDevice, valueColor }) => {
  const totalGap = (columnBarData.length - 1) * metrics.stageGap;
  const availableWidth = innerWidth - totalGap;
  const stageWidth = availableWidth / columnBarData.length;
  const compactHorizontal = currentDevice === 'mobile';
  const tightHorizontal = currentDevice === 'mobile' && size.width <= 360;

  const horizontalLabelSize = tightHorizontal ? Math.max(9, metrics.labelSize - 2) : compactHorizontal ? Math.max(10, metrics.labelSize - 1) : metrics.labelSize;

  const horizontalValueSize = tightHorizontal ? Math.max(8, metrics.percentageSize - 2) : compactHorizontal ? Math.max(9, metrics.percentageSize - 1) : metrics.percentageSize;

  const horizontalLabelLineHeight = tightHorizontal ? Math.max(11, metrics.labelLineHeight - 2) : compactHorizontal ? Math.max(12, metrics.labelLineHeight - 1) : metrics.labelLineHeight;

  const horizontalValueLineHeight = tightHorizontal ? Math.max(10, metrics.valueLineHeight - 2) : compactHorizontal ? Math.max(11, metrics.valueLineHeight - 1) : metrics.valueLineHeight;

  const horizontalLayouts = columnBarData.map((stage, index) => {
    const labelWidth = Math.max(stageWidth - 8, 36);
    const maxChars = Math.max(tightHorizontal ? 4 : compactHorizontal ? 5 : 6, Math.floor(labelWidth / (tightHorizontal ? 5 : compactHorizontal ? 5.5 : 7)));
    const conversionRate = calculateConversionRate(index, columnBarData);
    const stageLineCount = wrapText(stage.label, maxChars).length;
    const valueText = `${stage.value.toLocaleString()}${options?.funnelShowPercentages ? ` (${conversionRate.toFixed(1)}%)` : ''}`;
    const valueLineCount = wrapText(valueText, Math.max(maxChars, 10)).length;

    return {
      maxChars,
      stageLineCount,
      valueLineCount,
    };
  });

  const maxStageLineCount = Math.max(...horizontalLayouts.map((layout) => layout.stageLineCount), 1);
  const maxValueLineCount = Math.max(...horizontalLayouts.map((layout) => layout.valueLineCount), 1);

  const [tooltip, setTooltip] = React.useState({
    show: false,
    data: null,
  });
  const tooltipRef = React.useRef(null);
  const mousePos = React.useRef({ x: 0, y: 0 });

  let currentX = 0;

  return (
    <>
      {columnBarData.map((stage, index) => {
        const isLast = index === columnBarData.length - 1;
        const leftHeight = (stage.value / maxValue) * innerHeight;
        const rightHeight = isLast ? (neckWidth / 100) * innerHeight : ((columnBarData[index + 1]?.value || stage.value) / maxValue) * innerHeight;

        const width = stageWidth;

        const topLeftY = (innerHeight - leftHeight) / 2;
        const topRightY = (innerHeight - rightHeight) / 2;
        const centerX = currentX + width / 2;
        const conversionRate = calculateConversionRate(index, columnBarData);
        const { maxChars } = horizontalLayouts[index];
        const points = `${currentX},${topLeftY} ${currentX + width},${topRightY} ${currentX + width},${topRightY + rightHeight} ${currentX},${topLeftY + leftHeight}`;

        const labelY = innerHeight + 18;
        const dropTextY = labelY + maxStageLineCount * horizontalLabelLineHeight + 12 + maxValueLineCount * horizontalValueLineHeight + 14;

        const dropRate = calculateDropRate(index, columnBarData);

        const element = (
          <g
            key={index}
            style={{
              opacity: animate ? 1 : 0,
              transform: animate ? 'translateX(0px)' : 'translateX(-20px)',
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

            {renderLabel({
              stage: stage.label,
              value: stage.value,
              conversionRate,
              x: centerX,
              y: labelY,
              maxChars,
              reservedStageLines: maxStageLineCount,
              labelSize: horizontalLabelSize,
              valueSize: horizontalValueSize,
              labelLineHeight: horizontalLabelLineHeight,
              valueLineHeight: horizontalValueLineHeight,
              anchor: 'middle',
              options,
            })}

            {options?.funnelShowPercentages && index > 0 && metrics.showDropRates && (
              <text x={centerX} y={dropTextY} textAnchor="middle" className="funnel-drop-rate">
                {`${options?.funnelDownText} ${dropRate.toFixed(1)}%`}
              </text>
            )}
          </g>
        );

        currentX += width + metrics.stageGap;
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

export default HorizontalFunnel;
