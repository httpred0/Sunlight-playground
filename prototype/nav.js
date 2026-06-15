/* Sunlight redesign — click-through navigation (delegated).
   Any element with [data-href] navigates there; scatter nodes open a dossier;
   the masthead "Ask Sunlight" search opens Research. */
(function () {
  function go(href) { if (href) window.location.href = href; }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-href]');
    if (el) { e.preventDefault(); return go(el.getAttribute('data-href')); }

    var node = e.target.closest('.stage .node');
    if (node) { return go('./dossier.html'); }

    var search = e.target.closest('.masthead .search');
    if (search) { return go('./research.html'); }
  });

  // Affordances
  ['.stage .node', '.masthead .search', '[data-href]'].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (n) { n.style.cursor = 'pointer'; });
  });
})();
