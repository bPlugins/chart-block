export const getFrontendDevice = () => {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth <= 640) return 'mobile';
  if (window.innerWidth <= 1024) return 'tablet';
  return 'desktop';
};

export const dedupeData = (points = []) => {
  const map = new Map();
  points.forEach((p) => {
    map.set(`${p.category_id}_${p.series_id}`, {
      ...p,
      value: Number(p.value) || 0,
    });
  });
  return Array.from(map.values());
};

const TOOLTIP_WIDTH = 220;
const TOOLTIP_HEIGHT = 160;
const OFFSET = 5;

export const getTooltipX = (mouseX) => {
  const spaceRight = window.innerWidth - mouseX;
  if (spaceRight >= TOOLTIP_WIDTH + OFFSET) {
    return mouseX + OFFSET;
  } else {
    return mouseX - TOOLTIP_WIDTH - OFFSET;
  }
};

export const getTooltipY = (mouseY) => {
  const spaceBelow = window.innerHeight - mouseY;
  if (spaceBelow >= TOOLTIP_HEIGHT + OFFSET) {
    return mouseY + OFFSET;
  } else {
    return mouseY - TOOLTIP_HEIGHT - OFFSET;
  }
};
