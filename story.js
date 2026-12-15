/* The five steps of the praxis framework as a scroll story.
   Every number is one that the praxis reports (Dinga, 2025, The George Washington University):
   Tables 4.1 and 4.2 (language ensemble), Sections 3.2 and 3.6 (Reddit accounts), Figure 4.3 (feature importance),
   Table 4.3 (cross-validation), Figure 4.4 and Table 4.5 (held-out test). Nothing here comes from later work. */
(function () {
  'use strict';
  const story = document.getElementById('story');
  if (!story) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NIGHT = {bot: '#f55a36', human: '#2a8ff0', botHi: '#ffb38a', humanHi: '#8fd8ff', ink: '#f3f5ff', muted: '#aab3d8', a0: '#7a6bff', a1: '#c75cf0', a2: '#ff6fb1', forest: '#0fa893', core: '#0d1230', glow: 0.34};
  const PRINT = {bot: '#d94a1c', human: '#1f6fd1', botHi: '#d94a1c', humanHi: '#1f6fd1', ink: '#1a1a1a', muted: '#555555', a0: '#5b4bdb', a1: '#9a3fd0', a2: '#c43f8f', forest: '#0b7a6b', core: '#ffffff', glow: 0};
  let printing = false, uid = 0;
  const pal = () => (printing ? PRINT : NIGHT);
  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function sv(tag, attrs, parent) { const n = document.createElementNS(NS, tag); Object.keys(attrs || {}).forEach((k) => n.setAttribute(k, attrs[k])); if (parent) parent.appendChild(n); return n; }
  const f3 = (v) => v.toFixed(3);
  function innerW(n) { const cs = getComputedStyle(n); return Math.max(0, n.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)); }

  /* ---- the values that the graphics draw ---- */
  const ENSEMBLE = [                                   // Table 4.1 (HC3 test set) and Table 4.2 (DAIGT V2)
    {m: ['Accuracy'], hc3: 0.965, daigt: 0.772},
    {m: ['Bot', 'precision'], hc3: 0.952, daigt: 0.717},
    {m: ['Bot', 'recall'], hc3: 0.935, daigt: 0.687},
    {m: ['Bot F1'], hc3: 0.944, daigt: 0.702},
    {m: ['AUC-ROC'], hc3: 0.994, daigt: 0.808},
  ];
  const FEATURES = [                                   // Figure 4.3, in rank order, with the definitions of Section 4.4
    ['Vocabulary diversity', 0.1573, 'unique words as a share of all words'],
    ['Flesch Reading Ease', 0.1019, 'readability of the comments'],
    ['Unique words', 0.0855, 'count of distinct words'],
    ['Short comment rate', 0.0809, 'ratio of brief comments'],
    ['Unique subreddits', 0.0747, 'number of distinct subreddits'],
    ['Short comment percentage', 0.0605, 'share of comments below a word threshold'],
    ['Top subreddit ratio', 0.0507, 'share of posts in the most frequented subreddit'],
    ['Repost percentage', 0.0503, 'share of content repeated across posts'],
    ['Repetition score', 0.0412, 'textual redundancy across comments'],
    ['Total words', 0.0361, 'total word count'],
    ['Gunning Fog Index', 0.0359, 'years of formal education needed to read the text'],
    ['Number of posts', 0.0319, 'total posts of the account'],
    ['Posts under 60 s apart', 0.0281, 'share of consecutive comments posted under 60 seconds apart'],
    ['Intervals under 60 s', 0.0213, 'share of all intervals between comments under 60 seconds'],
    ['Total activities', 0.0208, 'all posts, comments and replies'],
  ];
  const TRAIN = {bots: 62, humans: 57};                // Sections 3.2.3 and 3.6.1
  const TEST = {botAsBot: 670, botAsHuman: 33, humanAsHuman: 360, humanAsBot: 40, trees: 300};      // Figure 4.4; Section 4.3.1
  const MEASURES = [['Accuracy', 0.934], ['Precision', 0.944], ['Recall', 0.953], ['F1', 0.948], ['Macro F1', 0.930], ['AUC-ROC', 0.963]];   // Table 4.5

  /* ---- step 1: the language ensemble ---- */
  function drawEnsemble(host, o) {
    const flow = el('div', 'en-flow');
    ['Logistic regression · TF-IDF', 'MLP · TF-IDF', 'MLP · Sentence-BERT'].forEach((t, i) => { const c = el('span', 'en-chip', t); c.style.setProperty('--i', i); flow.appendChild(c); });
    const arrow = el('span', 'en-arrow', '→'); arrow.setAttribute('aria-hidden', 'true');
    const avg = el('span', 'en-avg', 'Average above 0.5: AI-generated'); avg.style.setProperty('--i', 3);
    flow.append(arrow, avg);
    const legend = el('div', 'legend');
    [['sw-focal', 'HC3 held-out test: 17,083 answers'], ['sw-soft', 'DAIGT V2, never seen in training: 44,868 essays']].forEach(([c, t]) => { const s = el('span', 'key'); s.append(el('i', c), document.createTextNode(t)); legend.appendChild(s); });
    host.append(flow, legend);
    const w = Math.max(280, innerW(host) || 560), room = o.stage ? host.clientHeight - flow.offsetHeight - legend.offsetHeight - 24 : Infinity;
    const h = Math.round(Math.max(230, Math.min(360, w * 0.58, room)));
    const m = {l: 34, r: 6, t: 24, b: 40}, iw = w - m.l - m.r, ih = h - m.t - m.b, id = 'stg' + (++uid);
    const svg = sv('svg', {class: 'chart', viewBox: `0 0 ${w} ${h}`, width: w, height: h, role: 'img', 'aria-label': 'Bar chart of accuracy, bot precision, bot recall, bot F1 and AUC-ROC of the language ensemble on the HC3 test set and on DAIGT V2'}, host);
    const gr = sv('linearGradient', {id, x1: 0, y1: 1, x2: 0, y2: 0}, sv('defs', {}, svg));
    [[0, pal().a0], [0.6, pal().a1], [1, pal().a2]].forEach(([s, c]) => sv('stop', {offset: s, 'stop-color': c}, gr));
    const y = (v) => m.t + ih * (1 - v);
    [0, 0.25, 0.5, 0.75, 1].forEach((v) => {
      sv('line', {x1: m.l, x2: w - m.r, y1: y(v), y2: y(v), class: v ? 'grid' : 'axis'}, svg);
      sv('text', {x: m.l - 6, y: y(v) + 4, 'text-anchor': 'end', class: 'tick'}, svg).textContent = v ? v.toFixed(2).replace(/0$/, '') : '0';
    });
    const gw = iw / ENSEMBLE.length, bw = Math.min(36, gw * 0.34);
    ENSEMBLE.forEach((d, i) => {
      const cx = m.l + gw * (i + 0.5);
      [['hc3', cx - bw - 2, `url(#${id})`], ['daigt', cx + 2, '']].forEach(([key, x, fill], j) => {
        const v = d[key], r = sv('rect', {x, y: y(v), width: bw, height: ih * v, rx: 3, class: 'bar grow ' + (j ? 'soft' : 'focal')}, svg);
        if (fill) r.setAttribute('fill', fill);
        r.style.setProperty('--i', i * 2 + j);
        const t = sv('text', {x: x + bw / 2, y: y(v) - 6, 'text-anchor': 'middle', class: 'val fade' + (j ? ' muted' : '')}, svg); t.textContent = f3(v); t.style.setProperty('--i', i * 2 + j);
      });
      const lab = sv('text', {x: cx, y: h - m.b + 16, 'text-anchor': 'middle', class: 'xlab'}, svg);
      d.m.forEach((line, k) => { const ts = sv('tspan', {x: cx, dy: k ? 13 : 0}, lab); ts.textContent = line; });
    });
  }

  /* ---- step 2: the flagged share of one account (an illustration) ---- */
  function drawFlagged(host) {
    const wrap = el('div', 'fl'), acc = el('div', 'fl-acc'), grid = el('div', 'fl-grid'), lit = new Set([2, 9, 13, 21, 26, 34, 40, 47]);
    for (let i = 0; i < 50; i++) { const s = el('span', lit.has(i) ? 'is-flag' : ''); s.style.setProperty('--i', i); grid.appendChild(s); }
    grid.setAttribute('role', 'img'); grid.setAttribute('aria-label', 'Fifty comments of one account, eight of them flagged as AI-generated');
    const read = el('div', 'fl-read'); read.append(el('span', 'fl-big', '16%'), el('span', 'fl-sub', 'flagged share'), el('span', 'fl-note', '8 of 50 comments flagged'));
    acc.append(grid, read);
    const scale = el('div', 'fl-scale'), track = el('div', 'fl-track');
    [['z-human', 0, 5], ['z-none', 5, 70], ['z-bot', 75, 25]].forEach(([c, l, w], i) => { const z = el('span', 'fl-zone ' + c); z.style.left = l + '%'; z.style.width = w + '%'; z.style.setProperty('--i', i); track.appendChild(z); });
    const mark = el('span', 'fl-mark'); mark.style.left = '80%'; mark.appendChild(el('b', '', 'this account')); track.appendChild(mark);
    const ticks = el('div', 'fl-ticks');
    [['1%', 5], ['15%', 75], ['20%', 100]].forEach(([t, x]) => { const s = el('span', '', t); s.style.left = x + '%'; ticks.appendChild(s); });
    const zones = el('div', 'fl-zones');
    [['k-human', 'Likely human: 1% or less'], ['k-none', 'Left out'], ['k-bot', 'Suspected bot: 15% or more']].forEach(([c, t]) => { const s = el('span', 'key'); s.append(el('i', c), document.createTextNode(t)); zones.appendChild(s); });
    scale.append(el('div', 'fl-title', 'Flagged share, 0% to 20%'), track, ticks, zones);
    wrap.append(acc, scale); host.appendChild(wrap);
  }

  /* ---- step 4: the 15 highest-ranked features ---- */
  function drawFeatures(host) {
    const list = el('ol', 'ft'), tip = el('div', 'tip'); tip.hidden = true;
    list.setAttribute('aria-label', 'The 15 highest-ranked behavioral features in rank order');
    FEATURES.forEach(([name, imp, def], i) => {
      const li = el('li', 'ft-row'), track = el('span', 'ft-track'), bar = el('span', 'ft-bar' + (i ? '' : ' is-top'));
      li.style.setProperty('--i', i); bar.style.width = (100 * imp / FEATURES[0][1]).toFixed(1) + '%'; track.appendChild(bar);
      li.append(el('span', 'ft-rank', String(i + 1)), el('span', 'ft-name', name), track);
      li.addEventListener('mouseenter', () => { tip.textContent = name + ': ' + def; tip.hidden = false; tip.style.top = (li.offsetTop + li.offsetHeight + 4) + 'px'; tip.style.left = Math.max(0, track.offsetLeft) + 'px'; });
      li.addEventListener('mouseleave', () => { tip.hidden = true; });
      list.appendChild(li);
    });
    host.append(list, tip);
  }

  /* ---- step 5: the schematic of a random forest ---- */
  function drawForest(host, o) {
    const leafSets = [[1, 1, 0, 1, 0, 0, 1, 0], [1, 0, 1, 1, 0, 1, 0, 0], [0, 1, 1, 1, 1, 0, 0, 0]], hot = [1, 3, 6], P = pal();
    const rf = el('div', 'rf'), left = el('div', 'rf-left'), trees = el('div', 'rf-trees');
    const at = (L, i) => [(i + 0.5) * 124 / 2 ** L, 10 + L * 31];
    leafSets.forEach((leaves, t) => {
      const svg = sv('svg', {viewBox: '0 0 124 114', class: 'rf-tree', 'aria-hidden': 'true'}, trees), path = [0, 1, 2, 3].map((L) => hot[t] >> (3 - L));
      for (let L = 0; L < 3; L++) for (let i = 0; i < 2 ** L; i++) [0, 1].forEach((s) => { const a = at(L, i), b = at(L + 1, 2 * i + s); const ln = sv('line', {x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'fade', stroke: P.forest, 'stroke-width': 1.5, 'stroke-opacity': 0.8}, svg); ln.style.setProperty('--i', 2 * L + t); });
      const d = 'M' + path.map((i, L) => at(L, i).join(',')).join('L');
      sv('path', {d, pathLength: 1, class: 'draw glowline', fill: 'none', stroke: P.ink, 'stroke-width': 2.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, svg);
      if (o.live) { const run = sv('path', {d, pathLength: 1, class: 'run'}, svg); run.style.animationDelay = (1.6 + 0.7 * t) + 's'; }
      for (let L = 0; L < 3; L++) for (let i = 0; i < 2 ** L; i++) { const c = at(L, i), on = path[L] === i; const n = sv('circle', {cx: c[0], cy: c[1], r: 3.9, class: 'fade', fill: on ? P.ink : P.core, stroke: on ? P.ink : P.forest, 'stroke-width': 1.4}, svg); n.style.setProperty('--i', 2 * L + t); }
      leaves.forEach((bot, i) => {
        const c = at(3, i), on = i === hot[t], color = bot ? P.bot : P.human;
        if (on) { const halo = sv('rect', {x: c[0] - 7.5, y: c[1] - 7.5, width: 15, height: 15, rx: 4, class: 'leaf-halo', fill: color}, svg); halo.style.animationDelay = (1.6 + 0.7 * t) + 's'; }
        const r = sv('rect', {x: c[0] - 4.5, y: c[1] - 4.5, width: 9, height: 9, rx: 2.2, class: 'fade', fill: color, stroke: on ? P.ink : 'none', 'stroke-width': 1.3}, svg); r.style.setProperty('--i', 6 + t);
      });
    });
    left.append(trees, el('div', 'cap', 'Each tree splits on behavioral features'));
    const flow = el('div', 'rf-flow'), track = el('span', 'rf-track'), bar = el('span', 'rf-prob'), call = el('div', 'rf-call');
    bar.style.width = (100 * hot.filter((leaf, t) => leafSets[t][leaf]).length / hot.length).toFixed(1) + '%'; track.appendChild(bar);
    [['k-bot', 'bot'], ['k-human', 'human']].forEach(([c, n], i) => { if (i) call.appendChild(el('span', 'cap', 'or')); const s = el('span', 'key'); s.append(el('i', c), el('b', '', n)); call.appendChild(s); });
    flow.append(el('div', 'cap', 'Probability of the class bot'), track, el('div', 'rf-down'), el('div', 'cap', 'Call of the forest'), call);
    rf.append(left, el('div', 'rf-link'), flow); rf.setAttribute('role', 'img');
    rf.setAttribute('aria-label', 'Schematic of a random forest: three decision trees that split on behavioral features, each with a highlighted path to a leaf of the class bot or human; the trees give the probability of the class bot, and the forest calls bot or human');
    host.appendChild(rf);
    rf.classList.toggle('is-stacked', flow.offsetTop > left.offsetTop + 4);
  }

  /* ---- steps 3 and the result: accounts as glowing dots on a canvas ---- */
  const SPR = {};
  function sprite(kind, hex) {
    const key = kind + hex; if (SPR[key]) return SPR[key];
    const n = kind === 'halo' ? 64 : 40, c = document.createElement('canvas'); c.width = c.height = n;
    const x = c.getContext('2d'), rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(','), mid = n / 2;
    if (kind === 'halo') { const g = x.createRadialGradient(mid, mid, 0, mid, mid, mid); g.addColorStop(0, 'rgba(' + rgb + ',1)'); g.addColorStop(0.32, 'rgba(' + rgb + ',.42)'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); }
    else { x.fillStyle = hex; x.beginPath(); x.arc(mid, mid, mid - 1, 0, 2 * Math.PI); x.fill(); }
    return (SPR[key] = c);
  }
  let seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const disk = (n, c, cx, cy) => Array.from({length: n}, (_, i) => { const r = c * Math.sqrt(i + 0.5), a = i * 2.39996323; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });

  function trainingSpec() {
    seed = 7;
    const nodes = [];
    disk(TRAIN.humans, 15.5, -230, -10).forEach((p) => nodes.push({x: p[0], y: p[1], r: 6.6, c: 'human'}));
    disk(TRAIN.bots, 15.5, 230, -10).forEach((p) => nodes.push({x: p[0], y: p[1], r: 6.6, c: 'bot'}));
    return {w: 800, h: 620, nodes, links: [], sparks: [], core: null, from: [0, -10],
      nv: {w: 780, h: 290, cy: -10, top: '119 training accounts', sides: [['57 likely humans', '1% or less flagged'], ['62 suspected bots', '15% or more flagged']]},
      labels: [{x: 0, y: -235, text: '119 training accounts', cls: 'big'},
        {x: -230, y: 175, text: '57 likely humans', cls: 'strong'}, {x: -230, y: 202, text: '1% or less flagged'},
        {x: 230, y: 175, text: '62 suspected bots', cls: 'strong'}, {x: 230, y: 202, text: '15% or more flagged'}],
      label: '119 training accounts: 57 likely humans with 1% or less of their comments flagged, and 62 suspected bots with 15% or more flagged'};
  }
  function resultsSpec() {
    seed = 11;
    const nodes = [], links = [], sparks = [], CY = -20, C = 7.0;
    const side = (cx, nRight, nWrong, rightKind, wrongKind, callKind) => {
      const pts = disk(nRight + nWrong, C, cx, CY), kinds = shuffle(Array(nRight).fill(0).concat(Array(nWrong).fill(1)));
      pts.forEach((p, i) => {
        const wrong = kinds[i] === 1, n = {x: p[0], y: p[1], r: 4.4, c: wrong ? wrongKind : rightKind, ring: wrong};
        nodes.push(n);
        if (i % 9 === 0) {
          const a = [Math.sign(cx) * 52, CY], b = [p[0], p[1]], mid = [(a[0] + b[0]) / 2, CY + (b[1] - CY) * 0.15], line = [];
          for (let k = 0; k <= 14; k++) { const t = k / 14, u = 1 - t; line.push([u * u * a[0] + 2 * u * t * mid[0] + t * t * b[0], u * u * a[1] + 2 * u * t * mid[1] + t * t * b[1]]); }
          links.push({pts: line, color: callKind});
          if (i % 27 === 0) sparks.push({pts: line, color: callKind + 'Hi', dur: 2.4 + rnd() * 1.6, phase: rnd()});
        }
      });
    };
    side(-290, TEST.humanAsHuman, TEST.botAsHuman, 'human', 'bot', 'human');
    side(290, TEST.botAsBot, TEST.humanAsBot, 'bot', 'human', 'bot');
    const ch = TEST.humanAsHuman + TEST.botAsHuman, cb = TEST.botAsBot + TEST.humanAsBot;
    return {w: 1000, h: 640, nodes, links, sparks, core: {x: 0, y: CY, r: 48, trees: TEST.trees}, from: [0, CY],
      nv: {w: 990, h: 410, cy: CY, top: 'Random forest of ' + TEST.trees + ' trees, at the center', sides: [['Called human', ch.toLocaleString('en-US') + ' accounts'], ['Called bot', cb.toLocaleString('en-US') + ' accounts']]},
      labels: [{x: 0, y: CY - 70, text: 'Random forest', cls: 'strong'}, {x: 0, y: CY + 78, text: TEST.trees + ' trees'},
        {x: -290, y: 236, text: 'Called human', cls: 'strong'}, {x: -290, y: 261, text: ch.toLocaleString('en-US') + ' accounts'},
        {x: 290, y: 236, text: 'Called bot', cls: 'strong'}, {x: 290, y: 261, text: cb.toLocaleString('en-US') + ' accounts'}],
      label: 'The forest on 1,103 held-out accounts: it called 393 accounts human, 360 likely humans and 33 bots, and 710 accounts bot, 670 bots and 40 likely humans'};
  }

  function dotScene(host, spec, o, below) {
    const box = el('div', 'dots'), cv = el('canvas', 'dots-cv'), vw = o.stage || !spec.nv ? {w: spec.w, h: spec.h, cy: 0} : spec.nv;
    box.setAttribute('role', 'img'); box.setAttribute('aria-label', spec.label); box.appendChild(cv);
    if (vw === spec.nv) {
      const top = el('p', 'dots-top', vw.top), sides = el('div', 'dots-sides');
      vw.sides.forEach(([a, b]) => { const s = el('p', 'dots-side'); s.append(el('b', '', a), el('span', '', b)); sides.appendChild(s); });
      host.append(top, box, sides);
    } else {
      const over = sv('svg', {viewBox: `${-spec.w / 2} ${-spec.h / 2} ${spec.w} ${spec.h}`, class: 'dots-over', 'aria-hidden': 'true'}, box);
      spec.labels.forEach((L) => { sv('text', {x: L.x, y: L.y, 'text-anchor': 'middle', class: L.cls || ''}, over).textContent = L.text; });
      host.appendChild(box);
    }
    if (below) host.appendChild(below);
    const room = o.stage ? host.clientHeight - (below ? below.offsetHeight + 12 : 0) : Infinity;
    let bw = innerW(host) || 640, bh = bw * vw.h / vw.w; if (bh > room) { bh = Math.max(200, room); bw = bh * vw.w / vw.h; }   // a hidden figure (before print) has no width yet
    box.style.width = bw + 'px'; box.style.aspectRatio = vw.w + ' / ' + vw.h;
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.max(2, Math.round(bw * dpr)), H = Math.max(2, Math.round(bh * dpr)), k = W / vw.w;
    cv.width = W; cv.height = H;
    const g = cv.getContext('2d'), P = pal(), live = o.live, T = live ? 1050 : 0, wave = live ? 520 : 0, t0 = performance.now();
    const view = (x) => x.setTransform(k, 0, 0, k, W / 2, H / 2 - vw.cy * k);
    const far = spec.nodes.map((n) => Math.min(1, Math.hypot(n.x - spec.from[0], n.y - spec.from[1]) / 420));
    function paint(x, prog, ringA) {
      view(x);
      if (spec.links.length && ringA > 0) {
        ['human', 'bot'].forEach((c) => { x.beginPath(); spec.links.forEach((l) => { if (l.color !== c) return; l.pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); }); x.strokeStyle = P[c]; x.globalAlpha = 0.2 * ringA; x.lineWidth = 0.9; x.stroke(); });
        x.globalAlpha = 1;
      }
      if (spec.core) {
        const c = spec.core, gr = x.createLinearGradient(c.x - c.r, c.y - c.r, c.x + c.r, c.y + c.r); gr.addColorStop(0, P.a0); gr.addColorStop(0.55, P.a1); gr.addColorStop(1, P.a2);
        x.beginPath(); x.arc(c.x, c.y, c.r, 0, 2 * Math.PI); x.fillStyle = P.core; x.fill(); x.lineWidth = 3; x.strokeStyle = gr;
        if (P.glow) { x.shadowColor = 'rgba(169,139,255,.85)'; x.shadowBlur = 18 * k; } x.stroke(); x.shadowBlur = 0;
        disk(c.trees, (c.r - 6) / Math.sqrt(c.trees), c.x, c.y).forEach((p) => x.drawImage(sprite('disc', P.forest), p[0] - 1.6, p[1] - 1.6, 3.2, 3.2));
      }
      const pos = spec.nodes.map((n, i) => {
        const q = prog >= 1 ? 1 : d3ease(Math.max(0, Math.min(1, (prog * (T + wave) - wave * far[i]) / (T || 1))));
        return [spec.from[0] + (n.x - spec.from[0]) * q, spec.from[1] + (n.y - spec.from[1]) * q, n.r * q, q];
      });
      if (P.glow) { x.globalCompositeOperation = 'lighter'; spec.nodes.forEach((n, i) => { const p = pos[i], h = p[2] * 3.3; if (h > 0.1) { x.globalAlpha = P.glow * p[3]; x.drawImage(sprite('halo', P[n.c]), p[0] - h, p[1] - h, 2 * h, 2 * h); } }); x.globalCompositeOperation = 'source-over'; }
      spec.nodes.forEach((n, i) => { const p = pos[i]; if (p[2] > 0.1) { x.globalAlpha = p[3]; x.drawImage(sprite('disc', P[n.c]), p[0] - p[2], p[1] - p[2], 2 * p[2], 2 * p[2]); } });
      if (ringA > 0) { x.globalAlpha = ringA; x.strokeStyle = P.ink; x.lineWidth = 1.4; spec.nodes.forEach((n) => { if (n.ring) { x.beginPath(); x.arc(n.x, n.y, n.r + 2.6, 0, 2 * Math.PI); x.stroke(); } }); }
      x.globalAlpha = 1;
    }
    const d3ease = (t) => 1 - Math.pow(1 - t, 3);
    let rest = null, last = 0, shown = true;
    if ('IntersectionObserver' in window) new IntersectionObserver((e) => { shown = e[0].isIntersecting; if (shown) go(); }).observe(box);
    let raf = 0;
    function frame(now) {
      raf = 0; if (!box.isConnected) return;
      const prog = T ? Math.min(1, (now - t0) / (T + wave)) : 1, ringA = T ? Math.max(0, Math.min(1, (now - t0 - T - wave * 0.6) / 500)) : 1;
      if (prog < 1 || ringA < 1) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); paint(g, prog, ringA); raf = requestAnimationFrame(frame); return; }
      if (!rest) { rest = document.createElement('canvas'); rest.width = W; rest.height = H; paint(rest.getContext('2d'), 1, 1); }
      if (!live || !spec.sparks.length) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.drawImage(rest, 0, 0); return; }
      if (now - last < 32) { raf = requestAnimationFrame(frame); return; }
      last = now; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.drawImage(rest, 0, 0); view(g);
      g.globalCompositeOperation = 'lighter';
      spec.sparks.forEach((s) => { const u = (now / 1000 / s.dur + s.phase) % 1, f = u * (s.pts.length - 1), i = Math.min(s.pts.length - 2, Math.floor(f)), q = f - i, px = s.pts[i][0] + (s.pts[i + 1][0] - s.pts[i][0]) * q, py = s.pts[i][1] + (s.pts[i + 1][1] - s.pts[i][1]) * q; g.globalAlpha = u < 0.12 ? u / 0.12 : u > 0.82 ? (1 - u) / 0.18 : 1; g.drawImage(sprite('halo', P[s.color]), px - 9, py - 9, 18, 18); });
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
      if (shown && !document.hidden) raf = requestAnimationFrame(frame);
    }
    function go() { if (!raf && box.isConnected) raf = requestAnimationFrame(frame); }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) go(); });
    if (live) go(); else frame(performance.now());   // drawn at once when still, so that print has the picture
  }

  function drawTraining(host, o) { dotScene(host, trainingSpec(), o, legendOf([['k-bot', 'suspected bot'], ['k-human', 'likely human']])); }
  function drawResults(host, o) {
    const below = el('div', 'res-below'), tiles = el('div', 'res-tiles');
    MEASURES.forEach(([n, v], i) => { const t = el('div', 'res-tile'); t.style.setProperty('--i', i); t.append(el('b', '', f3(v)), el('span', '', n)); tiles.appendChild(t); });
    below.append(legendOf([['k-bot', 'B0tRank bot'], ['k-human', 'likely human'], ['k-ring', 'called wrongly']]), tiles);
    dotScene(host, resultsSpec(), o, below);
  }
  function legendOf(items) { const l = el('div', 'legend'); items.forEach(([c, t]) => { const s = el('span', 'key'); s.append(el('i', c), document.createTextNode(t)); l.appendChild(s); }); return l; }

  const SCENES = {
    ensemble: {draw: drawEnsemble, cap: 'Measures of the language ensemble. Praxis, Tables 4.1 and 4.2.'},
    flagged: {draw: drawFlagged, cap: 'Illustration of one account with 50 comments. The two limits are those of the praxis.'},
    training: {draw: drawTraining, cap: 'Each dot is one training account; where it sits carries no information.'},
    features: {draw: drawFeatures, cap: 'The 15 highest-ranked of the 26 features. Bar length: importance in the random forest (praxis, Figure 4.3).'},
    forest: {draw: drawForest, cap: 'Schematic with three trees; the forest of the praxis has 300. Splits and leaves are illustrative.'},
    results: {draw: drawResults, cap: 'Each dot is one held-out account, colored by its label; where it sits carries no information. Praxis, Figure 4.4 and Table 4.5.'},
  };

  function render(host, name, o) {
    host.replaceChildren();
    const scene = el('div', 'scene' + (o.live ? ' is-live' : '')); host.appendChild(scene);
    if (o.stage) scene.style.height = '100%';
    SCENES[name].draw(scene, o);
    return scene;
  }

  /* ---- the pinned graphic on wide screens, one figure per chapter on narrow screens and in print ---- */
  const chapters = Array.from(story.querySelectorAll('.chapter')), figs = Array.from(story.querySelectorAll('.fig'));
  const body = document.getElementById('stage-body'), head = document.getElementById('stage-step'), cap = document.getElementById('stage-cap'), dots = Array.from(story.querySelectorAll('.stage-dots li'));
  const wideQ = window.matchMedia('(min-width: 901px)');
  let active = -1, mode = '';
  const drawn = new WeakSet();
  function stage(i, animate) {
    const c = chapters[i]; if (!c || !body) return;
    head.textContent = c.dataset.head; cap.textContent = SCENES[c.dataset.scene].cap;
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    render(body, c.dataset.scene, {stage: true, live: animate && !reduce});
  }
  function activate(i) {
    if (i === active || i < 0) return;
    active = i; chapters.forEach((c, k) => c.classList.toggle('is-active', k === i));
    if (mode === 'wide') stage(i, true);
  }
  function fig(f, animate) { render(f, f.dataset.scene, {stage: false, live: animate && !reduce && !printing}); drawn.add(f); }
  function arrange() {
    const next = printing ? 'print' : wideQ.matches ? 'wide' : 'narrow';
    if (next === mode) return; mode = next;
    story.classList.toggle('is-wide', mode === 'wide');
    if (mode === 'wide') { if (active < 0) activate(0); else stage(active, false); }
    else { body && body.replaceChildren(); figs.forEach((f) => { if (mode === 'print' || drawn.has(f)) fig(f, false); }); }
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) activate(chapters.indexOf(e.target)); }), {rootMargin: '-45% 0px -50% 0px'});
    chapters.forEach((c) => io.observe(c));
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting && mode === 'narrow' && !drawn.has(e.target)) fig(e.target, true); }), {rootMargin: '0px 0px -12% 0px'});
    figs.forEach((f) => seen.observe(f));
  } else { chapters.forEach((c) => c.classList.add('is-active')); figs.forEach((f) => fig(f, false)); }
  arrange();
  let rt = 0, lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      const before = mode; arrange();
      if (before === mode && window.innerWidth !== lastW) { if (mode === 'wide') stage(active, false); else figs.forEach((f) => { if (drawn.has(f)) fig(f, false); }); }
      lastW = window.innerWidth;
    }, 200);
  });
  window.addEventListener('beforeprint', () => { printing = true; arrange(); });
  window.addEventListener('afterprint', () => { printing = false; arrange(); });
})();
