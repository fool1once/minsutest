/* Edit this file to update the site. No build step needed. */
window.PORTFOLIO = {
  uids: ["6838532770206056449", "6751632828758228993"],

  socials: [
    { k: "tt", name: "TikTok", icon: "fab fa-tiktok", handle: "fool1once", url: "https://www.tiktok.com/@fool1once?_r=1&_t=ZS-9B6CuabyM7w", c: "#69c9d0" },
    { k: "fb", name: "Facebook", icon: "fab fa-facebook", handle: "Jhon F. Zenin", url: "https://www.facebook.com/share/19vGAKCmXk/", c: "#1877f2" },
    { k: "dc", name: "Discord", icon: "fab fa-discord", handle: "youngfool", url: "https://discord.com/invite/rKvgk97K8Y", c: "#5865f2", copy: true },
    { k: "rb", name: "Roblox", icon: "fas fa-cube", handle: "FooIxl", url: "https://www.roblox.com/users/2918118693/profile", c: "#ff3e3e" }
  ],

  tiers: [
    { k: "majors", label: "Majors", cls: "red", items: ["Gladiators: Top 8", "CMO Battleground S1 Champion", "Garena Masters 11: Top 8"] },
    { k: "champion", label: "Champion", cls: "gold", items: [
      "Wooze Elite Inter Scrim 5v5", "Sidra x Re x Soriux x Nan 5v5", "Elle's Szn 1 5v5", "Kize x Miz 5v5 Tourna S1",
      "Kizy Tourna / Aims 5v5 / Hairi x Akuma S2", "AVR Esports BFMT", "SIDRA Esports 1v1 SR", "Ziel 1v1 Open Div SG",
      "AVR Esports 1v1 SG", "2v2 Soriux x Sidra", "SVT 1v1 Tourna SMG & SR", "Aims 5v5 / Kizy 5v5",
      "Xerina x Samii 5v5 S1", "Cozi x Mika 5v5 S1", "Savage²¹ 5v5 BFMT", "T5 5v5 BFMT / Kouvx 5v5"] },
    { k: "first", label: "First place", cls: "silver", items: [
      "Maddy x Neko 5v5 (×2)", "Navi's 5v5 S2 & Open", "Cozi 5v5 S2 & S3", "Elle x Mika 5v5", "Elle x Mikko 5v5",
      "Joji's Tourna 5v5", "SIDRA Esports 1v1 SMG", "Wagas x Sinag 1v1 SR", "Ziel 1v1 Open Div SR",
      "Xerina x Soju 5v5 S1", "Belle's & Velox 5v5 S1", "Cozi x Mika 5v5 S1"] },
    { k: "second", label: "Second place", cls: "silver", items: ["Wagas x Sinag 1v1 SG", "Hera's Szn 1"] },
    { k: "third", label: "Third place", cls: "bronze", items: ["Hera S1 5v5", "Ziel x Gela 5v5 S1"] }
  ],

  projects: [
    { icon: "fab fa-python", name: "Humanizer", tag: "Python · Text", desc: "Rewrites AI-generated text so it reads like natural human writing." },
    { icon: "fas fa-robot", name: "AI Tool", tag: "Custom utility", desc: "A custom AI-powered utility with workflows built from scratch." },
    { icon: "fas fa-phone-volume", name: "SMS + Call", tag: "Messaging utility", desc: "Automated SMS and call dispatch utility." },
    { icon: "fas fa-desktop", name: "Auto Chat", tag: "Desktop automation", desc: "Desktop tool that runs repeated chat flows automatically." },
    { icon: "fas fa-at", name: "Nickname Loop", tag: "Auto loop", desc: "Cycles through nicknames in a continuous loop with no input." },
    { icon: "fas fa-network-wired", name: "IP Grabber", tag: "Network utility", desc: "Network utility for looking up IP details." },
    { icon: "fas fa-unlock-keyhole", name: "Jailbreaks", tag: "AI research", desc: "Prompt experiments on how AI models handle edge cases." },
    { icon: "fas fa-link", name: "Hooker", tag: "Utility", desc: "Hook-based automation utility project." },
    { icon: "fas fa-heart", name: "Auto React", tag: "Chat automation", desc: "Reacts to new messages automatically." },
    { icon: "fas fa-comments", name: "Smart Reply", tag: "AI chat", desc: "Suggests replies that fit the conversation." },
    { icon: "fas fa-users-gear", name: "Group Renamer", tag: "Auto change group name", desc: "Changes a group chat name automatically." },
    { icon: "fas fa-brain", name: "AI Skills", tag: "Community", desc: "Reusable AI skills shared to help the community." }
  ],

  games: [
    { icon: "fas fa-mobile-screen-button", name: "COD Mobile" },
    { icon: "fas fa-gamepad", name: "ML" },
    { icon: "fas fa-cube", name: "Roblox" },
    { icon: "fab fa-steam", name: "Steam" },
    { icon: "fas fa-crosshairs", name: "Valorant" }
  ],

  motto: [
    "Win in silence, let results speak.", "Aim to be the top.", "Stay untouchable.", "Outwork everyone.",
    "Be the standard, not the competition.", "Leave no room for doubt.", "Dominate with discipline."
  ]
};

