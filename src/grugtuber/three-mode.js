/* ---------- 3D: a Grug character from a .tuber (src/grugtuber/three-mode.js, put into the page by build.py) ----------
   A .tuber is the Avatar Maker's R6 .glb plus the GRUG_tuber extension (listed in extensionsRequired, so other glTF
   readers refuse it): four faces on the Head as KHR_materials_variants (neutral, blink, talk, talk_blink) and the names
   of its idle and talking clips. three.js draws it into its own canvas, which is copied onto the stage every frame, so
   the background, the capture and the 2D tools stay the same.
   - the mic: talking swaps the face to "talk" and blends the idle clip into the talking one;
   - blinks: the same random timer as 2D;
   - the head looks out at the audience: small, slow turns and tilts, a nod now and then while talking, or your own head
     when the camera is on (Follow sets how much). The body leans a little with it.
   - kind "rig" (a skinned character, the VTuber & 3D Character Maker's: /character/vtuber/): its head and torso are
     bones named by info.head and info.torso, whose own axes point anywhere, so the look is turned into the model's axes
     first (the bone's rest turn, taken when it loads); skinned meshes are never culled. */
const T3SRC = { local: VENDOR + 'three-gltf.js', cdn: 'https://cdn.jsdelivr.net/npm/three@0.187.0/+esm', gltf: 'https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/loaders/GLTFLoader.js/+esm' };
let T3 = null;
async function three(){
  if (T3) return T3;
  try { T3 = await import(T3SRC.local); }
  catch (e) { const [a, b] = await Promise.all([import(T3SRC.cdn), import(T3SRC.gltf)]); T3 = Object.assign({}, a, {GLTFLoader:b.GLTFLoader}); }
  return T3;
}
const M3 = window.GrugTuber3D = {ready:false, r:null, scene:null, cam:null, root:null, turn:null, model:null, mixer:null, idle:null, talk:null,
  head:null, headQ:null, torso:null, torsoQ:null, headB:null, torsoB:null, face:null, mats:{}, hit:[], name:'', w:0, look:{y:0, p:0, r:0}, k:{y:0, p:0, r:0}, trk:0, talkW:0, box:null};

