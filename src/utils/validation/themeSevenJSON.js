import { __, sprintf } from '@wordpress/i18n';

export const themeSevenJSON = (json) => {
  const errors = [];

  if (!Array.isArray(json)) {
    return [__('JSON root must be an array', 'chart-block')];
  }

  json.forEach((item, index) => {
    const rowNumber = index + 1;

    /* ---------------- LABEL ---------------- */
    if (!('label' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" property', 'chart-block'), rowNumber, 'label'));
    } else if (typeof item.label !== 'string' || item.label.trim() === '' || !/[a-zA-Z]/.test(item.label)) {
      errors.push(sprintf(__('Row %1$s: "%2$s" must contain text (e.g. "New Product")', 'chart-block'), rowNumber, 'label'));
    }

    /* ---------------- VALUE ---------------- */
    if (!('value' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" property', 'chart-block'), rowNumber, 'value'));
    } else if (typeof item.value !== 'number') {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be a number', 'chart-block'), rowNumber, 'value'));
    }

    /* ---------------- COLOR ---------------- */
    const isValidColor = (color) => {
      const s = new Option().style;
      s.color = color;
      return s.color !== '';
    };
    if (!('color' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" property', 'chart-block'), rowNumber, 'color'));
    } else if (typeof item.color !== 'string' || item.color.trim() === '') {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be a valid string', 'chart-block'), rowNumber, 'color'));
    } else if (!isValidColor(item.color)) {
      errors.push(sprintf(__('Row %1$s: "%2$s" ("%3$s") is not a valid color', 'chart-block'), rowNumber, 'color', item.color));
    }
  });

  return errors;
};
