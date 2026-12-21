// Lightweight particle network for the hero background.
export function initNet(canvas, reduce) {
  if (!canvas || reduce) return;
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  let w = 0, h = 0, dpr = 1, pts = [], raf = null;
  const mouse = { x: -999, y: -999 };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = Math.max(1, canvas.clientWidth * dpr);
    h = canvas.height = Math.max(1, canvas.clientHeight * dpr);
    const n = Math.min(85, Math.round(canvas.clientWidth / 16));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35 * dpr, vy: (Math.random() - 0.5) * 0.35 * dpr
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    }
    const max = 120 * dpr;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
        if (d < max) {
          ctx.strokeStyle = `rgba(94,234,212,${((1 - d / max) * 0.22).toFixed(3)})`;
          ctx.lineWidth = dpr;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const near = Math.hypot(a.x - mouse.x * dpr, a.y - mouse.y * dpr) < 90 * dpr;
      ctx.fillStyle = 'rgba(165,180,252,0.7)';
      ctx.beginPath(); ctx.arc(a.x, a.y, (near ? 2.3 : 1.4) * dpr, 0, 7); ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  }

  resize();
  tick();
  addEventListener('resize', resize);
  hero.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });

  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!raf) tick(); }
    else { cancelAnimationFrame(raf); raf = null; }
  }).observe(hero);
}
