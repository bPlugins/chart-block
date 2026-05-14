import { __, sprintf } from '@wordpress/i18n';

// Always use %s to inject dynamic values
// %d → to inject numbers
// %f → to inject floats
//The WordPress translation system cannot translate dynamic template literals correctly. So it is better to use sprintf()

export const validateJSONFile = (jsonData) => {
  const errors = [];
  const SERIES_KEYS = ['name', 'color', 'data'];
  const DATA_KEYS = ['x', 'y', 'size', 'label', 'singleColor'];

  jsonData.forEach((series, seriesIndex) => {
    //Property name validation

    const seriesLabel = `"${series.name ?? seriesIndex + 1}"`;
    //STRICT series property check
    const seriesKeys = Object.keys(series);

    if (seriesKeys.length !== SERIES_KEYS.length || !SERIES_KEYS.every((k) => seriesKeys.includes(k))) {
      errors.push(sprintf(__('%s: Properties must be exactly [%s]', 'b-chart'), seriesLabel, SERIES_KEYS.join(', ')));
      return;
    }
    //name validation
    if (!series.name || typeof series.name !== 'string' || !/[a-zA-Z]/.test(series.name)) {
      errors.push(sprintf(__('Column %d: "name" must be text (e.g. "Product A")', 'b-chart'), seriesIndex + 1));
      return;
    }

    // data must be array
    if (!Array.isArray(series.data)) {
      errors.push(sprintf(__('%s: "data" must be an array', 'b-chart'), seriesLabel));
      return;
    }

    // STRICT data item property check
    for (let i = 0; i < series.data.length; i++) {
      const item = series.data[i];
      const rowLabel = `${seriesLabel},Row ${i + 1}`;

      const itemKeys = Object.keys(item);

      if (itemKeys.length !== DATA_KEYS.length || !DATA_KEYS.every((k) => itemKeys.includes(k))) {
        errors.push(sprintf(__('%s: Properties must be exactly [%s]', 'b-chart'), rowLabel, DATA_KEYS.join(', ')));
        return;
      }
    }

    //color validation
    const seriesColor = (series.color ?? '').trim();

    const hexRegex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
    const rgbRegex = /^rgba?\(/;

    const isCssColor = (c) => {
      const s = new Option().style;
      s.color = c;
      return s.color !== '';
    };

    if (!seriesColor) {
      errors.push(sprintf(__('Column "%s": "color" field is required', 'b-chart'), series.name));
      return;
    }

    if (!hexRegex.test(seriesColor) && !rgbRegex.test(seriesColor) && !isCssColor(seriesColor)) {
      errors.push(sprintf(__('Column "%s":\n\ncolor must be a valid hex, rgb, rgba or named color', 'b-chart'), series.name));
      return;
    }

    //data point validate
    series.data.forEach((point, pointIndex) => {
      const rowLabel = `"${series.name}", Row ${pointIndex + 1}`;

      // X validation
      const xVal = Number(point.x);
      if (isNaN(xVal)) {
        errors.push(sprintf(__("%s: 'x' must be a valid number", 'b-chart'), rowLabel));
        return;
      }

      // Y validation
      const yVal = Number(point.y);
      if (isNaN(yVal)) {
        errors.push(sprintf(__("%s: 'y' must be a valid number", 'b-chart'), rowLabel));
        return;
      }

      // Size validation
      if (point.size === '' || isNaN(Number(point.size))) {
        errors.push(sprintf(__('%s: size must be a valid number', 'b-chart'), rowLabel));
        return;
      }
      point.size = Math.min(Math.max(Number(point.size), 1), 5);

      // Label validation
      if (!point.label || !/[a-zA-Z]/.test(point.label)) {
        errors.push(sprintf(__('%s: "label" must contain text', 'b-chart'), rowLabel));
        return;
      }

      // SingleColor validation
      const color = (point.singleColor ?? '').trim();

      const hex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
      const rgb = /^rgba?\(/;

      const isCssColor = (c) => {
        const s = new Option().style;
        s.color = c;
        return s.color !== '';
      };

      if (!color) {
        errors.push(sprintf(__('%s: "singleColor" field is required', 'b-chart'), rowLabel)); //sprintf ata translate aer jonno
        return;
      }

      if (!hex.test(color) && !rgb.test(color) && !isCssColor(color)) {
        errors.push(sprintf(__('%s:\n\n"singleColor" must be a valid hex (#fff/#ffffff), rgb/rgba, or named color', 'b-chart'), rowLabel));
        return;
      }
    });
  });

  return errors;
};
