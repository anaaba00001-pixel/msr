(() => {
  'use strict';

  const replaceMountainLabels = () => {
    const roots = document.querySelectorAll(
      '.venue-detail, .venue-card, .result-card, .map-popup, .sheet',
    );
    for (const root of roots) {
      const title = [...root.querySelectorAll('h1, h2, h3, [class*="name"], [class*="title"]')]
        .map((element) => element.textContent?.trim() || '')
        .find((value) => /^جبل(?:\s|$)/.test(value));
      if (!title) continue;

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const nodes = [];
      let node;
      while ((node = walker.nextNode())) nodes.push(node);
      for (const textNode of nodes) {
        const value = textNode.nodeValue;
        const next = value
          .replace(/(^|[\s·])تل(?=\s|$)/g, '$1جبل')
          .replace(/نوع المكان\s*تل/g, 'نوع المكان جبل');
        if (next !== value) textNode.nodeValue = next;
      }
    }
  };

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      replaceMountainLabels();
    });
  };

  const observer = new MutationObserver((mutations) => {
    if (mutations.some(({ addedNodes }) => addedNodes.length > 0)) schedule();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  schedule();
})();
