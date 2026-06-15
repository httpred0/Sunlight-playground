/* Sunlight — click-through navigation (delegated).
   Any element with [data-href] navigates there. Scatter-node selection and the
   dropdowns are handled by the inline scripts on the page. */
(function () {
  function go(href) { if (href && href !== '#') window.location.href = href; }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-href]');
    if (el) { e.preventDefault(); return go(el.getAttribute('data-href')); }
  });

  // Affordances
  ['.stage .node', '[data-href]'].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (n) { n.style.cursor = 'pointer'; });
  });
})();
