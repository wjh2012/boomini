const ICONS = { light: '☀️', dark: '🌙' };

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = dark ? ICONS.light : ICONS.dark;
}

function initTheme() {
  chrome.storage.local.get('darkMode', ({ darkMode }) => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(darkMode !== undefined ? darkMode : prefersDark);
  });

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark');
    applyTheme(!isDark);
    chrome.storage.local.set({ darkMode: !isDark });
  });
}

initTheme();
