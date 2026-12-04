(() => {
  'use strict';

  const enhance = () => {
    const hero = document.querySelector('.trail-hero');
    if (!hero || hero.dataset.premium === '1') return;
    hero.dataset.premium = '1';

    const title = hero.querySelector('h1, .trail-hero-title');
    if (title) {
      const kicker = document.createElement('div');
      kicker.className = 'hail-kicker';
      kicker.textContent = 'دليلك المحلي للمغامرة';
      title.before(kicker);

      const meta = document.createElement('div');
      meta.className = 'hail-hero-meta';
      meta.setAttribute('aria-label', 'مميزات الدليل');
      ['مسارات مختارة', 'خرائط تفاعلية', 'معلومات قبل الانطلاق'].forEach((label) => {
        const item = document.createElement('span');
        item.textContent = label;
        meta.append(item);
      });
      const lead = hero.querySelector('.trail-hero-lead, p');
      (lead || title).after(meta);
    }
  };

  let scheduled = false;
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; enhance(); });
  };

  const observer = new MutationObserver(schedule);
  observer.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('hashchange', schedule, { passive: true });
  schedule();
})();
