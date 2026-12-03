(() => {
  'use strict';
  const STORAGE_KEY = 'masarat-hail-trip-card';
  const ar = {
    report: 'الإبلاغ عن معلومة غير صحيحة',
    saved: 'تم حفظ بطاقة الرحلة على هذا الجهاز',
    save: 'حفظ بطاقة الرحلة دون اتصال',
    share: 'مشاركة الإحداثيات',
    emergency: 'الاتصال بالطوارئ 997',
    emergencyNote: 'للحالات الطارئة داخل المملكة. يعتمد نجاح الاتصال على توفر الشبكة وموقعك.',
    readiness: 'جاهزية الوجهة',
    partial: 'توثيق جزئي — تحقق ميداني مطلوب',
    reportPrompt: 'اكتب ملاحظتك عن هذه الوجهة (اختياري):'
  };
  const esc = (value) => String(value || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const getCoords = () => {
    const text = document.body.innerText || '';
    const match = text.match(/(-?\d{2,3}\.\d+)\s*[,،]\s*(-?\d{2,3}\.\d+)/);
    return match ? { lat: Number(match[1]), lng: Number(match[2]) } : null;
  };
  const getTitle = () => document.querySelector('.venue-detail h1, h1')?.textContent?.trim() || 'وجهة في حائل';
  const readiness = () => {
    const score = getCoords() ? 55 : 35;
    return `<div class="hail-readiness" role="status"><strong>${ar.readiness}: ${score}%</strong><span>${ar.partial}</span></div>`;
  };
  function enhanceVenue() {
    const root = document.querySelector('.venue-detail, .venue-detail-content');
    if (!root || root.querySelector('.hail-enhancement-panel')) return;
    const coords = getCoords();
    const title = getTitle();
    const panel = document.createElement('section');
    panel.className = 'hail-enhancement-panel';
    panel.setAttribute('aria-label', 'معلومات الرحلة والموثوقية');
    panel.innerHTML = `${readiness()}<p class="hail-verification-copy"><strong>المصدر:</strong> سجل مجتمعي (رابط خرائط) · <strong>آخر تحقق:</strong> 2 ديسمبر 2026 · الإحداثيات تحتاج تحققًا ميدانيًا.</p><p class="hail-risk-copy"><strong>تنبيه:</strong> قد تتغير حالة الطريق والخدمات؛ لا تعتمد على المعلومات التقديرية وحدها.</p><p class="hail-services-copy"><strong>الخدمات القريبة:</strong> غير متاحة في السجل الحالي؛ لا تفترض توفر الماء أو الشبكة أو الإسعاف.</p><ul class="hail-gear-list" aria-label="التجهيزات المقترحة"><li>ماء كافٍ ووسيلة ملاحة تعمل دون اتصال</li><li>حذاء مناسب، شاحن متنقل، وإضاءة عند الحاجة</li><li>تحقق من الطقس وأبلغ شخصًا بخطة الرحلة</li></ul><div class="hail-enhancement-actions"><button type="button" data-hail-action="save">${ar.save}</button><button type="button" data-hail-action="share">${ar.share}</button><button type="button" data-hail-action="report">${ar.report}</button><a href="tel:997" title="${esc(ar.emergencyNote)}">${ar.emergency}</a></div>`;
    (root.querySelector('.venue-detail-intro, .venue-detail-main, .venue-detail-content') || root).append(panel);
    panel.addEventListener('click', async (event) => {
      const action = event.target.closest('[data-hail-action]')?.dataset.hailAction;
      if (!action) return;
      if (action === 'save') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ title, coords, savedAt: new Date().toISOString() }));
        event.target.closest('button').textContent = ar.saved;
      } else if (action === 'share') {
        const value = coords ? `${title}: ${coords.lat}, ${coords.lng}` : title;
        if (navigator.share) await navigator.share({ title, text: value }).catch(() => {});
        else await navigator.clipboard?.writeText(value);
      } else if (action === 'report') {
        const note = window.prompt(ar.reportPrompt, '');
        if (note !== null) window.location.href = `mailto:reports@masarat-hail.sa?subject=${encodeURIComponent('بلاغ بيانات: ' + title)}&body=${encodeURIComponent(note)}`;
      }
    });
  }
  function cleanBranding() {
    document.title = document.title.replace(/hillGPX/gi, 'مسارات حائل');
    document.querySelectorAll('a, span, p, small, footer').forEach((node) => {
      if (node.children.length) return;
      if (/hillgpx/i.test(node.textContent || '')) node.textContent = (node.textContent || '').replace(/hillgpx/gi, 'مسارات حائل');
    });
  }
  function enhanceTrailCards() {
    document.querySelectorAll('.hail-trail-card').forEach((card) => {
      if (card.dataset.minimalCard === '1') return;
      const title = card.querySelector('h3')?.textContent?.trim();
      const detail = card.querySelector('a[href*="#trail/"]')?.getAttribute('href');
      if (!title || !detail) return;
      const facts = [...card.querySelectorAll('p')].map((p) => p.textContent.trim()).filter(Boolean);
      card.dataset.minimalCard = '1';
      // Keep React-owned children intact; add the compact presentation as an
      // additive enhancement instead of replacing the card subtree.
      card.classList.add('hail-minimal-card');
      card.querySelector('.hail-trail-card-link[data-hail-generated="true"]')?.remove();
      const link = document.createElement('a');
      link.className = 'hail-trail-card-link';
      link.dataset.hailGenerated = 'true';
      link.href = detail;
      link.innerHTML = `<span class="hail-trail-card-image" role="img" aria-label="${esc(title)}"></span><span class="hail-trail-card-body"><strong class="hail-trail-card-title">${esc(title)}</strong><span class="hail-trail-card-fact">${esc(facts[0] || 'مسار في حائل')}</span><span class="hail-trail-card-fact">${esc(facts[1] || 'الصعوبة قيد التحقق')}</span></span>`;
      card.append(link);
    });
  }
  let queued = false;
  const runEnhancements = () => {
    queued = false;
    cleanBranding();
    enhanceVenue();
    enhanceTrailCards();
  };
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(runEnhancements);
  });
  observer.observe(document.body, { childList: true, subtree: true });
  cleanBranding();
  enhanceVenue();
  enhanceTrailCards();
})();
