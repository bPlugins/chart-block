import { __, sprintf } from '@wordpress/i18n';

export const themeFiveJSON = (json) => {
  const errors = [];

  if (!Array.isArray(json)) {
    return [__('JSON root must be an array', 'b-chart')];
  }

  // const teamNames = new Set();

  json.forEach((item, index) => {
    const rowNumber = index + 1;

    /* ---------------- NAME ---------------- */
    if (!('name' in item)) {
      errors.push(
        sprintf(
          /* translators: %1$s is row number, %2$s is field name */
          __('Row %1$s: missing required "%2$s" property in the JSON file', 'b-chart'),
          rowNumber,
          'name'
        )
      );
    } else if (typeof item.name !== 'string') {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be a string', 'b-chart'), rowNumber, 'name'));
    } else if (item.name.trim() === '') {
      errors.push(sprintf(__('Row %1$s: "%2$s" cannot be empty', 'b-chart'), rowNumber, 'name'));
    }
    // else if (teamNames.has(item.name)) {
    //   errors.push(`Row ${index + 1}: duplicate team name "${item.name}"`);
    // }
    // else {
    //   teamNames.add(item.name);
    // }

    /* ---------------- COLOR ---------------- */
    const isValidColor = (color) => {
      const s = new Option().style;
      s.color = color;
      return s.color !== '';
    };
    if (!('color' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" property in the JSON file', 'b-chart'), rowNumber, 'color'));
    } else if (typeof item.color !== 'string' || item.color.trim() === '') {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be a valid string', 'b-chart'), rowNumber, 'color'));
    } else if (!isValidColor(item.color)) {
      errors.push(sprintf(__('Row %1$s: "%2$s" ("%3$s") is not a valid color (use hex, rgb, rgba or color name)', 'b-chart'), rowNumber, 'color', item.color));
    }

    /* ---------------- AXIOS DATA ---------------- */

    if (!('axiosData' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" property in the JSON file', 'b-chart'), rowNumber, 'axiosData'));
    } else if (!Array.isArray(item.axiosData)) {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be an array', 'b-chart'), rowNumber, 'axiosData'));
    }

    if (Array.isArray(item.axiosData)) {
      item.axiosData.forEach((axisItem, axisIndex) => {
        if (!('axis' in axisItem)) {
          errors.push(sprintf(__('Row %1$s: "%2$s[%3$s]" missing "axis"', 'b-chart'), rowNumber, 'axiosData', axisIndex));
        } else if (typeof axisItem.axis !== 'string') {
          errors.push(sprintf(__('Row %1$s: "%2$s[%3$s]" axis must be a string', 'b-chart'), rowNumber, 'axiosData', axisIndex));
        } else if (axisItem.axis.trim() === '') {
          errors.push(sprintf(__('Row %1$s: "%2$s[%3$s]" axis cannot be empty', 'b-chart'), rowNumber, 'axiosData', axisIndex));
        }
      });
    }

    /* ---------------- DATA ---------------- */

    if (!('data' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" property in the JSON file', 'b-chart'), rowNumber, 'data'));
    } else if (!Array.isArray(item.data)) {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be an array', 'b-chart'), rowNumber, 'data'));
    }

    if (Array.isArray(item.data)) {
      item.data.forEach((dataItem, dataIndex) => {
        if (!('value' in dataItem)) {
          errors.push(sprintf(__('Row %1$s: "%2$s[%3$s]" missing "value"', 'b-chart'), rowNumber, 'data', dataIndex));
        } else if (dataItem.value === '') {
          errors.push(sprintf(__('Row %1$s: "%2$s[%3$s]" value cannot be empty', 'b-chart'), rowNumber, 'data', dataIndex));
        } else if (typeof dataItem.value !== 'number') {
          errors.push(sprintf(__('Row %1$s: "%2$s[%3$s]" value must be a number', 'b-chart'), rowNumber, 'data', dataIndex));
        }
      });
    }

    /* ---------------- LENGTH MATCH ---------------- */

    if (Array.isArray(item.axiosData) && Array.isArray(item.data) && item.axiosData.length !== item.data.length) {
      errors.push(sprintf(__('Row %1$s: "%2$s" and "%3$s" length must be equal', 'b-chart'), rowNumber, 'axiosData', 'data'));
    }
  });

  return errors;
};
