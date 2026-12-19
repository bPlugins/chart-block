/**
 * Stand-in for bpl-tools' CustomCodeEditor (see webpack.config.js).
 *
 * Chart Block never renders that component, but the shared bpl-tools Components barrel
 * re-exports it, which bundled the whole Ace editor (about 1 MB, with snippet strings
 * pointing at remote CDNs) into build/index.js. Nothing in Chart Block calls it.
 */
const EmptyComponent = () => null;

export default EmptyComponent;
