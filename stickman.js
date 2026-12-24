/* Stickman companion. To remove him: delete this file and its <script> line in index.html. */
(() => {
  const D = window.PORTFOLIO || { tiers: [], projects: [], socials: [], games: [], uids: [], motto: [] };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = () => matchMedia('(pointer: coarse)').matches || innerWidth < 700;
  const pick = a => a[Math.random() * a.length | 0];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  document.head.insertAdjacentHTML('beforeend', `<style>
  #sm-c{position:fixed;inset:0;width:100%;height:100%;z-index:650;pointer-events:none}
  #sm-hit{position:fixed;z-index:651;width:46px;background:none;border:0;cursor:grab;touch-action:none}
  #sm-say{position:fixed;z-index:652;max-width:210px;padding:.5rem .7rem;background:#06110c;border:1px solid var(--g,#00f083);border-radius:12px;color:#e6fff2;font:600 .85rem/1.35 Rajdhani,sans-serif;pointer-events:none;opacity:0;transition:opacity .2s}
  #sm-say.on{opacity:1}
  #sm-chat{position:fixed;z-index:660;right:16px;bottom:16px;width:320px;max-height:min(430px,70dvh);display:flex;flex-direction:column;background:#050b08f5;border:1px solid var(--g,#00f083);border-radius:14px;box-shadow:0 0 40px #00f08333;font:500 .95rem/1.4 Rajdhani,sans-serif;color:#e6fff2}
  #sm-chat[hidden],#sm-c[hidden]{display:none}
  #sm-chat header{display:flex;justify-content:space-between;padding:.6rem .8rem;border-bottom:1px solid #00f08333;font-weight:700;color:var(--g,#00f083)}
  #sm-chat button,#sm-toggle{font:inherit;color:inherit;background:none;border:1px solid #00f08344;border-radius:99px;padding:.25rem .65rem;cursor:pointer}
  #sm-log{flex:1;overflow:auto;padding:.7rem;display:flex;flex-direction:column;gap:.45rem;overscroll-behavior:contain}
  #sm-log p{max-width:85%;padding:.4rem .65rem;border-radius:10px;background:#0f2118;white-space:pre-line}
  #sm-log p.me{align-self:flex-end;background:var(--g,#00f083);color:#02130a}
  #sm-chips{display:flex;flex:none;overflow-x:auto;scrollbar-width:none;gap:.4rem;padding:0 .7rem .5rem}
  #sm-chips button{flex:none;font-size:.8rem}
  #sm-chat form{display:flex;gap:.5rem;padding:.6rem;border-top:1px solid #00f08333}
  #sm-chat input{flex:1;min-width:0;background:#000;border:1px solid #00f08344;border-radius:8px;color:#fff;padding:.5rem;font:inherit;font-size:16px}
  #sm-toggle{position:fixed;z-index:655;left:12px;bottom:12px;background:#050b08;font-size:.8rem}
  #sm-toggle.sm-hint{animation:sm-pop .6s cubic-bezier(.2,1.6,.4,1) both,sm-ring 1.2s .6s 4}
  #sm-toggle.sm-hint::after{content:"Tap to meet my assistant";position:absolute;left:0;bottom:calc(100% + 8px);white-space:nowrap;padding:.3rem .6rem;border-radius:8px;background:var(--g,#00f083);color:#02130a;font-weight:700;animation:sm-tip 6s both;pointer-events:none}
  @keyframes sm-pop{from{opacity:0;transform:translateY(30px) scale(.4)}}
  @keyframes sm-ring{from{box-shadow:0 0 0 0 rgba(0,240,131,.8)}to{box-shadow:0 0 0 16px rgba(0,240,131,0)}}
  @keyframes sm-tip{0%{opacity:0;transform:translateY(8px)}10%,85%{opacity:1;transform:none}100%{opacity:0;visibility:hidden}}
  @media(prefers-reduced-motion:reduce){#sm-toggle.sm-hint,#sm-toggle.sm-hint::after{animation:none}}
  @media(max-width:700px){#sm-chat{left:8px;right:8px;bottom:8px;width:auto;max-height:46dvh}#sm-say{max-width:170px;font-size:.78rem}}
  </style>`);
  document.body.insertAdjacentHTML('beforeend', `<canvas id="sm-c" aria-hidden="true"></canvas>
  <button id="sm-hit" aria-label="Talk to the stickman"></button><div id="sm-say" role="status"></div>
  <div id="sm-chat" hidden><header>Ciel, Fool's assistant<button id="sm-x">Close</button></header><div id="sm-log" aria-live="polite"></div><div id="sm-chips"></div>
  <form><input placeholder="Ask me about Fool" aria-label="Message" autocomplete="off"><button>Send</button></form></div>
  <button id="sm-toggle" type="button"></button>`);
  const $ = id => document.getElementById(id);
  const cv = $('sm-c'), g = cv.getContext('2d'), hit = $('sm-hit'), bubble = $('sm-say'), chat = $('sm-chat'), log = $('sm-log');

  /* ---------- body and world ---------- */
  const S = { x: 60, y: -60, vx: 0, vy: 0, dir: 1, state: 'fall', t: 0, until: 0, on: null, goal: null, held: false, on3d: true, follow: false, px: 0, flip: 0, squash: 0, phase: 0, face: 1, speed: 0, fast: 1.35 };
  let size = 1;
  const resize = () => {
    const r = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * r; cv.height = innerHeight * r; g.setTransform(r, 0, 0, r, 0, 0);
    size = phone() ? .82 : 1.05;
  };
  addEventListener('resize', resize); resize();

  /* walls: he stays clear of the page edges, the side dots and the chat box */
  const bounds = () => {
    let right = innerWidth - (phone() ? 30 : 70);
    if (!chat.hidden && innerWidth > 700) right = innerWidth - 380;
    return [34, Math.max(60, right)];
  };
  const floor = () => !chat.hidden && innerWidth <= 700 ? chat.getBoundingClientRect().top - 2 : innerHeight - 6;
  const ledges = () => [...document.querySelectorAll('.btn,.pc,.gm,.lk,.stat,.chat')]
    .map(el => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.width > 56 && r.top > 150 && r.top < floor() - 40 && r.right - 16 > bounds()[0] && r.left + 16 < bounds()[1]);
  const set = (state, secs = 2) => { S.state = state; S.t0 = S.t; S.until = S.t + secs; };
  const jump = (v = 400, vx = 0) => { puff(S.x, S.y, 8); S.on = null; S.vy = -v; S.vx = vx; set('jump', 2); };
  const climbTo = l => {
    const [lo, hi] = bounds(), dir = S.x < l.r.left + l.r.width / 2 ? 1 : -1;
    const x = clamp(dir > 0 ? l.r.left + 18 : l.r.right - 18, lo, hi);
    S.goal = { el: l.el, x, stand: clamp(x - dir * 46, lo, hi) }; set('walk', 9);
  };
  const GESTURES = ['idle', 'juggle', 'sleep', 'slash', 'phone', 'meditate', 'skate', 'wave', 'dance', 'sit', 'think', 'cheer', 'bow', 'salute', 'shrug', 'dab', 'pushup', 'point', 'flip', 'jump'];
  const perform = (state, secs = 3) => {
    S.goal = null;
    if (state === 'jump') jump(); else if (state === 'flip') { jump(460); set('flip', 2); } else set(state, secs);
  };
  const decide = () => {
    const spots = ledges().filter(l => l.r.top < S.y - 70), roll = Math.random(), [lo, hi] = bounds();
    if (spots.length && roll < .3) climbTo(pick(spots));
    else if (roll < .55) { S.goal = { x: lo + Math.random() * (hi - lo) }; set(roll < .46 ? 'walk' : 'run', 8); }
    else if (roll < .62 && S.on) jump(260, S.dir * 110);
    else perform(pick(GESTURES), 2.5 + Math.random() * 2);
  };

  const land = y => { if (S.vy > 250) puff(S.x, y, 10); S.y = y; S.squash = Math.min(1, S.vy / 700); S.vy = S.vx = 0; S.flip = 0; set('idle', .8); };
  const update = dt => {
    S.t += dt; S.squash *= .86;
    if (S.held) return;
    const [lo, hi] = bounds();
    if (S.state === 'throw' || S.state === 'climb') {
      const G = S.goal, r = G?.el.getBoundingClientRect();
      if (!r || r.top < 100 || r.top > floor() || G.x < r.left || G.x > r.right) { S.goal = null; set('fall'); return; }
      const d = Math.max(30, S.y - r.top);
      if (S.state === 'throw') {
        if (S.t - S.t0 > 2.7) {
          G.from = S.y; G.clock = 0; G.swing = Math.asin(clamp((S.x + 10 * size * S.dir - G.x) / d, -.6, .6));
          set('climb', 60); say(pick(['Rope is tight. Hup!', 'Holds my weight. Going up.']), 2);
        }
        return;
      }
      G.clock += dt * S.fast;
      /* pendulum: a big first swing that settles */
      G.angle = G.swing * Math.cos(G.clock * 3.2) * Math.exp(-G.clock * .55) + Math.sin(G.clock * 2) * .05;
      if (G.clock > 1.1) S.y -= Math.max(0, Math.sin((G.clock - 1.1) * 4.6)) * 96 * S.fast * dt;
      S.x = G.x - 10 * size * S.dir + Math.sin(G.angle) * d;
      if (S.y <= r.top + 8) {
        puff(G.x, r.top, 8); S.y = r.top; S.on = G.el; S.x = clamp(G.x + S.dir * 6, r.left + 16, r.right - 16); S.goal = null;
        S.squash = .8; perform('cheer', 2.5); say(pick(['Made it!', 'Like a real cowboy.', 'Top of the world.']));
      }
      return;
    }
    if (S.on) {
      const r = S.on.getBoundingClientRect();
      if (r.top < 100 || r.top > floor() || S.x < r.left - 4 || S.x > r.right + 4) { S.on = null; set('fall'); }
      else S.y = r.top;
    }
    if (!S.on && (S.y < floor() - 1 || S.vy < 0)) {
      const before = S.y;
      S.vy += 900 * dt; S.y += S.vy * dt; S.x = clamp(S.x + S.vx * dt, lo, hi);
      if (S.state === 'flip') S.flip += dt * 7;
      const l = S.vy > 0 && ledges().find(({ r }) => S.x > r.left && S.x < r.right && before <= r.top && S.y >= r.top);
      if (l) { S.on = l.el; land(l.r.top); } else if (S.y >= floor()) land(floor());
      return;
    }
    if (!S.on) S.y = floor();
    if (S.follow && !['jump', 'flip', 'throw', 'climb'].includes(S.state) && Math.abs(S.px - S.x) > 50) { S.goal = { x: S.px }; if (S.state !== 'run') set('run', 5); }
    if (S.state === 'skate') {
      S.x += S.dir * 150 * dt; if (S.x >= hi) S.dir = -1; if (S.x <= lo) S.dir = 1;
      if (S.t > S.until) set('idle', 1);
    } else if ((S.state === 'walk' || S.state === 'run') && S.goal) {
      const target = clamp(S.goal.stand ?? S.goal.x, lo, hi), gap = target - S.x, speed = S.state === 'run' ? 150 : 46;
      S.speed += (speed - S.speed) * Math.min(1, dt * 5);
      if (S.t > S.until) { S.goal = null; set('idle', 1); }
      else if (Math.abs(gap) > 3) { S.dir = gap > 0 ? 1 : -1; S.x += S.dir * Math.min(Math.abs(gap), Math.min(S.speed, 14 + Math.abs(gap) * 3) * dt); }
      else if (S.goal.el && S.goal.el.getBoundingClientRect().top < S.y - 60) { S.dir = S.goal.x >= S.x ? 1 : -1; set('throw', 9); say('Yeehaw! Watch this throw.', 2); }
      else { S.goal = null; set('idle', 1); }
    } else { S.speed = 0; if (S.t > S.until) decide(); }
    S.x = clamp(S.x, lo, hi);
  };

  /* ---------- animation: place the hands and feet, then work out knees and elbows ---------- */
  const ease = u => u * u * (3 - 2 * u);
  /* one foot over a step cycle: planted and sliding back under him, then lifted forward */
  const step = (u, stride, duty, lift) => {
    u = ((u % 1) + 1) % 1;
    if (u < duty) return [stride / 2 - stride * u / duty, 0];
    const k = (u - duty) / (1 - duty);
    return [-stride / 2 + stride * ease(k), -Math.sin(Math.PI * k) * lift];
  };
  /* rig = hip, neck, left foot, right foot, left hand, right hand (facing right, ground is 0) */
  const rig = () => crouch(basePose());
  const crouch = v => { const d = S.squash * 7; v[1] += d; v[3] += d; v[9] += d; v[11] += d; return v; };
  const basePose = () => {
    const s = S.held || S.state === 'fall' ? 'fall' : S.state, t = reduce ? 0 : S.t;
    const w = Math.sin(t * 8), b = Math.sin(t * 2.2);
    const R = (hip, neck, f1, f2, h1, h2) => [...hip, ...neck, ...f1, ...f2, ...h1, ...h2];
    if (s === 'walk') {
      const u = S.phase, a = step(u, 20, .6, 5), c = step(u + .5, 20, .6, 5), y = -22.6 - Math.cos(u * Math.PI * 4) * .9;
      return R([0, y], [2, y - 19.8], a, c, [-a[0] * .65 + 1, y + 1], [-c[0] * .65 + 1, y + 1]);
    }
    if (s === 'run') {
      const u = S.phase, a = step(u, 26, .36, 12), c = step(u + .5, 26, .36, 12), y = -21 - Math.abs(Math.sin(u * Math.PI * 2)) * 3.5;
      return R([0, y], [7, y - 18.6], a, c, [6 - a[0] * .7, y - 8 + a[0] * .25], [6 - c[0] * .7, y - 8 + c[0] * .25]);
    }
    if (s === 'throw') {
      const u = S.t - S.t0;
      if (u < 1.15) { const c = Math.cos(u * 11), n = Math.sin(u * 11); return R([c * 1.5, -22], [-2 + c * 2, -41.5], [-9, 0], [9, 0], [-8, -26], [3 + c * 6, -53 + n * 2]); }
      if (u < 1.6) return R([4, -21], [11, -39], [-10, 0], [13, 0], [-9, -34], [28, -48]);
      const tug = u > 1.9 ? Math.max(0, Math.sin((u - 1.9) * 11)) : 0;
      return R([-4 - tug * 4, -20], [-6 - tug * 6, -39], [-7, 0], [12, 0], [8 - tug * 4, -34 + tug * 4], [11 - tug * 4, -40 + tug * 4]);
    }
    if (s === 'climb') { /* hands reach up the rope, knees tuck, legs push */
      const u = S.goal ? Math.max(0, S.goal.clock - 1.1) * 4.6 / (Math.PI * 2) : 0, c = Math.sin(u * Math.PI * 2);
      const reach = v => Math.max(0, Math.sin(v * Math.PI * 2));
      return R([-4 - Math.max(0, c) * 3, -22], [-3, -42 + Math.max(0, c) * 2], [9, -8 + c * 6], [10, -3 + c * 6], [10, -46 - reach(u + .5) * 8], [10, -53 + reach(u) * 7]);
    }
    if (s === 'juggle') return R([0, -23], [0, -43], [-6, 0], [6, 0], [-11, -29 + w * 4], [11, -29 - w * 4]);
    if (s === 'sleep') return R([-4, -6], [-13, -22 + b], [15, 0], [19, -1], [-9, -5], [4, -8]);
    if (s === 'meditate') return R([0, -9], [0, -29 + b], [10, -2], [-10, -2], [-12, -12], [12, -12]);
    if (s === 'phone') return R([-2, -23], [2, -42], [-5, 0], [5, 0], [11, -31 + w * .5], [13, -33 - w * .5]);
    if (s === 'skate') return R([0, -19], [5, -37], [-8, -5], [8, -5], [-15, -30 + b * 3], [16, -32 - b * 3]);
    if (s === 'slash') { const k = (t * 1.6) % 1, a = k < .6 ? -2.2 + k * .3 : -2.02 + (k - .6) / .4 * 3; return R([3, -20], [8, -38], [-12, 0], [13, 0], [2, -28], [8 + Math.cos(a) * 18, -35 + Math.sin(a) * 18]); }
    const y = -23.4 + b * .3, neck = [b * .4, y - 20], feet = [[-5, 0], [5, 0]], arms = [[-6, y + 3], [6, y + 3]];
    if (s === 'wave') return R([0, y], neck, ...feet, arms[0], [12 + w * 3, neck[1] - 9]);
    if (s === 'cheer') { const j = -Math.abs(w) * 5; return R([0, y + j], [0, y - 20 + j], [-6, j * .7], [6, j * .7], [-11, y - 33 + j], [11, y - 33 + j]); }
    if (s === 'dance') return R([w * 4, y + 3 + Math.abs(w)], [-w * 3, y - 16], [-8, 0], [8, 0], [-13, y - 18 - w * 11], [13, y - 18 + w * 11]);
    if (s === 'sit') return R([-4, -5], [-8, -24], [15, 0], [19, -1 + w], [-13, -2], [3, -9]);
    if (s === 'think') return R([0, y], [1, y - 20], ...feet, [6, y - 8], [7, y - 21]);
    if (s === 'bow') return R([-4, y + 2], [13, y - 12], ...feet, [3, y + 3], [13, y - 2]);
    if (s === 'salute') return R([0, y], [0, y - 20], [-3, 0], [3, 0], [-5, y], [8, y - 29]);
    if (s === 'shrug') return R([0, y], [0, y - 20], ...feet, [-13, y - 12 + b], [13, y - 12 + b]);
    if (s === 'dab') return R([-2, y + 2], [4, y - 16], [-9, 0], [7, 0], [20, y - 26], [-3, y - 19]);
    if (s === 'point') return R([0, y], [1, y - 20], ...feet, arms[0], [20, y - 17 + b]);
    if (s === 'pushup') { const d = (Math.sin(t * 5) + 1) * 3.5; return R([-4, -13 + d], [15, -18 + d], [-27, 0], [-24, 0], [13, 0], [18, 0]); }
    if (s === 'flip') return R([0, -24], [6, -42], [8, -13], [12, -16], [11, -20], [13, -23]);
    if (s === 'jump') return S.vy < 0
      ? R([0, -24], [3, -43], [-7, -6], [9, -13], [-9, -50], [13, -49])
      : R([0, -23], [1, -43], [-5, -1], [9, -5], [-15, -36], [15, -36]);
    if (s === 'fall') return R([0, -24], [-2, -44], [-9 + w * 3, -5], [9 - w * 3, -4], [-15, -48 + w * 6], [13, -48 - w * 6]);
    return R([b * .5, y], neck, ...feet, ...arms);
  };

  /* the joint between two bones that reach from a to b */
  const bendAt = (ax, ay, bx, by, len, side) => {
    const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy) || .01, len * 2 - .01), a = Math.atan2(dy, dx), o = Math.acos(d / (len * 2)) * side;
    return [ax + Math.cos(a + o) * len, ay + Math.sin(a + o) * len, ax + Math.cos(a) * d, ay + Math.sin(a) * d];
  };

  let pose = null, lastX = S.x, smoke = [], ghosts = [];

  function puff(x, y, n, fall = -20) { for (let i = 0; i < n; i++) smoke.push({ x, y, vx: (Math.random() - .5) * 90, vy: fall > 0 ? fall : -Math.random() * 35, life: 1, r: 2 + Math.random() * 3 }); }

  /* the lasso: spin it, throw it, tug it, then hang from it */
  const gear = () => {
    const G = S.goal;
    if (!G || !['throw', 'climb'].includes(S.state)) return;
    const top = G.el.getBoundingClientRect().top, u = S.t - S.t0, d = S.dir;
    const hx = S.x + (pose[10] || 0) * size * d, hy = S.y + (pose[11] || 0) * size;
    g.save(); g.strokeStyle = '#e0c68f'; g.lineWidth = 2.2; g.lineCap = 'round'; g.shadowColor = '#e0c68f'; g.shadowBlur = 4;
    const line = (x1, y1, cx, cy, x2, y2) => { g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(cx, cy, x2, y2); g.stroke(); };
    const loop = (x, y, rx, ry, tilt = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, tilt, 0, 7); g.stroke(); };
    /* spare coil at his other hand */
    if (S.state === 'throw') for (let i = 0; i < 3; i++) loop(S.x + pose[8] * size * d, S.y + pose[9] * size + 5 + i, 5, 7);
    if (S.state === 'climb') {
      const a = G.angle || 0, len = Math.max(30, S.y - top), ex = G.x + Math.sin(a) * len, ey = top + Math.cos(a) * len;
      line(G.x, top, (G.x + ex) / 2, (top + ey) / 2, ex, ey);
      line(ex, ey, ex - d * 8 + Math.sin(S.t * 4) * 6, ey + 16, ex - d * 4 + Math.sin(S.t * 3) * 9, ey + 30);
      loop(G.x, top, 7, 4);
    } else if (u < 1.15) {
      const cx = hx + Math.cos(u * 11) * 5, cy = hy - 14, grow = Math.min(1, u * 2);
      loop(cx, cy, 16 * grow, 6 * grow, Math.sin(u * 11) * .2);
      line(hx, hy, (hx + cx) / 2 + 6, (hy + cy) / 2, cx + Math.cos(u * 22) * 16 * grow, cy + Math.sin(u * 22) * 5);
    } else if (u < 1.6) {
      const k = (u - 1.15) / .45, mx = (hx + G.x) / 2, my = Math.min(hy, top) - 60;
      const x = (1 - k) * (1 - k) * hx + 2 * k * (1 - k) * mx + k * k * G.x, y = (1 - k) * (1 - k) * hy + 2 * k * (1 - k) * my + k * k * top;
      line(hx, hy, (hx + x) / 2, (hy + y) / 2 - 20 * (1 - k), x, y); loop(x, y, 9, 5, k * 9);
    } else {
      const slack = u < 1.9 ? 34 * (1.9 - u) / .3 : 0, hum = u > 1.9 && u < 2.6 ? Math.sin(u * 60) * 3 * (2.6 - u) : 0;
      line(hx, hy, (hx + G.x) / 2 + hum, (hy + top) / 2 + slack, G.x, top); loop(G.x, top, 7, 4);
      if (u > 2.15) { g.fillStyle = '#00f083'; g.font = '700 13px Rajdhani, sans-serif'; g.fillText('TIGHT!', G.x + 10, top - 8); }
    }
    g.restore();
  };

  const figure = (p, x, y, alpha) => {
    const [hx0, hy0, nx, ny, f1x, f1y, f2x, f2y, a1x, a1y, a2x, a2y] = p.v;
    g.save(); g.globalAlpha = alpha; g.translate(x, y);
    g.scale(size * p.face * (1 + S.squash * .2), size * (1 - S.squash * .2));
    if (p.tilt) g.rotate(p.tilt);
    if (p.flip) { g.translate(0, -28); g.rotate(p.flip); g.translate(0, 28); }
    g.lineCap = g.lineJoin = 'round'; g.shadowColor = '#00f083'; g.shadowBlur = 7;
    const climbing = false;
    const limb = (ax, ay, bx, by, len, side, color, width) => {
      const [mx, my, ex, ey] = bendAt(ax, ay, bx, by, len, side);
      g.strokeStyle = color; g.lineWidth = width; g.beginPath(); g.moveTo(ax, ay); g.lineTo(mx, my); g.lineTo(ex, ey); g.stroke();
      return [ex, ey];
    };
    const far = climbing ? '#eafff4' : '#86c9ab', near = '#eafff4';
    const dx = nx - hx0, dy = ny - hy0, len = Math.hypot(dx, dy) || 1, sx = hx0 + dx * .82, sy = hy0 + dy * .82;
    const foot = ([ex, ey], color) => { if (climbing) return; g.strokeStyle = color; g.lineWidth = 3.2; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + 4, ey); g.stroke(); };
    /* knees point forward, elbows back; from behind both point outward */
    foot(limb(hx0, hy0, f1x, f1y, 12, climbing ? 1 : -1, far, 3), far);
    limb(sx, sy, a1x, a1y, 10.5, climbing ? -1 : 1, far, 2.8);
    g.strokeStyle = near; g.lineWidth = 4; g.beginPath(); g.moveTo(hx0, hy0); g.quadraticCurveTo(hx0 + dx * .5 - (climbing ? 0 : 1.2), hy0 + dy * .5, nx, ny); g.stroke();
    foot(limb(hx0, hy0, f2x, f2y, 12, -1, near, 3.2), near);
    const hx = nx + dx / len * 8.5, hy = ny + dy / len * 8.5;
    g.fillStyle = '#06110c'; g.strokeStyle = near; g.lineWidth = 3; g.beginPath(); g.arc(hx, hy, 8.5, 0, 7); g.fill(); g.stroke();
    limb(sx, sy, a2x, a2y, 10.5, 1, near, 3);
    if (!climbing) {
      g.fillStyle = '#00f083';
      const front = !['walk', 'run', 'jump', 'flip', 'pushup', 'bow'].includes(p.state), look = front ? 0 : 3, blink = S.t % 4 > 3.85 ? .6 : 2.6;
      g.fillRect(hx - 3.4 + look, hy - 2, 2, blink); g.fillRect(hx + 1.4 + look, hy - 2, 2, blink);
      if (sayUntil > S.t) { g.beginPath(); g.arc(hx + look, hy + 3.8, .9 + Math.abs(Math.sin(S.t * 12)) * 1.6, 0, 7); g.fill(); }
    }
    if (p.ninja) {
      g.strokeStyle = g.shadowColor = '#ff2e47'; g.lineWidth = 3.2;
      g.beginPath(); g.moveTo(hx - 8.5, hy - 3); g.lineTo(hx + 8.5, hy - 3); g.stroke();
      g.lineWidth = 2; [0, 5].forEach(o => { g.beginPath(); g.moveTo(hx - 8, hy - 3); g.quadraticCurveTo(hx - 19, hy - 6 + Math.sin(S.t * 18 + o) * 5 + o, hx - 29, hy - 2 + Math.cos(S.t * 15 + o) * 6 + o); g.stroke(); });
    }
    g.restore();
  };

  /* things he holds or rides */
  const props = () => {
    const s = S.held ? '' : S.state, t = S.t, v = pose;
    g.save(); g.translate(S.x, S.y); g.scale(size * S.dir, size); g.lineCap = 'round'; g.lineWidth = 2.5; g.shadowBlur = 8;
    const dot = (x, y, r, c) => { g.fillStyle = g.shadowColor = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    const line = (x1, y1, x2, y2, c, w = 2.5) => { g.strokeStyle = g.shadowColor = c; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
    if (s === 'juggle') ['#ff2e47', '#00f083', '#ffd36b'].forEach((c, i) => { const p = t * 4 + i * 2.1; dot(Math.cos(p) * 13, -48 - Math.abs(Math.sin(p)) * 20, 3, c); });
    if (s === 'sleep') { g.fillStyle = '#9ffcd0'; [0, .33, .66].forEach(o => { const k = (t * .5 + o) % 1; g.globalAlpha = 1 - k; g.font = `700 ${8 + k * 9}px Rajdhani, sans-serif`; g.fillText('Z', -6 + k * 18, -34 - k * 30); }); }
    if (s === 'meditate') { g.strokeStyle = g.shadowColor = '#00f083'; g.globalAlpha = .5; for (let i = 0; i < 2; i++) { const k = (t * .6 + i / 2) % 1; g.beginPath(); g.ellipse(0, 6, 8 + k * 22, 2 + k * 5, 0, 0, 7); g.stroke(); } }
    if (s === 'phone') { g.fillStyle = '#0c1a14'; g.strokeStyle = g.shadowColor = '#00f083'; g.fillRect(8, -37, 14, 8); g.strokeRect(8, -37, 14, 8); if (Math.sin(t * 9) > .6) dot(24, -40, 1.8, '#ffd36b'); }
    if (s === 'skate') { line(-15, -2, 15, -2, '#ff2e47', 3.5); dot(-10, 2, 2.6, '#eafff4'); dot(10, 2, 2.6, '#eafff4'); [0, 1, 2].forEach(i => line(-22 - i * 4, -8 - i * 7, -34 - i * 5, -8 - i * 7, 'rgba(234,255,244,.45)', 1.5)); }
    if (s === 'slash') { const hx = v[10], hy = v[11], a = Math.atan2(hy + 35, hx - 8); line(hx, hy, hx + Math.cos(a) * 26, hy + Math.sin(a) * 26, '#eafff4', 2.5); if ((t * 1.6) % 1 > .6) { g.strokeStyle = g.shadowColor = '#ff2e47'; g.lineWidth = 3; g.beginPath(); g.arc(8, -35, 42, a - 1.3, a); g.stroke(); } }
    g.restore();
  };

  const draw = dt => {
    g.clearRect(0, 0, innerWidth, innerHeight);
    /* the legs advance with the distance really covered, so feet do not skate */
    const moved = Math.abs(S.x - lastX); lastX = S.x;
    if (moved < 20) S.phase += moved / (size * (S.state === 'run' ? 26 / .36 : 20 / .6));
    const goalPose = rig(), stepping = ['walk', 'run', 'climb'].includes(S.state);
    const k = 1 - Math.pow(stepping ? 1e-8 : 2e-5, dt);
    pose = pose ? pose.map((v, i) => v + (goalPose[i] - v) * k) : goalPose;
    S.face += (S.dir - S.face) * (1 - Math.pow(1e-6, dt));
    const face = (S.face < 0 ? -1 : 1) * Math.max(.3, Math.abs(S.face));
    gear();
    const ninja = !reduce && !S.held && (S.state === 'jump' || S.state === 'flip');
    const climbing = S.state === 'climb', shake = 0;
    const now = { v: pose, face, state: S.held ? 'fall' : S.state, tilt: climbing && S.goal ? -(S.goal.angle || 0) : 0, flip: S.state === 'flip' ? Math.min(S.flip, Math.PI * 2) : 0, ninja };
    if (ninja) ghosts.push({ ...now, v: [...pose], x: S.x, y: S.y });
    ghosts = ghosts.slice(ninja ? -9 : 1);
    ghosts.forEach((q, i) => { if (i % 3 === 0) figure(q, q.x, q.y, .05 + i * .02); });
    const lift = S.state === 'meditate' && !S.held ? (14 + Math.sin(S.t * 2) * 3) * size : 0;
    g.save(); g.translate(0, -lift); figure(now, S.x + shake, S.y, 1); props(); g.restore();
    if (climbing) {
      g.fillStyle = '#8fd8ff';
      [0, .5].forEach(o => { const f = (S.t * 1.3 + o) % 1; g.beginPath(); g.arc(S.x + (o ? -1 : 1) * (13 + f * 9), S.y - 52 * size + f * 18, 2 * (1 - f), 0, 7); g.fill(); });
    }
    smoke = smoke.filter(p => (p.life -= dt * 1.8) > 0);
    smoke.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; g.fillStyle = `rgba(200,225,215,${p.life * .5})`; g.beginPath(); g.arc(p.x, p.y, p.r * (2 - p.life), 0, 7); g.fill(); });
  };

  const place = () => {
    const h = 68 * size;
    Object.assign(hit.style, { left: S.x - 23 + 'px', top: S.y - h + 'px', height: h + 'px' });
    const [, hi] = bounds();
    bubble.style.left = clamp(S.x - bubble.offsetWidth / 2, 8, Math.max(8, hi + 20 - bubble.offsetWidth)) + 'px';
    const above = S.y - h - bubble.offsetHeight - 8;
    bubble.style.top = (above < 80 ? S.y + 8 : above) + 'px';
    bubble.classList.toggle('on', sayUntil > S.t);
  };

  /* ---------- talking ---------- */
  let sayUntil = 0, nextThought = 6;
  function say(text, secs = 4) { bubble.textContent = text; sayUntil = S.t + secs; nextThought = S.t + secs + 6; }
  const total = () => D.tiers.reduce((n, t) => n + t.items.length, 0);
  const section = () => [...document.querySelectorAll('.slide')].reduce((c, s) => s.getBoundingClientRect().top < innerHeight / 2 ? s.id : c, 'home');
  const about = {
    home: ['That hand up there? Tap it. Trust me.', 'So this is Fool. Quiet, but wins.'],
    achievements: [`${total()} titles here. I counted twice.`, 'Try the tabs. Majors is my favorite.'],
    projects: [`${D.projects.length} builds. Flip a card.`, 'Fool builds tools when he is not winning.'],
    connect: ['Go on, say hi to Fool.', 'Tap Discord to copy his handle.'],
    games: ['COD Mobile is the main one.', 'Scrim? Fool is one message away.']
  };

  /* ---------- the brain: score every topic against the words you typed, typos allowed ---------- */
  const go = id => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); return `Taking you to ${id}.`; };
  const act = (state, line) => { S.follow = false; if (!['climb', 'throw'].includes(S.state)) perform(state, 3); return line; };
  const distance = (a, b) => {
    let row = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = next; }
    return row[b.length];
  };
  const like = (word, key) => word === key || (key.length > 2 && word === key + 's') || (key.length > 4 && distance(word, key) <= (key.length > 6 ? 2 : 1));
  const tier = k => D.tiers.find(t => t.k === k);
  const listTier = k => `${tier(k).items.length} ${tier(k).label}:\n` + tier(k).items.join('\n');
  let topic = null, visitor = '';
  /* questions about Ciel, the site and Fool: checked first, in this order */
  let lastReply = '';
  const QA = [
    [/fast(er)?\b|speed up|bilis/, [() => (S.fast = 2.3, 'Turbo mode on. Say "climb" and watch.')], 'cheer'],
    [/slow(er)?\b|bagal/, [() => (S.fast = 1, 'Okay, taking it easy.')], 'salute'],
    [/how.?s? (is|are) (fool|he|him)\b|how is fool|kamusta si/, [() => `His record is doing great: ${total()} titles. For how his day is going, message him with the Facebook button.`], 'cheer'],
    [/how .*(fool|he|you)? ?(create|made|make|build|built|code)|paano .*ginawa/, ['This portfolio uses HTML, CSS and JavaScript, with three.js for the 3D, and it is hosted on Vercel. I am drawn on a canvas.'], 'think'],
    [/what (do|did) (you|u) mean|what\?+$|^huh|^what$|ano ibig/, [() => lastReply ? 'I meant this: ' + lastReply : 'I mean you can ask me about Fool, his wins, his projects or my moves.'], 'shrug'],
    [/thank|thx|^ty\b|salamat/, ['You are welcome!', 'Anytime. Enjoy the visit.'], 'bow'],
    [/^(al ?right|alright|okay|ok|sige|noted|gets|i see)\b/, ['Great. What next: achievements, projects or a trick?'], 'salute'],
    [/^(really|talaga|seriously|weh)\b/, ['Really. No tricks from me.'], 'shrug'],
    [/juggle/, ['Three at once. Easy.'], 'juggle'], [/sleep now|go to sleep|nap/, ['Just five minutes...'], 'sleep'],
    [/sword|slash|katana|ninja/, ['Ninja mode.'], 'slash'], [/play (a )?(game|codm)|phone/, ['One quick match.'], 'phone'],
    [/meditate|relax|float/, ['Breathe in... breathe out.'], 'meditate'], [/skate/, ['Watch me ride.'], 'skate'],
    [/why .*(climb|rope|lasso)/, ['The view is better up there. Also, I like showing off my rope.', 'Because the buttons are my mountains.'], 'wave'],
    [/how .*(climb|rope|lasso)/, ['Spin the lasso, throw, tug until it is tight, then pull and push with my legs.'], 'point'],
    [/why .*(danc)/, ['Because standing still is boring.'], 'dance'],
    [/why .*(jump|flip)/, ['Stairs are too slow. Ninja way is faster.'], 'flip'],
    [/why .*(walk|run|moving|move)/, ['Someone has to patrol this portfolio.'], 'salute'],
    [/why .*(talk|speak)/, ['It gets quiet here, so I talk to myself until you show up.'], 'shrug'],
    [/why .*\b(here|exist)\b|what.*(your|ur) (job|purpose|role)|why were you (made|created)/, ["I'm here to show you around and tell you about Fool."], 'bow'],
    [/why .*(green)/, ['Green matches the site. It looks good on me.'], 'dab'],
    [/why .*(hand)|what.*(is|with).*(hand|robot)/, ['The robot hand is the centerpiece. Tap it for sparks, or drag to spin it.'], 'point'],
    [/(what|why).*(intro|crime|tape|case file)/, ['The intro is a sealed case file. Open it and you meet the real Fool.'], 'think'],
    [/who (made|created|built|coded) (you|this|the)/, ['This is Fool\'s portfolio, and I am his assistant on it.'], 'salute'],
    [/how old (are|r) (you|u)/, ['Young. I was born on this page.'], 'shrug'],
    [/(are|r) (you|u) .*(real|human|person|robot|bot|ai|alive)/, ["I'm Ciel, a little digital assistant made of lines."], 'wave'],
    [/where (are|r|do) (you|u)/, ['I live right here, between the buttons.'], 'point'],
    [/(do|can) (you|u) .*(eat|sleep|drink)/, ['No food, no sleep. Just parkour.'], 'shrug'],
    [/(do|can) (you|u) .*(feel|think|love)/, ['I feel pretty good when someone says hi.'], 'cheer'],
    [/can (you|u) fly/, ['Not yet. That is why I carry a rope.'], 'jump'],
    [/(do|can) (you|u) .*(play|game|codm)/, ['I only spectate. Fool does the playing.'], 'sit'],
    [/(your|ur) fav.*(color|colour)/, ['Green, of course.'], 'dab'],
    [/(your|ur) fav/, ['Climbing, then dancing.'], 'dance'],
    [/(are|r) (you|u) (alone|single|lonely)/, ['Not while you are here.'], 'wave'],
    [/are (you|u) okay|(you|u) good\b/, ['All good. Thanks for checking!'], 'cheer'],
    [/what.*(codm|cod mobile|call of duty)/, ['Call of Duty: Mobile, a shooter on phones. It is where Fool competes.'], 'point'],
    [/what.*\bbsit\b/, ['BS in Information Technology. Fool is a BSIT student.'], 'think'],
    [/what.*(scrim)/, ['A scrim is a practice match between teams.'], 'think'],
    [/what.*(major|champion) mean|what is a major/, ['Majors are the biggest events listed here. Champion means he took the title.'], 'think'],
    [/(what|why).*(name|called) .*fool|why fool/, ['That is his player name. Ask him for the story with the Facebook button.'], 'shrug'],
    [/what.*(this|the) (site|website|page|portfolio)/, ["Fool's portfolio: his achievements, projects, contacts and games."], 'point'],
    [/how .*(use|navigate)|where do i (start|go)/, ['Use the menu at the top, or tell me "show projects". Tap the hand for fun.'], 'point'],
    [/how .*(contact|message|chat|reach)|how .*talk to (him|fool)/, ['Press the Facebook button in Connect, or "Chat with Fool now" at the top.'], 'point'],
    [/(best|biggest|greatest).*(win|title|achievement)/, ['His Major events are the headline ones. Ask me for majors.'], 'cheer'],
    [/how many project/, [() => `There are ${D.projects.length} projects listed.`], 'think'],
    [/how many (win|title|achievement|trophy|trophies)/, [() => `${total()} titles and placements.`], 'cheer']
  ];
  const SMALL = [
    [/good ?morning|magandang umaga/, ['Good morning! Win something today.', 'Morning! Coffee first, then ranked.'], 'wave'],
    [/good ?(afternoon|noon)|magandang hapon/, ['Good afternoon! Nice of you to drop by.'], 'wave'],
    [/good ?(evening|night)|magandang gabi/, ['Good night! GG for today.', 'Sleep well. I will guard the page.'], 'bow'],
    [/what.*(can|do) you do|anong kaya/, ['I can talk about Fool, list his wins, climb with a rope, dance, flip and follow you.'], 'point'],
    [/what.*(doing|up)\b|ginagawa/, ['Guarding the portfolio.', 'Practicing my lasso.', 'Waiting for a good question.'], 'think'],
    [/favou?rite game|main game|best game/, ['COD Mobile. That is where the trophies are.'], 'cheer'],
    [/(is|how) .*(fool|he) .*(good|strong|skilled)|magaling|malakas/, ['His record speaks: ask me for champion or majors.', 'Good enough to leave lobbies quiet.'], 'salute'],
    [/scrim|1v1|tourna|squad|team up|duo|laban/, ['Up for a match? Message Fool with the Facebook button.', 'Bring your best team. Use the Facebook button to set it up.'], 'point'],
    [/collab|hire|commission|work with/, ['Send him the details through the Facebook button.'], 'salute'],
    [/discord|server|join/, ['Tap Join the server in Connect.'], 'point'],
    [/espada/, ['Espada is the team tag Fool plays under.'], 'salute'],
    [/python|coding|program|learn to code/, ['Fool builds small tools. Start tiny, finish it, then build another.'], 'think'],
    [/motivate|inspire|give up|advice|tip/, ['Lose, learn, queue again.', 'Practice quietly. Let the scoreboard talk.', 'One good round can change the whole match.'], 'cheer'],
    [/riddle|bugtong/, ['What has lines for arms and never skips climbing day? Me.', 'What gets bigger the more you win? Your list of enemies.'], 'shrug'],
    [/story|kwento/, ['Once I climbed a button. I slipped twice. I still count it as a win.'], 'sit'],
    [/(hungry|food|eat|kain|gutom)/, ['I run on pixels. Go eat, the trophies will wait.'], 'shrug'],
    [/sleep|tulog|tired|antok/, ['Rest a bit. Good aim needs good sleep.'], 'sit'],
    [/bored|boring|wala lang/, ['Try this: tap the big hand, or tell me to backflip.', 'Say climb and watch me throw a rope.'], 'dance'],
    [/love you|crush|mahal/, ['Aww. My pixel heart just skipped.', 'You are sweet. I am still just lines, though.'], 'bow'],
    [/stupid|dumb|bad|ugly|pangit|bobo|hate/, ['Ouch. I will practice more.', 'Fair. Ask me about Fool and I will do better.'], 'shrug'],
    [/sing|kanta/, ['La la... okay, I should stick to dancing.'], 'dance'],
    [/fight|punch|suntok/, ['I am more of a dodger.'], 'flip'],
    [/magic|trick|surprise|show me something/, ['Ta-da!', 'Watch closely.'], 'flip'],
    [/^(lol|haha+|hehe+|lmao)/, ['Glad you liked it.', 'Hehe.'], 'dance'],
    [/^(wow|nice|cool|galing|astig|solid|angas)/, ['Solid, right?', 'Thank you, thank you.'], 'bow'],
    [/^(yes|yeah|yep|oo|sige|ok|okay|sure)\b/, ['Alright! Ask me about achievements or projects.'], 'cheer'],
    [/^(no|nope|nah|hindi|ayaw)\b/, ['No problem. I will be right here.'], 'shrug']
  ];
  const TOPICS = [
    ['hello hi hey yo kumusta musta', () => `Hey! You are on ${phone() ? 'mobile' : 'a PC'}. Ask me anything about Fool.`],
    ['who fool about sino himself owner', () => 'Fool (Espada) is a BSIT college student and competitive CODM player who also builds small tools.'],
    ['study course school college bsit student', () => 'Fool is a BSIT college student.'],
    ['achievement title trophy award win accomplishment', () => `${total()} titles and placements: ` + D.tiers.map(t => `${t.items.length} ${t.label}`).join(', ') + '.\nAsk for majors, champion, first, second or third.'],
    ['major', () => listTier('majors')], ['champion champ', () => listTier('champion')],
    ['first 1st', () => listTier('first')], ['second 2nd', () => listTier('second')], ['third 3rd', () => listTier('third')],
    ['project tool program app build made creation', () => `${D.projects.length} projects: ${D.projects.map(p => p.name).join(', ')}.\nAsk about any one.`],
    ['contact social message chat reach account add', () => 'Tap the Facebook button in Connect, or find him here:\n' + D.socials.filter(s => s.name !== 'Facebook').map(s => `${s.name}: ${s.handle}`).join('\n')],
    ['game play laro codm mobile', () => 'He plays ' + D.games.map(x => x.name).join(', ') + '. COD Mobile is his competitive game.'],
    ['motto quote saying', () => pick(D.motto)],
    ['device phone screen pc computer', () => `You are on ${phone() ? 'mobile' : 'a PC'}, screen ${innerWidth} by ${innerHeight}.`],
    ['code website site page work file', () => 'index.html holds the page, style.css the looks, script.js the content and 3D, and stickman.js is me.'],
    ['joke funny laugh', () => pick(['Why did I climb the button? To reach the next level.', 'I would fight, but I am mostly lines.', 'My workout is push-ups. My arms are still one line.'])],
    ['thank thanks salamat', () => act('bow', 'Anytime.')],
    ['bye goodbye paalam', () => act('wave', 'See you. GG.')],
    ['dance sayaw', () => act('dance', 'Watch these moves.')], ['jump talon', () => act('jump', 'Hup!')], ['flip backflip', () => act('flip', 'Watch this!')],
    ['pushup exercise workout', () => act('pushup', 'One. Two. Three.')], ['wave', () => act('wave', 'Hey hey!')], ['sit upo rest', () => act('sit', 'Finally, a break.')],
    ['dab', () => act('dab', 'Dab.')], ['salute', () => act('salute', 'Yes, captain.')], ['bow', () => act('bow', 'At your service.')], ['highfive five apir', () => act('cheer', 'High five! Nice one.')],
    ['climb akyat', () => { const l = pick(ledges()); if (!l) return 'Nothing to climb here. Scroll to the projects.'; S.follow = false; climbTo(l); return 'On my way up.'; }],
    ['follow come sunod', () => { S.follow = true; return phone() ? 'Following. Tap anywhere and I will run there.' : 'Following your cursor.'; }],
    ['stop stay wait tigil', () => { S.follow = false; return act('idle', 'Okay, staying here.'); }],
    ['help commands', () => 'Ask: who is Fool, majors, champion, projects, any project name, contact, games.\nOr say: dance, backflip, climb, push-ups, follow me.']
  ];
  const answer = q => {
    const m = q.toLowerCase().replace(/high five/g, 'highfive').replace(/push[- ]?ups?/g, 'pushup'), words = m.match(/[a-z0-9]+/g) || [], flat = m.replace(/[^a-z0-9]/g, '');
    const qa = QA.find(([re]) => re.test(m));
    if (qa) { act(qa[2]); const r = pick(qa[1]); return typeof r === 'function' ? r() : r; }
    if (/\b(real|full) ?name\b|\b(address|location|birthday|birthdate|age|old|password|section|phone number|uid)\b|where.*(live|from)|girlfriend|boyfriend/.test(m))
      return 'That is private, so I will not share it. You can message Fool yourself with the Facebook button.';
    if (/your name|who (are|r) (you|u)\b|who is ciel|introduce yourself|^ciel[?!. ]*$/.test(m)) { act('bow'); return "I'm Ciel, Fool's assistant" + (visitor ? ', ' + visitor : '') + '. Fool is a BSIT student and CODM player from Espada.'; }
    const intro = q.match(/^\s*(?:hi|hello|hey)?[,! ]*(?:i am|i'm|im|my name is|call me)\s+([a-z]{2,15})[.! ]*$/i);
    if (intro) { visitor = intro[1]; act('wave'); return `Nice to meet you, ${visitor}. I'm Ciel. What do you want to see?`; }
    if (/how (are|r) (you|u)|kamusta ka/.test(m)) { act('dance'); return 'Charged up and doing great' + (visitor ? ', ' + visitor : '') + '. How about you?'; }
    if (/^(i am |i'm |im )?(good|fine|great|okay|ok|not bad)[.! ]*$/.test(m)) { act('cheer'); return 'Love to hear it. Want to see what Fool has won?'; }
    if (/\b(sad|tired|bored|stressed)\b/.test(m)) { act('dance'); return 'Sorry to hear that. Here is a dance. Talking to a friend helps too.'; }
    if (/\bwhat time\b|\btime is it\b/.test(m)) return 'Your clock says ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.';
    if (/\b(what|which) (day|date)\b|date today/.test(m)) return 'Today is ' + new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + '.';
    const sum = m.match(/(\d+(?:\.\d+)?)\s*([+\-*/x])\s*(\d+(?:\.\d+)?)/);
    if (sum) { const [, x, op, y] = sum, a = +x, b = +y; return 'That is ' + ({ '+': a + b, '-': a - b, '*': a * b, x: a * b, '/': b ? +(a / b).toFixed(4) : 'undefined' })[op] + '.'; }
    if (/are you (real|alive|smart)|cute/.test(m)) { act('salute'); return 'You are making my pixels glow. Thanks!'; }
    if (/\bfb\b/.test(m)) return (topic = () => go('connect'), 'Use the Facebook button in Connect to message him.');
    if (/^where\b.{0,8}$/.test(m.trim())) return topic ? topic() : go('connect');
    const project = D.projects.find(p => flat.includes(p.name.toLowerCase().replace(/[^a-z0-9]/g, '')));
    if (project) { topic = () => `${project.name} is filed under ${project.tag}. Flip its card in Projects.`; return `${project.name}: ${project.desc}`; }
    const social = D.socials.find(s => words.some(w => like(w, s.name.toLowerCase())));
    if (social) topic = () => go('connect');
    if (social) return social.name === 'Facebook' ? 'Use the Facebook button in Connect to message him.' : `${social.name}: ${social.handle}`;
    const where = m.match(/\b(go|show|open|take me)\b.*\b(home|achievements|projects|connect|games)\b/);
    if (where) return go(where[2]);
    if (/\b(more|again|another)\b/.test(m) && topic) return topic();
    const small = SMALL.find(([re]) => re.test(m.trim()));
    if (small) { act(small[2]); return pick(small[1]); }
    let best = null, score = 0;
    TOPICS.forEach(([keys, reply]) => {
      const n = keys.split(' ').reduce((sum, key) => sum + (words.some(w => like(w, key)) ? (key.length > 2 ? 2 : 1.5) : 0), 0);
      if (n >= score && n > 0) { best = reply; score = n; }
    });
    if (best) { topic = best; return best(); }
    /* a tournament name: match real words only */
    const keys = words.filter(w => w.length > 3 && !['what', 'when', 'where', 'have', 'does', 'with', 'that', 'this', 'tell', 'fool'].includes(w));
    const found = D.tiers.flatMap(t => t.items.map(i => `${i} (${t.label})`)).filter(i => keys.some(w => i.toLowerCase().includes(w)));
    if (found.length) return found.slice(0, 5).join('\n');
    act('shrug');
    if (/^why\b/.test(m)) return pick(['Good question. Let us just say it looks cool.', 'Because Fool likes it that way, I guess.']);
    if (/^how\b/.test(m)) return 'I am not sure how. I can explain climbing, contacting Fool or using this site.';
    if (/^(do|does|is|are|can|will)\b/.test(m)) return 'I cannot say for sure. Fool can, through the Facebook button.';
    return pick(['Hmm, that is beyond me. Ask me about Fool, his wins or his tools.', 'Not sure about that one. Type help and I will show you what I know.']);
  };

  const add = (text, me) => {
    const p = document.createElement('p'); p.textContent = text; if (me) p.className = 'me';
    log.append(p); log.scrollTop = log.scrollHeight;
  };
  let busy = false;
  const ask = q => {
    if (busy) return;
    busy = true; add(q, true); add('...');
    const line = log.lastChild;
    if (!S.goal && S.on3d) set('think', 2);
    setTimeout(() => {
      const reply = answer(q); if (!/^I meant this/.test(reply)) lastReply = reply; line.textContent = reply; log.scrollTop = log.scrollHeight;
      sayUntil = S.t + 2; busy = false;
    }, 450);
  };
  const open = () => {
    chat.hidden = false; if (S.state === 'idle') set('wave', 2);
    if (!log.children.length) add(`So you are on ${phone() ? 'mobile' : 'a PC'}. I'm Ciel, Fool's assistant. What do you want to know?`);
  };
  $('sm-chips').innerHTML = ['Who is Fool?', 'Achievements', 'Projects', 'Contact', 'Motivate me', 'Riddle', 'Ninja', 'Skate', 'Juggle', 'Meditate', 'Dance', 'Backflip', 'Climb', 'Push-ups', 'High five', 'Follow me', 'Stop'].map(c => `<button type="button">${c}</button>`).join('');
  $('sm-chips').onclick = e => {
    const c = e.target.closest('button')?.textContent; if (!c) return;
    ask(c);
  };
  chat.querySelector('form').onsubmit = e => { e.preventDefault(); const i = chat.querySelector('input'); if (i.value.trim()) ask(i.value.trim()); i.value = ''; };
  $('sm-x').onclick = () => chat.hidden = true;
  chat.addEventListener('click', e => e.stopPropagation());

  /* tap to talk, drag to pick up and throw */
  let start = null, last = null;
  hit.addEventListener('pointerdown', e => { start = last = e; hit.setPointerCapture(e.pointerId); });
  hit.addEventListener('pointermove', e => {
    if (!start || (!S.held && Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY) < 8)) return;
    if (!S.held) say('Hey! Put me down!', 2);
    S.held = true; S.on = null; S.vx = (e.clientX - last.clientX) * 25; S.vy = (e.clientY - last.clientY) * 25;
    S.x = e.clientX; S.y = e.clientY + 45 * size; last = e;
  });
  const drop = () => {
    if (S.held) { S.held = false; S.y = Math.min(S.y, floor() - 2); S.vx = clamp(S.vx, -500, 500); S.vy = clamp(S.vy, -600, 600); set('fall'); }
    start = null;
  };
  let taps = 0, tapAt = 0;
  hit.addEventListener('pointerup', () => {
    const tapped = start && !S.held; drop(); if (!tapped) return;
    taps = performance.now() - tapAt < 450 ? taps + 1 : 1; tapAt = performance.now();
    if (taps === 2) { perform('flip'); say('Backflip!'); } else if (taps > 3) { perform('shrug'); say('Okay, okay, stop poking me.'); } else open();
  });
  hit.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && S.state === 'idle') perform('wave', 1.5); });
  addEventListener('pointermove', e => S.px = e.clientX, { passive: true });
  addEventListener('pointerdown', e => S.px = e.clientX, { passive: true });
  document.getElementById('stage')?.ownerDocument.addEventListener('dblclick', e => { if (!e.target.closest('#sm-chat,#sm-hit,a,button')) { S.follow = false; S.goal = { x: e.clientX }; set('run', 8); } });
  hit.addEventListener('pointercancel', drop);
  hit.addEventListener('click', e => { e.stopPropagation(); if (!e.detail) open(); }); /* keyboard */

  /* reacting to the visitor */
  let seen = 'home', idleAt = performance.now();
  addEventListener('scroll', () => { const id = section(); if (id !== seen) { seen = id; say(pick(about[id] || about.home)); } idleAt = performance.now(); }, { passive: true });
  document.addEventListener('click', e => { if (e.target.closest('[data-copy]')) say('Copied. Go add him.'); else if (e.target.closest('.tab')) say('Good filter.'); idleAt = performance.now(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) say('You came back!'); });

  let then = performance.now(), frameId = 0, started = false;
  const loop = now => {
    const dt = Math.min((now - then) / 1000, .04); then = now;
    update(dt);
    if (S.t > nextThought) say(now - idleAt > 20000 ? pick(['Hello? Still there?', 'I will do push-ups while you think.']) : pick([...(about[seen] || about.home), phone() ? 'So you are on mobile. Tap me.' : 'So you are on PC. Click me, or drag me.', 'Double tap me for a backflip.']));
    draw(dt); place();
    frameId = requestAnimationFrame(loop);
  };

  /* on / off switch, remembered on this device */
  const show = on => {
    S.on3d = on;
    $('sm-toggle').textContent = on ? 'Ciel: On' : 'Wake Ciel';
    $('sm-toggle').setAttribute('aria-pressed', on);
    cv.hidden = hit.hidden = bubble.hidden = !on;
    if (!on) chat.hidden = true;
    cancelAnimationFrame(frameId);
    if (on && started) { then = performance.now(); frameId = requestAnimationFrame(loop); }
  };
  $('sm-toggle').onclick = e => {
    e.stopPropagation(); $('sm-toggle').classList.remove('sm-hint'); show(!S.on3d);
    if (S.on3d) { S.x = 70; S.y = -40; S.on = null; S.goal = null; set('fall'); say("I'm Ciel, Fool's assistant. Tap me to chat.", 5); }
  };

  /* wait until the intro is closed */
  const intro = document.getElementById('intro');
  const begin = () => { started = true; show(false); $('sm-toggle').classList.add('sm-hint'); };
  hit.hidden = $('sm-toggle').hidden = true;
  const ready = () => { $('sm-toggle').hidden = false; begin(); };
  if (!intro) ready();
  else new MutationObserver((_, o) => { if (intro.classList.contains('gone')) { o.disconnect(); ready(); } }).observe(intro, { attributes: true });
})();