function glbJSON(u8){
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  if (dv.getUint32(0, true) !== 0x46546C67) throw new Error('not a .glb');
  const n = dv.getUint32(12, true);
  return JSON.parse(new TextDecoder().decode(u8.subarray(20, 20 + n)));
}
async function init3(){
  const T = window.GrugTuberThree = await three();
  if (M3.r) return T;
  M3.r = new T.WebGLRenderer({canvas:document.createElement('canvas'), alpha:true, antialias:true, premultipliedAlpha:false});
  M3.r.setClearColor(0x000000, 0); M3.r.outputColorSpace = T.SRGBColorSpace;
  M3.scene = new T.Scene();
  M3.cam = new T.PerspectiveCamera(26, 1, 1, 10);
  M3.scene.add(new T.HemisphereLight(0xffffff, 0x8c8c8c, 2.1));
  const key = new T.DirectionalLight(0xffffff, 1.5); key.position.set(-.45, .9, 1); M3.scene.add(key);
  M3.root = new T.Group(); M3.turn = new T.Group(); M3.root.add(M3.turn); M3.scene.add(M3.root);
  return T;
}
/* open a .tuber (an ArrayBuffer); resolves to its name */
async function load3(buf){
  const u8 = new Uint8Array(buf), j = glbJSON(u8), info = j.extensions && j.extensions.GRUG_tuber;
  if (!info) throw new Error('not a .tuber');
  if (info.kind === 'billboard') throw new Error('2d');
  const T = await init3(), loader = new T.GLTFLoader();
  loader.register(() => ({name:'GRUG_tuber'}));          // known, so the required extension doesn't stop the load
  const g = await new Promise((ok, no) => loader.parse(buf, '', ok, no));
  unload3();
  const m = g.scene; m.rotation.y = Math.PI;              // R6 faces -Z; turn it to the camera
  M3.turn.add(m); M3.model = m;
  const mats = {};
  for (let i = 0; i < (j.materials || []).length; i++){
    const n = j.materials[i].name || '';
    if (/^Face_/.test(n)) mats[n.slice(5)] = await g.parser.getDependency('material', i);
  }
  M3.mats = mats; M3.face = null; M3.hit = [];
  m.traverse(o => {
    if (!o.isMesh) return;
    [].concat(o.material).forEach(x => { if (x && 'metalness' in x) x.metalness = 0; });
    if (o.material && /^Face_/.test(o.material.name)) M3.face = o;
    if (o.name !== 'HumanoidRootPart') M3.hit.push(o);
    else [].concat(o.material).forEach(x => { x.visible = false; });   // the root part is the rig's parent: hide its box, not its children
  });
  Object.values(mats).forEach(x => { x.metalness = 0; });
  M3.head = m.getObjectByName(info.head || 'Head'); M3.headQ = M3.head ? M3.head.quaternion.clone() : null;
  M3.torso = m.getObjectByName(info.torso || 'Torso'); M3.torsoQ = M3.torso ? M3.torso.quaternion.clone() : null;
  M3.headB = M3.torsoB = null;
  if (info.kind === 'rig'){   // a skinned character: the look in the model's axes, from each bone's turn at rest
    m.traverse(o => { if (o.isSkinnedMesh) o.frustumCulled = false; });
    m.updateMatrixWorld(true);
    const inv = m.getWorldQuaternion(new T.Quaternion()).invert(), rel = o => o ? inv.clone().multiply(o.getWorldQuaternion(new T.Quaternion())) : null;
    M3.headB = rel(M3.head); M3.torsoB = rel(M3.torso);
  }
  M3.mixer = new T.AnimationMixer(m);
  const clip = n => n && g.animations.find(a => a.name === n);
  const idle = clip(info.idle) || clip('Idle_Loop'), talk = clip(info.talk) || clip('Idle_Talking_Loop');
  M3.idle = idle ? M3.mixer.clipAction(idle) : null; M3.talk = talk ? M3.mixer.clipAction(talk) : null;
  if (M3.idle) M3.idle.play();
  if (M3.talk){ M3.talk.play(); M3.talk.setEffectiveWeight(0); }
  M3.talkW = 0; M3.name = info.name || 'Grug character'; M3.ready = true;
  return M3.name;
}
function unload3(){
  if (!M3.model) return;
  M3.turn.remove(M3.model);
  M3.model.traverse(o => { if (o.isMesh){ o.geometry.dispose(); [].concat(o.material).forEach(x => { for (const k in x) if (x[k] && x[k].isTexture) x[k].dispose(); x.dispose(); }); } });
  Object.values(M3.mats).forEach(x => x.dispose());
  M3.model = M3.mixer = M3.idle = M3.talk = M3.head = M3.face = M3.torso = M3.headB = M3.torsoB = null; M3.mats = {}; M3.hit = []; M3.ready = false;
}
const ease = (v, to, k) => v + (to - v) * k;
/* the head's look: slow wandering turns that stay near the camera, or your own head when tracking */
function look3(t, dt){
  const s = t / 1000, L = M3.look;
  // wandering: slow turns and tilts that stay near the camera
  let y = .09 * Math.sin(s * .31) + .05 * Math.sin(s * .83 + 1.3);
  let p = -.02 + .045 * Math.sin(s * .47 + 2.1);
  let r = .05 * Math.sin(s * .23 + .7) + .02 * Math.sin(s * .71);
  // your own head, when the camera sees you. A frame or two without a face keeps the last look (track() holds it),
  // and losing you for good fades back to wandering over a second or so, so the head never snaps
  const live = !!(face && base && t - faceT < 1500);
  if (face && base){
    const f = .4 + S.set.follow, K = M3.k;
    K.y = clamp((face.yaw - base.yaw) * 1.8 * f, -.7, .7);
    K.p = clamp((face.pitch - base.pitch) * 2.4 * f, -.45, .45);
    K.r = clamp(-(face.roll - base.roll) * f, -.5, .5);
  }
  M3.trk = ease(M3.trk, live ? 1 : 0, 1 - Math.exp(-dt * (live ? 4 : 1.2)));
  const w = M3.trk, K = M3.k;
  y = y * (1 - w) + K.y * w; p = p * (1 - w) + K.p * w; r = r * (1 - w) + K.r * w;
  p += .1 * S.set.bounce * lift * Math.max(0, Math.sin(s * 9));   // a nod on the beat while talking, as big as Bounce
  const a = 1 - Math.exp(-dt * 8);
  L.y = ease(L.y, y, a); L.p = ease(L.p, p, a); L.r = ease(L.r, r, a);
}
function draw3(t, dt){
  if (!M3.ready) return;
  const T = T3, r = M3.r, pw = Math.round(W * DPR), ph = Math.round(H * DPR);
  if (r.domElement.width !== pw || r.domElement.height !== ph){ r.setPixelRatio(1); r.setSize(pw, ph, false); }
  // the camera sees the screen in pixels at z = 0: x right from the centre, y up from the centre
  const D = (H / 2) / Math.tan(T.MathUtils.degToRad(M3.cam.fov / 2));
  M3.cam.aspect = W / H; M3.cam.near = D / 20; M3.cam.far = D * 6; M3.cam.position.set(0, 0, D); M3.cam.lookAt(0, 0, 0); M3.cam.updateProjectionMatrix();
  const m = S.parts.model, u = H / 1000, k = m.s * u * 200 * tr.s;   // 200 units a stud: head, shoulders and arms, cut at the hips, at 100%
  // Bounce, as in 2D: a hop and a little stretch while you talk (0 keeps the character still but for the clips)
  const hop = lift * S.set.bounce * 26 * u, st = lift * S.set.bounce * .05;
  M3.root.position.set((m.x + tr.x * .5) * u, -.2 * H - (m.y + tr.y * .5) * u + hop, 0);
  M3.root.scale.set(k * (1 - st * .5), k * (1 + st), k * (1 - st * .5));
  M3.turn.rotation.set(0, T.MathUtils.degToRad(m.r), 0);
  // clips: idle, blended into the talking clip while the mic hears you
  M3.talkW = ease(M3.talkW, speaking ? 1 : 0, 1 - Math.exp(-dt * 7));
  if (M3.idle) M3.idle.setEffectiveWeight(M3.talk ? 1 - M3.talkW : 1);
  if (M3.talk) M3.talk.setEffectiveWeight(M3.talkW);
  // The clips own the head and body. three.js writes a bone only when the clip's value changes, so the look below
  // is added on top for this frame's picture and taken off again after it (resetting to the rest pose before the
  // mixer showed the rest pose, facing forward, whenever a clip held still for a frame).
  M3.mixer.update(dt);
  const hq = M3.head && M3.head.quaternion.clone(), tq = M3.torso && M3.torso.quaternion.clone();
  look3(t, dt);
  const L = M3.look;
  // a turn in the model's axes, as a turn of this node about its own (R6 parts: the same thing; rig bones: B⁻¹ q B)
  const turnBy = (n, B, e) => { let q = new T.Quaternion().setFromEuler(e); if (B) q = B.clone().invert().multiply(q).multiply(B); n.quaternion.multiply(q); };
  if (M3.head) turnBy(M3.head, M3.headB, new T.Euler(L.p, -L.y, -L.r, 'YXZ'));
  if (M3.torso) turnBy(M3.torso, M3.torsoB, new T.Euler(L.p * .15, -L.y * .25, -L.r * .2, 'YXZ'));
  // the face: talking, blinking, both, or neither
  const blinking = t < blinkEnd, name = (speaking ? 'talk' : 'neutral') + (blinking ? '_blink' : '');
  const pickM = M3.mats[name] || M3.mats[blinking ? 'blink' : 'neutral'] || M3.mats.neutral || M3.mats.open;
  if (M3.face && pickM && M3.face.material !== pickM) M3.face.material = pickM;
  r.render(M3.scene, M3.cam);
  if (hq) M3.head.quaternion.copy(hq);
  if (tq) M3.torso.quaternion.copy(tq);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(r.domElement, 0, 0);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  M3.box = null;
}
/* screen corners of the character, for the selection box and the menu */
function corners3(){
  if (M3.box) return M3.box;
  const T = T3, b = new T.Box3();
  M3.hit.forEach(o => b.expandByObject(o));
  const pts = [];
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]){
    const v = new T.Vector3(x, y, z).project(M3.cam); pts.push({x:(v.x + 1) / 2 * W, y:(1 - v.y) / 2 * H});
  }
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.min(H - 2, Math.max(...ys));
  return (M3.box = [{x:x0, y:y0}, {x:x1, y:y0}, {x:x1, y:y1}, {x:x0, y:y1}]);
}
function hit3(x, y){
  if (!M3.ready) return null;
  const T = T3, rc = new T.Raycaster();
  rc.setFromCamera(new T.Vector2(x / W * 2 - 1, -(y / H) * 2 + 1), M3.cam);
  return rc.intersectObjects(M3.hit, false).length ? 'model' : null;
}

