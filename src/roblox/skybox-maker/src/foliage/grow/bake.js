// Renders surface shaders into finished texture maps on the GPU.
import * as THREE from 'three';
import { NOISE, SURF } from './surfaces.js';
import { leafAtlas } from './leafart.js';
import { mix, clamp, RNG } from './util.js';

const VS = `in vec3 position; out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
const head = NOISE + `in vec2 vUv; out vec4 o; uniform int uOut; uniform sampler2D uData; uniform vec2 uTexel,uSlope; uniform float uAO; uniform bool uSphere,uWrap;\n`;
const main = `
void main(){
  if(uOut==0||uOut==1){ S s; surf(vUv,s); o=uOut==0?vec4(s.h,s.rough,s.trans,s.a):vec4(s.col,s.a); return; }
  float h=texture(uData,vUv).r;
  if(uOut==2){ vec2 e=uTexel; float l=texture(uData,vUv-vec2(e.x,0)).r,r=texture(uData,vUv+vec2(e.x,0)).r,d=texture(uData,vUv-vec2(0,e.y)).r,u=texture(uData,vUv+vec2(0,e.y)).r; vec2 k=uSlope; if(uSphere) k.x/=max(.2,sin(vUv.y*3.14159)); o=vec4(normalize(vec3(-(r-l)*.5*k.x,-(u-d)*.5*k.y,1.))*.5+.5,1.); return; }
  float occ=0.; for(int i=0;i<20;i++){ float a=float(i)*2.4, q=(1.+float(i))*1.1; float s=texture(uData,vUv+vec2(cos(a),sin(a))*q*uTexel).r; occ+=max(0.,s-h); }
  vec4 dt=texture(uData,vUv); o=vec4(clamp(1.-occ/20.*uAO,0.,1.),dt.g,dt.b,1.);
}`;

export class Baker {
  constructor(renderer) {
    this.r = renderer; this.cam = new THREE.Camera(); this.scene = new THREE.Scene(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad); this.mats = {}; this.cache = new Map(); this.tick = 0;
    this.maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  }
  mat(kind) { return this.mats[kind] ??= new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: head + SURF[kind] + main, uniforms: {}, depthTest: false, depthWrite: false }); }
  // Compiles the texture shaders off the main path, so the first plant of a session doesn't stall the page.
  async prime() { const s = new THREE.Scene(), t = this.target(4, 4, {}), prev = this.r.getRenderTarget(); for (const k in SURF) { const q = new THREE.Mesh(this.quad.geometry, this.mat(k)); s.add(q); } this.r.setRenderTarget(t); const p = this.r.compileAsync(s, this.cam); this.r.setRenderTarget(prev); await p; t.dispose(); }
  target(w, h, o) { const t = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, ...o }); return t; }
  run(kind, w, h, uniforms, { slope, ao = 3, sphere = false }) {
    if (this.scale) { w = Math.max(128, Math.round(w * this.scale)); h = Math.max(128, Math.round(h * this.scale)); } // the PlayStation 1 pictures are small, so half-size surfaces do
    const m = this.mat(kind), r = this.r, prev = r.getRenderTarget(), aa = { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: this.maxAniso };
    const next = { uSeed: { value: 1 }, uOut: { value: 0 }, uData: { value: null }, uTexel: { value: new THREE.Vector2(1 / w, 1 / h) }, uSlope: { value: new THREE.Vector2(slope[0] * w, slope[1] * h) }, uAO: { value: ao }, uSphere: { value: sphere } };
    for (const k in uniforms) next[k] = { value: typeof uniforms[k] === 'string' ? new THREE.Color(uniforms[k]) : uniforms[k] };
    for (const k in next) (m.uniforms[k] ??= {}).value = next[k].value; m.uniformsNeedUpdate = true; this.quad.material = m;
    const data = this.target(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    const map = this.target(w, h, { ...aa, colorSpace: THREE.SRGBColorSpace }), normal = this.target(w, h, aa), orm = this.target(w, h, aa);
    [data, map, normal, orm].forEach((t, i) => { m.uniformsNeedUpdate = true; m.uniforms.uOut.value = i; m.uniforms.uData.value = i > 1 ? data.texture : null; r.setRenderTarget(t); r.render(this.scene, this.cam); });
    r.setRenderTarget(prev); data.dispose();
    return { map: map.texture, normal: normal.texture, orm: orm.texture, targets: { map, normal, orm }, w, h, dispose() { map.dispose(); normal.dispose(); orm.dispose(); } };
  }
  cached(key, fn) { key = (this.scale || 1) + key; let e = this.cache.get(key); if (!e) { e = { v: fn() }; this.cache.set(key, e); } e.t = ++this.tick; return e.v; }
  // Frees whatever the current plants no longer use.
  sweep(from) { for (const [k, e] of this.cache) if (e.t < from && !/^[\d.]+(G|L77\[)/.test(k)) { e.v.dispose(); this.cache.delete(k); } }

  leaf(...a) { const g = this.leafSteps(...a); let r; while (!(r = g.next()).done); return r.value; }
  // Same bake in small steps; the caller decides when to pause.
  *leafSteps(o, seed, age, damage) {
    o = { cols: 2, rows: 2, aspect: .8, px: 2048, ...o }; const ages = [.0, .33, .66, 1].map((k, i) => age <= 0 ? 0 : clamp(age + (k - .5) * .55 * Math.min(1, age * 2.5)));
    const key = 'L' + seed + JSON.stringify([o, ages, damage]), art = this.cache.has((this.scale || 1) + key) ? null : yield* leafAtlas(this.scale ? { ...o, px: Math.round(o.px * this.scale) } : o, seed);
    return this.cached(key, () => {
      const src = new THREE.CanvasTexture(art); src.minFilter = THREE.LinearMipmapLinearFilter; src.colorSpace = THREE.NoColorSpace;
      const d = o.depth ?? .012, res = this.run('leaf', o.px, o.px, {
        uSeed: seed % 9999, uSrc: src, uGrid: new THREE.Vector2(o.cols, o.rows), uAspect: o.aspect, uRet: o.ret ?? 46, uBulge: o.bulge ?? .5, uVeinAmt: o.veinAmt ?? .5, uRough: o.rough ?? .5, uTrans: o.trans ?? .7, uDamage: damage * (o.wear ?? 1), uBloom: o.bloom ?? 0, uBaseAmt: o.baseAmt ?? 0, uMottle: o.mottle ?? .5, uVar: o.var ?? .3,
        uC1: o.c1 ?? '#4a6b2a', uC2: o.c2 ?? '#38571f', uVein: o.vein ?? '#8fa65a', uY: o.y ?? '#c9a227', uR: o.r ?? '#b5651d', uB: o.br ?? '#5e3d20', uBase: o.base ?? '#cfd8a0', uEdge: o.edge ?? '#7a3b35', uEdgeAmt: o.edgeAmt ?? 0, uAge: new THREE.Vector4(...ages)
      }, { slope: [d / o.aspect / o.cols, d / o.rows], ao: 2.2 });
      src.dispose(); return res;
    });
  }
  bark(o, seed) {
    const type = { fissure: 0, plate: 1, smooth: 2, birch: 3, palm: 4, stem: 5 }[o.type ?? 'fissure'], px = type === 5 ? 512 : 1024;
    return this.cached('B' + seed + JSON.stringify(o), () => this.run('bark', px, px, { uSeed: seed % 9999, uType: type, uC1: o.c1, uC2: o.c2, uC3: o.c3 ?? o.c1, uRough: o.rough ?? .9, uScale: o.scale ?? 7, uStretch: o.stretch ?? .4, uCrack: o.crack ?? .3, uLichen: o.lichen ?? 0 }, { slope: [o.depth ?? .05, o.depth ?? .05], ao: 5 }));
  }
  fruit(o, seed, ripe, wear) {
    const type = { skin: 0, apple: 1, citrus: 2, peach: 3, melon: 4, pumpkin: 5, strawberry: 6, corn: 7, banana: 8, husk: 9, disc: 10, berry: 11, root: 12, bulb: 13, curd: 14, tuber: 15, net: 16, pine: 17, scales: 18 }[o.skin ?? 'skin'];
    return this.cached('F' + seed + JSON.stringify([o, ripe, wear]), () => this.run('fruit', 1024, 512, { uSeed: seed % 9999, uType: type, uC1: o.c1, uC2: o.c2 ?? o.c1, uC3: o.c3 ?? '#6f8f35', uRough: o.rough ?? .3, uRipe: o.ripeFix ?? ripe, uRibs: Math.round(o.ribs ?? 10), uBloom: o.bloom ?? 0, uWear: wear, uTrans: o.trans ?? 0 }, { slope: [(o.depth ?? .02) / 6.283, (o.depth ?? .02) / 3.1416], ao: 1.6, sphere: true }));
  }
  ground(o, seed) { return this.cached('G' + seed + JSON.stringify(o), () => this.run('ground', 1024, 1024, { uSeed: seed % 9999, uType: { soil: 0, grass: 1, sand: 2 }[o.type], uC1: o.c1, uC2: o.c2 }, { slope: [.03, .03], ao: 3 })); }

  // Small copy of a map for the panel.
  preview(set, name, size = 256) {
    this.blit ??= new THREE.ShaderMaterial({ uniforms: { t: { value: null }, m: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'uniform sampler2D t; uniform int m; varying vec2 u; void main(){ vec4 c=texture2D(t,u); if(m==0){ c.rgb=pow(c.rgb,vec3(1./2.2)); } if(m==2) c.rgb=vec3(c.g); if(m==3) c.rgb=vec3(c.r); if(m==4) c.rgb=vec3(c.b); if(m>0) c.a=1.; gl_FragColor=c; }', depthTest: false });
    const m = { map: 0, normal: 1, rough: 2, ao: 3, trans: 4 }[name], w = size, h = Math.round(size * set.h / set.w), rt = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false }), prev = this.r.getRenderTarget(); this.blit.uniforms.t.value = m === 0 ? set.map : m === 1 ? set.normal : set.orm; this.blit.uniforms.m.value = m; this.quad.material = this.blit; this.r.setRenderTarget(rt); this.r.render(this.scene, this.cam); const cv = this.canvas({ w, h, targets: { x: rt } }, 'x', m === 0); this.r.setRenderTarget(prev); rt.dispose(); return cv;
  }
  // Reads one map back as an upright canvas, for previews and export.
  canvas(set, name, alpha = false) {
    const { w, h } = set, buf = new Uint8Array(w * h * 4); this.r.readRenderTargetPixels(set.targets[name], 0, 0, w, h, buf);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'), im = x.createImageData(w, h);
    for (let y = 0; y < h; y++) im.data.set(buf.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
    if (!alpha) for (let i = 3; i < im.data.length; i += 4) im.data[i] = 255; if (name === 'orm') for (let i = 2; i < im.data.length; i += 4) im.data[i] = 0;
    x.putImageData(im, 0, 0); return cv;
  }
}
