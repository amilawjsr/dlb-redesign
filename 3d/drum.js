// The 3D draw machine on the home page. Bundled into src/drum3d.js with: npm run 3d
import { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, TorusGeometry, CylinderGeometry, ExtrudeGeometry, Shape, MeshPhysicalMaterial, MeshStandardMaterial, ShaderMaterial, CanvasTexture, SRGBColorSpace, PMREMGenerator, DirectionalLight, PointLight, BufferGeometry, BufferAttribute, Points, PlaneGeometry, TextureLoader, Raycaster, Vector2, DoubleSide, AdditiveBlending, BackSide, ACESFilmicToneMapping, PCFSoftShadowMap, Vector3, Quaternion } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const COLS = ['#d3202c', '#eba91c', '#f6f1f0', '#1f5fc4', '#2f9a4c', '#e2559a', '#ec7d22', '#7b3fa8'];
const R = 2.15, r = .31, CY = .8;

function face(bg, text, ink, full) { // equirectangular texture, the text sits at the front and the back
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, 1024, 512); x.textAlign = 'center'; x.textBaseline = 'middle';
  for (const u of [256, 768]) {
    if (!full) { x.fillStyle = '#fff'; x.beginPath(); x.arc(u, 256, 92, 0, 7); x.fill(); }
    let s = full ? 190 : 118; const font = () => { x.font = `700 ${s}px "Anek Latin",sans-serif`; }; font();
    while (x.measureText(text).width > (full ? 270 : 150) && s > 30) { s -= 6; font(); }
    x.fillStyle = ink; x.fillText(text, u, 256 + s * .07);
  }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t;
}

