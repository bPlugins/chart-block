import { __, sprintf } from '@wordpress/i18n';

export const themeEightJSON = (json) => {
  const errors = [];

  let dataToValidate = json;
  if (json && typeof json === 'object' && !Array.isArray(json) && Array.isArray(json.columnBarData)) {
    dataToValidate = json.columnBarData;
  }

  if (!Array.isArray(dataToValidate)) {
    return [__('JSON data must be an array or an object containing a columnBarData array', 'chart-block')];
  }

  dataToValidate.forEach((item, index) => {
    const rowNumber = index + 1;

    /* ---------------- LABEL ---------------- */
    if (!('label' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" property', 'chart-block'), rowNumber, 'label'));
    } else if (typeof item.label !== 'string' || item.label.toString().trim() === '') {
      errors.push(sprintf(__('Row %1$s: "%2$s" must contain text (e.g. "Mon")', 'chart-block'), rowNumber, 'label'));
    }

    /* ---------------- GROUP ---------------- */
    if (!('group' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" property', 'chart-block'), rowNumber, 'group'));
    } else if (typeof item.group !== 'string' || item.group.toString().trim() === '') {
      errors.push(sprintf(__('Row %1$s: "%2$s" must contain text (e.g. "Jan")', 'chart-block'), rowNumber, 'group'));
    }

    /* ---------------- VALUE ---------------- */
    if (!('value' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" property', 'chart-block'), rowNumber, 'value'));
    } else if (typeof item.value !== 'number') {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be a number', 'chart-block'), rowNumber, 'value'));
    }
  });

  return errors;
};
