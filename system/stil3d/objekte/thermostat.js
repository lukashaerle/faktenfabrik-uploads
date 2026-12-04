import * as THREE from 'three';
import { revolveX, fillet, densify, canvasTex, hexNut, clamp, lerp, sstep, mulberry32 } from '../core/util.js';

export const TH_M = (78 * Math.PI) / 180;       // angle of the fixed marker (0 = up, 90° = towards the room)
const DEG = Math.PI / 180;
const levelAngle = (L) => (20 + 45 * L) * DEG;   // where digit L sits on the wheel
const FONT = "'FF Inter Display'";

let GEO = null, SCALE_TEX = null;

function slotSD(x, th) {
  let best = 1e9;
  for (let k = 0; k < 6; k++) {
    let d = th - ((k + 0.5) * Math.PI) / 3; d = Math.atan2(Math.sin(d), Math.cos(d));
    const sd = Math.hypot(Math.max(Math.abs(x - 0.0810) - 0.0088, 0), d * 0.0262) - 0.0029;
    if (sd < best) best = sd;
  }
  return best;
}

function geos() {
  if (GEO) return GEO;
  const G = {};
  // --- handwheel (rotating part): scale zone, fluted grip with slots, domed cap
  let wp = fillet([[0.0432, 0.0], [0.0432, 0.0205], [0.0432, 0.0245, 0.0006], [0.0600, 0.0245, 0.0004], [0.0606, 0.0237, 0.0003], [0.0619, 0.0237, 0.0003],
    [0.0627, 0.0262, 0.0006], [0.0992, 0.0262, 0.0060], [0.1085, 0.0226, 0.0040], [0.1120, 0.0178, 0.0022], [0.1120, 0.0128, 0.0005], [0.1113, 0.0122, 0.0003], [0.1113, 0.0]], 0.001, 6);
  const fine = [];
  for (let i = 0; i < wp.length; i++) {
    if (i === 0) { fine.push(wp[0]); continue; }
    const a = wp[i - 1], b = wp[i]; const mid = (a[0] + b[0]) / 2;
    const maxLen = mid > 0.0655 && mid < 0.0975 && a[1] > 0.02 ? 0.00036 : 0.0011;
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / maxLen));
    for (let s = 1; s <= n; s++) fine.push([lerp(a[0], b[0], s / n), lerp(a[1], b[1], s / n)]);
  }
  G.wheel = revolveX(fine, 420, {
    mod: (x, th) => {
      if (x < 0.0625 || x > 0.1) return 0;
      const m = sstep(0.0640, 0.0665, x) * (1 - sstep(0.0955, 0.0985, x));
      let d = -0.00075 * m * (0.5 - 0.5 * Math.cos(30 * th));
      d -= 0.0026 * (1 - sstep(-0.0005, 0.0003, slotSD(x, th)));
      return d;
    },
    col: (x, th) => (x < 0.066 || x > 0.096 ? 1 : lerp(0.05, 1, sstep(-0.0007, 0.0001, slotSD(x, th)))),
  });
  G.wheelSmooth = revolveX(densify(wp, 0.002), 72);          // light version for the x-ray shell
  // --- fixed collar
  G.collar = revolveX(fillet([[0.0290, 0.0], [0.0290, 0.0190], [0.0290, 0.0206, 0.0006], [0.0330, 0.0224, 0.0010], [0.0425, 0.0237, 0.0006], [0.0425, 0.0200], [0.0425, 0.0]], 0.0008, 5), 96);
  // --- knurled union nut (nickel)
  G.nut = revolveX(densify(fillet([[0.0155, 0.0], [0.0155, 0.0100], [0.0155, 0.0172, 0.0004], [0.0170, 0.0187, 0.0004], [0.0294, 0.0187, 0.0004], [0.0309, 0.0172, 0.0004], [0.0309, 0.0100], [0.0309, 0.0]], 0.0004, 4), 0.0012), 360, {
    mod: (x, th) => -0.00035 * sstep(0.0172, 0.0182, x) * (1 - sstep(0.0282, 0.0292, x)) * (0.5 - 0.5 * Math.cos(72 * th)),
  });
  G.nutSmooth = revolveX(fillet([[0.0155, 0.0], [0.0155, 0.0172, 0.0004], [0.0170, 0.0187, 0.0004], [0.0294, 0.0187, 0.0004], [0.0309, 0.0172, 0.0004], [0.0309, 0.0]], 0.0004, 3), 48);
  // --- valve body hub
  G.hub = revolveX(fillet([[-0.0128, 0.0], [-0.0128, 0.0100, 0.0008], [-0.0108, 0.0130, 0.0012], [0.0100, 0.0130, 0.0012], [0.0124, 0.0112, 0.0008], [0.0160, 0.0112], [0.0160, 0.0]], 0.001, 5), 64);
  // --- inlet from below (built along +x, then turned to -y)
  G.inlet = revolveX(fillet([[0.0040, 0.0], [0.0040, 0.0098], [0.0300, 0.0098, 0.0005], [0.0300, 0.0086], [0.0300, 0.0]], 0.0005, 3), 48); G.inlet.rotateZ(-Math.PI / 2);
  G.inletNut = hexNut(0.0128, 0.015); G.inletNut.rotateX(Math.PI / 2); G.inletNut.translate(0, -0.030, 0);
  // --- outlet towards the radiator
  G.outlet = revolveX([[-0.0300, 0.0], [-0.0300, 0.0094], [-0.0125, 0.0094], [-0.0125, 0.0]], 48);
  G.outNut = hexNut(0.0138, 0.015); G.outNut.rotateY(Math.PI / 2); G.outNut.translate(-0.044, 0, 0);
  G.tail = revolveX([[-0.0600, 0.0], [-0.0600, 0.0088], [-0.0440, 0.0088], [-0.0440, 0.0]], 48);
  // --- printed scale band
  G.band = revolveX([[0.0446, 0.02464], [0.0592, 0.02464]], 180, { uvx: [0.0446, 0.0592] });
  // --- marker triangle on the collar
  {
    const rr = (x) => 0.0224 + (x - 0.033) * (0.0013 / 0.0095) + 0.00028;
    const P = (x, th) => [x, rr(x) * Math.cos(th), rr(x) * Math.sin(th)];
    const v = [...P(0.0338, TH_M - 0.15), ...P(0.0338, TH_M + 0.15), ...P(0.0416, TH_M)];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3));
    const nx = [0, Math.cos(TH_M), Math.sin(TH_M)]; g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array([...nx, ...nx, ...nx]), 3));
    G.mark = g;
  }
  // --- inside: sensor bellows (fixed end at local x=0, free end at x=-0.034)
  {
    const p = [[-0.0340, 0.0], [-0.0340, 0.0100], [-0.0335, 0.0108]];
    for (let x = -0.0330; x <= -0.0022; x += 0.00024) p.push([x, 0.0121 + 0.0017 * Math.sin((2 * Math.PI * (x + 0.0330)) / 0.0031)]);
    p.push([-0.0012, 0.0108], [0.0, 0.0100], [0.0, 0.0]);
    G.bellows = revolveX(p, 56);
  }
  G.plate = revolveX(fillet([[0.0632, 0.0], [0.0632, 0.0096, 0.0005], [0.0660, 0.0096, 0.0005], [0.0660, 0.0]], 0.0005, 3), 40);
  G.pin = revolveX([[0.0070, 0.0], [0.0070, 0.0021], [0.0634, 0.0021], [0.0634, 0.0]], 20);
  G.pinCollar = revolveX(fillet([[0.0338, 0.0], [0.0338, 0.0064, 0.0003], [0.0354, 0.0064, 0.0003], [0.0354, 0.0]], 0.0003, 3), 32);
  G.plug = revolveX(fillet([[0.0040, 0.0], [0.0040, 0.0078, 0.0006], [0.0072, 0.0078, 0.0010], [0.0072, 0.0]], 0.0006, 4), 40);
  G.seat = revolveX(fillet([[-0.0046, 0.0052], [-0.0046, 0.0104, 0.0004], [-0.0016, 0.0104, 0.0004], [-0.0016, 0.0052, 0.0006], [-0.0046, 0.0052]], 0.0004, 3), 40);
  {
    class Helix extends THREE.Curve { getPoint(s, t = new THREE.Vector3()) { const a = s * Math.PI * 2 * 6; return t.set(s * 0.021, 0.0052 * Math.cos(a), 0.0052 * Math.sin(a)); } }
    G.spring = new THREE.TubeGeometry(new Helix(), 260, 0.00085, 8, false);
  }
  G.dot = new THREE.SphereGeometry(0.00125, 10, 8);
  GEO = G; return G;
}

