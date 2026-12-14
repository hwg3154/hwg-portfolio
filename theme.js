(function () {
  var DARK_META = '#0e1116';
  var LIGHT_META = '#ffffff';

  function theme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function chosenTheme() {
    try {
      var stored = sessionStorage.getItem('hwg-theme');
      return stored === 'dark' || stored === 'light' ? stored : null;
    } catch (e) {
      return null;
    }
  }

  function sync(next) {
    document.documentElement.setAttribute('data-theme', next);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? DARK_META : LIGHT_META);
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    var dark = next === 'dark';
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  var btn = document.querySelector('.theme-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var next = theme() === 'dark' ? 'light' : 'dark';
      try { sessionStorage.setItem('hwg-theme', next); } catch (e) {}
      sync(next);
    });
  }

  function applySaved() {
    var stored = chosenTheme();
    if (stored) sync(stored);
    else sync(theme());
  }

  applySaved();

  // Back/forward restores the previous document without re-running the
  // head script, so re-apply the session choice when that happens.
  window.addEventListener('pageshow', function () {
    var stored = chosenTheme();
    if (stored) sync(stored);
  });

  try {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      if (chosenTheme()) return;
      sync(e.matches ? 'dark' : 'light');
    });
  } catch (e) {}

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (reg) { reg.unregister(); });
    }).catch(function () {});
  }
})();
