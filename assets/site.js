/* ---- Edit these links. An empty value hides its button. ---- */
const SITE = {
  linkedin: '',      // for example 'https://www.linkedin.com/in/your-profile'
  github: '',        // for example 'https://github.com/your-username'
  email: '',         // leave empty to show no email address on the site
  scholarspace: '',  // the GW ScholarSpace page of the praxis, for a second link beside ProQuest
  arxiv: '',         // the arXiv page of the OMNI-A preprint (https://arxiv.org/abs/ and its identifier); empty hides the arXiv buttons
  cv: false,         // set to true after you upload your CV as cv.pdf next to index.html
};

(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* links from SITE; the CV buttons appear when SITE.cv is true */
  document.querySelectorAll('[data-link]').forEach((a) => {
    const key = a.dataset.link, value = String(SITE[key] || '').trim();
    if (!value) return;
    if (key === 'email') a.href = 'mailto:' + value;
    else if (/^https:\/\//.test(value)) { a.href = value; a.target = '_blank'; a.rel = 'noopener'; }
    else return;
    a.hidden = false;
  });
  if (SITE.cv === true) document.querySelectorAll('[data-cv]').forEach((a) => { a.hidden = false; });
  /* the Contact page shows a short note until at least one link is set */
  const anyLink = document.querySelectorAll('[data-contact-section] .contact-link:not([hidden])').length > 0;
  document.querySelectorAll('[data-contact-empty]').forEach((n) => { n.hidden = anyLink; });

  /* copy buttons of the citations */
  if (navigator.clipboard && window.isSecureContext) {
    document.querySelectorAll('[data-copy]').forEach((b) => {
      const src = document.getElementById(b.dataset.copy);
      if (!src) return;
      b.hidden = false;
      b.addEventListener('click', () => {
        navigator.clipboard.writeText(src.textContent.replace(/\s+\n/g, '\n').trim()).then(() => {
          b.textContent = 'Copied'; b.classList.add('is-done');
          setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('is-done'); }, 1800);
        }, () => { b.textContent = 'Select and copy'; });
      });
    });
  }

  /* reading progress */
  const bar = document.querySelector('.progress span');
  let ticking = false;
  function progress() {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.setProperty('--p', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(progress); } }, {passive: true});
  window.addEventListener('resize', progress);
  progress();

  /* the five steps of the research card: each step is a tab that shows its detail in the box below */
  const pipe = document.querySelector('.pipe'), detail = document.getElementById('pipe-detail');
  if (pipe && detail) {
    const steps = Array.from(pipe.querySelectorAll('.step')), parts = Array.from(detail.querySelectorAll('.pd')), one = window.matchMedia('(max-width: 900px)');
    pipe.setAttribute('role', 'tablist'); pipe.classList.add('is-tabs'); detail.setAttribute('role', 'tabpanel'); detail.removeAttribute('aria-label'); detail.tabIndex = -1;
    steps.forEach((li, i) => {
      li.id = 'pipe-step-' + (i + 1); li.setAttribute('role', 'tab'); li.setAttribute('aria-controls', 'pipe-detail');
      li.addEventListener('click', () => pick(i, true));
      li.addEventListener('keydown', (e) => {
        const k = e.key, n = steps.length;
        let j = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % n; else if (k === 'ArrowLeft' || k === 'ArrowUp') j = (i + n - 1) % n;
        else if (k === 'Home') j = 0; else if (k === 'End') j = n - 1;
        else if (k === 'Enter' || k === ' ') { e.preventDefault(); pick(i, true); return; }
        if (j !== null) { e.preventDefault(); pick(j, false); steps[j].focus(); }
      });
    });
    function pick(i, byPointer) {
      steps.forEach((li, k) => { const on = k === i; li.classList.toggle('is-key', on); li.setAttribute('aria-selected', on ? 'true' : 'false'); li.tabIndex = on ? 0 : -1; });
      parts.forEach((d, k) => { d.hidden = k !== i; d.classList.toggle('is-shown', k === i); });
      detail.setAttribute('aria-labelledby', steps[i].id);
      if (byPointer && one.matches) {   // on one-column screens the box sits below all five steps: bring it into view
        const r = detail.getBoundingClientRect();
        if (r.top > window.innerHeight - 120) detail.scrollIntoView({block: 'nearest', behavior: reduce ? 'auto' : 'smooth'});
      }
    }
    pick(0, false);
  }

  /* sections rise in as they come into view; the parts of a section follow one after another */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  reveals.forEach((s) => s.querySelectorAll('.step, .card.small, .role, .skill-row').forEach((n, i) => n.style.setProperty('--i', i)));
  if (reduce || !('IntersectionObserver' in window)) reveals.forEach((s) => s.classList.add('is-in'));
  else {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -10% 0px', threshold: 0.08});
    reveals.forEach((s) => io.observe(s));
  }
  window.addEventListener('beforeprint', () => reveals.forEach((s) => s.classList.add('is-in')));

  /* the hero: a slowly turning crowd of glowing accounts around a core, with points of light running inward */
  const cv = document.getElementById('crowd');
  if (!cv || !cv.getContext) return;
  const g = cv.getContext('2d');
  const COL = {bot: '#f55a36', human: '#2a8ff0', botHi: '#ffb38a', humanHi: '#8fd8ff', ink: '#f3f5ff', a0: '#7a6bff', a1: '#c75cf0', a2: '#ff6fb1', forest: '#0fa893'};
  const N = 620, PHI = 2.39996323;
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const dots = [];
  for (let i = 0; i < N; i++) dots.push({t: Math.sqrt((i + 0.5) / N), a: i * PHI, bot: rnd() < 0.42, ring: rnd() < 0.028, s: 0.75 + rnd() * 0.5, link: rnd() < 0.16});
  const sparks = [];
  for (let k = 0; k < 30; k++) sparks.push({d: dots[Math.floor(N * (0.45 + 0.55 * rnd()))], phase: rnd(), dur: 2.8 + rnd() * 2.6});
  const sprites = {};
  function sprite(kind, hex) {
    const id = kind + hex; if (sprites[id]) return sprites[id];
    const n = kind === 'halo' ? 64 : 40, c = document.createElement('canvas'); c.width = c.height = n;
    const x = c.getContext('2d'), rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(','), m = n / 2;
    if (kind === 'halo') { const gr = x.createRadialGradient(m, m, 0, m, m, m); gr.addColorStop(0, 'rgba(' + rgb + ',1)'); gr.addColorStop(0.32, 'rgba(' + rgb + ',.42)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = gr; x.fillRect(0, 0, n, n); }
    else { x.fillStyle = hex; x.beginPath(); x.arc(m, m, m - 1, 0, 2 * Math.PI); x.fill(); }
    return (sprites[id] = c);
  }
  let W = 0, H = 0, R = 0, RC = 0, layer = null, theta = 0, last = 0, raf = 0, shown = true;
  const place = (d) => RC * 1.35 + (R - RC * 1.35) * d.t;
  const spiral = (d, u) => { const rr = place(d) + (RC + 2 - place(d)) * u, aa = d.a + 0.8 * Math.pow(u, 1.4); return [rr * Math.cos(aa), rr * Math.sin(aa)]; };
  function build() {
    const box = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(2, Math.round(box.width * dpr)); H = Math.max(2, Math.round(box.height * dpr));
    cv.width = W; cv.height = H; R = Math.min(W, H) * 0.47; RC = R * 0.13;
    layer = document.createElement('canvas'); layer.width = W; layer.height = H;
    const x = layer.getContext('2d'); x.translate(W / 2, H / 2);
    x.lineWidth = Math.max(0.6, R * 0.0016);                       // faint links from some accounts to the core
    [[0, COL.human], [1, COL.bot]].forEach(([b, hex]) => {
      x.beginPath(); dots.forEach((d) => { if (d.link && +d.bot === b) { for (let k = 0; k <= 14; k++) { const p = spiral(d, k / 14); if (k) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); } } });
      x.strokeStyle = hex; x.globalAlpha = 0.2; x.stroke();
    });
    x.globalAlpha = 1; x.globalCompositeOperation = 'lighter';     // glow, then the dots
    dots.forEach((d) => { const r = R * 0.0125 * d.s, h = r * 3.4, p = [place(d) * Math.cos(d.a), place(d) * Math.sin(d.a)]; x.globalAlpha = 0.34; x.drawImage(sprite('halo', d.bot ? COL.bot : COL.human), p[0] - h, p[1] - h, 2 * h, 2 * h); });
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    dots.forEach((d) => { const r = R * 0.0125 * d.s, p = [place(d) * Math.cos(d.a), place(d) * Math.sin(d.a)]; x.drawImage(sprite('disc', d.bot ? COL.bot : COL.human), p[0] - r, p[1] - r, 2 * r, 2 * r);
      if (d.ring) { x.beginPath(); x.arc(p[0], p[1], r + R * 0.009, 0, 2 * Math.PI); x.strokeStyle = COL.ink; x.lineWidth = Math.max(1, R * 0.0035); x.stroke(); } });
    const gr = x.createLinearGradient(-RC, -RC, RC, RC); gr.addColorStop(0, COL.a0); gr.addColorStop(0.55, COL.a1); gr.addColorStop(1, COL.a2);   // the core
    x.beginPath(); x.arc(0, 0, RC, 0, 2 * Math.PI); x.fillStyle = '#0d1230'; x.fill(); x.lineWidth = Math.max(2, R * 0.009); x.strokeStyle = gr; x.shadowColor = 'rgba(169,139,255,.8)'; x.shadowBlur = R * 0.05; x.stroke(); x.shadowBlur = 0;
    for (let i = 0; i < 90; i++) { const rr = RC * 0.78 * Math.sqrt((i + 0.5) / 90), aa = i * PHI, r = R * 0.0058; x.drawImage(sprite('disc', COL.forest), rr * Math.cos(aa) - r, rr * Math.sin(aa) - r, 2 * r, 2 * r); }
  }
  function frame(now) {
    raf = 0;
    if (!reduce && now - last < 32) { raf = requestAnimationFrame(frame); return; }
    const dt = last ? Math.min(100, now - last) : 0; last = now;
    if (!reduce) theta += dt * 2 * Math.PI / 240000;                // one turn in four minutes
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
    g.translate(W / 2, H / 2); g.rotate(theta); g.drawImage(layer, -W / 2, -H / 2);
    if (!reduce) {
      g.globalCompositeOperation = 'lighter';
      sparks.forEach((s) => {
        const u = (now / 1000 / s.dur + s.phase) % 1, p = spiral(s.d, u), h = R * 0.03;
        g.globalAlpha = u < 0.12 ? u / 0.12 : u > 0.85 ? (1 - u) / 0.15 : 1;
        g.drawImage(sprite('halo', s.d.bot ? COL.botHi : COL.humanHi), p[0] - h, p[1] - h, 2 * h, 2 * h);
      });
      const pulse = (now / 2600) % 1;                               // a ring that breathes out of the core
      g.globalAlpha = 0.55 * (1 - pulse); g.globalCompositeOperation = 'source-over';
      g.beginPath(); g.arc(0, 0, RC * (1 + 0.45 * pulse), 0, 2 * Math.PI); g.strokeStyle = COL.a2; g.lineWidth = Math.max(1.5, R * 0.006); g.stroke();
      g.globalAlpha = 1;
      if (shown && !document.hidden) raf = requestAnimationFrame(frame);
    }
  }
  function start() { if (!raf) raf = requestAnimationFrame(frame); }
  build(); start();
  let rt = 0;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { build(); last = 0; start(); }, 150); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = 0; start(); } });
  if ('IntersectionObserver' in window) new IntersectionObserver((e) => { shown = e[0].isIntersecting; if (shown) { last = 0; start(); } }).observe(cv);
})();
