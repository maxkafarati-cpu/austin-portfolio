/* Procedural interior showrooms. window.buildRoom(THREE, id, {cutaway}) -> THREE.Group
   Room is 9 (x) × 8 (z) × 3.4 (y), centred on the origin, floor at y=0. */
window.buildRoom = function (THREE, id, opts) {
  opts = opts || {};
  const cut = !!opts.cutaway, W = 9, D = 8, H = 3.4;
  const g = new THREE.Group(), anim = [];
  const M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .7, metalness: .05 }, o || {}));
  const B = c => new THREE.MeshBasicMaterial({ color: c });
  const mat = (c, o) => (c && c.isMaterial) ? c : M(c, o);
  function box(w, h, d, c, x, y, z, o) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c, o)); m.position.set(x, y + h / 2, z); g.add(m); return m; }
  function cyl(r, h, c, x, y, z, o, r2) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r2 === undefined ? r : r2, r, h, 28), mat(c, o)); m.position.set(x, y + h / 2, z); g.add(m); return m; }
  function sph(r, c, x, y, z, o, sx, sy, sz) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat(c, o)); m.position.set(x, y, z); m.scale.set(sx || 1, sy || 1, sz || 1); g.add(m); return m; }
  function plane(w, h, map, x, y, z, ry) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry || 0; g.add(m); return m; }
  function led(w, h, d, c, x, y, z) { return box(w, h, d, B(c), x, y, z); }
  function pl(c, i, x, y, z, dist) { if (cut) return; const l = new THREE.PointLight(c, i, dist || 9, 1.6); l.position.set(x, y, z); g.add(l); }
  function tex(w, h, fn, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); fn(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
  const rnd = s => { const x = Math.sin(s * 91.7 + 3.1) * 43758.5; return x - Math.floor(x); };
  function screen(w, h, x, y, z, ry, scene, col, W_ = 256, H_ = 144) {
    const c = document.createElement('canvas'); c.width = W_; c.height = H_; const cx = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = plane(w, h, t, x, y, z, ry); let n = 0;
    anim.push(tt => { if ((n++ % 3) === 0 && window.Reel) { Reel.scenes[scene](cx, tt, W_, H_, col); t.needsUpdate = true; } }); return m;
  }
  function skyline(night, a, b) {
    return tex(1024, 512, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      if (night) for (let i = 0; i < 80; i++) { x.fillStyle = '#fff'; x.globalAlpha = rnd(i) * .8; x.fillRect(rnd(i + 5) * w, rnd(i + 9) * h * .5, 2, 2); } x.globalAlpha = 1;
      for (let i = 0; i < 26; i++) { const bw = 30 + rnd(i) * 60, bh = 80 + rnd(i + 2) * 220, bx = i * 42 - 10; x.fillStyle = night ? '#0a0c18' : '#1a1522'; x.fillRect(bx, h - bh, bw, bh); for (let yy = h - bh + 8; yy < h - 8; yy += 14) for (let xx = bx + 5; xx < bx + bw - 6; xx += 10) if (rnd(xx * 3 + yy) > .55) { x.fillStyle = night ? '#ffd27a' : '#ffb06a'; x.globalAlpha = .8; x.fillRect(xx, yy, 5, 7); x.globalAlpha = 1; } }
    });
  }
  const P = {
    living: { floor: '#7a5233', wall: '#d9d1c5', ceil: '#efe9df', fl: 'plank' },
    bedroom: { floor: '#b99a74', wall: '#cdbfa9', ceil: '#efe9df', fl: 'plank' },
    kitchen: { floor: '#2d2f36', wall: '#bfc3c8', ceil: '#e8eaed', fl: 'tile' },
    office: { floor: '#4a3426', wall: '#2e3b34', ceil: '#d9d4c8', fl: 'plank' },
    bath: { floor: '#d9cfbc', wall: '#e3dac8', ceil: '#f2ece0', fl: 'tile' },
    lounge: { floor: '#14101f', wall: '#0f0d1a', ceil: '#070610', fl: 'carpet' }
  }[id];
  // shell
  const floorTex = tex(512, 512, (x, w, h) => {
    x.fillStyle = P.floor; x.fillRect(0, 0, w, h);
    if (P.fl === 'plank') for (let i = 0; i < 8; i++) { x.fillStyle = `rgba(0,0,0,${.05 + rnd(i) * .14})`; x.fillRect(0, i * 64, w, 64); x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(0, i * 64, w, 2); x.fillRect(((i * 173) % 512), i * 64, 2, 64); }
    if (P.fl === 'tile') { x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 3; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); } for (let i = 0; i < 16; i++) { x.fillStyle = `rgba(255,255,255,${rnd(i) * .06})`; x.fillRect((i % 4) * 128, Math.floor(i / 4) * 128, 128, 128); } }
    if (P.fl === 'carpet') for (let i = 0; i < 1200; i++) { x.fillStyle = `rgba(255,255,255,${rnd(i) * .03})`; x.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  }, [3, 3]);
  const fl = new THREE.Mesh(new THREE.BoxGeometry(W, .2, D), new THREE.MeshStandardMaterial({ map: floorTex, roughness: P.fl === 'carpet' ? 1 : .35, metalness: .05 })); fl.position.y = -.1; g.add(fl);
  const wm = M(P.wall, { roughness: .9 });
  box(W, H, .2, wm, 0, 0, -D / 2 - .1);
  box(.2, H, D, wm, -W / 2 - .1, 0, 0);
  if (!cut) { box(.2, H, D, wm, W / 2 + .1, 0, 0); box(W, H, .2, wm, 0, 0, D / 2 + .1); box(W, .2, D, M(P.ceil, { roughness: 1 }), 0, H, 0); }
  else { box(.2, H, D, wm, W / 2 + .1, 0, 0); }
  box(W, .18, .08, M('#ffffff', { roughness: .6 }), 0, 0, -D / 2 + .04); box(.08, .18, D, M('#ffffff', { roughness: .6 }), -W / 2 + .04, 0, 0);
  // window on the right wall
  function win(night, a, b, wy, wz, wd) {
    wy = wy || 1.75; wz = wz || 0; wd = wd || 5;
    plane(wd, 2.3, skyline(night, a, b), W / 2 - .02, wy, wz, -Math.PI / 2);
    const fm = M('#111114', { metalness: .6, roughness: .4 });
    box(.12, .08, wd + .1, fm, W / 2 - .06, wy - 1.19, wz); box(.12, .08, wd + .1, fm, W / 2 - .06, wy + 1.15, wz);
    box(.12, 2.4, .08, fm, W / 2 - .06, wy - 1.2, wz - wd / 2); box(.12, 2.4, .08, fm, W / 2 - .06, wy - 1.2, wz + wd / 2); box(.12, 2.4, .05, fm, W / 2 - .06, wy - 1.2, wz);
  }
  const art = (c1, z, y, w, h) => { box(.05, h, w, M('#111'), -W / 2 + .05, y, z); const m = plane(w - .12, h - .12, tex(128, 128, (x, a, b) => { const gr = x.createLinearGradient(0, 0, a, b); gr.addColorStop(0, c1); gr.addColorStop(1, '#111'); x.fillStyle = gr; x.fillRect(0, 0, a, b); x.fillStyle = 'rgba(255,255,255,.2)'; x.beginPath(); x.arc(70, 60, 34, 0, 7); x.fill(); }), -W / 2 + .09, y + h / 2, z, Math.PI / 2); m.scale.set(1, 1, 1); };
  const plant = (x, z, s) => { s = s || 1; cyl(.3 * s, .5 * s, M('#e9e4da'), x, 0, z); sph(.5 * s, M('#2f7d3e', { roughness: .9 }), x, .95 * s, z, null, 1, 1.15, 1); sph(.32 * s, M('#3c9a4d', { roughness: .9 }), x + .2 * s, 1.35 * s, z + .1 * s); };
  const rug = (w, d, c, x, z) => box(w, .03, d, M(c, { roughness: 1 }), x, 0, z);

  if (id === 'living') {
    rug(5.4, 3.6, '#2a2a33', 0, .2);
    const sofa = M('#e7dfd2', { roughness: 1 });
    box(3.8, .45, 1.15, sofa, 0, 0, 1.6); box(3.8, .85, .32, sofa, 0, .45, 2.05); box(.34, .75, 1.15, sofa, -2.0, 0, 1.6); box(.34, .75, 1.15, sofa, 2.0, 0, 1.6);
    [-1.2, 0, 1.2].forEach(x => box(1.15, .2, .95, M('#f1ebe0', { roughness: 1 }), x, .45, 1.55));
    box(.5, .5, .2, M('#e8c26a'), -1.2, .65, 1.9); box(.5, .5, .2, M('#3b3b46'), 1.1, .65, 1.9);
    cyl(.9, .06, M('#1a1a1f', { metalness: .3, roughness: .2 }), 0, .4, .1); cyl(.1, .4, M('#e8c26a', { metalness: 1, roughness: .2 }), 0, 0, .1);
    box(4.0, .5, .55, M('#5b3a22'), 0, 0, -3.65); const tv = box(2.9, 1.5, .08, M('#08080a'), 0, 1.0, -3.95); screen(2.78, 1.38, 0, 1.75, -3.9, 0, 'ai', '#e8c26a');
    box(.1, 3, .1, M('#e8c26a', { metalness: 1, roughness: .25 }), -2.9, .0, -3.9); cyl(.01, .01, '#000', 0, 0, 0);
    cyl(.04, 1.6, M('#222'), -3.5, 0, 1.2); cyl(.35, .5, new THREE.MeshBasicMaterial({ color: '#ffd9a0' }), -3.5, 1.5, 1.2, null, .22); pl('#ffcf8a', 12, -3.5, 1.7, 1.2, 8);
    plant(3.6, -3.3, 1.2); plant(-3.9, 3.2, .9);
    cyl(.55, .04, M('#e8c26a', { metalness: 1, roughness: .2 }), 0, 2.8, .2); cyl(.02, .6, M('#222'), 0, 2.85, .2); cyl(.5, .02, B('#ffe7b8'), 0, 2.78, .2); pl('#ffe3b0', 16, 0, 2.5, .2, 10);
    art('#e8c26a', -1.6, 1.4, 1.5, 1.2); art('#c0504d', 1.2, 1.4, 1.5, 1.2);
    led(8.6, .05, .06, '#ffcf8a', 0, 3.3, -D / 2 + .1);
    win(false, '#ff9a5a', '#2a1a3a');
  }
  if (id === 'bedroom') {
    rug(5.6, 4, '#d8cfc0', 0, -1.6);
    box(2.4, .35, 2.6, M('#4a3526'), 0, 0, -2.5); box(2.3, .32, 2.5, M('#f4f1ea', { roughness: 1 }), 0, .35, -2.5);
    box(2.34, .12, 1.7, M('#b9a88c', { roughness: 1 }), 0, .67, -1.95); box(2.34, .04, .4, M('#33302b', { roughness: 1 }), 0, .79, -1.2);
    [-.55, .55].forEach(x => box(.8, .18, .45, M('#fff', { roughness: 1 }), x, .67, -3.3));
    box(3.4, 1.7, .18, M('#3a2a1f'), 0, 0, -3.9); led(3.0, .06, .08, '#ffb066', 0, 1.65, -3.8); led(.08, 1.5, .06, '#ffb066', -1.5, .1, -3.8); led(.08, 1.5, .06, '#ffb066', 1.5, .1, -3.8);
    [-1.9, 1.9].forEach(x => { box(.7, .55, .55, M('#4a3526'), x, 0, -3.6); cyl(.12, .3, M('#ddd'), x, .55, -3.6); cyl(.16, .2, B('#ffd9a0'), x, .85, -3.6, null, .1); pl('#ffcf8a', 5, x, 1.1, -3.4, 6); });
    box(.75, 3.0, 3.2, M('#8a7458'), -W / 2 + .55, 0, .6); [0, 1].forEach(i => box(.04, 2.6, 1.5, M('#6e5a42'), -W / 2 + .9, .2, -.1 + i * 1.5)); [0, 1].forEach(i => box(.06, .5, .06, M('#222'), -W / 2 + .94, 1.4, .55 + i * .1));
    box(2.2, .5, .6, M('#8f7e66', { roughness: 1 }), 0, 0, -.3); plant(3.8, -3.3, 1.1); cyl(.02, 1.4, M('#222'), 3.6, 0, 1.8); cyl(.32, .4, B('#ffe3b8'), 3.6, 1.4, 1.8, null, .2);
    box(.08, 3.2, 1.4, M('#e6dcc8', { roughness: 1 }), W / 2 - .15, 0, -2.6); box(.08, 3.2, 1.4, M('#e6dcc8', { roughness: 1 }), W / 2 - .15, 0, 2.6);
    art('#caa66a', 1.5, 1.7, 1.6, 1.2); pl('#ffd9a8', 14, 0, 2.7, -.5, 10); led(8.6, .05, .06, '#ffb066', 0, 3.3, -D / 2 + .1);
    win(false, '#ffd2a0', '#7a5f8a', 1.75, 0, 5);
  }
  if (id === 'kitchen') {
    const blk = M('#15161a', { roughness: .45, metalness: .3 }), marb = tex(256, 256, (x, w, h) => { x.fillStyle = '#f2f2f2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(80,80,90,.35)'; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(rnd(i) * w, 0); x.bezierCurveTo(rnd(i + 3) * w, h * .3, rnd(i + 4) * w, h * .6, rnd(i + 9) * w, h); x.lineWidth = 1 + rnd(i + 2) * 2; x.stroke(); } });
    const mm = new THREE.MeshStandardMaterial({ map: marb, roughness: .15, metalness: .1 });
    box(7.6, .9, .75, blk, .6, 0, -3.6); box(7.7, .06, .8, mm, .6, .9, -3.6);
    box(7.6, 1.6, .05, new THREE.MeshStandardMaterial({ map: marb, roughness: .2 }), .6, .96, -4.0);
    [-1.4, 1.3, 3.5].forEach((x, i) => box(1.7 + (i === 2 ? .3 : 0), .95, .4, blk, x, 2.0, -4.0 + .22));
    box(1.5, .4, .8, M('#9aa0a8', { metalness: .9, roughness: .25 }), .5, 1.9, -3.7); cyl(.22, 1.2, M('#9aa0a8', { metalness: .9, roughness: .25 }), .5, 2.3, -3.85);
    box(1.0, 2.2, .85, M('#aab0b8', { metalness: .9, roughness: .3 }), -3.8, 0, -3.5); box(.03, 1.2, .05, M('#444'), -3.45, .7, -3.1);
    box(.9, .05, .5, M('#666', { metalness: 1, roughness: .2 }), 2.0, .93, -3.6); cyl(.025, .35, M('#ccc', { metalness: 1, roughness: .1 }), 2.0, .93, -3.85);
    box(3.8, .9, 1.2, blk, 0, 0, -.2); box(4.0, .06, 1.4, mm, 0, .9, -.2);
    [-1.2, 0, 1.2].forEach(x => { cyl(.22, .06, M('#333'), x, .65, 1.0); cyl(.04, .65, M('#999', { metalness: 1 }), x, 0, 1.0); cyl(.2, .08, M('#c7a875'), x, .7, 1.0); });
    [-1.2, 0, 1.2].forEach(x => { cyl(.01, 1.0, M('#222'), x, 2.4, -.2); sph(.22, B('#ffe3b8'), x, 2.3, -.2); sph(.26, new THREE.MeshStandardMaterial({ color: '#fff', transparent: true, opacity: .25 }), x, 2.3, -.2); });
    pl('#ffe3b8', 22, 0, 2.5, -.2, 11); pl('#ffffff', 10, 0, 3, -2.8, 9);
    cyl(.1, .3, M('#c0504d'), .8, .96, -.2); sph(.18, M('#e0b34a'), -.6, 1.1, -.1);
    plant(-3.9, 3.0, .9); led(7.5, .04, .04, '#fff1d0', .6, 1.55, -3.95); led(8.6, .05, .06, '#fff1d0', 0, 3.3, -D / 2 + .1);
    win(false, '#9ad0ff', '#f6d9a8', 1.9, 1, 4.6);
  }
  if (id === 'office') {
    rug(5, 3.4, '#1f2a24', 0, -.9);
    const wd = M('#2b1c14', { roughness: .45 });
    box(3.4, .09, 1.3, wd, 0, .74, -3.0); [-1.6, 1.6].forEach(x => box(.1, .75, 1.1, wd, x, 0, -3.0)); box(3.0, .7, .05, wd, 0, .04, -3.5);
    [-.85, .85].forEach(x => { box(1.3, .72, .05, M('#06070a'), x, 1.25, -3.35); screen(1.22, .64, x, 1.61, -3.31, 0, x < 0 ? 'code' : 'browser', '#a3e635'); cyl(.05, .3, M('#222'), x, .83, -3.3); });
    box(.9, .03, .35, M('#111'), 0, .83, -2.65); box(.35, .1, .22, M('#e8e8e8'), .9, .83, -2.7);
    cyl(.4, .1, M('#111'), 0, .5, -1.9); cyl(.05, .5, M('#222'), 0, 0, -1.9); box(.8, 1.0, .12, M('#17171a', { roughness: .5 }), 0, .6, -1.5); box(.8, .12, .8, M('#17171a', { roughness: .5 }), 0, .5, -1.9);
    box(.4, 3.1, 5.4, M('#1c1410'), -W / 2 + .3, 0, -.3); for (let r = 0; r < 6; r++) { box(.42, .05, 5.4, M('#3b2a1f'), -W / 2 + .32, .45 + r * .5, -.3); for (let k = 0; k < 24; k++) { const bw = .08 + rnd(k + r * 31) * .1; box(.28, .3 + rnd(k * 3 + r) * .12, bw, M(['#7a2e2e', '#2e4a7a', '#6e6a2e', '#2f6e55', '#d9d2c0'][Math.floor(rnd(k + r * 7) * 5)]), -W / 2 + .35, .5 + r * .5, -2.9 + k * .22); } }
    box(1.7, .75, .9, M('#3a2a1c', { roughness: .6 }), 3.3, 0, -3.3); box(1.7, .8, .22, M('#3a2a1c', { roughness: .6 }), 3.3, .75, -3.65);
    plant(2.4, -3.7, 1.3); cyl(.02, 1.5, M('#c9a24a', { metalness: 1 }), -2.6, 0, 1.2); cyl(.3, .35, B('#ffe7a8'), -2.6, 1.5, 1.2, null, .18); pl('#ffe3a0', 9, -2.6, 1.6, 1.2, 7);
    pl('#ffffff', 12, 0, 2.9, -1, 11); led(8.6, .05, .06, '#a3e635', 0, 3.3, -D / 2 + .1); art('#2f6e55', 1.6, 1.5, 1.5, 1.1);
    win(true, '#04060f', '#2a2f55', 1.75, 0, 5);
  }
  if (id === 'bath') {
    const stone = M('#e0d5bf', { roughness: .8 }), white = M('#fafafa', { roughness: .2 });
    [0, 1, 2, 3].forEach(i => box(.02, 3.2, .02, M('#c9bda4'), -W / 2 + .1, 0, -D / 2 + 1.9 + i * 1.8));
    const tub = new THREE.Mesh(new THREE.CapsuleGeometry(.55, 1.9, 10, 24), white); tub.rotation.z = Math.PI / 2; tub.scale.set(1, 1, .75); tub.position.set(0, .6, -2.6); g.add(tub);
    const water = new THREE.Mesh(new THREE.CapsuleGeometry(.45, 1.8, 6, 20), M('#7fe3e0', { roughness: .1, transparent: true, opacity: .55 })); water.rotation.z = Math.PI / 2; water.scale.set(1, .5, .7); water.position.set(0, .86, -2.6); g.add(water);
    cyl(.025, .9, M('#ddd', { metalness: 1, roughness: .1 }), 1.3, 0, -3.3); box(.5, .03, .03, M('#ddd', { metalness: 1, roughness: .1 }), 1.1, .9, -3.3);
    box(.7, .9, 2.8, M('#8c6b45'), -W / 2 + .45, 0, .6); box(.76, .06, 2.9, M('#f1ede4', { roughness: .25 }), -W / 2 + .45, .9, .6);
    [-.3, 1.5].forEach(z => { cyl(.28, .1, white, -W / 2 + .5, .92, z); cyl(.02, .3, M('#ddd', { metalness: 1 }), -W / 2 + .2, .95, z); });
    const mir = new THREE.Mesh(new THREE.CircleGeometry(.8, 40), new THREE.MeshStandardMaterial({ color: '#b9d8e0', metalness: 1, roughness: .05 })); mir.position.set(-W / 2 + .03, 1.9, .6); mir.rotation.y = Math.PI / 2; g.add(mir);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.82, .03, 10, 40), B('#fff1d0')); ring.position.set(-W / 2 + .04, 1.9, .6); ring.rotation.y = Math.PI / 2; g.add(ring);
    box(.05, 2.7, 2.6, new THREE.MeshStandardMaterial({ color: '#cfe9ee', transparent: true, opacity: .22, roughness: .05, metalness: .1 }), 1.8, 0, 1.5); cyl(.02, 1.3, M('#ccc', { metalness: 1 }), 3.9, 1.4, 1.5); box(.5, .05, .5, M('#ccc', { metalness: 1 }), 3.7, 2.7, 1.5);
    box(3.2, .03, 2.6, M('#d8d4cb', { roughness: 1 }), 3.0, 0, 1.5);
    [-.5, -.2, .1, .4].forEach((x, i) => { cyl(.05, .12 + i * .02, B('#ffb066'), x, 1.17, -2.1 + (i % 2) * .15); pl('#ffb066', 1.2, x, 1.3, -2.1, 4); });
    box(.6, .25, .45, M('#f4efe6', { roughness: 1 }), -3.3, 0, -3.6); box(.5, .12, .4, M('#e6dfd3', { roughness: 1 }), -3.3, .25, -3.6); plant(3.8, -3.5, 1.2); cyl(.3, .45, M('#c9b99d'), -3.8, 0, -3.8);
    pl('#fff1d8', 14, 0, 2.8, 0, 11); led(8.6, .05, .06, '#ffe0b0', 0, 3.3, -D / 2 + .1);
    win(false, '#b4e6f0', '#e9dcc2', 1.9, -1.5, 3);
  }
  if (id === 'lounge') {
    const vel = M('#2a1450', { roughness: 1 }), neonC = '#46e6ff', neonP = '#c084fc', neonK = '#ff4fa3';
    box(7.4, 3.0, .12, B('#1c0f3a'), 0, .2, -D / 2 + .02); box(6.9, 2.6, .1, M('#000'), 0, .4, -D / 2 + .1);
    screen(6.7, 2.45, 0, 1.7, -D / 2 + .17, 0, 'ai', '#c084fc', 480, 270); led(7.4, .06, .08, neonP, 0, 3.22, -D / 2 + .12); led(7.4, .06, .08, neonP, 0, .15, -D / 2 + .12);
    box(9, .35, 2.4, M('#0c0a16'), 0, 0, 2.5); led(9, .03, .03, neonC, 0, .36, 1.3);
    [[-2.6, .2, 0], [0, .2, 0], [2.6, .2, 0]].forEach(([x, , z]) => seat(x, 0, z)); [[-2.6, .35, 2.7], [0, .35, 2.7], [2.6, .35, 2.7]].forEach(([x, y, z]) => seat(x, y, z));
    function seat(x, y, z) { box(1.5, .5, 1.2, vel, x, y, z); box(1.5, 1.1, .35, vel, x, y + .3, z + .6); box(.26, .75, 1.2, vel, x - .85, y, z); box(.26, .75, 1.2, vel, x + .85, y, z); cyl(.1, .06, B(neonC), x + .85, y + .75, z + .1); }
    led(.05, .05, D, neonC, -W / 2 + .05, 3.3, 0); led(.05, .05, D, neonP, W / 2 - .05, 3.3, 0); led(W, .05, .05, neonK, 0, 3.3, -D / 2 + .05);
    led(.05, .06, D - .4, neonP, -W / 2 + .06, .2, 0);
    const sign = tex(512, 256, (x, w, h) => { x.fillStyle = 'rgba(0,0,0,0)'; x.clearRect(0, 0, w, h); x.font = '600 130px Syne,Arial'; x.textAlign = 'center'; x.shadowColor = neonK; x.shadowBlur = 40; x.fillStyle = '#ffd1ea'; x.fillText('MOVIE', w / 2, 120); x.fillText('NIGHT', w / 2, 230); });
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: sign, transparent: true })); sg.position.set(-W / 2 + .05, 2, -1.2); sg.rotation.y = Math.PI / 2; g.add(sg);
    box(.8, 1.7, .8, M('#d4202f', { roughness: .4 }), 3.8, 0, -3.5); box(.7, .6, .7, new THREE.MeshStandardMaterial({ color: '#fff1c0', transparent: true, opacity: .5 }), 3.8, 1.1, -3.5); led(.8, .06, .8, '#ffd27a', 3.8, 1.75, -3.5);
    [-3.9, 3.9].forEach(x => { box(.45, 1.5, .4, M('#08080c', { roughness: .5 }), x, 0, -3.7); cyl(.12, .02, B('#222'), x, .9, -3.49); });
    pl('#c084fc', 14, 0, 2.8, 0, 10); pl('#46e6ff', 8, 0, .8, 3, 8); pl('#ff4fa3', 6, -3.5, 2.5, -2, 8);
    const sp = new THREE.BufferGeometry(), arr = new Float32Array(150 * 3); for (let i = 0; i < 150; i++) { arr[i * 3] = (rnd(i) - .5) * W; arr[i * 3 + 1] = H - .02; arr[i * 3 + 2] = (rnd(i + 7) - .5) * D; } sp.setAttribute('position', new THREE.BufferAttribute(arr, 3)); if (!cut) g.add(new THREE.Points(sp, new THREE.PointsMaterial({ color: '#fff', size: .05 })));
  }
  g.userData.update = t => anim.forEach(f => f(t));
  g.userData.update(1);
  g.userData.size = { W, D, H };
  return g;
};
