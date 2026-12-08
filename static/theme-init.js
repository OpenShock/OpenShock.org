// Runs before the app (a blocking script in app.html's <head>), for two jobs:
//
// 1. Apply a saved light-mode choice before first paint, so returning light-mode visitors don't
//    see a dark flash while the app loads. This replaces mode-watcher's own inline head script,
//    which the prerendered pages' hash-based CSP would block; as a same-origin file it is allowed
//    by 'self'.
// 2. Make dark the real default. mode-watcher 1.1 creates its persisted preference at import time
//    with a hard-coded "system" default and writes it to storage before <ModeWatcher defaultMode>
//    is read, so `defaultMode="dark"` never takes effect and light-OS visitors got the light
//    theme. The site only offers light or dark (see ThemeToggle), so anything but an explicit
//    "light", including the "system" that bug stored for earlier visitors, is saved as "dark".
//
// Keep the storage key in sync with mode-watcher's default (`mode-watcher-mode`).
(function () {
  var key = 'mode-watcher-mode';
  try {
    if (localStorage.getItem(key) === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    } else {
      localStorage.setItem(key, 'dark');
    }
  } catch (_) {
    // Storage disabled: stay on the dark default that app.html renders.
  }
})();
