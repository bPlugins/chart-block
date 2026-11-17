import { __, sprintf } from '@wordpress/i18n';

//todo upload function
function smartSplit(line) {
  const result = [];
  let current = '';
  let insideQuotes = false;
  let parenthesesDepth = 0;

  for (let char of line) {
    if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === '(') {
      parenthesesDepth++;
    } else if (char === ')') {
      parenthesesDepth--;
    }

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

export const validateCSVFile = (text) => {
  const lines = text.split('\n').filter(Boolean);
  const headers = lines[0].split(',').map((h) => h.trim());

  const errors = [];
  let skippedCount = 0;
  let totalErrorCount = 0;

  //!  ===== HEADER VALIDATION HERE =====
  const requiredFields = ['name', 'color', 'x', 'y', 'size', 'label', 'singleColor'];

  //Clean headers (remove space + \r)
  const cleanHeaders = headers.map((h) => h.trim().replace(/\r/g, ''));

  // 1 Check column count first
  if (cleanHeaders.length < requiredFields.length) {
    const missingHeaders = requiredFields.filter((field) => !cleanHeaders.includes(field));

    return {
      data: [],

      errors: [sprintf(__('Missing required column(s): %s', 'chart-block'), missingHeaders.join(', '))],
      skippedCount: 0,
      totalRows: 0,
      successCount: 0,
    };
  }

  // 2 Strict match (exact name + exact order)
  const isExactMatch = cleanHeaders.length === requiredFields.length && cleanHeaders.every((header, index) => header === requiredFields[index]);

  if (!isExactMatch) {
    return {
      data: [],

      errors: [sprintf(__('CSV header column(s) must be exactly:\n%s', 'chart-block'), requiredFields.join(','))],
      skippedCount: 0,
      totalRows: 0,
      successCount: 0,
    };
  }

  //! ===== HEADER VALIDATION END =====

  const rows = lines.slice(1).map((line) => {
    const values = smartSplit(line);
    const obj = {};
    headers.forEach((h, i) => (obj[h] = values[i] ?? ''));
    return obj;
  });

  // Group by series name
  const grouped = {};

  rows.forEach((row, rowIndex) => {
    const values = smartSplit(lines[rowIndex + 1]); // row value array

    //! ==== Column count validation  ==== Start
    if (values.length !== headers.length) {
      errors.push(sprintf(__('\nRow %d: Column count mismatch. Expected %d values but got %d', 'chart-block'), rowIndex + 1, headers.length, values.length));
      skippedCount++;
      return;
    }
    // ==== Column count validation  ==== End

    //! === Name validation - Required field=== Start
    if (!row.name || row.name.trim() === '') {
      // errors.push(__(`Row ${rowIndex + 2}: "name" field is missing`));
      errors.push(sprintf(__('\nRow %d: "name"text is missing in row', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }

    // Check if name contains at least one letter
    if (!/[a-zA-Z]/.test(row.name)) {
      errors.push(sprintf(__('\nRow %d: "name" must contain letters (e.g: Product A), not just numbers', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }
    // === Name validation - Required field=== End

    //! === Color validation - Required field Start===
    // Remove quotes and trim
    const colorValue = row.color?.trim().replace(/^"(.*)"$/, '$1');

    if (!colorValue) {
      errors.push(sprintf(__('\nRow %d: "color" field is required', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }

    // Hex regex
    const hexRegex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
    // RGB / RGBA regex
    const rgbRegex = /^rgba?\(\s*(\d{1,3}%?\s*,\s*){2,3}(\d{1,3}%?)\s*(,\s*(0|1|0?\.\d+))?\)$/;

    // Check if valid CSS named color
    function isValidCSSColor(color) {
      const s = new Option().style;
      s.color = color;
      return s.color !== '';
    }
    // Validation
    if (!hexRegex.test(colorValue) && !rgbRegex.test(colorValue) && !isValidCSSColor(colorValue)) {
      errors.push(sprintf(__('\nRow %d: "color" must be a valid hex (#fff/#ffffff), rgb/rgba, or named color', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }
    // === Color validation - Required field End ===

    //!=== Numbers X/Y Skip if x or y are NaN (not valid numbers)===START

    const xVal = Number(row.x);
    const yVal = Number(row.y);
    if (isNaN(xVal) || isNaN(yVal)) {
      errors.push(sprintf(__('\nRow %d: "x" and "y" fields must be valid numbers (e.g.: 70, 80)', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }
    //=== Numbers X/Y Skip if x or y are NaN (not valid numbers)===END

    //!=== size validation === START
    // Remove quotes and trim
    let sizeRaw = row.size?.trim().replace(/^"(.*)"$/, '');

    // Required check
    if (!sizeRaw) {
      errors.push(sprintf(__('\nRow %d: "size" field is required and must be a number', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }

    // Convert to number
    let sizeVal = Number(sizeRaw);

    // Must be valid number
    if (isNaN(sizeVal)) {
      errors.push(sprintf(__('\nRow %d: "size" must be a valid number (e.g., 1.5/5)', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }

    // Clamp size between 1 and 5
    sizeVal = Math.min(Math.max(sizeVal, 1), 5);
    // use sizeVal for your data
    row.size = sizeVal;

    //=== size validation === END

    //!===Label validation === START
    let labelValue = row.label.trim().replace(/^"(.*)"$/, '$1');

    // Check if empty
    if (!labelValue || labelValue === '') {
      errors.push(sprintf(__('\nRow %d: "label" text is missing in row', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }

    // Check if only numbers (like 60, 123, etc)
    if (/^\d+$/.test(labelValue)) {
      errors.push(sprintf(__('\nRow %d: "label"  must be text like (iPhone), not a number', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }

    //  Check if contains at least one letter (valid text)
    if (!/[a-zA-Z]/.test(labelValue)) {
      errors.push(sprintf(__('\nRow %d: "label" must contain letters (e.g., "iPhone60" is OK, but "60" is not)', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }

    //===Label validation === END

    //! === SingleColor validation - Required field ===START
    const singleColorValue = (row.singleColor ?? '').trim().replace(/^"(.*)"$/, '$1');

    //  Only required check if truly empty
    if (singleColorValue === '') {
      totalErrorCount++;

      errors.push(sprintf(__('\nRow %d: "singleColor" field is required', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }

    // Regex for hex / rgb / rgba
    const singleColorHexRegex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
    const singleColorRgbRegex = /^rgba?\(\s*(\d{1,3}%?\s*,\s*){2,3}(\d{1,3}%?)\s*(,\s*(0|1|0?\.\d+))?\)$/;

    // Named CSS color check
    function isSingleValidCSSColor(color) {
      const s = new Option().style;
      s.color = color;
      return s.color !== '';
    }

    //Validation: must be hex / rgb / rgba / named color
    if (
      singleColorValue !== '' && // only check if not empty
      !singleColorHexRegex.test(singleColorValue) &&
      !singleColorRgbRegex.test(singleColorValue) &&
      !isSingleValidCSSColor(singleColorValue)
    ) {
      totalErrorCount++;
      errors.push(sprintf(__('\nRow %d: "singleColor" must be a valid hex (#fff/#ffffff), rgb/rgba, or named color', 'chart-block'), rowIndex + 1));
      skippedCount++;
      return;
    }

    //! === SingleColor validation - Required field ===END

    if (!grouped[row.name]) {
      grouped[row.name] = {
        name: row.name,
        color: row.color || '#050505',
        data: [],
      };
    }
    grouped[row.name].data.push({
      x: xVal,
      y: yVal,
      size: sizeVal,
      label: labelValue,
      singleColor: row.singleColor || '#f7f708',
    });
  });

  return {
    data: Object.values(grouped),
    errors,
    skippedCount,
    totalRows: rows.length,
    successCount: rows.length - skippedCount,
    totalErrorCount,
  };
};
