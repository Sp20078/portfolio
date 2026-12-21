// Shared UI interactions: nav, reveals, tilt, typing, counters, marquee, copy.
import { initNet } from './net.js';

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* show elements when they scroll into view, with a small stagger */
export function watch(els) {
  [...els].forEach((el, i) => {
    if (el.dataset.rev) return;
    el.dataset.rev = '1';
    el.classList.add('reveal');
    if (reduce) { el.classList.add('in'); return; }
    const delay = Math.min(i, 8) * 55;
    const show = () => setTimeout(() => el.classList.add('in'), delay);
    if (el.getBoundingClientRect().top < innerHeight * 0.92) { show(); return; }
    const io = new IntersectionObserver(es => {
      if (es[0].isIntersecting) { io.disconnect(); show(); }
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    io.observe(el);
  });
}

/* subtle 3D tilt + spotlight that follows the pointer */
export function tilt(el) {
  if (reduce || el.dataset.tilt || !matchMedia('(hover: hover)').matches) return;
  el.dataset.tilt = '1';
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
    el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    el.style.setProperty('--rx', ((0.5 - y) * 6).toFixed(2) + 'deg');
    el.style.setProperty('--ry', ((x - 0.5) * 6).toFixed(2) + 'deg');
  });
  el.addEventListener('pointerleave', () => {
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  });
}

/* scroll progress bar, sticky nav shadow, back-to-top button */
const nav = $('#nav'), bar = $('#progress'), toTop = $('#to-top');
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  if (nav) nav.classList.toggle('scrolled', scrollY > 24);
  if (toTop) toTop.classList.toggle('show', scrollY > 650);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

/* mobile menu */
const menuBtn = $('#menu-btn'), links = $('#nav-links');
const closeMenu = () => {
  links?.classList.remove('open');
  menuBtn?.classList.remove('open');
  menuBtn?.setAttribute('aria-expanded', 'false');
};
menuBtn?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
});
$$('#nav-links a').forEach(a => a.addEventListener('click', closeMenu));

/* highlight the nav link for the section in view */
const navLinks = $$('#nav-links a[href^="#"]');
if (navLinks.length) {
  const map = new Map(navLinks.map(a => [a.hash.slice(1), a]));
  const io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      map.get(e.target.id)?.classList.add('active');
    }
  }, { rootMargin: '-42% 0px -52% 0px' });
  ['about', 'stack', 'work', 'contact'].forEach(id => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
}

/* rotating roles */
const typed = $('#typed');
const phrases = ['AI-powered tools', 'full-stack web apps', 'open-source projects', 'data-driven systems', 'delightful interfaces'];
if (typed) {
  if (reduce) typed.textContent = phrases[0];
  else {
    let pi = 0, ci = 0, del = false;
    (function step() {
      const word = phrases[pi];
      ci += del ? -1 : 1;
      typed.textContent = word.slice(0, ci);
      let wait = del ? 36 : 72;
      if (!del && ci === word.length) { del = true; wait = 1500; }
      else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; wait = 240; }
      setTimeout(step, wait);
    })();
  }
}

/* animated counters */
const counters = $$('[data-count]');
if (counters.length) {
  const run = el => {
    if (reduce) { el.textContent = +el.dataset.count; return; }
    const t0 = performance.now(), dur = 1400;
    const frame = t => {
      const end = +el.dataset.count;
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  const io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); run(e.target); }
  }, { threshold: 0.5 });
  counters.forEach(el => io.observe(el));
  if (reduce) counters.forEach(el => { el.textContent = el.dataset.count; });
}

/* tech marquee rows */
const TECH = ['Python', 'TypeScript', 'JavaScript', 'Dart', 'React', 'Next.js', 'Vite', 'FastAPI', 'Flask', 'Flutter', 'PyTorch', 'OpenCV', 'Tailwind CSS', 'Three.js', 'Framer Motion', 'Supabase', 'Neo4j', 'ChromaDB', 'Electron', 'Streamlit', 'MySQL', 'Zod', 'pytest', 'Web APIs'];
const row = list => list.map(t => `<span class="tech">${t}</span>`).join('');
const t1 = $('#track1'), t2 = $('#track2');
if (t1 && t2) {
  const a = TECH.filter((_, i) => i % 2 === 0), b = TECH.filter((_, i) => i % 2 === 1);
  t1.innerHTML = row(a) + row(a);
  t2.innerHTML = row(b) + row(b);
}

/* copy email */
const copyBtn = $('#copy-mail'), note = $('#copy-note');
copyBtn?.addEventListener('click', async () => {
  const mail = copyBtn.dataset.mail;
  let ok = true;
  try { await navigator.clipboard.writeText(mail); }
  catch {
    const ta = document.createElement('textarea');
    ta.value = mail; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
  }
  note.textContent = ok ? 'Email copied to clipboard.' : 'Copy failed — email: ' + mail;
  clearTimeout(note.timer);
  note.timer = setTimeout(() => { note.textContent = ''; }, 2600);
});

/* year, avatar fallback, start */
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
const avatar = $('.avatar-wrap img');
avatar?.addEventListener('error', () => {
  avatar.style.display = 'none';
  avatar.parentElement.classList.add('no-img');
});

watch($$('.reveal'));
$$('.tilt').forEach(tilt);
initNet($('#net'), reduce);
