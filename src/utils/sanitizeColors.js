import { sanitizeCSSValue } from '../../../bpl-tools/utils/common';

/**
 * Cleans the saved colour values of a block before they reach the renderers and the inspector.
 *
 * Colours are written straight into SVG fill/stroke, inline style backgrounds and bpl-tools'
 * SolidBackground <style>. A value such as `url(https://…)` would make every visitor's browser
 * request that address, and `red;} body{…}` would add CSS rules. Every string under a key whose
 * name contains "color"/"colour" (and the arrays/objects below such a key) goes through
 * bpl-tools' sanitizeCSSValue: `url()`, `image()`, `expression()`, `@import`, `javascript:` are
 * rejected and `{ } < > ; \` are stripped.
 *
 * A real colour (hex, rgb/rgba, hsl/hsla, named, transparent, var(--…), linear/radial-gradient)
 * passes unchanged, and nothing is copied unless a value really changes: saved blocks keep the
 * exact same objects, so rendering and React effects behave as before.
 */
const COLOR_KEY = /colou?r/i;

const cleanColor = (value) => {
	const clean = sanitizeCSSValue(value);

	return clean === value.trim() ? value : clean;
};

const walk = (value, isColor) => {
	if ('string' === typeof value) {
		return isColor ? cleanColor(value) : value;
	}

	if (Array.isArray(value)) {
		let changed = false;
		const out = value.map((item) => {
			const next = walk(item, isColor);
			if (next !== item) changed = true;

			return next;
		});

		return changed ? out : value;
	}

	if (value && 'object' === typeof value) {
		let changed = false;
		const out = {};
		Object.keys(value).forEach((key) => {
			const next = walk(value[key], isColor || COLOR_KEY.test(key));
			if (next !== value[key]) changed = true;
			out[key] = next;
		});

		return changed ? out : value;
	}

	return value;
};

export const sanitizeColors = (attributes) => walk(attributes, false);
