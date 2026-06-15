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

  // Profile menu (shared across pages): open above avatar, dark/light switch, log out.
  var profile = document.querySelector('.rail .profile');
  if (profile && !profile.dataset.wired) {
    profile.dataset.wired = '1';
    var av = profile.querySelector('.ravatar');
    if (av) av.addEventListener('click', function (e) { e.stopPropagation(); profile.classList.toggle('open'); });
    var menu = profile.querySelector('.profile-menu');
    if (menu) menu.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () { profile.classList.remove('open'); });
    var theme = profile.querySelector('.pm-theme');
    if (theme) theme.addEventListener('click', function () {
      profile.classList.toggle('light');
      var light = profile.classList.contains('light');
      document.documentElement.setAttribute('data-theme', light ? 'light' : 'dark');
      var lbl = theme.querySelector('span'); if (lbl) lbl.textContent = light ? 'Light mode' : 'Dark mode';
    });
    var items = profile.querySelectorAll('.pm-item');
    var logout = items[items.length - 1];
    if (logout && /log\s?out/i.test(logout.textContent)) logout.addEventListener('click', function () { window.location.href = './login.html'; });
  }
})();
