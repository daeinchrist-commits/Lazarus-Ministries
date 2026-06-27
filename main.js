/* ════════════════════════════════════════
   Lazarus Ministries — main.js
   ════════════════════════════════════════ */

// ── Page Routing ──────────────────────────────────────────────
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Scroll to Calendly embed on Home ─────────────────────────
function scrollToCalendly() {
  const el = document.getElementById('calendly-section');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ── Sticky Nav on Scroll ──────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ── Mobile Hamburger Menu ─────────────────────────────────────
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
}

// ── Resources Tab Switcher ────────────────────────────────────
function switchTab(panelId, tabEl) {
  document.querySelectorAll('.res-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.res-panel').forEach(p => p.classList.remove('active'));
  tabEl.classList.add('active');
  document.getElementById('panel-' + panelId).classList.add('active');
}
