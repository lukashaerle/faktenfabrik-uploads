// Gibt je Bild Farbe, Normale, Tiefe, die durchsichtige Schicht und die ganze Geometrie an den Strahlenrechner (strahl.c) weiter.
import * as THREE from 'three';
const SC = THREE.ShaderChunk;
SC.clipping_planes_pars_fragment += `\n#ifdef STR_G\nlayout(location = 1) out highp vec4 gA;\nlayout(location = 2) out highp vec4 gN;\nlayout(location = 3) out highp vec4 gD;\n#endif\n`;
SC.lights_fragment_begin = `#ifdef STR_G\nvec3 geometryPosition = - vViewPosition; vec3 geometryNormal = normal; vec3 geometryViewDir = normalize( vViewPosition ); vec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\ngeometryClearcoatNormal = clearcoatNormal;\n#endif\n#else\n${SC.lights_fragment_begin}\n#endif\n`;
for (const k of ['lights_fragment_maps', 'lights_fragment_end']) SC[k] = `#ifndef STR_G\n${SC[k]}\n#endif\n`;
SC.opaque_fragment = `#ifdef STR_G
{
#if STR_G < 8
  vec3 gNo = normalize( normal ); float gRo = .9, gFl = float( STR_G ); vec3 gAl = diffuseColor.rgb, gEm = totalEmissiveRadiance;
  #ifdef STANDARD
    gRo = roughnessFactor; if ( metalnessFactor > .5 ) gFl += 16.;
  #endif
  #ifdef USE_CLEARCOAT
    gFl += 32.;
  #endif
#else
  vec3 gNo = vec3( 0., 0., 1. ); float gRo = 1., gFl = float( STR_G ); vec3 gAl = outgoingLight, gEm = vec3( 0. );
#endif
#ifdef USE_FOG
  gFl += 64.;
#endif
  gl_FragColor = vec4( sqrt( clamp( gEm * .25, 0., 1. ) ), gFl / 255. ); gA = vec4( sqrt( clamp( gAl, 0., 1. ) ), gRo );
  vec2 oc = gNo.xy / ( abs( gNo.x ) + abs( gNo.y ) + abs( gNo.z ) ); if ( gNo.z < 0. ) oc = ( 1. - abs( oc.yx ) ) * vec2( oc.x >= 0. ? 1. : -1., oc.y >= 0. ? 1. : -1. );
  vec2 o2 = floor( clamp( oc * .5 + .5, 0., 1. ) * 65535. + .5 ), hi = floor( o2 / 256. ); gN = vec4( hi.x, o2.x - hi.x * 256., hi.y, o2.y - hi.y * 256. ) / 255.;
  uint u = floatBitsToUint( 1. / gl_FragCoord.w ); gD = vec4( float( u & 255u ), float( ( u >> 8 ) & 255u ), float( ( u >> 16 ) & 255u ), float( u >> 24 ) ) / 255.;
}
#else
${SC.opaque_fragment}
#ifdef STR_T
gl_FragColor.rgb = sqrt( max( gl_FragColor.rgb, 0. ) );
#endif
#endif
`;
SC.fog_fragment = `#ifndef STR_G\n#ifdef STR_T\n${SC.fog_fragment.replace('fogColor, fogFactor', 'sqrt( max( fogColor, 0. ) ), fogFactor')}\n#else\n${SC.fog_fragment}\n#endif\n#endif\n`;

