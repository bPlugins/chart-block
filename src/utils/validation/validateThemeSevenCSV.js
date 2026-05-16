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
  return result.map((val) => val.replace(/^"|"$/g, ''));
}

/**
 * Validate Theme Seven CSV
 * Columns: label, value, color
 */
export const validateThemeSevenCSV = (text) => {
  const lines = text.split('\n').filter(Boolean);
  if (!lines.length)
    return {
      data: [],
      errors: ['CSV is empty'],
      skippedCount: 0,
      totalRows: 0,
      successCount: 0,
    };

  const headers = smartSplit(lines[0].toLowerCase());
  const requiredFields = ['label', 'value', 'color'];
  const errors = [];
  let skippedCount = 0;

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

  const validData = [];

  lines.slice(1).forEach((line, idx) => {
    const rowNum = idx + 2;
    const values = smartSplit(line);
    const row = {};
    headers.forEach((h, i) => (row[h] = values[i] ?? ''));

    // Validate label
    if (!row.label || row.label.trim() === '' || !/[a-zA-Z]/.test(row.label)) {
      errors.push(sprintf(__("Row %d: label must contain text (e.g. 'New Product')", 'chart-block'), rowNum));
      skippedCount++;
      return;
    }

    // Validate value
    const val = Number(row.value);
    if (isNaN(val) || row.value.trim() === '') {
      errors.push(sprintf(__('Row %d: value must be a valid number', 'chart-block'), rowNum));
      skippedCount++;
      return;
    }

    // Validate color
    const color = (row.color || '').trim();
    const isValidCSSColor = (c) => {
      const s = new Option().style;
      s.color = c;
      return s.color !== '';
    };
    if (!isValidCSSColor(color)) {
      errors.push(sprintf(__('Row %d: Invalid CSS color', 'chart-block'), rowNum));
      skippedCount++;
      return;
    }

    validData.push({ label: row.label, value: val, color });
  });

  return {
    data: validData,
    errors,
    skippedCount,
    totalRows: lines.length - 1,
    successCount: validData.length,
  };
};
