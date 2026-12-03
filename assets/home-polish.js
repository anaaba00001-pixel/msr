(() => {
  'use strict';
  const benefits = [
    ['ابحث عن مكان', 'اختر مسارًا موثقًا داخل منطقة حائل.'],
    ['تحقق من المسار', 'راجع المسافة وتضاريس الطريق قبل الانطلاق.'],
    ['راجع نقطة البداية', 'تحقق من نقطة البداية وخطة الوصول قبل الزيارة.']
  ];
  function addBenefits() {
    const main = document.querySelector('.home-main');
    const anchor = main?.querySelector('.home-suggestions');
    if (!main || !anchor || main.querySelector('.home-benefits')) return;
    const section = document.createElement('section');
    section.className = 'home-benefits';
    section.setAttribute('aria-label', 'إرشادات سريعة');
    section.innerHTML = benefits.map(([title, text]) => `<article class="home-benefit"><span class="home-benefit-mark" aria-hidden="true"></span><h2>${title}</h2><p>${text}</p></article>`).join('');
    main.insertBefore(section, anchor);
  }
  const observer = new MutationObserver(addBenefits);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  addBenefits();
})();
