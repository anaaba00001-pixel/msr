(() => {
  'use strict';
  const version = '2026.12.04.2';
  const footer = document.createElement('footer');
  footer.className = 'build-version';
  footer.setAttribute('aria-label', 'إصدار الموقع');
  footer.textContent = `إصدار الموقع: ${version}`;
  document.body.append(footer);
})();
