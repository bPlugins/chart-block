import { __ } from '@wordpress/i18n';
import './post.scss';

window.copyChartBlockAdminShortcode = (id) => {
  const container = document.querySelector('#chartBlockAdminShortcode-' + id);
  if (!container) return;
  
  const input = container.querySelector('input');
  const tooltip = container.querySelector('.tooltip');
  
  input.select();
  input.setSelectionRange(0, 99999); // Improved range for modern browsers
  document.execCommand('copy');
  
  tooltip.textContent = __('Copied Successfully!', 'chart-block');
  setTimeout(() => {
    tooltip.textContent = __('Copy To Clipboard', 'chart-block');
  }, 1500);
};

// Copy on click. The list column used to call the function above from an inline onclick;
// the binding lives here now (no inline event handlers in PHP markup). The global function
// is kept for any custom code that calls it.
document.addEventListener('click', (event) => {
  const input = event.target?.closest?.('.chartBlockAdminShortcode input');
  const container = input?.closest('.chartBlockAdminShortcode');
  const id = container?.id?.replace('chartBlockAdminShortcode-', '');

  if (id) {
    window.copyChartBlockAdminShortcode(id);
  }
});
