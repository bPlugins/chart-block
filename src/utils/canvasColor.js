/**
 * A canvas does not know var(--...) and light-dark(): it ignores them and draws black. Theme colours are often
 * saved in that form, so the browser turns them into a plain colour first. Any other value is returned as it is.
 */
const NEEDS_CSS = /\b(?:var|light-dark)\(/i;
const COLOR_KEY = /colou?r/i;
const UNRESOLVED = 'rgb(1, 2, 3)';

export const resolveCanvasColor = (canvas, value) => {
  if ('string' !== typeof value || !NEEDS_CSS.test(value) || !canvas?.parentElement) return value;

  // A variable the page does not define falls back to the parent's colour: then the saved value is kept.
  const parent = document.createElement('span');
  const probe = document.createElement('span');
  parent.style.color = UNRESOLVED;
  probe.style.color = value;
  parent.appendChild(probe);
  canvas.parentElement.appendChild(parent);
  const color = window.getComputedStyle(probe).color;
  parent.remove();

  return color && color !== UNRESOLVED ? color : value;
};

/** The same for every colour in saved attributes. Returns a copy; the saved values stay as they are. */
export const resolveCanvasColors = (canvas, value, isColor = false) => {
  if (Array.isArray(value)) return value.map((item) => resolveCanvasColors(canvas, item, isColor));

  if (value && 'object' === typeof value) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolveCanvasColors(canvas, item, isColor || COLOR_KEY.test(key))]));
  }

  return isColor ? resolveCanvasColor(canvas, value) : value;
};
