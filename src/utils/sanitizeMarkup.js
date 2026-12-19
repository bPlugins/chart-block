/**
 * Makes a small piece of user-supplied markup safe to render with
 * dangerouslySetInnerHTML, while keeping what the field is meant for: a text
 * symbol ("$"), an HTML entity ("&euro;") or an inline SVG icon.
 *
 * The markup is parsed into an inert document (no scripts run and nothing
 * loads while parsing), then elements that can run code or load other pages
 * are removed, together with event-handler attributes and script URLs.
 *
 * @param {string} markup Raw markup from a block attribute.
 * @return {string} Markup that cannot run scripts.
 */

const BLOCKED_TAGS = ['script', 'iframe', 'frame', 'frameset', 'object', 'embed', 'applet', 'link', 'meta', 'base', 'form', 'input', 'button', 'textarea', 'select', 'option', 'style', 'template', 'noscript', 'foreignobject', 'animate', 'animatemotion', 'animatetransform', 'set', 'handler', 'listener', 'audio', 'video', 'source', 'track', 'portal', 'xmp', 'noembed', 'noframes', 'plaintext'];

const URL_ATTRIBUTES = ['href', 'xlink:href', 'src', 'action', 'formaction', 'data', 'srcdoc', 'poster', 'background', 'lowsrc', 'dynsrc'];

const isUnsafeUrl = (value) => {
	// Browsers ignore control characters and whitespace inside the scheme, so
	// strip them before checking ("java\tscript:" is still javascript:).
	const compact = Array.from(String(value))
		.filter((char) => {
			const code = char.charCodeAt(0);
			return code > 0x20 && (code < 0x7f || code > 0x9f);
		})
		.join('')
		.toLowerCase();

	if (compact.startsWith('#')) {
		return false;
	}

	return /^(javascript|vbscript|data|file):/.test(compact) || compact.includes('javascript:');
};

const cleanNode = (node) => {
	Array.from(node.children).forEach((child) => {
		const tag = child.tagName.toLowerCase();

		if (BLOCKED_TAGS.includes(tag)) {
			child.remove();
			return;
		}

		Array.from(child.attributes).forEach((attr) => {
			const name = attr.name.toLowerCase();

			if (name.startsWith('on') || name === 'srcdoc' || name === 'formaction') {
				child.removeAttribute(attr.name);
				return;
			}

			if (URL_ATTRIBUTES.includes(name) && isUnsafeUrl(attr.value)) {
				child.removeAttribute(attr.name);
				return;
			}

			// A style can carry url(javascript:...) or legacy expression().
			if (name === 'style' && /expression\s*\(|javascript:|url\s*\(\s*['"]?\s*(javascript|data):/i.test(attr.value)) {
				child.removeAttribute(attr.name);
			}
		});

		cleanNode(child);
	});
};

export const sanitizeMarkup = (markup) => {
	if (typeof markup !== 'string' || markup === '') {
		return '';
	}

	// Plain text and entities need no parsing; only markup can carry code.
	if (!markup.includes('<')) {
		return markup;
	}

	if (typeof window === 'undefined' || typeof window.DOMParser === 'undefined') {
		return '';
	}

	const doc = new window.DOMParser().parseFromString(`<!DOCTYPE html><body>${markup}</body>`, 'text/html');
	cleanNode(doc.body);

	return doc.body.innerHTML;
};

export default sanitizeMarkup;