export const lin = c => [c.r, c.g, c.b];
export function strahlen({ renderer, scene, camera, W, H, KL, art = () => 0, ohne = () => false }) {
  const w = Math.round(W * KL), h = Math.round(H * KL), gl = renderer.getContext(), tiefe = new THREE.DepthTexture(w, h, THREE.UnsignedIntType), o = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false, samples: 0 };
  const A = new THREE.WebGLRenderTarget(w, h, { ...o, count: 4, depthTexture: tiefe }), B = new THREE.WebGLRenderTarget(w, h, { ...o, depthTexture: tiefe });
  const fertig = new WeakSet(), opak = new Set(), klar = new Set(), mitte = new Map();
  const setze = m => { fertig.add(m); const t = m.transparent || m.isLineBasicMaterial || m.isPointsMaterial || m.isSpriteMaterial; m.defines = { ...(m.defines || {}) }; if (t) { m.defines.STR_T = 1; klar.add(m); } else { m.defines.STR_G = m.isMeshBasicMaterial ? (m.toneMapped ? 8 : 9) : art(m); opak.add(m); const alt = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { alt.call(m, s, r); s.fragmentShader = s.fragmentShader.replace(/totalEmissiveRadiance \+= diffuseColor\.rgb \* pow/g, 'if ( false ) totalEmissiveRadiance += diffuseColor.rgb * pow'); }; } m.needsUpdate = true; };
  const mittel = t => { if (!t || !t.image) return [1, 1, 1]; if (mitte.has(t.uuid)) return mitte.get(t.uuid); const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'); let r = [1, 1, 1]; try { x.drawImage(t.image, 0, 0, 8, 8); const d = x.getImageData(0, 0, 8, 8).data; let s = [0, 0, 0], a = 0; for (let i = 0; i < 256; i += 4) { const q = d[i + 3] / 255; a += q; for (let j = 0; j < 3; j++) { const v = d[i + j] / 255; s[j] += q * (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); } } r = s.map(v => v / Math.max(a, 1e-3)); } catch {} mitte.set(t.uuid, r); return r; };
  // Geometrie einmal schicken, danach nur bei Änderung
  const gid = new Map(), gv = new Map(), iv = new Map(); let teile = [];
  const u32 = (...a) => new Uint32Array(a), roh = (at, n) => { if (!at.isInterleavedBufferAttribute && at.array instanceof Float32Array && at.itemSize === 3 && !at.normalized) return at.array.slice(0, n * 3); const r = new Float32Array(n * 3); for (let i = 0; i < n; i++) { r[3 * i] = at.getX(i); r[3 * i + 1] = at.getY(i); r[3 * i + 2] = at.getZ(i); } return r; };
  const geometrie = g => { let id = gid.get(g.uuid); if (id === undefined) { id = gid.size; gid.set(g.uuid, id); } const p = g.attributes.position, v = p.version ?? p.data?.version ?? 0; if (gv.get(id) !== v) { gv.set(id, v); const n = p.count, c = g.attributes.color, ix = g.userData.strahlIdx ? g.userData.strahlIdx : g.index ? Uint32Array.from(g.index.array) : Uint32Array.from({ length: n - n % 3 }, (_, i) => i), nt = Math.floor(ix.length / 3); teile.push(u32(1, 0, id, n, nt, c ? 1 : 0), roh(p, n)); if (c) teile.push(roh(c, n)); teile.push(ix.subarray(0, nt * 3)); } return [id, v]; };
  const F = new Float32Array(1), M = new THREE.Matrix4();
  function netze() { const L = []; scene.traverseVisible(q => { if (!q.isMesh || ohne(q)) return; const m = Array.isArray(q.material) ? q.material[0] : q.material; if (!m || m.transparent || !m.visible && !opak.has(m)) return; if (q.isInstancedMesh && !q.count) return; const [id, v] = geometrie(q.geometry), e = q.matrixWorld.elements, basic = m.isMeshBasicMaterial, mm = mittel(m.map), em = m.emissive && !basic ? m.emissive : null, ek = em ? m.emissiveIntensity : 0, en = em && m.emissiveMap ? mittel(m.emissiveMap) : [1, 1, 1];
      let ni = 0; if (q.isInstancedMesh) { ni = q.count; const s = q.instanceMatrix.version + '/' + (q.instanceColor?.version ?? '-') + '/' + ni; if (iv.get(q.id) !== s) { iv.set(q.id, s); teile.push(u32(2, 0, q.id, ni, q.instanceColor ? 1 : 0), q.instanceMatrix.array.slice(0, ni * 16)); if (q.instanceColor) teile.push(q.instanceColor.array.slice(0, ni * 3)); } }
      const c = m.vertexColors && !m.color ? [1, 1, 1] : lin(m.color); L.push([q.id, id, (basic ? 1 : 0) | (v << 8), ni, [e[0], e[4], e[8], e[12], e[1], e[5], e[9], e[13], e[2], e[6], e[10], e[14]], c.map((a, i) => a * mm[i]), em ? lin(em).map((a, i) => a * ek * en[i]) : [0, 0, 0], ni ? (q.instanceMatrix.version % 1e6) : 0]); }); const b = new ArrayBuffer(96 * L.length), I = new Int32Array(b), f = new Float32Array(b); L.forEach((z, i) => { const k = i * 24; I[k] = z[0]; I[k + 1] = z[1]; I[k + 2] = z[2]; I[k + 3] = z[3]; f.set(z[4], k + 4); f.set(z[5], k + 16); f.set(z[6], k + 19); f[k + 22] = z[7]; }); return [L.length, new Uint8Array(b)]; }
  const puf = Array.from({ length: 5 }, () => new Uint8Array(w * h * 4));
  const lesen = (rt, i, b) => { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, renderer.properties.get(rt).__webglFramebuffer); gl.readBuffer(gl.COLOR_ATTACHMENT0 + i); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); };
  return async function bild(k, ueber, url = '/strahl') {
    const bg = scene.background; scene.background = null; scene.updateMatrixWorld(); scene.traverseVisible(q => { if (q.material) for (const m of Array.isArray(q.material) ? q.material : [q.material]) if (!fertig.has(m)) setze(m); });
    const vk = [...klar].map(m => [m, m.visible]), vo = [...opak].map(m => [m, m.visible]); renderer.setClearColor(0x000000, 0);
    vk.forEach(([m]) => { m.visible = false; }); renderer.autoClear = true; renderer.setRenderTarget(A); renderer.render(scene, camera); vk.forEach(([m, v]) => { m.visible = v; });
    vo.forEach(([m]) => { m.visible = false; }); renderer.autoClear = false; renderer.setRenderTarget(B); renderer.clear(true, false, false); renderer.render(scene, camera); vo.forEach(([m, v]) => { m.visible = v; }); renderer.autoClear = true;
    for (let i = 0; i < 4; i++) lesen(A, i, puf[i]); lesen(B, 0, puf[4]); renderer.setRenderTarget(null); scene.background = bg;
    if (k.neu) teile.push(u32(4, 0)); const [nm, nb] = netze(), kb = new ArrayBuffer(131 * 4), I = new Int32Array(kb), f = new Float32Array(kb), e = camera.matrixWorld.elements; I.set([k.nr | 0, w, h, W, H, nm, k.lampen.length, k.sg ?? 2, k.ss ?? 2, k.gl ?? 5]); f.set(e, 16); const ty = Math.tan(camera.fov * Math.PI / 360); f[32] = ty * W / H; f[33] = ty; f.set(k.sonne, 34); f.set(k.sonnenfarbe, 37); f.set(k.himmel, 40); f.set(k.boden, 43); f[46] = k.umgebung ?? .25; f.set(k.nebel, 47); f[50] = k.nebelVon; f[51] = k.nebelBis; f[52] = k.belichtung ?? 1.2; f[53] = k.fokus; f[54] = k.unschaerfe ?? 0; f[55] = k.wisch ?? 0; f[56] = k.sonnenradius ?? .035; f[57] = k.reichweite ?? 40; f[58] = 0; f[59] = k.satt ?? 1.04; f[60] = k.schein ?? .09; f[61] = k.fuell ?? .52; f[62] = k.kante ?? .9; f[63] = k.hautwarm ?? 1; k.lampen.slice(0, 8).forEach((l, i) => f.set([...l.p, ...l.c, l.cut, l.dec], 67 + i * 8));
    let alles = new Blob([...teile, u32(3, 0), new Uint8Array(kb), nb, ...puf, ueber]); teile = []; const r = await fetch(url, { method: 'POST', body: alles }); await r.text(); alles = null; if (window.gc && k.nr % 3 === 0) window.gc(); return nm; };
}
