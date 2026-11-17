import { __, sprintf } from '@wordpress/i18n';

function smartSplit(line) {
  const result = [];
  let current = '';
  let insideQuotes = false;

  for (let char of line) {
    if (char === '"') insideQuotes = !insideQuotes;

    if (char === ',' && !insideQuotes) {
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
 * Validate Theme Nine (Candlestick) CSV
 * Required columns: d, o, h, l, c
 */
export const validateThemeNineCSV = (text) => {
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
  const requiredFields = ['d', 'o', 'h', 'l', 'c'];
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

  const isValidDate = (str) => {
    if (!str || str.trim() === '') return false;
    const s = str.trim();

    // YYYY-MM-DD or YYYY/MM/DD
    if (/^\d{4}[-/]\d{1,2}[-/]\d{1,2}$/.test(s)) {
      const d = new Date(s.replace(/\//g, '-'));
      return !isNaN(d.getTime());
    }

    // DD/MM/YYYY, MM/DD/YYYY, DD-MM-YYYY, DD.MM.YYYY etc.
    const parts = s.split(/[/\-.]/);
    if (parts.length === 3) {
      const [a, b, c] = parts.map(Number);
      if (c > 31) {
        const d = a > 12 ? new Date(c, b - 1, a) : new Date(c, a - 1, b);
        return !isNaN(d.getTime());
      }
    }

    // Fallback
    const d = new Date(s);
    return !isNaN(d.getTime());
  };

  const validData = [];

  lines.slice(1).forEach((line, idx) => {
    const rowNum = idx + 2;
    const values = smartSplit(line);
    const row = {};
    headers.forEach((h, i) => (row[h] = values[i] ?? ''));

    // Validate date
    if (!isValidDate(row.d)) {
      errors.push(sprintf(__('Row %d: "d" must be a valid date (e.g. "2026-03-01")', 'chart-block'), rowNum));
      skippedCount++;
      return;
    }

    // Validate numeric fields
    const o = Number(row.o);
    const h = Number(row.h);
    const l = Number(row.l);
    const c = Number(row.c);

    if (isNaN(o) || row.o.trim() === '') {
      errors.push(sprintf(__('Row %d: "o" (open) must be a valid number', 'chart-block'), rowNum));
      skippedCount++;
      return;
    }

    if (isNaN(h) || row.h.trim() === '') {
      errors.push(sprintf(__('Row %d: "h" (high) must be a valid number', 'chart-block'), rowNum));
      skippedCount++;
      return;
    }

    if (isNaN(l) || row.l.trim() === '') {
      errors.push(sprintf(__('Row %d: "l" (low) must be a valid number', 'chart-block'), rowNum));
      skippedCount++;
      return;
    }

    if (isNaN(c) || row.c.trim() === '') {
      errors.push(sprintf(__('Row %d: "c" (close) must be a valid number', 'chart-block'), rowNum));
      skippedCount++;
      return;
    }

    // Logical validation: high >= low
    if (h < l) {
      errors.push(sprintf(__('Row %d: high (%s) must be >= low (%s)', 'chart-block'), rowNum, h, l));
      skippedCount++;
      return;
    }

    // Logical validation: high >= open and close
    if (h < o || h < c) {
      errors.push(sprintf(__('Row %d: high (%s) must be >= open (%s) and close (%s)', 'chart-block'), rowNum, h, o, c));
      skippedCount++;
      return;
    }

    // Logical validation: low <= open and close
    if (l > o || l > c) {
      errors.push(sprintf(__('Row %d: low (%s) must be <= open (%s) and close (%s)', 'chart-block'), rowNum, l, o, c));
      skippedCount++;
      return;
    }

    validData.push({ d: row.d.trim(), o, h, l, c });
  });

  return {
    data: validData,
    errors,
    skippedCount,
    totalRows: lines.length - 1,
    successCount: validData.length,
  };
};
