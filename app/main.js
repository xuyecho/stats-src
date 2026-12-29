// NusaData — router and theme. Hash routes, one page per route:
//
//   #/            home (headline indicators, growth chart, releases)
//   #/ekonomi     GDP, trade, inflation
//   #/penduduk    population, poverty, HDI, inequality
//   #/kerja       unemployment and the labour market
//   #/daerah      provinces: searchable, sortable table
//   #/sumber      sources and about the site
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { VIEWS, notFoundView } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];
const themeBtn = document.getElementById('themeBtn');

function currentRoute() {
  const hash = location.hash || '#/';
  const path = hash.replace(/^#\/?/, '').split('/')[0].split('?')[0];
  return path === '' ? 'home' : path;
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const view = (VIEWS[route] || notFoundView)();
  document.title = view.title;
  app.innerHTML = view.html;
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === route));
  view.mount(app);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Theme: light by default, dark on request, remembered in localStorage
// (no cookies — the site sets none).
function applyTheme(name) {
  document.documentElement.setAttribute('data-theme', name);
  themeBtn.textContent = name === 'dark' ? '☀ Terang' : '◐ Gelap';
  try {
    localStorage.setItem('nusadata-theme', name);
  } catch {
    // Private mode or storage blocked: theme still applies for this visit.
  }
}

let savedTheme = 'light';
try {
  savedTheme = localStorage.getItem('nusadata-theme') || 'light';
} catch {
  savedTheme = 'light';
}
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  render();
});

window.addEventListener('hashchange', render);

// Redraw on resize so canvas charts always fit their container.
let resizeTimer = 0;
window.addEventListener('resize', () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(render, 200);
});

render();