window.GrugTuberLoad3 = async buf => { await init3(); return load3(buf); };   // for previews.py and tests

/* ---------- the four samples (made from Grug Characters: General 1 by src/grugtuber/samples.py) ---------- */
const SAMPLE_BASES = [new URL('.', location.href).href, 'https://grugdigital.com/grugtuber/'];
let SAMPLES = null, sampleAt = -1;
async function fetchFirst(path, kind){
  let last;
  for (const b of SAMPLE_BASES){ try { const r = await fetch(b + path); if (r.ok) return kind === 'json' ? r.json() : r.arrayBuffer(); last = new Error(r.status); } catch (e) { last = e; } }
  throw last;
}
async function samples(){ return SAMPLES || (SAMPLES = await fetchFirst('samples.json', 'json')); }
async function tryModel(){
  try {
    const list = await samples();
    sampleAt = (sampleAt + 1) % list.length;
    GRUG.toast('Loading ' + list[sampleAt].name, 4000);
    const buf = await fetchFirst(list[sampleAt].file);
    await use3(buf, false);
  } catch (e) { console.warn(e); GRUG.toast("Couldn't load a model"); }
}
/* use a .tuber: show it (the caller keeps it) */
async function use3(buf){
  const name = await load3(buf);
  if (S.set.mode !== '3d'){ S.set.mode = '3d'; modeUI(); }
  S.set.tuber = name; save();
  if (sel !== 'model') select(null);
  GRUG.toast(name, 1500);
}
/* a picture of the character as it stands now, for its tile (the same framing as the samples' pictures) */
async function snap3(){
  if (!M3.ready) return null;
  const T = T3, r = M3.r, W0 = 240, H0 = 300;
  const keep = {p:M3.root.position.clone(), s:M3.root.scale.clone(), y:M3.turn.rotation.y};
  try {
    r.setSize(W0, H0, false);
    const cam = new T.PerspectiveCamera(22, W0 / H0, .1, 100);
    M3.root.position.set(0, 0, 0); M3.root.scale.setScalar(1); M3.turn.rotation.set(0, -.45, 0); M3.root.updateMatrixWorld(true);
    const box = new T.Box3(); M3.hit.forEach(o => box.expandByObject(o));
    const c = box.getCenter(new T.Vector3()), size = box.getSize(new T.Vector3());
    const d = (size.y * 1.12 / 2) / Math.tan(T.MathUtils.degToRad(11));
    cam.position.set(c.x, c.y + size.y * .04, c.z + d); cam.lookAt(c);
    r.render(M3.scene, cam);
    return await new Promise(ok => r.domElement.toBlob(ok, 'image/webp', .9));
  } catch (e) { return null; }
  finally { M3.root.position.copy(keep.p); M3.root.scale.copy(keep.s); M3.turn.rotation.y = keep.y; r.setSize(1, 1, false); M3.box = null; }
}
