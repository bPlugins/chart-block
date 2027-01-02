// Must run first: sets bpl-tools' Google Fonts switch from the "Load Google Fonts" setting.
import './utils/googleFonts';
import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import Theme from './Components/Common/theme/Theme';
import { sanitizeColors } from './utils/sanitizeColors';

// All old chart.js types must render via themeTen (legacy chart.js renderer).
// New blocks have type:'' (cleared by updateStyle), so they won't match.
const OLD_CHART_JS_TYPES = ['line', 'bar', 'horizontalBar', 'pie', 'radar', 'doughnut', 'polarArea'];
function migrateAttributes(attributes) {
  const { themeStyle, type } = attributes;
  if (themeStyle === 'themeOne' && OLD_CHART_JS_TYPES.includes(type)) {
    return { ...attributes, themeStyle: 'themeTen' };
  }
  return attributes;
}


const renderCharts = () => {
  const chartEls = document.querySelectorAll('.wp-block-b-chart-chart');
  chartEls.forEach((chartEl, index) => {
    // const attributes = JSON.parse(chartEl.dataset.attributes);

    // One unreadable data-attributes value must not stop the other charts on the page.
    let attributes;
    try {
      attributes = sanitizeColors(migrateAttributes(JSON.parse(chartEl.dataset.attributes)));
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Chart Block: a chart was skipped, its data could not be read.', error);
      return;
    }

    // The styles hang on a class this script gives to this one element, not on the id found in the HTML: a typed
    // id such as "page" can belong to another part of the page.
    const scope = `bchart-scope-${index + 1}`;
    chartEl.classList.add(scope);

    createRoot(chartEl).render(
      <>
        <Style attributes={attributes} id={chartEl.id} scope={scope} />

        <div className="bp-bchart-block">
          <Theme attributes={attributes} />
        </div>
      </>
    );

    chartEl?.removeAttribute('data-attributes');
  });
};

// An optimisation plugin can load this script after the page is ready, when DOMContentLoaded has already fired.
if ('loading' === document.readyState) {
  document.addEventListener('DOMContentLoaded', renderCharts);
} else {
  renderCharts();
}
