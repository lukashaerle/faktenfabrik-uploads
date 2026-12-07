// Der Look von STIL 3D: Renderer, Licht-Umgebung, Schärfentiefe, Leuchten, Korn, Vignette.
// Jede Szene wird mit look.shoot(scene, kamera, {exposure, t}) fotografiert.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';

export const W = 1080, H = 1920;

// Optionen „edel“ (seit 07.12.2026, Tricks aus dem Blender-Prompt „STALL“): grade = Farblook (S-Kurve, warme Lichter/kühle Schatten,
// leichte Sättigung, Lichthof um helle Stellen), ao = Kontakt-/Fugenschatten (GTAO), agx = weicherer Tonverlauf in den Lichtern.
export function createLook({ fps = 60, near = 0.03, far = 30, bloom = 0.12, aperture = 0.016, grade = false, ao = false, agx = false, vivid = false, foto = false } = {}) {
  const q = location.search;
  const canvas = document.getElementById('gl');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.toneMapping = agx ? THREE.AgXToneMapping : THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = !/[?&]nosh/.test(q); renderer.shadowMap.type = THREE.PCFShadowMap;

  const camera = new THREE.PerspectiveCamera(20, W / H, near, far);
  // foto: Fotostudio-Umgebung (dunkler Raum, zwei große Softboxen + ein Streifenlicht + warmer Boden-Reflektor) – Spiegelungen wie im echten Studio
  const envScene = foto ? (() => { const sc = new THREE.Scene(); sc.background = new THREE.Color(0x050506);
    const box = (w, h, col, I, pos, look) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(I), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(...look); sc.add(m); };
    box(3.2, 2.2, 0xfff1e0, 5.0, [-3.5, 3.2, 3.0], [0, 0, 0]);        // Haupt-Softbox links oben vorn (warm)
    box(0.7, 4.5, 0xdfefff, 4.0, [4.0, 1.5, -1.5], [0, 0, 0]);         // Streifenlicht rechts hinten (kühl) -> Kantenglanz
    box(5.0, 1.0, 0xffffff, 1.6, [0, 5.0, 0.5], [0, 0, 0]);            // Deckenstreifen
    box(6.0, 2.0, 0x6a4030, 0.5, [0, -2.5, 2.5], [0, 0, 0]);           // warmer Boden-Reflektor
    return sc; })() : new RoomEnvironment();
  const env = new THREE.PMREMGenerator(renderer).fromScene(envScene, 0.04).texture;

  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: /[?&]noaa/.test(q) ? 0 : 4 });
  const composer = new EffectComposer(renderer, rt); composer.setPixelRatio(1); composer.setSize(W, H);
  const renderPass = new RenderPass(new THREE.Scene(), camera); composer.addPass(renderPass);
  let aoPass = null;
  if (ao && !/[?&]noao/.test(q)) { aoPass = new GTAOPass(new THREE.Scene(), camera, W, H); aoPass.output = GTAOPass.OUTPUT.Default; aoPass.blendIntensity = 0.85;
    aoPass.updateGtaoMaterial({ radius: 0.06, distanceExponent: 1.5, thickness: 0.05, scale: 1.0, samples: 12 }); aoPass.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 }); composer.addPass(aoPass); }
  const bokeh = new BokehPass(new THREE.Scene(), camera, { focus: 1.0, aperture: 0.02, maxblur: 0.0045 }); composer.addPass(bokeh);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(W, H), bloom, foto ? 0.3 : 0.45, foto ? 1.8 : 1.0); composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
  const grain = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
      float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y)*p3.z); }
      void main(){ vec4 c = texture2D(tDiffuse, vUv); ${foto ? 'vec2 ca = (vUv - .5) * .0022; c.r = texture2D(tDiffuse, vUv + ca).r; c.b = texture2D(tDiffuse, vUv - ca).b;' : ''} c.rgb = clamp(c.rgb, 0.0, 1.0);
        ${grade ? `{ float l0 = dot(c.rgb, vec3(.2126,.7152,.0722));
          c.rgb = mix(vec3(l0), c.rgb, ${vivid ? (foto ? '1.12' : '1.22') : '1.08'});                                   // Sättigung (vivid: kräftig)
          c.rgb = c.rgb*c.rgb*(3.0-2.0*c.rgb)*${vivid ? (foto ? '0.45' : '0.6') : '0.35'} + c.rgb*${vivid ? (foto ? '0.55' : '0.4') : '0.65'};                 // S-Kurve (vivid: mehr Kontrast)
          c.rgb += vec3(.025,.012,-.02)*smoothstep(.45,1.,l0) + vec3(-.012,0.,.022)*(1.-smoothstep(0.,.4,l0)); // warme Lichter, kühle Schatten
          c.rgb = clamp(c.rgb, 0.0, 1.0); }` : ''}
        vec2 px = floor(vUv*vec2(${W}.0, ${H}.0)); float fr = floor(uTime*${fps}.0 + .5);
        float n = hash(px + fr*vec2(37.7, 91.3)) - .5; float l = dot(c.rgb, vec3(.299,.587,.114)); c.rgb += n*mix(${vivid ? (foto ? '.03' : '.022') : '.05'}, ${vivid ? (foto ? '.012' : '.01') : '.022'}, l);
        vec2 d = (vUv - .5)*vec2(.92, 1.0); c.rgb *= mix(.7, 1.0, smoothstep(.86, .28, length(d))); gl_FragColor = vec4(c.rgb, 1.0); }`,
  });
  composer.addPass(grain);
  if (/[?&]nb/.test(q)) bokeh.enabled = false;

  const look = {
    renderer, camera, env, composer, renderPass, bokeh, bloom: bloomPass, grain, ao: aoPass,
    // eine Szene vorbereiten: Umgebungslicht setzen (Stärke 0.2–0.35 wirkt echt, mehr wird plastikhaft)
    prepare(scene, envIntensity = 0.25) { scene.environment = env; scene.environmentIntensity = envIntensity; return scene; },
    async compile(scenes) { for (const s of scenes) await renderer.compileAsync(s, camera); },
    // k = {pos:[x,y,z], tgt:[x,y,z], fov}
    shoot(scene, k, { exposure = 1, t = 0, dof = 1 } = {}) {
      camera.position.set(k.pos[0], k.pos[1], k.pos[2]); camera.fov = k.fov; camera.updateProjectionMatrix();
      camera.lookAt(k.tgt[0], k.tgt[1], k.tgt[2]); camera.updateMatrixWorld();
      const focus = Math.hypot(k.pos[0] - k.tgt[0], k.pos[1] - k.tgt[1], k.pos[2] - k.tgt[2]);
      renderPass.scene = scene; bokeh.scene = scene; if (aoPass) aoPass.scene = scene;
      bokeh.uniforms.focus.value = focus; bokeh.uniforms.aperture.value = (aperture / focus) * dof;
      renderer.toneMappingExposure = Math.max(0, exposure);
      grain.uniforms.uTime.value = t;
      if (!window.__ffNurText) composer.render();
    },
  };
  return look;
}
