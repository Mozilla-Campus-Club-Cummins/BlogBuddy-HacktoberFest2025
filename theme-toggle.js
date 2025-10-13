
(function () {
  var btn = document.getElementById('theme-toggle');
  var icon = document.getElementById('theme-icon');
  if (!btn) return;

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch (e) { /* ignore */ }
  }

  function isSystemDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function updateUI(isDark) {
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    if (icon) icon.textContent = isDark ? '🌙' : '☀️';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      updateUI(true);
    } else if (theme === 'light') {
      document.documentElement.classList.remove('dark');
      updateUI(false);
    } else {
      var sys = isSystemDark();
      document.documentElement.classList.toggle('dark', sys);
      updateUI(sys);
    }
  }

  // initialize
  var stored = safeGet('theme');
  if (stored === 'dark' || stored === 'light') {
    applyTheme(stored);
  } else {
    applyTheme(null);
  }

  btn.addEventListener('click', function () {
    var cur = document.documentElement.classList.contains('dark');
    var next = cur ? 'light' : 'dark';
    applyTheme(next);
    safeSet('theme', next);
  });

  if (!safeGet('theme') && window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', function (e) { applyTheme(e.matches ? 'dark' : 'light'); });
    } else if (typeof mq.addListener === 'function') {
      mq.addListener(function (e) { applyTheme(e.matches ? 'dark' : 'light'); });
    }
  }
})();
