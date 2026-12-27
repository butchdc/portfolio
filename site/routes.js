// Keep bookmarks from the former HashRouter portfolio working.
(() => {
  const legacy = {
    '#/': 'main',
    '#/about': 'about',
    '#/contact': 'contact',
    '#/projects/e-prescripchain': 'e-prescripchain',
    '#/projects/traffic-hotspot-detection': 'traffic-hotspot-detection',
    '#/projects/attendance-management': 'attendance-management',
  };
  function followBookmark() {
    const id = legacy[location.hash] || location.hash.slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    if (target.tagName === 'DETAILS') target.open = true;
    if (legacy[location.hash]) target.scrollIntoView();
  }
  followBookmark();
  addEventListener('hashchange', followBookmark);
})();
