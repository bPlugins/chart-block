import './post.scss';

window.copyChartBlockAdminShortcode = (id) => {
  const container = document.querySelector('#chartBlockAdminShortcode-' + id);
  if (!container) return;
  
  const input = container.querySelector('input');
  const tooltip = container.querySelector('.tooltip');
  
  input.select();
  input.setSelectionRange(0, 99999); // Improved range for modern browsers
  document.execCommand('copy');
  
  tooltip.innerHTML = wp.i18n.__('Copied Successfully!', 'chart-block');
  setTimeout(() => {
    tooltip.innerHTML = wp.i18n.__('Copy To Clipboard', 'chart-block');
  }, 1500);
};