export async function startDrum(canvas, { calm = false, draw, id, tickets = [], onpick } = {}) {
  await Promise.all(['700 100px "Anek Latin"'].map((f) => document.fonts.load(f, '0123')));
  const gl = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  gl.toneMapping = ACESFilmicToneMapping; gl.toneMappingExposure = 1.05; gl.shadowMap.enabled = true; gl.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene(), cam = new PerspectiveCamera(31, 1, .1, 60);
  const pm = new PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), .03).texture; scene.environmentIntensity = .75;
  const key = new DirectionalLight('#fff1dc', 2.6); key.position.set(-4, 7, 7); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 }); scene.add(key);
  const warm = new PointLight('#ffb53d', 22, 9); warm.position.set(0, CY - .4, 0); scene.add(warm);

  const gold = new MeshStandardMaterial({ color: '#e0a02a', metalness: 1, roughness: .22 }), dark = new MeshPhysicalMaterial({ color: '#4a0811', roughness: .3, clearcoat: 1, clearcoatRoughness: .15 });
  const machine = new Group(); scene.add(machine);
  const add = (geo, mat, x, y, z, rx = 0, ry = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.castShadow = m.receiveShadow = true; machine.add(m); return m; };
  const spin = new Group(); spin.position.y = CY; machine.add(spin);
  for (const a of [0, Math.PI / 2]) { const t = new Mesh(new TorusGeometry(R + .03, .045, 16, 120), gold); t.rotation.y = a + .5; spin.add(t); }
  const paddle = new Group(); paddle.position.y = CY; machine.add(paddle);
  for (let i = 0; i < 3; i++) { const p = new Mesh(new CylinderGeometry(.03, .03, 1.7, 12), gold); p.rotation.z = i * Math.PI / 3; paddle.add(p); }
  add(new TorusGeometry(R + .16, .085, 20, 140), gold, 0, CY, 0);
  for (const s of [-1, 1]) { add(new SphereGeometry(.2, 32, 24), gold, s * (R + .16), CY, 0); const leg = add(new CylinderGeometry(.09, .15, 3.2, 24), gold, s * (R - .12), CY - 1.62, 0); leg.rotation.z = s * -.2; leg.rotation.order = 'XYZ'; }
  const box = (w, h, d, rad) => { const s = new Shape(), a = w / 2, b = d / 2; s.moveTo(-a + rad, -b); s.lineTo(a - rad, -b); s.absarc(a - rad, -b + rad, rad, -Math.PI / 2, 0); s.lineTo(a, b - rad); s.absarc(a - rad, b - rad, rad, 0, Math.PI / 2); s.lineTo(-a + rad, b); s.absarc(-a + rad, b - rad, rad, Math.PI / 2, Math.PI); s.lineTo(-a, -b + rad); s.absarc(-a + rad, -b + rad, rad, Math.PI, Math.PI * 1.5); return new ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 4, curveSegments: 20 }); };
  add(box(5.9, .32, 2.6, .4), dark, 0, -2.86, .75, Math.PI / 2); add(box(6.05, .05, 2.75, .44), gold, 0, -3.2, .75, Math.PI / 2);
  add(new CylinderGeometry(.42, .56, .5, 48), gold, 0, CY - R - .28, 0);

  const glass = new Mesh(new SphereGeometry(R + .02, 64, 48), new MeshPhysicalMaterial({ color: '#ffffff', roughness: 0, metalness: 0, transparent: true, opacity: .1, envMapIntensity: 2.4, clearcoat: 1, depthWrite: false })); glass.position.y = CY; glass.renderOrder = 3; machine.add(glass);
  const rim = (side, col, pow, k) => { const m = new Mesh(new SphereGeometry(R + .03, 64, 48), new ShaderMaterial({ side, transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: {}, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: `varying vec3 n,v;void main(){float f=pow(1.-abs(dot(n,v)),${pow});gl_FragColor=vec4(${col}*f*${k},f);}` })); m.position.y = CY; m.renderOrder = 2; machine.add(m); };
  rim(0, 'vec3(1.,.72,.55)', '3.2', '.85'); rim(BackSide, 'vec3(.9,.25,.25)', '2.0', '.35');

  /* tumbling balls */
  const N = innerWidth < 700 ? 30 : 42, geo = new SphereGeometry(r, 40, 28), bs = [];
  for (let i = 0; i < N; i++) { const c = COLS[i % 8]; const m = new Mesh(geo, new MeshPhysicalMaterial({ map: face(c, String((i * 37) % 80 + 1).padStart(2, '0'), '#2b1a1d'), roughness: .28, clearcoat: 1, clearcoatRoughness: .08 })); machine.add(m); const a = i * 2.4, h = 1 - 2 * (i + .5) / N, q = Math.sqrt(1 - h * h), d = (R - r) * Math.cbrt((i % 9 + 1) / 10); m.quaternion.setFromAxisAngle(new Vector3(Math.sin(i), Math.cos(i * 2), .3).normalize(), i); bs.push({ m, p: new Vector3(Math.cos(a) * q * d, h * d, Math.sin(a) * q * d), v: new Vector3() }); }
  const t1 = new Vector3(), qd = new Quaternion(), axis = new Vector3(); let stir = 0;
  function step(t, still) {
    const go = still ? 0 : .012 + .008 * Math.sin(t / 1900) + stir * .06; // chance of a ball being thrown up by the paddles
    for (const b of bs) { b.v.y -= .0042; if (b.p.y < -.7 && Math.random() < go) b.v.y += .08 + Math.random() * .075;
      if (!still) { b.v.x += (-b.p.z * .0011 - b.p.x * .0009) * (1 + 3 * stir) + (Math.random() - .5) * .004; b.v.z += (b.p.x * .0011 - b.p.z * .0009) * (1 + 3 * stir) + (Math.random() - .5) * .004; }
      b.v.multiplyScalar(still ? .97 : .993); b.p.add(b.v); const d = b.p.length(), m = R - r - .02; if (d > m) { t1.copy(b.p).divideScalar(d); b.p.copy(t1).multiplyScalar(m); const k = b.v.dot(t1); if (k > 0) b.v.addScaledVector(t1, -1.6 * k); }
      axis.set(b.v.z, 0, -b.v.x); const w = axis.length(); if (w > 1e-4) { qd.setFromAxisAngle(axis.divideScalar(w), w / r * .7); b.m.quaternion.premultiply(qd); } }
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const a = bs[i], b = bs[j]; t1.subVectors(b.p, a.p); const d2 = t1.lengthSq(); if (d2 < 4 * r * r) { const d = Math.sqrt(d2) || .01; t1.divideScalar(d); const o = (2 * r - d) / 2; a.p.addScaledVector(t1, -o); b.p.addScaledVector(t1, o); const k = a.v.dot(t1) - b.v.dot(t1); if (k > 0) { a.v.addScaledVector(t1, -k * .92); b.v.addScaledVector(t1, k * .92); } } }
    stir *= .984; for (const b of bs) { b.m.position.copy(b.p); b.m.position.y += CY; } }

  /* gold dust, and a burst when a winning ball lands */
  const D = 170, pos = new Float32Array(D * 3), vel = Array.from({ length: D }, () => new Vector3()); for (let i = 0; i < D; i++) pos.set([(Math.random() - .5) * 16, (Math.random() - .5) * 8, (Math.random() - .5) * 5], i * 3);
  const dg = new BufferGeometry(); dg.setAttribute('position', new BufferAttribute(pos, 3));
  const dust = new Points(dg, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { t: { value: 0 }, s: { value: 1 } }, vertexShader: 'uniform float t,s;varying float a;void main(){vec4 p=modelViewMatrix*vec4(position,1.);a=.35+.65*sin(t*2.+position.x*9.+position.y*7.);gl_PointSize=s*34./-p.z;gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.76,.32,smoothstep(.5,0.,d)*max(a,0.)*.8);}' })); scene.add(dust);
  let nextDust = 0; const burst = (p) => { for (let i = 0; i < 16; i++) { const k = nextDust++ % D; pos.set([p.x + machine.position.x, p.y - .2 + machine.position.y, p.z], k * 3); vel[k].set((Math.random() - .5) * .11, Math.random() * .1, (Math.random() - .5) * .11); } };

  /* winning balls roll out onto the shelf */
  const wr = .37, wg = new SphereGeometry(wr, 56, 40); let win = [];
  function show(x, gid) {
    const at = tickets.findIndex((k) => k.id === gid); if (at >= 0) front = at;
    for (const w of win) { w.m.material.map.dispose(); w.m.material.dispose(); machine.remove(w.m); }
    const items = [x.sign && ['#a5121f', x.sign, '#fff'], x.letter && ['#b81420', x.letter, '#fff'], ...x.nums.map((n) => ['#fbf6f5', n, '#2b1a1d']), x.special && ['#eba91c', x.special, '#4d0710']].filter(Boolean);
    const gap = Math.min(.86, 5.4 / items.length), now = performance.now();
    win = items.map(([bg, t, ink], i) => { const m = new Mesh(wg, new MeshPhysicalMaterial({ map: face(bg, t, ink, true), roughness: .2, clearcoat: 1, clearcoatRoughness: .05 })); m.castShadow = true; m.scale.setScalar(calm ? 1 : 0); machine.add(m); const to = new Vector3((i - (items.length - 1) / 2) * gap, -2.81 + wr, 1.35); m.position.copy(to); m.rotation.x = -.16; return { m, to, t0: now + 250 + i * 190, hit: calm }; });
    stir = 1; if (calm) { lay(0, 1); render(); } }
  function rollOut(now) { for (const w of win) { if (w.done) continue; const p = (now - w.t0) / 1050; if (p < 0) continue; const q = Math.min(1, p), e = 1 - (1 - q) ** 3; w.m.scale.setScalar(Math.min(1, q * 5)); w.m.position.x = w.to.x * e; w.m.position.z = w.to.z * Math.min(1, q * 1.6); const fall = Math.min(1, q / .5); w.m.position.y = q < .5 ? (CY - R - .3) + (w.to.y - (CY - R - .3)) * fall * fall + Math.sin(fall * Math.PI) * .25 : w.to.y + Math.abs(Math.sin((q - .5) / .5 * Math.PI * 2)) * .3 * (1 - q) ** 1.2; if (q >= .5 && !w.hit) { w.hit = true; burst(w.m.position); } const back = w.to.x * (1 - e) / wr; w.m.rotation.set(-.16 + (1 - e) * -9, 0, back); if (q === 1) w.done = true; } }

  /* the nine real tickets: a fan behind the machine, the chosen one in front */
  const fan = new Group(); machine.add(fan); const loader = new TextureLoader(), hover = { i: -1 }; let front = Math.max(0, tickets.findIndex((k) => k.id === id));
  const vs = 'varying vec2 u;varying vec3 n,v;uniform float b;void main(){u=uv;vec3 q=position;q.z-=b*q.x*q.x;vec4 p=modelViewMatrix*vec4(q,1.);n=normalize(normalMatrix*normalize(vec3(2.*b*q.x,0.,1.)));v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}';
  const fs = 'varying vec2 u;varying vec3 n,v;uniform sampler2D m;uniform float d,g;void main(){vec4 c=texture2D(m,u);float a=n.x*.9+n.y*.25+u.x*.55-u.y*.35;float s=exp(-pow((a-g)*5.,2.));gl_FragColor=vec4(c.rgb*d+vec3(1.,.95,.85)*s*.42*d,1.);}';
  const cards = await Promise.all(tickets.map(async (k, i) => { const map = await loader.loadAsync(k.src); map.anisotropy = 8; const h = k.h > k.w ? 3.1 : 1.75, w = h * k.w / k.h; const m = new Mesh(new PlaneGeometry(w, h, 20, 1), new ShaderMaterial({ side: DoubleSide, vertexShader: vs, fragmentShader: fs, uniforms: { m: { value: map }, d: { value: 1 }, g: { value: -2 }, b: { value: .06 } } })); m.userData.i = i; fan.add(m); return { m, p: new Vector3(0, 1, -2), r: new Vector3(), s: .5, dim: .6, lift: 0, wide: w > h }; }));
  let narrow = false; const goal = new Vector3();
  function lay(t, k) { const n = cards.length; cards.forEach((c, i) => { const f = i === front, o = (i - front + n) % n; let x, y, z, rz, ry, sc, dim;
      if (f) { x = narrow ? -1.75 : -2.95; y = (narrow ? .75 : .55) + Math.sin(t / 1300) * .06; z = 2.55; rz = .07 + Math.sin(t / 2100) * .02; ry = .3 + Math.sin(t / 1700) * .16; sc = c.wide ? (narrow ? .8 : 1.05) : narrow ? .78 : 1; dim = 1; }
      else { const a = (o - n / 2) / (n - 2) * 2.75, w = Math.sin(t / 1900 + i) * .03; x = Math.sin(a) * (narrow ? 2.7 : 4.15); y = .15 + Math.cos(a) * (narrow ? 3.1 : 2.35); z = -2.3 - o * .05; rz = -a * .62 + w; ry = Math.sin(a) * -.25; sc = c.wide ? .74 : .78; dim = hover.i === i ? 1 : .74; }
      if (hover.i === i && !f) { x *= 1.07; y += .22; sc *= 1.06; z += .3; }
      const far = c.p.distanceTo(goal.set(x, y, z)); const arc = Math.min(1, far / 4); c.p.lerp(goal, k); c.s += (sc - c.s) * k; c.dim += (dim - c.dim) * k; c.r.x += (0 - c.r.x) * k; c.r.y += (ry + arc * 2.2 * (f ? 1 : 0) - c.r.y) * k; c.r.z += (rz - c.r.z) * k;
      c.m.position.copy(c.p); c.m.position.z += f ? arc * 1.6 : 0; c.m.rotation.set(c.r.x + (f ? cy * .1 : 0), c.r.y + (f ? cx * .22 : 0), c.r.z); c.m.scale.setScalar(c.s); c.m.renderOrder = f ? 6 : 0; const U = c.m.material.uniforms; U.d.value = c.dim; U.g.value = f ? ((t / 1000) % 5) * 1.3 - 2 : -9; }); }
  const ray = new Raycaster(), pt = new Vector2(); const hit = (e) => { const b = canvas.getBoundingClientRect(); pt.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); ray.setFromCamera(pt, cam); return ray.intersectObjects(cards.map((c) => c.m))[0]?.object.userData.i ?? -1; };
  canvas.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; hover.i = hit(e); canvas.style.cursor = hover.i >= 0 && hover.i !== front ? 'pointer' : ''; }); canvas.addEventListener('pointerleave', () => { hover.i = -1; });
  let down; canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; }); canvas.addEventListener('pointerup', (e) => { if (!down) return; const dx = e.clientX - down[0], dy = e.clientY - down[1]; down = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) return onpick?.(tickets[(front + (dx < 0 ? 1 : tickets.length - 1)) % tickets.length].id); if (Math.hypot(dx, dy) < 10) { const i = hit(e); if (i >= 0 && i !== front) onpick?.(tickets[i].id); } });

  /* camera follows the pointer a little */
  let mx = 0, my = 0, cx = 0, cy = 0; if (!calm) addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } }, { passive: true });
  canvas.addEventListener('pointerdown', () => { stir = 1.6; });
  let scale = 1, slow = 0;
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return; const d = Math.min(devicePixelRatio || 1, w < 480 ? 2 : 1.6) * scale; gl.setPixelRatio(d); gl.setSize(w, h, false); cam.aspect = w / h; narrow = innerWidth <= 820; cam.position.z = narrow ? Math.max(14.6, 11.6 / cam.aspect) : 15; machine.position.x = narrow ? 0 : Math.min(3.7, cam.aspect * 1.72); machine.position.y = narrow ? 0 : .32; warm.position.x = machine.position.x; key.target.position.x = machine.position.x; key.target.updateMatrixWorld(); key.position.x = machine.position.x - 4; cam.updateProjectionMatrix(); dust.material.uniforms.s.value = h * d / 700; };
  function render() { cam.position.x = cx; cam.position.y = .5 - cy; cam.lookAt(0, narrow ? .1 : 0, 0); gl.render(scene, cam); }
  let raf = 0, seen = true, last = 0, acc = 0;
  const loop = (t) => { raf = requestAnimationFrame(loop); const dt = t - last; acc += Math.min(48, dt); last = t; slow = dt > 30 ? slow + 1 : Math.max(0, slow - .5); if (slow > 45 && scale > .75) { scale -= .15; slow = 0; size(); } lay(t, 1 - Math.exp(-Math.min(80, dt) / 210)); let n = 0; while (acc >= 16 && n++ < 3) { step(t); acc -= 16; } cx += (mx * 2.6 - cx) * .05; cy += (my * 1.2 - cy) * .05; spin.rotation.y = t / 5200; paddle.rotation.set(0, t / 900, t / 1400); rollOut(t);
    for (let i = 0; i < D; i++) { const v = vel[i], k = i * 3; v.multiplyScalar(.96); pos[k] += v.x; pos[k + 1] += v.y + .0035; pos[k + 2] += v.z; if (pos[k + 1] > 4) { pos[k + 1] = -4; pos[k] = (Math.random() - .5) * 16; } } dg.attributes.position.needsUpdate = true; dust.material.uniforms.t.value = t / 1000; render(); };
  const run = () => { cancelAnimationFrame(raf); if (!calm && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  size(); for (let i = 0; i < (calm ? 500 : 90); i++) step(i * 16, calm); if (draw) show(draw, id); lay(0, 1); render(); run();
  new ResizeObserver(() => { size(); if (calm) lay(0, 1); render(); }).observe(canvas); new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(canvas); document.addEventListener('visibilitychange', run);
  return { show };
}
