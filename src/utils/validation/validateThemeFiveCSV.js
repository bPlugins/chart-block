import { __, sprintf } from '@wordpress/i18n';

function smartSplit(line) {
  const result = [];
  let current = '';
  let insideQuotes = false;
  let parenthesesDepth = 0;

  for (let char of line) {
    if (char === '"') insideQuotes = !insideQuotes;
    else if (char === '(') parenthesesDepth++;
    else if (char === ')') parenthesesDepth--;

    if (char === ',' && !insideQuotes && parenthesesDepth === 0) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  result.push(current.trim());
  return result;
}
/**
 * Validate Theme Five CSV (single-axis-per-row)
 * Columns: name,color,axiosData,value
 */
export const validateThemeFiveCSV = (text) => {
  const lines = text.split('\n').filter(Boolean);
  if (!lines.length)
    return {
      data: [],
      errors: ['CSV is empty'],
      skippedCount: 0,
      totalRows: 0,
      successCount: 0,
    };

  const headers = smartSplit(lines[0]);
  const requiredFields = ['name', 'color', 'axiosData', 'value'];
  const errors = [];
  let skippedCount = 0;

  // Check required columns
  const missingHeaders = requiredFields.filter((f) => !headers.includes(f));
  if (missingHeaders.length) {
    errors.push(sprintf(__('Missing required columns: %s', 'chart-block'), missingHeaders.join(', ')));

    return {
      data: [],
      errors,
      skippedCount,
      totalRows: 0,
      successCount: 0,
    };
  }

  // Process rows
  const grouped = {};

  lines.slice(1).forEach((line, idx) => {
    const rowNum = idx + 2;
    const values = smartSplit(line);
    const row = {};
    headers.forEach((h, i) => (row[h] = values[i] ?? ''));

    // Validate name
    if (!row.name) {
      errors.push(sprintf(__('Row %d: Invalid name (name is required)', 'chart-block'), rowNum));

      skippedCount++;
      return;
    }

    // Validate color → valid CSS color
    const color = (row.color || '').trim();
    const isValidCSSColor = (c) => {
      const s = new Option().style;
      s.color = c;
      return s.color !== '';
    };
    if (!isValidCSSColor(color)) {
      errors.push(sprintf(__('Row %d: Invalid color', 'chart-block'), rowNum));

      skippedCount++;
      return;
    }

    // Validate axiosData
    const axisName = (row.axiosData || '').trim();
    if (!axisName) {
      errors.push(sprintf(__('Row %d: Invalid axiosData (axis name is required)', 'chart-block'), rowNum));

      skippedCount++;
      return;
    }

    // Validate value → number only
    let val = Number(row.value);
    if (isNaN(val)) {
      errors.push(sprintf(__('Row %d: value must be a number', 'chart-block'), rowNum));
      skippedCount++;
      return;
    }

    // Group by name
    if (!grouped[row.name])
      grouped[row.name] = {
        name: row.name,
        color,
        axiosData: [],
        data: [],
      };
    grouped[row.name].axiosData.push({ axis: axisName });
    grouped[row.name].data.push({ value: val });
  });

  Object.entries(grouped).forEach(([groupName, group]) => {
    if (group.data.length < 2) {
      errors.push(sprintf(__('N.B: Group "%s" skipped because it has less than 2 data points.', 'chart-block'), groupName));
      skippedCount++;
    }
  });

  const validGroups = Object.values(grouped).filter((group) => group.data.length >= 2);
  return {
    data: validGroups,
    errors,
    skippedCount,
    totalRows: lines.length - 1,
    successCount: lines.length - 1 - skippedCount,
  };
};
