(() => {
  const replacements = new Map([
    [
      "تجدين مصدر كل مسار في صفحته. تظهر الصعوبة ونقطة البداية عند توفر بيانات موثقة.",
      "يتوفر مصدر كل مسار في صفحته. تظهر الصعوبة ونقطة البداية عند توفر بيانات موثقة.",
    ],
    [
      "ما لقينا مسارًا يطابق كل اختياراتك ضمن المسارات الأربعة. جرّبي تغيير أحد الخيارات.",
      "ما لقينا مسارًا يطابق كل الاختيارات ضمن المسارات الأربعة. يمكن تغيير أحد الخيارات.",
    ],
  ]);

  const replaceText = (node) => {
    if (node.nodeType !== Node.TEXT_NODE) return;
    let value = node.nodeValue;
    for (const [from, to] of replacements) value = value.replaceAll(from, to);
    if (value !== node.nodeValue) node.nodeValue = value;
  };

  const scan = (root) => {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) replaceText(root);
    else root.querySelectorAll?.('*').forEach((element) =>
      element.childNodes.forEach(replaceText),
    );
  };

  scan(document.body);
  new MutationObserver((mutations) =>
    mutations.forEach(({ addedNodes }) => addedNodes.forEach(scan)),
  ).observe(document.body, { childList: true, subtree: true });
})();
