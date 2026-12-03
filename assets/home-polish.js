(() => {
  'use strict';

  const benefits = [
    ['ابحث عن مكان', 'اختر مسارًا موثقًا داخل منطقة حائل.'],
    ['تحقق من المسار', 'راجع المسافة وتضاريس الطريق قبل الانطلاق.'],
    ['راجع نقطة البداية', 'تحقق من نقطة البداية وخطة الوصول قبل الزيارة.'],
  ];

  let frame = 0;
  const addBenefits = () => {
    frame = 0;
    const main = document.querySelector('.home-main');
    const anchor = main?.querySelector('.home-suggestions');
    if (!main || !anchor || main.querySelector('.home-benefits')) return;

    const section = document.createElement('section');
    section.className = 'home-benefits';
    section.setAttribute('aria-label', 'إرشادات سريعة');
    const fragment = document.createDocumentFragment();
    for (const [title, text] of benefits) {
      const article = document.createElement('article');
      article.className = 'home-benefit';
      article.innerHTML = '<span class="home-benefit-mark" aria-hidden="true"></span>';
      const heading = document.createElement('h2');
      heading.textContent = title;
      const copy = document.createElement('p');
      copy.textContent = text;
      article.append(heading, copy);
      fragment.append(article);
    }
    section.append(fragment);
    main.insertBefore(section, anchor);
  };

  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(addBenefits);
  };

  const observer = new MutationObserver((mutations) => {
    if (mutations.some(({ addedNodes }) => addedNodes.length > 0)) schedule();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('hashchange', schedule, { passive: true });
  schedule();
})();