function scaleTexture() {
  if (SCALE_TEX) return SCALE_TEX;
  SCALE_TEX = canvasTex(4096, 384, (g, W, H) => {
    g.clearRect(0, 0, W, H); g.fillStyle = '#23262c'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const px = (deg) => (deg / 360) * W;
    for (let k = 0; k <= 5; k++) {
      g.save(); g.translate(px(20 + 45 * k), H / 2 + 6); g.rotate(-Math.PI / 2);
      if (k === 0) {                      // frost symbol
        g.strokeStyle = '#23262c'; g.lineWidth = 20; g.lineCap = 'round';
        for (let a = 0; a < 3; a++) { g.save(); g.rotate((a * Math.PI) / 3); g.beginPath(); g.moveTo(-78, 0); g.lineTo(78, 0); g.stroke(); g.restore(); }
      } else { g.font = `900 250px ${FONT}`; g.fillText(String(k), 0, 0); }
      g.restore();
      if (k < 5) { g.beginPath(); g.arc(px(42.5 + 45 * k), H / 2, 15, 0, Math.PI * 2); g.fill(); }
    }
  });
  return SCALE_TEX;
}

export function buildAssembly({ pipeLen = 0.06, pipeColor = 0xe9e7e1, inner = false, rnd = mulberry32(7) } = {}) {
  const G = geos();
  const group = new THREE.Group();
  const M = {
    plastic: new THREE.MeshPhysicalMaterial({ color: 0xeceae2, roughness: 0.44, clearcoat: 0.22, clearcoatRoughness: 0.45, vertexColors: true }),
    plastic2: new THREE.MeshPhysicalMaterial({ color: 0xeceae2, roughness: 0.44, clearcoat: 0.22, clearcoatRoughness: 0.45 }),
    nickel: new THREE.MeshStandardMaterial({ color: 0xc7cacf, metalness: 1.0, roughness: 0.3 }),
    pipe: new THREE.MeshPhysicalMaterial({ color: pipeColor, roughness: 0.38, clearcoat: 0.3, clearcoatRoughness: 0.3 }),
    band: new THREE.MeshStandardMaterial({ map: scaleTexture(), transparent: true, depthWrite: false, roughness: 0.92, envMapIntensity: 0.25, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    mark: new THREE.MeshStandardMaterial({ color: 0x25282e, roughness: 0.9, envMapIntensity: 0.25, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  };
  const housing = [];
  const add = (geo, mat, parent = group, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; };

  housing.push(add(G.hub, M.nickel), add(G.inlet, M.nickel), add(G.inletNut, M.nickel), add(G.outlet, M.nickel), add(G.outNut, M.nickel), add(G.tail, M.nickel), add(G.nut, M.nickel), add(G.collar, M.plastic2));
  add(G.mark, M.mark, group, false);
  const pipe = add(new THREE.CylinderGeometry(0.0075, 0.0075, pipeLen, 32), M.pipe); pipe.position.y = -0.045 - pipeLen / 2; housing.push(pipe);

  const wheel = new THREE.Group(); group.add(wheel);
  housing.push(add(G.wheel, M.plastic, wheel));
  const band = add(G.band, M.band, wheel, false);

  const anchors = {};
  const anchor = (name, x, y, z, parent = group) => { const o = new THREE.Object3D(); o.position.set(x, y, z); parent.add(o); anchors[name] = o; };
  anchor('digit', 0.0519, 0.0247 * Math.cos(TH_M), 0.0247 * Math.sin(TH_M));
  anchor('wheelTop', 0.081, 0.0262, 0);
  anchor('wheelFront', 0.081, 0.006, 0.026);
  anchor('cap', 0.112, 0, 0);
  anchor('body', 0, 0, 0.013);
  anchor('bellows', 0.083, 0.004, 0.0138);
  anchor('plug', 0.0035, -0.002, 0.0078);
  anchor('inlet', 0, -0.05, 0.007);

  // ---- x-ray shell + inner mechanism (studio version only)
  let shellMat = null, innerGroup = null, flow = null, parts = null;
  if (inner) {
    shellMat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(0x9fc6ff) }, uOpacity: { value: 0 }, uPower: { value: 2.4 } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'uniform vec3 uColor; uniform float uOpacity; uniform float uPower; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), uPower); gl_FragColor = vec4(uColor*(0.05 + 1.45*f)*uOpacity, 1.0); }',
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    });
    const sh = (geo, parent = group) => { const m = new THREE.Mesh(geo, shellMat); m.renderOrder = 5; parent.add(m); return m; };
    const shells = [sh(G.hub), sh(G.inlet), sh(G.inletNut), sh(G.outlet), sh(G.outNut), sh(G.tail), sh(G.nutSmooth), sh(G.collar), sh(G.wheelSmooth, wheel)];
    const sp = sh(pipe.geometry); sp.position.copy(pipe.position); shells.push(sp);

    innerGroup = new THREE.Group(); group.add(innerGroup); innerGroup.visible = false;
    const IM = {
      bellows: new THREE.MeshStandardMaterial({ color: 0xc98b55, metalness: 0.9, roughness: 0.4, emissive: 0xff5a14, emissiveIntensity: 0.0 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xc4c8cd, metalness: 1.0, roughness: 0.36 }),
      plug: new THREE.MeshStandardMaterial({ color: 0xffd33d, roughness: 0.45, emissive: 0xffb81a, emissiveIntensity: 0.55 }),
      seat: new THREE.MeshStandardMaterial({ color: 0xd2ad55, metalness: 1.0, roughness: 0.36 }),
      water: new THREE.MeshBasicMaterial({ color: 0xff5a14, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }),
      waterOut: new THREE.MeshBasicMaterial({ color: 0xff5a14, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }),
      dot: new THREE.MeshBasicMaterial({ color: 0xffb45a }),
    };
    const bellows = new THREE.Mesh(G.bellows, IM.bellows); bellows.position.x = 0.100; innerGroup.add(bellows);
    const push = new THREE.Group(); innerGroup.add(push);
    push.add(new THREE.Mesh(G.plate, IM.steel), new THREE.Mesh(G.pin, IM.steel), new THREE.Mesh(G.pinCollar, IM.steel), new THREE.Mesh(G.plug, IM.plug));
    const spring = new THREE.Mesh(G.spring, IM.steel); spring.position.x = 0.013; innerGroup.add(spring);
    innerGroup.add(new THREE.Mesh(G.seat, IM.seat));
    const wIn = new THREE.Mesh(new THREE.CylinderGeometry(0.0064, 0.0064, 0.05, 24), IM.water); wIn.scale.y = (pipeLen + 0.045 - 0.012) / 0.05; wIn.position.y = -(pipeLen + 0.045 + 0.012) / 2; innerGroup.add(wIn);
    const wOut = new THREE.Mesh(new THREE.CylinderGeometry(0.0048, 0.0048, 0.054, 24), IM.waterOut); wOut.rotation.z = Math.PI / 2; wOut.position.x = -0.0325; innerGroup.add(wOut);
    const N = 84;
    const dots = new THREE.InstancedMesh(G.dot, IM.dot, N); dots.frustumCulled = false; innerGroup.add(dots);
    const seeds = []; for (let i = 0; i < N; i++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()); seeds.push({ u: r * Math.cos(a), v: r * Math.sin(a), j: (rnd() - 0.5) * 0.012, sz: 0.75 + rnd() * 0.6 }); }
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], false, 'centripetal');
    const yBottom = -(pipeLen + 0.045) + 0.002;
    const mtx = new THREE.Matrix4(), P = new THREE.Vector3(), T = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3();
    flow = (phase, open) => {
      const gap = 0.0005 + 0.0051 * open, xm = -0.0016 + gap / 2;
      const c = curve.points;
      c[0].set(0, yBottom, 0); c[1].set(0, -0.028, 0); c[2].set(xm + 0.0004, -0.0105, 0); c[3].set(xm, -0.0058, 0); c[4].set(-0.0046, -0.0016, 0); c[5].set(-0.0125, 0, 0); c[6].set(-0.058, 0, 0);
      curve.updateArcLengths();
      const wg = Math.min(0.0044, gap * 0.42);
      for (let i = 0; i < N; i++) {
        const sd = seeds[i]; let s = i / N + phase + sd.j; s -= Math.floor(s);
        curve.getPointAt(s, P); curve.getTangentAt(s, T);
        const w = s < 0.40 ? 0.0044 : s < 0.47 ? lerp(0.0044, wg, sstep(0.40, 0.47, s)) : s < 0.53 ? wg : lerp(wg, 0.0034, sstep(0.53, 0.62, s));
        P.x += -T.y * sd.u * w; P.y += T.x * sd.u * w; P.z += sd.v * w;
        const sc = sd.sz * sstep(0, 0.04, s) * (1 - sstep(0.95, 1, s)) * (s > 0.5 ? 0.25 + 0.75 * open : 1);
        S.set(sc, sc, sc); mtx.compose(P, Q, S); dots.setMatrixAt(i, mtx);
      }
      dots.instanceMatrix.needsUpdate = true;
      IM.waterOut.opacity = 0.04 + 0.26 * open;
    };
    for (const m of shells) m.visible = false;
    parts = { bellows, push, spring, IM, shells };
  }

  let xr = -1;
  const api = {
    group, wheel, anchors, M,
    setLevel(L) { wheel.rotation.x = TH_M - levelAngle(L); },
    setXray(k) {
      if (!inner || k === xr) return; xr = k;
      const on = k > 0.001;
      for (const key of ['plastic', 'plastic2', 'nickel', 'pipe']) {
        const m = M[key]; if (m.transparent !== on) { m.transparent = on; m.needsUpdate = true; }
        m.opacity = 1 - 0.93 * k; m.depthWrite = k < 0.55;
      }
      M.band.opacity = 1 - 0.55 * k; M.mark.transparent = on; M.mark.opacity = 1 - 0.7 * k;
      for (const h of housing) h.castShadow = k < 0.5;
      shellMat.uniforms.uOpacity.value = k;
      for (const m of parts.shells) m.visible = on;      // no additive pass at all while the housing is opaque
      innerGroup.visible = on;
    },
    setThermo(e, glow) {
      if (!inner) return;
      parts.bellows.scale.x = 1 + 0.15 * e;
      parts.push.position.x = -0.0051 * e;
      parts.spring.scale.x = (0.021 - 0.0051 * e) / 0.021;
      parts.IM.bellows.emissiveIntensity = glow;
    },
    flow: (phase, open) => { if (flow) flow(phase, open); },
  };
  api.setLevel(3);
  return api;
}
