import { UP, DOWN, PAD } from './CandlestickUtils';
import { resolveCanvasColor } from '../../../../utils/canvasColor';

const GRID = 'rgba(0,0,0,0.15)';
const TEXT = '#666';
const LINE = '#2563eb';
const AREA_FILL = 'rgba(37,99,235,0.1)';
const HOVER_BG = 'rgba(0,0,0,0.03)';

export const drawChart = (cv, plotData, currentType, hoveredIdx, options = {}, styles = {}) => {
  if (!cv || plotData.length === 0) return;
  const ctx = cv.getContext('2d');
  const pr = window.devicePixelRatio || 1;
  const rect = cv.getBoundingClientRect();

  cv.width = rect.width * pr;
  cv.height = rect.height * pr;
  ctx.scale(pr, pr);

  const W = rect.width;
  const H = rect.height;
  const left = PAD.l,
    right = W - PAD.r,
    top = PAD.t,
    bot = H - PAD.b;
  const pw = right - left,
    ph = bot - top;
  const n = plotData.length;

  let mn = Infinity,
    mx = -Infinity;
  plotData.forEach((d) => {
    mn = Math.min(mn, d.l);
    mx = Math.max(mx, d.h);
  });
  const range = mx - mn;
  const bw = pw / n;
  const yP = (v) => top + ((mx - v) / (mx - mn)) * (bot - top);

  ctx.clearRect(0, 0, W, H);

  const gridLineColor = resolveCanvasColor(cv, styles?.gridColor) || GRID;
  const axisColor = resolveCanvasColor(cv, styles?.candlestickLabelColor) || TEXT;
  const fontSize = 12;
  const fontFamily = 'Manrope, sans-serif';

  // Y-Axis Grids and Labels (Horizontal)
  ctx.lineWidth = 1;
  ctx.font = `${fontSize}px ${fontFamily}`;
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 6; i++) {
    const y = top + i * (ph / 6);

    // Draw Grid Lines
    ctx.strokeStyle = gridLineColor;
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();

    // Draw Labels if enabled
    if (options?.chartLabelShow !== false) {
      ctx.fillStyle = axisColor;
      ctx.textAlign = 'right';
      ctx.fillText((mx - i * (range / 6)).toFixed(1), left - 10, y);
    }
  }

  // X-Axis Grids and Labels (Vertical)
  const step = Math.ceil(n / 8);
  ctx.textBaseline = 'top';
  plotData.forEach((d, i) => {
    if (i % step === 0) {
      const x = left + i * bw + bw / 2;

      // Draw Grid Lines
      ctx.strokeStyle = gridLineColor;
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, bot);
      ctx.stroke();

      // Draw Labels if enabled
      if (options?.chartLabelShow !== false) {
        ctx.fillStyle = axisColor;
        ctx.textAlign = i === 0 ? 'left' : 'center';
        ctx.fillText(d.t.toLocaleDateString('en', { month: 'short', day: 'numeric' }), x, bot + 12);
      }
    }
  });

  // Hover Highlight
  if (hoveredIdx >= 0) {
    ctx.fillStyle = HOVER_BG;
    ctx.fillRect(left + hoveredIdx * bw, top, bw, ph);
  }

  // Chart Drawing Logic (Candlestick, Line, etc.)
  if (currentType === 'line' || currentType === 'area') {
    if (currentType === 'area') {
      const firstX = left + bw / 2;
      const lastX = left + (n - 1) * bw + bw / 2;
      ctx.beginPath();
      ctx.moveTo(firstX, bot);
      plotData.forEach((d, i) => ctx.lineTo(left + i * bw + bw / 2, yP(d.c)));
      ctx.lineTo(lastX, bot);
      ctx.closePath();
      ctx.fillStyle = AREA_FILL;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 1.5;
    plotData.forEach((d, i) => {
      const x = left + i * bw + bw / 2;
      i === 0 ? ctx.moveTo(x, yP(d.c)) : ctx.lineTo(x, yP(d.c));
    });
    ctx.stroke();
  } else {
    const upCol = resolveCanvasColor(cv, options?.upColor) || UP;
    const downCol = resolveCanvasColor(cv, options?.downColor) || DOWN;

    plotData.forEach((d, i) => {
      const x = left + i * bw + bw / 2;
      const col = d.c >= d.o ? upCol : downCol;
      const bodyTop = yP(Math.max(d.o, d.c));
      const bodyBot = yP(Math.min(d.o, d.c));
      const bodyH = Math.max(bodyBot - bodyTop, 1);
      const cw = Math.max(bw * 0.55, 3);

      ctx.strokeStyle = col;
      ctx.beginPath();
      ctx.moveTo(x, yP(d.h));
      ctx.lineTo(x, yP(d.l));
      ctx.stroke();

      if (currentType === 'ohlc') {
        const tw = Math.max(bw * 0.25, 2);
        ctx.beginPath();
        ctx.moveTo(x - tw, yP(d.o));
        ctx.lineTo(x, yP(d.o));
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, yP(d.c));
        ctx.lineTo(x + tw, yP(d.c));
        ctx.stroke();
      } else if (currentType === 'hlc') {
        const tw = Math.max(bw * 0.25, 2);
        ctx.beginPath();
        ctx.moveTo(x, yP(d.c));
        ctx.lineTo(x + tw, yP(d.c));
        ctx.stroke();
      } else {
        // Candlestick / Hollow
        if (currentType === 'hollow' && d.c >= d.o) {
          ctx.strokeRect(x - cw / 2, bodyTop, cw, bodyH);
        } else {
          ctx.fillStyle = col;
          ctx.fillRect(x - cw / 2, bodyTop, cw, bodyH);
        }
      }
    });
  }
};
