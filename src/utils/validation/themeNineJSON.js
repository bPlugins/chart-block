import { __, sprintf } from '@wordpress/i18n';

export const themeNineJSON = (json) => {
  const errors = [];

  if (!Array.isArray(json)) {
    return [__('JSON root must be an array', 'chart-block')];
  }

  const isValidDate = (str) => {
    if (typeof str !== 'string' || str.trim() === '') return false;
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

  json.forEach((item, index) => {
    const rowNumber = index + 1;

    /* ---------------- DATE (d) ---------------- */
    if (!('d' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" (date) property', 'chart-block'), rowNumber, 'd'));
    } else if (!isValidDate(item.d)) {
      errors.push(sprintf(__('Row %1$s: "%2$s" ("%3$s") is not a valid date (e.g. "2026-03-01")', 'chart-block'), rowNumber, 'd', item.d));
    }

    /* ---------------- OPEN (o) ---------------- */
    if (!('o' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" (open) property', 'chart-block'), rowNumber, 'o'));
    } else if (typeof item.o !== 'number' || isNaN(item.o)) {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be a number', 'chart-block'), rowNumber, 'o'));
    }

    /* ---------------- HIGH (h) ---------------- */
    if (!('h' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" (high) property', 'chart-block'), rowNumber, 'h'));
    } else if (typeof item.h !== 'number' || isNaN(item.h)) {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be a number', 'chart-block'), rowNumber, 'h'));
    }

    /* ---------------- LOW (l) ---------------- */
    if (!('l' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" (low) property', 'chart-block'), rowNumber, 'l'));
    } else if (typeof item.l !== 'number' || isNaN(item.l)) {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be a number', 'chart-block'), rowNumber, 'l'));
    }

    /* ---------------- CLOSE (c) ---------------- */
    if (!('c' in item)) {
      errors.push(sprintf(__('Row %1$s: missing required "%2$s" (close) property', 'chart-block'), rowNumber, 'c'));
    } else if (typeof item.c !== 'number' || isNaN(item.c)) {
      errors.push(sprintf(__('Row %1$s: "%2$s" must be a number', 'chart-block'), rowNumber, 'c'));
    }

    /* -------- LOGICAL CHECKS (h >= l, h >= o/c, l <= o/c) -------- */
    if (typeof item.h === 'number' && typeof item.l === 'number' && item.h < item.l) {
      errors.push(sprintf(__('Row %1$s: high (%2$s) must be >= low (%3$s)', 'chart-block'), rowNumber, item.h, item.l));
    }

    if (typeof item.h === 'number' && typeof item.o === 'number' && typeof item.c === 'number') {
      if (item.h < item.o || item.h < item.c) {
        errors.push(sprintf(__('Row %1$s: high (%2$s) must be >= open (%3$s) and close (%4$s)', 'chart-block'), rowNumber, item.h, item.o, item.c));
      }
    }

    if (typeof item.l === 'number' && typeof item.o === 'number' && typeof item.c === 'number') {
      if (item.l > item.o || item.l > item.c) {
        errors.push(sprintf(__('Row %1$s: low (%2$s) must be <= open (%3$s) and close (%4$s)', 'chart-block'), rowNumber, item.l, item.o, item.c));
      }
    }
  });

  return errors;
};
