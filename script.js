/* Edit this file to update the site. No build step needed. */
window.PORTFOLIO = {
  uids: ["6838532770206056449", "6751632828758228993"],

  socials: [
    { k: "tt", name: "TikTok", icon: "fab fa-tiktok", handle: "fool1once", url: "https://www.tiktok.com/@fool1once?_r=1&_t=ZS-9B6CuabyM7w", c: "#69c9d0" },
    { k: "fb", name: "Facebook", icon: "fab fa-facebook", handle: "Jhon F. Zenin", url: "https://www.facebook.com/share/19vGAKCmXk/", c: "#1877f2" },
    { k: "ig", name: "Instagram", icon: "fab fa-instagram", handle: "jhonchalant", url: "https://www.instagram.com/jhonchalant?xtok=ZXM3MHg5MDBzbWsz", c: "#e1306c" },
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
  scene.add(new THREE.HemisphereLight(0xfff4ec, 0x26404a, .75));
  const sun = new THREE.DirectionalLight(0xfff1e6, .65); sun.position.set(3, 4, 5); scene.add(sun);
  const rim = new THREE.DirectionalLight(0x6fe0d0, .5); rim.position.set(-4, 1, -2); scene.add(rim);

  const body = new THREE.MeshStandardMaterial({ color: 0x3f5866, metalness: .2, roughness: .45 });
  const edge = new THREE.LineBasicMaterial({ color: 0x4fd1b5, transparent: true, opacity: .7 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe6b84a, metalness: .35, roughness: .35, emissive: 0x3a2800, side: THREE.DoubleSide });
  const goldL = new THREE.LineBasicMaterial({ color: 0xf2cf72, transparent: true, opacity: .8 });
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

  /* 0 · realistic hand: one smooth skin surface, bent by finger bones */
  function makeHand(parent) {
    const clamp01 = v => Math.min(1, Math.max(0, v));
    const smin = (a, b, k) => { const h = clamp01(.5 + .5 * (b - a) / k); return b + (a - b) * h - k * h * (1 - h); };
    /* tapered capsule distance */
    const cap = (x, y, z, ax, ay, bx, by, ra, rb) => {
      const dx = bx - ax, dy = by - ay, t = clamp01(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
      return Math.hypot(x - ax - dx * t, y - ay - dy * t, z) - ra - (rb - ra) * t;
    };
    /* x, y, splay, segment lengths, radius */
    const F = [[-.5, -.62, .82, [.52, .4], .19], [-.43, .42, .1, [.47, .34, .27], .137], [-.13, .5, .02, [.53, .38, .28], .14],
               [.17, .45, -.06, [.49, .36, .27], .134], [.44, .32, -.16, [.39, .28, .25], .118]]
      .map(([x, y, a, len, r]) => ({ x, y, a, len, r, dx: -Math.sin(a), dy: Math.cos(a) }));
    const palmSDF = (x, y, z) => {
      const flat = z * 1.55; /* palm is wider than it is thick */
      let d = cap(x, y, flat, -.3, -.6, -.4, .32, .25, .21);
      [[-.05, -.62, -.12, .4], [.18, -.62, .17, .36], [.26, -.6, .42, .22]].forEach(([ax, ay, bx, by]) => d = smin(d, cap(x, y, flat, ax, ay, bx, by, .27, .2), .22));
      d = smin(d, cap(x, y, z * 1.15, -.32, -.72, -.52, -.3, .27, .2), .2); /* thumb pad */
      return smin(d, cap(x, y, z * 1.4, 0, -.75, .02, -1.75, .4, .42), .3); /* wrist */
    };
    const fingerSDF = (f, x, y, z) => {
      let px = f.x, py = f.y, s = 0, d = 9;
      const total = f.len.reduce((a, b) => a + b);
      f.len.forEach(L => {
        const nx = px + f.dx * L, ny = py + f.dy * L;
        d = smin(d, cap(x, y, z, px, py, nx, ny, f.r * (1 - .28 * s / total), f.r * (1 - .28 * (s + L) / total)), .025);
        d = smin(d, Math.hypot(x - px, y - py, z) - f.r * (1.04 - .27 * s / total), .06); /* knuckle */
        px = nx; py = ny; s += L;
      });
      return d;
    };
    const sdf = (x, y, z) => {
      const p = palmSDF(x, y, z);
      return F.reduce((d, f) => Math.min(d, smin(p, fingerSDF(f, x, y, z), .09)), p);
    };

    /* surface nets: turn the distance field into a mesh */
    const step = .042, o = [-1.55, -1.85, -.5], n = [66, 91, 25];
    const val = new Float32Array(n[0] * n[1] * n[2]), id = (i, j, k) => i + n[0] * (j + n[1] * k);
    for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++)
      val[id(i, j, k)] = sdf(o[0] + i * step, o[1] + j * step, o[2] + k * step);
    const pos = [], nor = [], col = [], si = [], sw = [], index = [], cell = new Map();
    const skin = new THREE.Color(0xd6a183), blush = new THREE.Color(0xc97f6d), c = new THREE.Color();
    const E = [];
    for (let a = 0; a < 8; a++) for (let b = 0; b < 3; b++) if (!(a >> b & 1)) E.push([a, a | 1 << b]);
    for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
      const v = [0, 1, 2, 3, 4, 5, 6, 7].map(q => val[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]);
      let x = 0, y = 0, z = 0, m = 0;
      E.forEach(([a, b]) => {
        if (v[a] < 0 === v[b] < 0) return;
        const t = v[a] / (v[a] - v[b]);
        x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; m++;
      });
      if (!m) continue;
      x = o[0] + (i + x / m) * step; y = o[1] + (j + y / m) * step; z = o[2] + (k + z / m) * step;
      cell.set(id(i, j, k), pos.length / 3);
      pos.push(x, y, z);
      const e = .02, g = new THREE.Vector3(sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)).normalize();
      nor.push(g.x, g.y, g.z);
      /* which bones move this point */
      let best = -1, bd = .07, along = 0;
      F.forEach((f, q) => {
        const d = fingerSDF(f, x, y, z), s = (x - f.x) * f.dx + (y - f.y) * f.dy;
        if (d < bd && s > -.1) { bd = d; best = q; along = s; }
      });
      let b0 = 0, b1 = 0, w = 0, tip = 0;
      if (best >= 0) {
        const f = F[best], first = 1 + F.slice(0, best).reduce((a, g2) => a + g2.len.length, 0);
        let s = 0;
        for (let q = 0; q < f.len.length; q++) {
          const t = clamp01((along - s + .1) / .2);
          if (t > 0) { b0 = q ? first + q - 1 : 0; b1 = first + q; w = t; }
          s += f.len[q];
        }
        tip = clamp01((along - s + .3) / .3);
      }
      si.push(b0, b1, 0, 0); sw.push(1 - w, w, 0, 0);
      c.copy(skin).lerp(blush, tip * .55); col.push(c.r, c.g, c.b);
    }
    /* join neighbouring cells into triangles, facing outward */
    const P = q => new THREE.Vector3().fromArray(pos, q * 3);
    const tri = (a, b, d) => {
      const face = P(b).sub(P(a)).cross(P(d).sub(P(a)));
      index.push(...(face.dot(new THREE.Vector3().fromArray(nor, a * 3)) < 0 ? [a, d, b] : [a, b, d]));
    };
    for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++)
      for (let ax = 0; ax < 3; ax++) {
        const p = [i, j, k], q = p.slice(); q[ax]++;
        if (val[id(...p)] < 0 === val[id(...q)] < 0) continue;
        const u = (ax + 1) % 3, v = (ax + 2) % 3;
        const quad = [[1, 1], [0, 1], [0, 0], [1, 0]].map(([du, dv]) => { const r = p.slice(); r[u] -= du; r[v] -= dv; return cell.get(id(...r)); });
        if (quad.includes(undefined)) continue;
        tri(quad[0], quad[1], quad[2]); tri(quad[0], quad[2], quad[3]);
      }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
    geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    geo.setIndex(index);
    const mesh = new THREE.SkinnedMesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .58, metalness: 0, skinning: true }));
    mesh.frustumCulled = false;

    const root = new THREE.Bone(), bones = [root], nailM = new THREE.MeshStandardMaterial({ color: 0xe8b4a6, roughness: .25 });
    const chains = F.map(f => {
      const joints = []; let prev = root;
      f.len.forEach((L, q) => {
        const b = new THREE.Bone();
        if (q) b.position.y = f.len[q - 1]; else { b.position.set(f.x, f.y, 0); b.rotation.z = f.a; }
        prev.add(b); bones.push(b); joints.push(b); prev = b;
      });
      /* fingernail on the back of the last segment */
      const L = f.len[f.len.length - 1], nail = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), nailM);
      nail.scale.set(f.r * .5, f.r * .78, f.r * .2); nail.position.set(0, L * .72, -f.r * .68);
      prev.add(nail);
      return { base: joints[0], joints };
    });
    mesh.add(root); parent.add(mesh); mesh.updateMatrixWorld(true);
    mesh.bind(new THREE.Skeleton(bones));
    return { mesh, thumb: chains[0], fingers: chains.slice(1) };
  }
  const hand = slots[0].inner;
  const { thumb, fingers } = makeHand(hand);
  const bend = [1.25, 1.5, 1.1];
  const ring = (r, c, tilt) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, .008, 8, 96), solid(c, .35)); m.rotation.x = tilt; slots[0].root.add(m); return m; };
  const rA = ring(2.1, 0x4fd1b5, 1.3), rB = ring(2.45, 0x6cc4ea, .45);
  const POSES = [[0, 0, 0, 0, 0], [.7, 0, 1, 1, 1], [.8, .9, .9, .9, .9], [.7, 0, 1, 1, 0], [0, .9, .9, .9, .9], [.7, 0, 0, 1, 1]];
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
  C.add(new THREE.Mesh(new THREE.IcosahedronGeometry(.75, 1), wire(0x6cc4ea, .6)));
  const cubes = D.projects.map((_, n) => {
    const a = n / D.projects.length * Math.PI * 2, m = part(new THREE.BoxGeometry(.65, .65, .65), C);
    m.userData = { a, y: (n % 2 ? .5 : -.5) }; C.add(m); return m;
  });

  /* 3 · globe with satellites (connect) */
  const G = slots[3].inner;
  G.add(new THREE.Mesh(new THREE.SphereGeometry(1.3, 22, 14), wire(0x6cc4ea, .45)));
  G.add(new THREE.Mesh(new THREE.SphereGeometry(1.25, 20, 12), solid(0x22313c, .9)));
  const sats = [[.3, 0, 1.9, .9, 0x4fd1b5], [1.1, .8, 2.3, -.6, 0x6cc4ea], [-.5, 1.6, 2.7, .45, 0xff3c5a]].map(([rx, ry, r, sp, col]) => {
    const g = new THREE.Group(); g.rotation.set(rx, ry, 0); G.add(g);
    g.add(new THREE.Mesh(new THREE.TorusGeometry(r, .008, 6, 90), solid(col, .5)));
    const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), solid(col, 1)); g.add(m);
    return { m, r, sp, a: Math.random() * 6 };
  });

  /* 4 · crosshair (games) */
  const X = slots[4].inner;
  const xa = new THREE.Group(), xb = new THREE.Group(); X.add(xa, xb);
  xa.add(new THREE.Mesh(new THREE.TorusGeometry(1.6, .03, 8, 80), solid(0x4fd1b5, .9)));
  xb.add(new THREE.Mesh(new THREE.TorusGeometry(1, .02, 8, 64), solid(0x6cc4ea, .8)));
  [[0, 1.9, .1, .6], [0, -1.9, .1, .6], [1.9, 0, .6, .1], [-1.9, 0, .6, .1]].forEach(([x, y, w, h]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .08), solid(0xff3c5a, .95)); b.position.set(x, y, 0); xa.add(b);
  });
  X.add(new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), solid(0xff3c5a, 1)));

  /* world: moving floor grid + dust */
  const grid = new THREE.GridHelper(60, 60, 0x4fd1b5, 0x2f4a55);
  grid.material.transparent = true; grid.material.opacity = .22; grid.position.y = -3.4; scene.add(grid);
  const pts = new Float32Array(1200);
  for (let i = 0; i < 1200; i += 3) {
    const r = 5 + Math.random() * 8, a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1);
    pts[i] = r * Math.sin(b) * Math.cos(a); pts[i + 1] = r * Math.cos(b); pts[i + 2] = r * Math.sin(b) * Math.sin(a) - 3;
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x6cc4ea, size: .04, transparent: true, opacity: .65 }));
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

  const frame = now => {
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
      s.root.rotation.y = (reduce ? 0 : -d * 1.2) + mx * .3;
      s.root.rotation.x = my * .15;
    });

    /* hand: poses (open, point, fist, rock, thumbs-up, peace) then a finger wave */
    const pi = idle ? Math.floor(t / 2.4) % (POSES.length + 1) : 0;
    const tp = pi === POSES.length ? [0, 1, 2, 3, 4].map(n => n ? .45 + .45 * Math.sin(t * 3 - n * .9) : 0) : POSES[pi], kc = 1 - Math.exp(-dt * 5);
    curl = curl.map((v, n) => lerp(v, tp[n], kc));
    thumb.base.rotation.z = .82 - .75 * curl[0];
    thumb.joints.forEach((j, n) => { j.rotation.x = curl[0] * (n ? .8 : .55); });
    fingers.forEach((f, n) => f.joints.forEach((j, m) => { j.rotation.x = Math.max(0, curl[n + 1] + Math.sin(t * 2 + n) * .05 * idle) * bend[m]; }));
    hand.position.y = -.15 + Math.sin(t * .9) * .06 * idle; hand.rotation.y = Math.sin(t * .6) * .3 * idle;
    rA.visible = rB.visible = wide;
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
    R.render(scene, cam);
  };
  requestAnimationFrame(frame);
})();