(() => {
  const D = window.PORTFOLIO;
  if (!D) { console.error('Portfolio content is missing from script.js.'); return; }
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- render content ---------- */
  $('#socials').innerHTML = D.socials.map(s =>
    `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}" style="--hc:${s.c}"><i class="${s.icon}"></i></a>`).join('');

  $('#links').innerHTML = D.socials.map(s => s.copy
    ? `<button class="lk" data-copy="${esc(s.handle)}"><i class="${s.icon}"></i><span><small>${s.name} · tap to copy</small><b>${esc(s.handle)}</b></span></button>`
    : `<a class="lk" href="${s.url}" target="_blank" rel="noopener"><i class="${s.icon}"></i><span><small>${s.name}</small><b>${esc(s.handle)}</b></span></a>`).join('');

  $('#games-row').innerHTML = D.games.map(g => `<div class="gm"><i class="${g.icon}"></i><span>${esc(g.name)}</span></div>`).join('');
  $('#uids').innerHTML = D.uids.map(u => `<span>UID ${u}</span>`).join('');

  $('#proj').innerHTML = D.projects.map(p => `
    <div class="pc" tabindex="0" role="button" aria-label="${esc(p.name)}: flip card">
      <div class="pc-i">
        <div class="pc-f"><i class="${p.icon}"></i><h3>${esc(p.name)}</h3><small>${esc(p.tag)}</small></div>
        <div class="pc-b"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p></div>
      </div>
    </div>`).join('');
  $$('.pc').forEach(c => {
    const flip = () => c.classList.toggle('flipped');
    c.addEventListener('click', flip);
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  });

  $('#stats').innerHTML = D.tiers.map(t =>
    `<div class="stat"><b class="${t.cls}" data-count="${t.items.length}">0</b><span>${t.label}</span></div>`).join('');
  $('#ach').innerHTML = D.tiers.flatMap(t =>
    t.items.map(i => `<li data-t="${t.k}"><span class="chip ${t.cls}">${t.label}</span><span>${esc(i)}</span></li>`)).join('');
  $('#tabs').innerHTML = [{ k: 'all', label: 'All' }, ...D.tiers].map((t, i) =>
    `<button class="tab" role="tab" data-k="${t.k}" aria-selected="${i === 0}">${t.label}</button>`).join('');
  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    $$('.tab').forEach(t => t.setAttribute('aria-selected', t === b));
    $$('#ach li').forEach(li => { li.hidden = b.dataset.k !== 'all' && li.dataset.t !== b.dataset.k; });
    $('#ach').scrollTop = 0;
  });

  /* career totals under the games */
  const count = k => D.tiers.find(t => t.k === k).items.length;
  $('#record').innerHTML = [[D.tiers.reduce((n, t) => n + t.items.length, 0), 'Titles and placements'], [count('majors'), 'Majors'], [count('champion'), 'Champion'], [count('first'), 'First place']]
    .map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('');

  /* intro: closes on tap or by itself */
  const intro = $('#intro'), root = document.documentElement;
  root.style.overflow = 'hidden';
  $$('.tape p').forEach(p => p.textContent = 'CRIME SCENE  /  DO NOT CROSS  /  '.repeat(8));
  intro.addEventListener('click', e => {
    e.stopPropagation();
    if (!e.target.closest('[data-enter]') || intro.classList.contains('open')) return;
    intro.classList.add('open');
    scrollTo({ top: 0, behavior: 'instant' });
    const home = $('#home');
    home.classList.remove('in');
    /* granted stamp, then the screen shuts and the portfolio boots up */
    setTimeout(() => {
      intro.classList.add('exit'); document.body.classList.add('enter'); home.classList.add('in');
    }, reduce ? 0 : 900);
    setTimeout(() => {
      intro.classList.add('gone'); root.style.overflow = '';
      if (!reduce) try { kick = Math.PI * 2; burst(0); } catch { /* 3D not available */ }
    }, reduce ? 100 : 1750);
  });
  $('#evidence').textContent = D.tiers.reduce((n, t) => n + t.items.length, 0) + ' trophies left behind';

  /* copy handle */
  const toast = $('#toast'); let tt;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    navigator.clipboard?.writeText(b.dataset.copy).then(() => {
      toast.textContent = 'Copied ' + b.dataset.copy;
      toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 1600);
    });
  });

  /* ---------- slides: stagger index, in-view state, nav, dots ---------- */
  const slides = $$('.slide');
  slides.forEach(s => $$('.rv', s).forEach((el, i) => el.style.setProperty('--i', i)));
  $('#dots').innerHTML = slides.map(s => `<a href="#${s.id}" data-l="${s.dataset.label}" aria-label="${s.dataset.label}"></a>`).join('');
  const dots = $$('#dots a'), links = $$('#menu a');

  const countUp = el => {
    const n = +el.dataset.count; if (reduce) { el.textContent = n; return; }
    const t0 = performance.now(), d = 900;
    const step = t => { const p = Math.min((t - t0) / d, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle('in', e.isIntersecting);
    if (e.isIntersecting) {
      const i = slides.indexOf(e.target);
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
      links.forEach(l => l.classList.toggle('on', l.hash === '#' + e.target.id));
      $$('h2', e.target).forEach(scramble);
      if (e.target.id === 'achievements') $$('[data-count]').forEach(countUp);
    }
  }), { rootMargin: '-25% 0px -25% 0px' });
  slides.forEach(s => io.observe(s));
  document.documentElement.classList.remove('no-js'); // only hide-then-reveal once everything above worked

  const burger = $('#burger'), menu = $('#menu');
  const setMenu = o => { burger.setAttribute('aria-expanded', o); menu.classList.toggle('open', o); };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  links.forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ticker */
  (() => {
    const items = [...D.tiers[0].items, ...D.tiers[1].items.slice(0, 5)].map(esc);
    const row = items.map(t => `<span>${t}</span><b>◆</b>`).join('');
    $('#ticker').innerHTML = `<div>${row}${row}</div>`;
  })();

  /* heading scramble on enter */
  const scramble = el => {
    const txt = el.dataset.t || (el.dataset.t = el.textContent);
    if (reduce) return;
    const ch = 'ABCDEF0123456789#<>/', t0 = performance.now(), d = 650;
    const step = now => {
      const p = Math.min((now - t0) / d, 1), n = Math.floor(p * txt.length);
      el.textContent = txt.slice(0, n) + [...txt.slice(n)].map(c => c === ' ' ? ' ' : ch[Math.random() * ch.length | 0]).join('');
      if (p < 1) requestAnimationFrame(step); else el.textContent = txt;
    };
    requestAnimationFrame(step);
  };

  /* typing motto */
  (() => {
    const el = $('#typing'); if (reduce) return;
    let p = 0, c = 0, del = false;
    const tick = () => {
      const w = D.motto[p];
      el.textContent = w.slice(0, del ? --c : ++c);
      let ms = del ? 24 : 85;
      if (!del && c === w.length) { ms = 2200; del = true; }
      else if (del && c === 0) { del = false; p = (p + 1) % D.motto.length; ms = 400; }
      setTimeout(tick, ms);
    };
    el.textContent = ''; setTimeout(tick, 700);
  })();

  /* scroll progress bar */
  const bar = $('#bar');
  const prog = () => {
    const i = slides.reduce((c, sl, k) => sl.getBoundingClientRect().top < innerHeight / 2 ? k : c, 0);
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
    links.forEach(l => l.classList.toggle('on', l.hash === '#' + slides[i].id));
    bar.style.setProperty('--p', scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
  };
  addEventListener('scroll', prog, { passive: true }); prog();

  /* ---------- 3D world: one hero object per slide ---------- */
  const cv = $('#stage');
  if (!window.THREE) { cv.hidden = true; return; }
  let R;
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { cv.hidden = true; return; }
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(38, 1, .1, 80); cam.position.set(0, 0, 7.5);
  scene.add(new THREE.AmbientLight(0x8899aa, .6));
  const l1 = new THREE.PointLight(0x00ff88, 2.6, 40); l1.position.set(4, 3, 5); scene.add(l1);
  const l2 = new THREE.PointLight(0x19c37d, 2.2, 40); l2.position.set(-4, -2, 4); scene.add(l2);

  const body = new THREE.MeshStandardMaterial({ color: 0x0c1814, metalness: .85, roughness: .28, emissive: 0x003a22, emissiveIntensity: .7 });
  const edge = new THREE.LineBasicMaterial({ color: 0x00ff88, transparent: true, opacity: .7 });
  const gold = body.clone(); gold.side = THREE.DoubleSide;
  const goldL = edge;
  const wire = (c, o = .5) => new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: o });
  const solid = (c, o = .8) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o });
  const part = (geo, parent, pos, m = body, lm = edge) => {
    const o = new THREE.Mesh(geo, m);
    o.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 20), lm));
    if (pos) o.position.set(...pos);
    parent.add(o); return o;
  };

  const anchor = new THREE.Group(); scene.add(anchor);
  const slot = () => { const root = new THREE.Group(), inner = new THREE.Group(); root.add(inner); anchor.add(root); return { root, inner }; };
  const slots = [slot(), slot(), slot(), slot(), slot()];

  /* 0 · holographic chrome hand */
  const hand = slots[0].inner;
  const hm = new THREE.MeshStandardMaterial({ color: 0x0a1512, metalness: .92, roughness: .18, emissive: 0x00552f, emissiveIntensity: .85 });
  const shellM = new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: .13, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false });
  const hpart = (geo, parent, pos) => {
    const o = new THREE.Mesh(geo, hm), sh = new THREE.Mesh(geo, shellM); sh.scale.setScalar(1.15);
    o.add(sh); o.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edge));
    if (pos) o.position.set(...pos); parent.add(o); return o;
  };
  const palm = hpart(new THREE.SphereGeometry(1, 18, 12), hand); palm.scale.set(.76, .8, .3);
  hpart(new THREE.CylinderGeometry(.4, .5, .9, 12), hand, [0, -1.1, 0]);
  [-.8, -1.4].forEach(y => { const b = new THREE.Mesh(new THREE.TorusGeometry(.46, .03, 8, 32), solid(0x19c37d, .9)); b.rotation.x = Math.PI / 2; b.position.y = y; hand.add(b); });
  const core = new THREE.Mesh(new THREE.CircleGeometry(.26, 6), solid(0x00ff88, .95)); core.position.z = .31; hand.add(core);
  const coreRing = new THREE.Mesh(new THREE.TorusGeometry(.4, .02, 6, 6), solid(0x19c37d, .9)); coreRing.position.z = .31; hand.add(coreRing);
  const makeFinger = (x, y, segs, rad) => {
    const base = new THREE.Group(); base.position.set(x, y, 0); hand.add(base);
    const joints = []; let parent = base, tip;
    segs.forEach((L, i) => {
      const j = new THREE.Group(); if (i) j.position.y = segs[i - 1]; parent.add(j);
      const r = rad * (1 - i * .12);
      hpart(new THREE.CylinderGeometry(r * .88, r, L, 10), j, [0, L / 2, 0]);
      hpart(new THREE.SphereGeometry(r * 1.12, 12, 10), j);
      if (i === segs.length - 1) { tip = new THREE.Mesh(new THREE.SphereGeometry(r * .8, 10, 8), solid(0x19c37d, 1)); tip.position.y = L; j.add(tip); }
      joints.push(j); parent = j;
    });
    return { base, joints, tip };
  };
  const thumb = makeFinger(-.72, -.3, [.5, .42], .125);
  const fingers = [[-.48, 1.1], [-.16, 1.18], [.16, 1.1], [.48, .88]].map(([x, s]) => makeFinger(x, .62, [.46 * s, .34 * s, .28 * s], .108));
  const bend = [1.35, 1.5, 1.2];
  const ring = (r, c, tilt) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, .012, 8, 96), solid(c, .7)); m.rotation.x = tilt; slots[0].root.add(m); return m; };
  const rA = ring(2.4, 0x00ff88, 1.25), rB = ring(2.6, 0x19c37d, .45);
  /* fingertip light trails (world space) */
  const TL = 14, tips = [thumb.tip, ...fingers.map(f => f.tip)], tv = new THREE.Vector3();
  const tpos = new Float32Array(tips.length * TL * 3), tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(tpos, 3));
  const trail = new THREE.Points(tg, new THREE.PointsMaterial({ color: 0x19c37d, size: .07, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false }));
  trail.frustumCulled = false; scene.add(trail);
  const POSES = [[0, 0, 0, 0, 0], [.9, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 1, 1, 0], [0, 1, 1, 1, 1], [1, 0, 0, 1, 1]];
  let curl = [0, 0, 0, 0, 0];

  /* 1 · trophy */
  const T = slots[1].inner; T.position.y = -.2;
  const prof = [[.01, -.5], [.3, -.45], [.55, -.1], [.95, .5], [1.1, 1.3], [.01, 1.3]].map(([x, y]) => new THREE.Vector2(x, y));
  part(new THREE.LatheGeometry(prof, 24), T, [0, -.2, 0], gold, goldL);
  part(new THREE.CylinderGeometry(.16, .24, .7, 10), T, [0, -.95, 0], gold, goldL);
  part(new THREE.BoxGeometry(1.5, .22, 1.5), T, [0, -1.4, 0], gold, goldL);
  const hL = part(new THREE.TorusGeometry(.42, .07, 8, 24, Math.PI), T, [-1.05, .55, 0], gold, goldL); hL.rotation.z = Math.PI / 2;
  const hR = part(new THREE.TorusGeometry(.42, .07, 8, 24, Math.PI), T, [1.05, .55, 0], gold, goldL); hR.rotation.z = -Math.PI / 2;
  const star = part(new THREE.OctahedronGeometry(.38), T, [0, 1.85, 0], gold, goldL);

  /* 2 · cube cluster (projects) */
  const C = slots[2].inner;
  C.add(new THREE.Mesh(new THREE.IcosahedronGeometry(.75, 1), wire(0x19c37d, .6)));
  const cubes = D.projects.map((_, n) => {
    const a = n / D.projects.length * Math.PI * 2, m = part(new THREE.BoxGeometry(.65, .65, .65), C);
    m.userData = { a, y: (n % 2 ? .5 : -.5) }; C.add(m); return m;
  });

  /* 3 · globe with satellites (connect) */
  const G = slots[3].inner;
  G.add(new THREE.Mesh(new THREE.SphereGeometry(1.3, 22, 14), wire(0x19c37d, .45)));
  G.add(new THREE.Mesh(new THREE.SphereGeometry(1.25, 20, 12), solid(0x041014, .9)));
  const sats = [[.3, 0, 1.9, .9, 0x00ff88], [1.1, .8, 2.3, -.6, 0x19c37d], [-.5, 1.6, 2.7, .45, 0x00ff88]].map(([rx, ry, r, sp, col]) => {
    const g = new THREE.Group(); g.rotation.set(rx, ry, 0); G.add(g);
    g.add(new THREE.Mesh(new THREE.TorusGeometry(r, .008, 6, 90), solid(col, .5)));
    const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), solid(col, 1)); g.add(m);
    return { m, r, sp, a: Math.random() * 6 };
  });

  /* 4 · crosshair (games) */
  const X = slots[4].inner;
  const xa = new THREE.Group(), xb = new THREE.Group(); X.add(xa, xb);
  xa.add(new THREE.Mesh(new THREE.TorusGeometry(1.6, .03, 8, 80), solid(0x00ff88, .9)));
  xb.add(new THREE.Mesh(new THREE.TorusGeometry(1, .02, 8, 64), solid(0x19c37d, .8)));
  [[0, 1.9, .1, .6], [0, -1.9, .1, .6], [1.9, 0, .6, .1], [-1.9, 0, .6, .1]].forEach(([x, y, w, h]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .08), solid(0x00ff88, .95)); b.position.set(x, y, 0); xa.add(b);
  });
  X.add(new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), solid(0x00ff88, 1)));

  /* world: moving floor grid + dust */
  const grid = new THREE.GridHelper(60, 60, 0x00ff88, 0x0b4a33);
  grid.material.transparent = true; grid.material.opacity = .22; grid.position.y = -3.4; scene.add(grid);
  const pts = new Float32Array(1200);
  for (let i = 0; i < 1200; i += 3) {
    const r = 5 + Math.random() * 8, a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1);
    pts[i] = r * Math.sin(b) * Math.cos(a); pts[i + 1] = r * Math.cos(b); pts[i + 2] = r * Math.sin(b) * Math.sin(a) - 3;
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x19c37d, size: .04, transparent: true, opacity: .65 }));
  scene.add(dust);

  const SIDES = [1, -1, 1, -1, 1], SCALE = [.95, .9, .9, .85, .72];
  const N = slides.length, TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;

  let tops = [], visW = 10, wide = true;
  const measure = () => { tops = slides.map(s => s.offsetTop); };
  const resize = () => {
    R.setSize(innerWidth, innerHeight, false);
    cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    visW = 2 * Math.tan(cam.fov * Math.PI / 360) * cam.position.z * cam.aspect;
    wide = innerWidth > 860; measure();
  };
  addEventListener('resize', resize); resize();
  new ResizeObserver(measure).observe($('main'));
  document.fonts?.ready.then(measure);

  const cur = { pf: 0, x: 0 };
  let mx = 0, my = 0, last = performance.now();
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });

  /* tap or click a 3D object: it spins, and the hand holds a new pose */
  let kick = 0, forced = 0, hold = 0;
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
  const hit = e => {
    if (e.target.closest('a,button,nav,li,.pc,.card,.gm,.chat,.stat,#intro')) return false;
    pt.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2);
    ray.setFromCamera(pt, cam);
    return ray.intersectObjects(slots.filter(s => s.root.visible).map(s => s.inner), true).some(h => h.object.isMesh);
  };
  addEventListener('click', e => {
    if (moved > 8 || !hit(e)) return;
    const i = slots.findIndex(sl => sl.root.visible);
    combo = performance.now() - lastTap < 1500 ? combo + 1 : 1; lastTap = performance.now();
    kick = reduce ? 0 : Math.PI * 2; forced = (forced + 1) % POSES.length; hold = performance.now() + 4000;
    if (!reduce) burst(i);
    call((i ? 'Boom' : CALLS[forced]) + (combo > 1 ? '  x' + combo + ' combo' : ''));
  });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') document.body.style.cursor = hit(e) ? 'pointer' : ''; });

  /* burst: sparks, shockwaves and a callout */
  const CALLS = ['Open fire', 'Locked on', 'Knockout', 'Rock the lobby', 'GG easy', 'Victory'];
  const SN = 260, sPos = new Float32Array(SN * 3), sVel = new Float32Array(SN * 3), sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  const sMat = new THREE.PointsMaterial({ color: 0x7dffbc, size: .09, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const sparks = new THREE.Points(sGeo, sMat); sparks.frustumCulled = false; scene.add(sparks);
  const waves = [0, 1, 2].map(() => { const w = new THREE.Mesh(new THREE.TorusGeometry(1, .02, 8, 90), solid(0x00ff88, 0)); scene.add(w); return w; });
  let power = 0, age = 9, combo = 0, lastTap = 0, callT;
  const center = new THREE.Vector3();
  const burst = i => {
    slots[i].root.getWorldPosition(center);
    for (let n = 0; n < SN; n++) {
      const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), v = 2 + Math.random() * 5;
      sPos.set([center.x, center.y, center.z], n * 3);
      sVel.set([v * Math.sin(b) * Math.cos(a), v * Math.sin(b) * Math.sin(a), v * Math.cos(b)], n * 3);
    }
    waves.forEach(w => w.position.copy(center));
    age = 0; power = 1;
  };
  const call = text => {
    const el = $('#toast'); el.textContent = text; el.classList.add('show');
    clearTimeout(callT); callT = setTimeout(() => el.classList.remove('show'), 1300);
  };
  const effects = dt => {
    age += dt; power *= .94;
    sMat.opacity = Math.max(0, 1 - age / 1.1);
    for (let n = 0; n < SN * 3; n++) { sPos[n] += sVel[n] * dt; sVel[n] *= .95; }
    sGeo.attributes.position.needsUpdate = true;
    waves.forEach((w, n) => {
      const p = Math.max(0, age - n * .14);
      w.scale.setScalar(.2 + p * 4); w.material.opacity = p ? Math.max(0, .9 - p * 1.3) : 0;
    });
    hm.emissiveIntensity = .85 + power * 2.5;
    l1.intensity = 2.6 + power * 6;
  };

  /* drag to spin */
  let drag = null, spin = 0, spinV = 0, moved = 0;
  addEventListener('pointerdown', e => { moved = 0; if (hit(e)) drag = e.clientX; });
  addEventListener('pointerup', () => drag = null);
  addEventListener('pointercancel', () => drag = null);
  addEventListener('pointermove', e => {
    if (drag === null) return;
    spinV = (e.clientX - drag) * .012; moved += Math.abs(e.clientX - drag); drag = e.clientX;
  });

  /* ---------- richer scene: reflections, horizon, shards, beams, comets, hologram stage ---------- */
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  try {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const q = c.getContext('2d'); q.fillStyle = '#020807'; q.fillRect(0, 0, 512, 256);
    [[40, '#5fbf93', 18], [150, '#007a45', 50], [300, '#0f6f52', 90], [430, '#ff3552', 18]].forEach(([x, col, w]) => { q.fillStyle = col; q.fillRect(x, 40, w, 110); });
    const tex = new THREE.CanvasTexture(c); tex.mapping = THREE.EquirectangularReflectionMapping;
    const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromEquirectangular(tex).texture; pm.dispose(); tex.dispose();
  } catch (e) { /* no reflections on this device */ }
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const q = c.getContext('2d'), gr = q.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    q.fillStyle = gr; q.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  })();
  const add = (color, opacity, extra) => new THREE.MeshBasicMaterial(Object.assign({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }, extra));
  /* wireframe mountains on the horizon, low in the middle so the hero stays clear */
  const landGeo = new THREE.PlaneGeometry(100, 16, 64, 8); landGeo.rotateX(-Math.PI / 2);
  const lp = landGeo.attributes.position;
  for (let i = 0; i < lp.count; i++) {
    const x = lp.getX(i), z = lp.getZ(i), side = Math.min(1, Math.abs(x) / 24);
    lp.setY(i, Math.abs(Math.sin(x * .31 + z * .7) * 2.2 + Math.sin(x * .83 - z * .45) * 1.3 + Math.sin(x * 1.9) * .5) * (.25 + side * 1.5));
  }
  const landFill = new THREE.Mesh(landGeo, new THREE.MeshBasicMaterial({ color: 0x02100b })), landWire = new THREE.Mesh(landGeo, add(0x00ff88, .16, { wireframe: true }));
  [landFill, landWire].forEach(m => { m.position.set(0, -3.5, -28); scene.add(m); });
  /* floating crystal shards */
  const shardGeos = [new THREE.OctahedronGeometry(.45), new THREE.IcosahedronGeometry(.38), new THREE.TetrahedronGeometry(.5)];
  const shards = Array.from({ length: innerWidth > 860 ? 34 : 14 }, (_, i) => {
    const geo = shardGeos[i % 3], m = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: i % 9 ? 0x00ff88 : 0xff3552, transparent: true, opacity: .35 }));
    m.position.set((Math.random() - .5) * 34, Math.random() * 12 - 3, -5 - Math.random() * 16); m.scale.setScalar(.4 + Math.random() * 1.1); m.userData.base = m.position.y;
    scene.add(m); return m;
  });
  /* rising data beams and passing comets */
  const beams = Array.from({ length: 16 }, () => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.035, 2.6), add(0x00ff88, .35));
    m.position.set((Math.random() - .5) * 34, Math.random() * 14 - 5, -8 - Math.random() * 14); m.userData.v = 1 + Math.random() * 2.5; scene.add(m); return m;
  });
  const comets = [0, 1, 2].map(i => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3, .03), add(i ? 0x9dffd0 : 0xff6a7d, 0)); m.rotation.z = -.35; m.userData.at = i * 2.3; scene.add(m); return m;
  });
  /* glow and hologram stage that sit with the hero object */
  const stage = new THREE.Group(); scene.add(stage);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x00c972, transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.scale.set(7, 7, 1); halo.position.z = -2; stage.add(halo);
  const pads = [1.1, 1.6, 2.1].map((r, i) => {
    const m = new THREE.Mesh(new THREE.RingGeometry(r, r + (i === 1 ? .09 : .025), 64, 1, 0, i === 1 ? 5 : Math.PI * 2), add(0x00ff88, .5 - i * .12, { side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.position.y = -1.95; stage.add(m); return m;
  });
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.1, 2.6, 40, 1, true), add(0x00ff88, .05, { side: THREE.DoubleSide }));
  cone.position.y = -.7; stage.add(cone);
  const scenery = (t, dt) => {
    const still = reduce ? 0 : 1;
    shards.forEach((m, i) => { m.rotation.x += dt * .3 * still; m.rotation.y += dt * .22 * still; m.position.y = m.userData.base + Math.sin(t * .6 + i) * .5 * still; });
    beams.forEach(m => { m.position.y += m.userData.v * dt * still; if (m.position.y > 10) m.position.y = -5; });
    comets.forEach(m => {
      const p = ((t + m.userData.at) % 7) / 1.4;
      m.material.opacity = still && p < 1 ? Math.sin(p * Math.PI) * .8 : 0;
      m.position.set(-14 + p * 24 + m.userData.at, 7 - p * 6, -12);
    });
    stage.position.copy(anchor.position); stage.visible = innerWidth > 860;
    pads.forEach((m, i) => m.rotation.z = t * (i % 2 ? -.5 : .35) * still);
    halo.material.opacity = .26 + Math.sin(t * 1.4) * .05 * still;
  };

  const frame = now => {
    kick *= .93; spin += spinV; spinV *= .92; if (drag === null) spin *= .97;
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, .05); last = now;
    const t = now / 1000, idle = reduce ? 0 : 1, di = dt * idle;
    const y = scrollY + innerHeight * .5;

    let i = 0; tops.forEach((tp, k) => { if (y >= tp) i = k; });
    const a = tops[i], b = tops[i + 1] ?? a + innerHeight;
    const gT = i < N - 1 ? sm(.5, 1, (y - a) / (b - a)) : 0;
    const k = reduce ? 1 : 1 - Math.exp(-dt * 6);
    cur.pf = lerp(cur.pf, i + gT, k);
    cur.x = lerp(cur.x, lerp(SIDES[i], SIDES[Math.min(i + 1, N - 1)], gT) * (wide ? visW * .245 : 0), k);
    anchor.position.set(cur.x, 0, 0);
    const H = visW / cam.aspect, sc = wide ? 1 : Math.min(.55, visW / 4.8);

    slots.forEach((s, n) => {
      const d = cur.pf - n, w = sm(0, 1, 1 - Math.abs(d) * 1.2);
      s.root.visible = w > .01;
      s.root.position.y = wide ? 0 : H * .26 + (scrollY - tops[n]) * H / innerHeight;
      s.root.scale.setScalar(Math.max(w, .0001) * SCALE[n] * sc);
      s.root.rotation.y = (reduce ? 0 : -d * 1.2) + mx * .3 + kick + spin;
      s.root.rotation.x = my * .15;
    });

    /* hand: poses (open, point, fist, rock, thumbs-up, peace) then a finger wave */
    const pi = idle ? Math.floor(t / 2.4) % (POSES.length + 1) : 0;
    const tp = now < hold ? POSES[forced] : pi === POSES.length ? [0, 1, 2, 3, 4].map(n => n ? .45 + .45 * Math.sin(t * 3 - n * .9) : 0) : POSES[pi], kc = 1 - Math.exp(-dt * 5);
    curl = curl.map((v, n) => lerp(v, tp[n], kc));
    thumb.base.rotation.z = .95 - .85 * curl[0];
    thumb.joints.forEach((j, n) => { j.rotation.x = curl[0] * (n ? 1.2 : .8); });
    fingers.forEach((f, n) => f.joints.forEach((j, m) => { j.rotation.x = Math.max(0, curl[n + 1] + Math.sin(t * 2 + n) * .05 * idle) * bend[m]; }));
    hand.position.y = -.15 + Math.sin(t * .9) * .06 * idle; hand.rotation.y = Math.sin(t * .6) * .3 * idle;
    core.scale.setScalar(1 + .18 * Math.sin(t * 4) * idle); coreRing.rotation.z += di * 1.6;
    rA.visible = rB.visible = wide;
    trail.visible = wide && slots[0].root.visible;
    if (trail.visible) tips.forEach((tp2, n) => {
      const o = n * TL * 3;
      tpos.copyWithin(o + 3, o, o + (TL - 1) * 3);
      tp2.getWorldPosition(tv); tpos[o] = tv.x; tpos[o + 1] = tv.y; tpos[o + 2] = tv.z;
    });
    tg.attributes.position.needsUpdate = true;
    rA.rotation.z += di * .6; rB.rotation.z -= di * .4;

    /* trophy */
    slots[1].inner.position.y = -.35;
    slots[1].inner.rotation.y = t * .5 * idle; star.rotation.y = t * 1.4 * idle; star.position.y = 1.85 + Math.sin(t * 2) * .08 * idle;
    /* cubes */
    slots[2].inner.rotation.z = t * .15 * idle;
    cubes.forEach((m, n) => {
      const u = m.userData, r = 1.9;
      m.position.set(Math.cos(u.a) * r, Math.sin(u.a) * r, Math.sin(t + n) * .2 * idle);
      m.rotation.x += di * (.5 + n * .2); m.rotation.y += di * .7;
    });
    /* globe */
    slots[3].inner.rotation.y = t * .25 * idle;
    sats.forEach(s => { s.a += di * s.sp; s.m.position.set(Math.cos(s.a) * s.r, Math.sin(s.a) * s.r, 0); });
    /* crosshair */
    xa.rotation.z += di * .5; xb.rotation.z -= di * .9;

    /* world motion tied to scroll */
    grid.position.z = (scrollY * .004) % 1;
    dust.rotation.y = t * .03 * idle; dust.rotation.x = scrollY * .0002;
    cam.position.x += (mx * .6 - cam.position.x) * k; cam.position.y += (-my * .4 - cam.position.y) * k;
    cam.lookAt(0, 0, 0);
    scenery(now / 1000, dt);
    effects(dt);
    hand.scale.setScalar(1 + power * .14);
    R.render(scene, cam);
  };
  requestAnimationFrame(frame);
})();
