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
    { icon: "fas fa-link", name: "Hooker", tag: "Utility", desc: "Hook-based automation utility project." }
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
  const $ = s => document.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* achievements: the list is redrawn for each tab */
  const show = key => {
    $('#list').innerHTML = D.tiers.filter(t => key === 'all' || t.k === key)
      .flatMap(t => t.items.map(i => `<li>${i}<small>${t.label}</small></li>`)).join('');
    $('#list').scrollTop = 0;
    document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === key));
  };
  const total = D.tiers.reduce((n, t) => n + t.items.length, 0);
  $('#tabs').innerHTML = [{ k: 'all', label: 'All', items: { length: total } }, ...D.tiers]
    .map(t => `<button data-k="${t.k}">${t.label} (${t.items.length})</button>`).join('');
  $('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) show(b.dataset.k); };
  show('all');

  $('#uids').textContent = 'UID ' + D.uids.join(' and ');
  $('#games').textContent = 'I play ' + D.games.map(g => g.name).join(', ') + '.';
  $('#proj').innerHTML = D.projects.map(p => `<div><h3>${p.name}</h3><p>${p.desc}</p></div>`).join('');
  $('#links').innerHTML = D.socials.map(s => s.copy
    ? `<button data-copy="${s.handle}">${s.name}<span>${s.handle} (tap to copy)</span></button>`
    : `<a href="${s.url}" target="_blank" rel="noopener">${s.name}<span>${s.handle}</span></a>`).join('')
    + `<a href="${D.socials.find(s => s.k === 'dc').url}" target="_blank" rel="noopener">Join the Discord server<span>Open invite</span></a>`;
  $('#links').onclick = e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    navigator.clipboard?.writeText(b.dataset.copy).then(() => b.querySelector('span').textContent = 'Copied');
  };

  $('#stats').innerHTML = D.tiers.slice(0, 3).map(t => `<div><b>${t.items.length}</b>${t.label}</div>`).join('');
  const names = [...D.tiers[0].items, ...D.tiers[1].items.slice(0, 5)].map(n => `<span>${n}</span>`).join('');
  $('#ticker').innerHTML = names + names;

  let m = 0;
  if (!still) setInterval(() => {
    const el = $('#motto'); el.style.opacity = 0;
    setTimeout(() => { el.textContent = D.motto[++m % D.motto.length]; el.style.opacity = 1; }, 400);
  }, 3500);

  const sections = [...document.querySelectorAll('section')];
  let current = 0;
  const spy = () => {
    current = sections.reduce((c, s, i) => s.getBoundingClientRect().top < innerHeight / 2 ? i : c, 0);
    document.querySelectorAll('#menu a').forEach(a => a.classList.toggle('on', a.hash === '#' + sections[current].id));
  };
  addEventListener('scroll', spy, { passive: true }); spy();

  /* 3D: one object per section */
  if (!window.THREE) return;
  let R;
  try { R = new THREE.WebGLRenderer({ canvas: $('#stage'), antialias: true, alpha: true }); } catch { return; }
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, .1, 50);
  cam.position.z = 8;
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb5cfc4, .95));
  const sun = new THREE.DirectionalLight(0xffffff, .45); sun.position.set(3, 4, 5); scene.add(sun);
  const clay = new THREE.MeshStandardMaterial({ color: 0x1d2b27, roughness: .28, metalness: .55, flatShading: true });
  const green = new THREE.MeshStandardMaterial({ color: 0x17a577, roughness: .35, metalness: .2 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe3b650, roughness: .3, metalness: .45 });

  const line = new THREE.LineBasicMaterial({ color: 0x4dffbd, transparent: true, opacity: .55 });
  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); if (geo.type !== 'TorusGeometry') o.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 20), line));
    parent.add(o); return o;
  };
  const groups = sections.map(() => { const g = new THREE.Group(); scene.add(g); return g; });
  const [hand, trophy, cubes, globe] = groups;

  /* hand */
  add(hand, new THREE.SphereGeometry(1, 18, 12), clay).scale.set(.76, .82, .34);
  add(hand, new THREE.CylinderGeometry(.4, .48, .9, 12), clay, 0, -1.1);
  add(hand, new THREE.TorusGeometry(.47, .06, 12, 40), green, 0, -1.3).rotation.x = Math.PI / 2;
  const finger = (x, y, lengths, r) => {
    let parent = add(hand, new THREE.SphereGeometry(r, 10, 8), clay, x, y);
    const base = parent, joints = [];
    lengths.forEach((L, i) => {
      const j = new THREE.Group(); j.position.y = i ? lengths[i - 1] : 0; parent.add(j);
      add(j, new THREE.CylinderGeometry(r * .9, r, L, 10), clay, 0, L / 2);
      add(j, new THREE.SphereGeometry(r, 10, 8), i ? clay : green);
      add(j, new THREE.SphereGeometry(r * .9, 10, 8), i === lengths.length - 1 ? green : clay, 0, L);
      joints.push(j); parent = j;
    });
    return { base, joints };
  };
  const thumb = finger(-.68, -.3, [.5, .42], .14);
  const fingers = [[-.48, 1.1], [-.16, 1.18], [.16, 1.1], [.48, .88]].map(([x, s]) => finger(x, .62, [.46 * s, .34 * s, .28 * s], .12));
  const poses = [[0, 0, 0, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 1, 1, 0], [0, 1, 1, 1, 1], [1, 0, 0, 1, 1]];
  const curl = [0, 0, 0, 0, 0];

  /* trophy */
  const cup = [[.01, -.5], [.3, -.45], [.55, -.1], [.95, .5], [1.1, 1.3], [1, 1.3]].map(p => new THREE.Vector2(...p));
  const gold2 = gold.clone(); gold2.side = THREE.DoubleSide;
  add(trophy, new THREE.LatheGeometry(cup, 40), gold2);
  add(trophy, new THREE.CylinderGeometry(.16, .26, .7, 20), gold, 0, -.8);
  add(trophy, new THREE.BoxGeometry(1.4, .28, 1.4), clay, 0, -1.28);
  [-1, 1].forEach(s => add(trophy, new THREE.TorusGeometry(.42, .08, 12, 32, Math.PI), gold, s * 1.02, .75).rotation.z = -s * Math.PI / 2);

  /* cubes */
  D.projects.forEach((_, i) => {
    const a = i / D.projects.length * Math.PI * 2;
    add(cubes, new THREE.BoxGeometry(.6, .6, .6), i % 2 ? clay : green, Math.cos(a) * 1.7, Math.sin(a) * 1.7).rotation.set(a, a, 0);
  });
  add(cubes, new THREE.IcosahedronGeometry(.7), clay);

  /* globe */
  add(globe, new THREE.SphereGeometry(1.25, 20, 14), clay);
  add(globe, new THREE.SphereGeometry(1.27, 20, 14), new THREE.MeshBasicMaterial({ color: 0x0b7d59, wireframe: true, transparent: true, opacity: .25 }));
  [[1.2, 0], [1.9, .7]].forEach(([x, y]) => add(globe, new THREE.TorusGeometry(1.85, .025, 10, 90), green).rotation.set(x, y, 0));

  /* orbit rings and drifting particles */
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x0b7d59, transparent: true, opacity: .45 });
  const rings = groups.flatMap(g => [[2.3, 1.25], [2.75, .5]].map(([r, tilt]) => {
    const o = add(g, new THREE.TorusGeometry(r, .012, 8, 120), ringMat); o.rotation.x = tilt;
    add(o, new THREE.SphereGeometry(.08, 10, 8), green, r); return o;
  }));
  const pts = Array.from({ length: 900 }, () => (Math.random() - .5) * 18);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x0b7d59, size: .035, transparent: true, opacity: .5 }));
  scene.add(dust);

  let wide, mx = 0, my = 0, spin = 0, drag = null;
  const resize = () => {
    R.setSize(innerWidth, innerHeight, false);
    cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    wide = innerWidth > 860;
  };
  addEventListener('resize', resize); resize();
  addEventListener('pointerdown', e => drag = e.clientX);
  addEventListener('pointerup', () => drag = null);
  addEventListener('pointercancel', () => drag = null);
  addEventListener('pointermove', e => {
    mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
    if (drag !== null) { spin += (e.clientX - drag) * .01; drag = e.clientX; }
  });

  R.setAnimationLoop(ms => {
    const t = still ? 0 : ms / 1000;
    groups.forEach((g, i) => {
      const s = g.scale.x + ((i === current ? (wide ? 1 : .75) : 0) - g.scale.x) * .08;
      g.scale.setScalar(Math.max(s, .0001)); g.visible = s > .02;
      g.position.set(wide ? Math.tan(cam.fov * Math.PI / 360) * 8 * cam.aspect * .5 : 0, Math.sin(t) * .1, 0);
      g.rotation.y = spin + mx * .8 + (i ? t * .35 : Math.sin(t * .6) * .35);
      g.rotation.x = my * .4;
    });
    const pose = poses[Math.floor(t / 2.4) % poses.length];
    pose.forEach((v, i) => curl[i] += (v - curl[i]) * .08);
    thumb.base.rotation.z = .95 - .85 * curl[0];
    thumb.joints.forEach((j, i) => j.rotation.x = curl[0] * (i ? 1.2 : .8));
    fingers.forEach((f, i) => f.joints.forEach((j, n) => j.rotation.x = curl[i + 1] * [1.35, 1.5, 1.2][n]));
    rings.forEach((r, i) => r.rotation.z = t * (i % 2 ? -.35 : .5));
    dust.rotation.y = t * .03 + mx * .15; dust.position.y = scrollY * .0004;
    R.render(scene, cam);
  });
})();
