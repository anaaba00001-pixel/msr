(() => {
  'use strict';

  const replacements = [
    [
      'تجدين مصدر كل مسار في صفحته. تظهر الصعوبة ونقطة البداية عند توفر بيانات موثقة.',
      'يتوفر مصدر كل مسار في صفحته. تظهر الصعوبة ونقطة البداية عند توفر بيانات موثقة.',
    ],
    [
      'ما لقينا مسارًا يطابق كل اختياراتك ضمن المسارات الأربعة. جرّبي تغيير أحد الخيارات.',
      'ما لقينا مسارًا يطابق كل الاختيارات ضمن المسارات الأربعة. يمكن تغيير أحد الخيارات.',
    ],
  ];

  const replaceText = (node) => {
    if (node.nodeType !== Node.TEXT_NODE) return;
    let value = node.nodeValue;
    for (const [from, to] of replacements) value = value.replaceAll(from, to);
    if (value !== node.nodeValue) node.nodeValue = value;
  };

  const scan = (root) => {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      replaceText(root);
      return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) replaceText(node);
  };

  scan(document.body);
  const observer = new MutationObserver((mutations) => {
    for (const { addedNodes } of mutations) {
      for (const node of addedNodes) scan(node);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();
