(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('pv-theme');
  const preferred = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  root.dataset.theme = stored || preferred;
  function refresh() {
    if (!button) return;
    const dark = root.dataset.theme === 'dark';
    button.querySelector('.theme-icon').textContent = dark ? '☾' : '☀';
    button.querySelector('.theme-text').textContent = dark ? 'Тёмная' : 'Светлая';
    button.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
  }
  refresh();
  if (button) button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('pv-theme', root.dataset.theme);
    refresh();
  });
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
      img.classList.add('missing-image');
      if (img.classList.contains('hero-logo')) {
        const fallback = img.parentElement.querySelector('.logo-fallback');
        if (fallback) fallback.style.display = 'block';
      }
    });
  });
})();