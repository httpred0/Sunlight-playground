/* Sunlight — click-through navigation (delegated).
   Any element with [data-href] navigates there. Scatter-node selection and the
   dropdowns are handled by the inline scripts on the page. */
(function () {
  function go(href) { if (href && href !== '#') window.location.href = href; }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-href]');
    if (el) { e.preventDefault(); return go(el.getAttribute('data-href')); }
  });

  // Marquee: constant scroll speed regardless of page content. The CSS animates
  // the track translateX(0 -> -50%) over a fixed time, so a wider track (more
  // items) would scroll faster. Set the duration from the measured width instead.
  var TICKER_PX_PER_SEC = 55;
  function syncTickers() {
    document.querySelectorAll('.ticker .track').forEach(function (tr) {
      var oneCopy = tr.scrollWidth / 2; // content is duplicated; the loop = one copy (-50%)
      if (oneCopy > 0) tr.style.animationDuration = (oneCopy / TICKER_PX_PER_SEC) + 's';
    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncTickers);
  syncTickers();
  window.addEventListener('resize', syncTickers);

  // Rail expand/collapse: persist + restore across pages. The inline toggle on
  // .mast-toggle still flips .shell.nav-open; here we restore the saved state
  // (without the expand animation) and save it after each toggle.
  var shell = document.querySelector('.shell');
  if (shell) {
    var isMobile = function () { return window.matchMedia('(max-width:640px)').matches; };
    // Restore the saved expanded state on desktop only. On mobile the rail is an
    // off-canvas drawer that always starts closed (the menu toggle opens it).
    try {
      if (localStorage.getItem('sunlight-nav') === 'open' && !isMobile()) {
        shell.classList.add('no-nav-anim', 'nav-open');
        void shell.offsetWidth; // flush so the restore doesn't animate
        requestAnimationFrame(function () { shell.classList.remove('no-nav-anim'); });
      }
    } catch (e) {}
    var tg = document.querySelector('.mast-toggle');
    if (tg) tg.addEventListener('click', function () {
      try { localStorage.setItem('sunlight-nav', shell.classList.contains('nav-open') ? 'open' : 'closed'); } catch (e) {}
    });
    // Mobile drawer scrim: covers the content while the rail is open; tap to close.
    var scrim = document.createElement('div');
    scrim.className = 'nav-scrim';
    shell.appendChild(scrim);
    scrim.addEventListener('click', function () {
      shell.classList.remove('nav-open');
      try { localStorage.setItem('sunlight-nav', 'closed'); } catch (e) {}
    });
  }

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
    // theme: reflect the persisted choice on load, persist it on toggle
    var isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) profile.classList.add('light');
    var theme = profile.querySelector('.pm-theme');
    if (theme) {
      var lbl0 = theme.querySelector('span'); if (lbl0) lbl0.textContent = isLight ? 'Light mode' : 'Dark mode';
      theme.addEventListener('click', function () {
        profile.classList.toggle('light');
        var light = profile.classList.contains('light');
        document.documentElement.setAttribute('data-theme', light ? 'light' : 'dark');
        var lbl = theme.querySelector('span'); if (lbl) lbl.textContent = light ? 'Light mode' : 'Dark mode';
        try { localStorage.setItem('sunlight-theme', light ? 'light' : 'dark'); } catch (e) {}
      });
    }
    var items = profile.querySelectorAll('.pm-item');
    var logout = items[items.length - 1];
    if (logout && /log\s?out/i.test(logout.textContent)) logout.addEventListener('click', function () { window.location.href = './login.html'; });
  }
})();
