// Projects section: render cards, search, filter, sort and detail modal.
import { P1 } from './data-1.js';
import { P2 } from './data-2.js';
import { P3 } from './data-3.js';
import { P4 } from './data-4.js';
import { loadProjects } from './github.js';
import { $, watch, tilt } from './ui.js';

let PROJECTS = [...P1, ...P2, ...P3, ...P4];
const COLORS = { Python: '#3572a5', TypeScript: '#3178c6', JavaScript: '#f1e05a', Dart: '#00b4ab', CSS: '#7c5cff', HTML: '#e34c26', Markdown: '#8b949e', Concept: '#f472b6', Empty: '#64748b' };
const FILTERS = [['all', 'All'], ['python', 'Python'], ['ts', 'TypeScript'], ['js', 'JavaScript'], ['dart', 'Dart'], ['web', 'Web'], ['other', 'Other']];
const state = { q: '', key: 'all', sort: 'recent' };

const grid = $('#grid'), chips = $('#chips'), countEl = $('#count'), searchEl = $('#search'), sortEl = $('#sort');
const modal = $('#modal'), modalBody = $('#modal-body'), modalCard = $('.modal-card');

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const gh = repo => `https://github.com/Sp20078/${repo}`;
const colorOf = p => COLORS[p.lang] || '#94a3b8';
const langBadge = p => `<span class="lang"><i style="--c:${colorOf(p)}"></i>${esc(p.lang)}</span>`;

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = PROJECTS.filter(p => {
    if (state.key !== 'all' && p.key !== state.key) return false;
    if (!q) return true;
    return [p.name, p.repo, p.tagline, p.desc, p.lang, ...(p.tags || []), ...(p.points || [])].join(' ').toLowerCase().includes(q);
  });
  if (state.sort === 'recent') list = [...list].sort((a, b) => (b.pushed || '').localeCompare(a.pushed || ''));
  if (state.sort === 'stars') list = [...list].sort((a, b) => (b.stars || 0) - (a.stars || 0));
  if (state.sort === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function card(p, i) {
  return `<article class="card tilt reveal" data-id="${p.id}">
    <div class="card-top">
      ${langBadge(p)}
      <span class="card-right">
        ${p.live ? '<span class="live">● Live</span>' : ''}
        ${p.status ? `<span class="live warn">${esc(p.status)}</span>` : ''}
        ${p.stars ? `<span class="star" title="GitHub stars">★ ${p.stars}</span>` : ''}
        <span class="num">${String(i + 1).padStart(2, '0')}</span>
      </span>
    </div>
    <h3>${esc(p.name)}</h3>
    <p class="repo">Sp20078/${esc(p.repo)}</p>
    <p class="tagline">${esc(p.tagline)}</p>
    <div class="tags">${p.tags.slice(0, 4).map(t => `<span>${esc(t)}</span>`).join('')}</div>
    <div class="card-foot">
      <button class="more" type="button">Details <b>→</b></button>
      <span class="card-links">
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live ↗</a>` : ''}
        <a href="${gh(p.repo)}" target="_blank" rel="noopener">Code ↗</a>
      </span>
    </div>
  </article>`;
}

function render() {
  const list = filtered(), total = PROJECTS.length;
  countEl.textContent = list.length === total ? `Showing all ${total} projects` : `Showing ${list.length} of ${total} projects`;
  if (!list.length) {
    grid.innerHTML = '<div class="empty"><b>No projects match.</b><span>Try another word or pick “All”.</span></div>';
    return;
  }
  grid.innerHTML = list.map(card).join('');
  const cards = [...grid.children];
  watch(cards);
  cards.forEach(tilt);
}

function buildChips() {
  const counts = { all: PROJECTS.length };
  PROJECTS.forEach(p => { counts[p.key] = (counts[p.key] || 0) + 1; });
  chips.innerHTML = FILTERS.map(([k, label]) =>
    `<button type="button" class="chip${state.key === k ? ' on' : ''}" data-key="${k}" aria-pressed="${state.key === k}">${label}<span>${counts[k] || 0}</span></button>`
  ).join('');
}

chips.addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (!b) return;
  state.key = b.dataset.key;
  buildChips();
  render();
});

let searchTimer;
searchEl.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { state.q = searchEl.value; render(); }, 110);
});

sortEl.addEventListener('change', () => {
  state.sort = sortEl.value;
  render();
});

/* detail modal */
let lastFocus = null;

function openModal(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  const meta = [['Language', p.lang], ['Updated', p.updated], ['Stars', p.stars ? `★ ${p.stars}` : '0'], ['License', p.license || 'None']];
  modalBody.innerHTML = `
    <div class="m-top">
      ${langBadge(p)}
      ${p.live ? '<span class="live">● Live demo available</span>' : ''}
      ${p.status ? `<span class="live warn">${esc(p.status)}</span>` : ''}
    </div>
    <h3 id="m-title">${esc(p.name)}</h3>
    <p class="m-repo">github.com/Sp20078/${esc(p.repo)}</p>
    <p class="m-long">${esc(p.desc)}</p>
    <h4>Highlights</h4>
    <ul class="m-points">${p.points.map(pt => `<li>${esc(pt)}</li>`).join('')}</ul>
    <h4>Tech &amp; topics</h4>
    <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
    <div class="m-meta">${meta.map(([k, v]) => `<div><small>${k}</small><b>${esc(v)}</b></div>`).join('')}</div>
    <div class="m-links">
      <a class="btn primary" href="${gh(p.repo)}" target="_blank" rel="noopener">View source ↗</a>
      ${p.live ? `<a class="btn ghost" href="${p.live}" target="_blank" rel="noopener">Open live site ↗</a>` : ''}
    </div>`;
  lastFocus = document.activeElement;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
  modalCard.scrollTop = 0;
  modalCard.focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });

grid.addEventListener('click', e => {
  if (e.target.closest('.card-links a')) return;
  const c = e.target.closest('.card');
  if (c) openModal(c.dataset.id);
});

addEventListener('keydown', e => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') { closeModal(); return; }
  if (e.key !== 'Tab') return;
  const f = [...modal.querySelectorAll('a[href], button')];
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && (document.activeElement === first || document.activeElement === modalCard)) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* update the numbers that depend on the full list */
function syncTotals() {
  const total = PROJECTS.length;
  const stars = PROJECTS.reduce((s, p) => s + (p.stars || 0), 0);
  const langs = new Set(PROJECTS.map(p => p.lang).filter(l => l && !['Empty', 'Concept', 'Other', 'Markdown'].includes(l))).size;
  const set = (sel, n) => {
    const el = $(sel);
    if (!el) return;
    el.dataset.count = n;
    el.textContent = n;
  };
  set('#hero-count', total);
  set('#work-count', total);
  set('#stat-projects', total);
  set('#stat-stars', stars);
  set('#stat-langs', langs);
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = `Portfolio of byteforge (Sp20078): ${total} public projects across AI, data, security and the web.`;
}

buildChips();
render();
syncTotals();

/* live GitHub data: new public repos show up here without editing any data file */
loadProjects(PROJECTS)
  .then(list => {
    PROJECTS = list;
    syncTotals();
    buildChips();
    render();
  })
  .catch(() => { /* GitHub is not reachable: keep the built-in list */ });
