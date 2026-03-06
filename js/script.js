const toggle = document.getElementById('theme-toggle');
const root   = document.documentElement;

// Initialise from saved preference, then OS preference
const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initDark = saved ? saved === 'dark' : prefersDark;

applyTheme(initDark);

toggle.addEventListener('click', () => {
  applyTheme(root.getAttribute('data-theme') !== 'dark');
});

function applyTheme(dark) {
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  toggle.textContent  = dark ? '☀️ Light Mode' : '🌙 Dark Mode';
  toggle.setAttribute('aria-label',   dark ? 'Switch to light mode' : 'Switch to dark mode');
  toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}