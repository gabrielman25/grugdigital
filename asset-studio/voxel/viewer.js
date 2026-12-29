// A second, demand-drawn WebGL2 canvas. The mounted renderer, its frame rate
// and the selected full-resolution geometry stay under Asset Studio's control.
const projection = `
uniform mat3 camera;
uniform vec2 offset, scale;
uniform float perspective;
vec4 project(vec3 p) {
  vec3 q=camera*p;
  float w=1.-q.z*perspective;
  return vec4((q.xy-offset*w)*scale,-q.z*.3,w);
}`;
const modelVertex = `
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
uniform vec3 center;
uniform float span;
out vec2 coord;
out vec3 N;
void main(){
  gl_Position=project((pos-center)/span);
  N=normal;
  coord=uv;
}`;
const modelFragment = `
uniform sampler2D atlas;
uniform vec4 tone,crop;
uniform vec2 fromUV,toUV,shift,lit;
uniform float blend,cut;
uniform vec3 sun;
uniform bool useAtlas,film,face,flipY,solid,linearTone,toon,outline,sharp;
in vec2 coord;
in vec3 N;
vec4 fetchUV(vec2 uv) {
  if(film){
    vec2 size=vec2(textureSize(atlas,0));
    uv=(clamp(uv*size,crop.xy+.5,crop.zw-.5)+shift)/size;
  }
  if(sharp){
    vec2 size=vec2(textureSize(atlas,0));
    vec2 p=uv*size, d=max(fwidth(p),vec2(.00001)), s=floor(p+.5);
    uv=(s+clamp((p-s)/d,-.5,.5))/size;
  }
  if(flipY) uv.y=1.-uv.y;
  return texture(atlas,uv);
}
void main(){
  vec4 c=useAtlas ? fetchUV(coord+fromUV) : vec4(1.);
  if(face) c=mix(c,fetchUV(coord+toUV),blend);
  if(face||film)c.a=1.;
  if(linearTone){
    vec3 lin=mix(pow((c.rgb+.055)/1.055,vec3(2.4)),c.rgb/12.92,lessThanEqual(c.rgb,vec3(.04045)))*tone.rgb;
    c.rgb=mix(1.055*pow(max(lin,vec3(0.)),vec3(1./2.4))-.055,lin*12.92,lessThanEqual(lin,vec3(.0031308)));
  }
  else c.rgb*=tone.rgb;
  c.a*=tone.a;
  if(c.a<cut || c.a<=0.) discard;
  float d=dot(normalize(N),sun);
  if(!film&&!outline&&!(toon&&!solid))c.rgb*=toon ? mix(vec3(.8,.765,.785),vec3(1.03,1.02,1.),smoothstep(-.35,.5,d)) : vec3(lit.x+lit.y*max(0.,d));
  color=vec4(c.rgb,solid?1.:c.a);
}`;
const blockVertex = `
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 base;
layout(location=3) in vec3 extent;
layout(location=4) in vec4 paint;
uniform vec3 gridOrigin;
uniform float cells;
out vec3 N,grid,local,box;
out vec4 rgba;
void main(){
  local=pos*extent;
  grid=base+local;
  gl_Position=project((grid-gridOrigin)/cells);
  box=extent;
  N=normal;
  rgba=paint;
}`;
const blockFragment = `
precision highp sampler3D;
uniform sampler3D occupancy;
uniform vec3 dims;
uniform bool seams,plaster;
in vec3 grid,local,box,N;
in vec4 rgba;
float occ(vec3 p){
  if(any(lessThan(p,vec3(0.)))||any(greaterThanEqual(p,dims)))return 0.;
  return texture(occupancy,p/dims).r;
}
void main(){
  vec3 n=abs(N),u=n.zxy,v=n.yzx,p=grid+N*.51;
  float ao=occ(p+u*.62)+occ(p-u*.62)+occ(p+v*.62)+occ(p-v*.62);
  float light=.72+.32*max(0.,dot(N,normalize(vec3(-.54,.86,.38))))+.055*N.y;
  light*=1.-min(.29,ao*.115);
  if(seams){
    vec3 dist=min(local,box-local)/max(vec3(.00001),fwidth(local))+n*100.;
    light*=mix(.55,1.,smoothstep(.1,1.2,min(dist.x,min(dist.y,dist.z))));
  }
  // Matte, lightly stippled finish only on opaque Roblox-mode blocks.
  // Keep the noise tied to the model and fade below its screen footprint.
  if(plaster && rgba.a>=.999){
    vec3 p3=fract(floor(grid*6.+N*.5)*vec3(.1031,.1030,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    float grain=fract((p3.x+p3.y)*p3.z)-.5;
    light=(light*.97+.025)*(1.+grain*.081*(1.-smoothstep(.08,.26,length(fwidth(grid)))));
  }
  color=vec4(rgba.rgb*light,rgba.a);
}`;
const planeVertex = `
uniform float bottom;
out vec2 axis;
void main(){
  axis=vec2(gl_VertexID==1?5.:-2.,gl_VertexID==2?5.:-2.);
  gl_Position=project(vec3(axis.x,bottom,axis.y));
}`;
const planeFragment = `
uniform sampler2D shadow;
uniform float spacing, gridStrength;
uniform vec3 shadowMap,feet;
uniform vec3 ink;
in vec2 axis;
void main(){
  vec2 a=axis/spacing, dx=max(fwidth(a),vec2(.0001));
  vec2 d=abs(fract(a+.5)-.5)/dx;
  float line=(1.-smoothstep(.1,.95,min(d.x,d.y)))*(1.-smoothstep(.2,.7,max(dx.x,dx.y)));
  float shade=texture(shadow,(axis-shadowMap.xy)*shadowMap.z/1.4+.5).r;
  if(feet.z>0.) shade=max(shade,1.-smoothstep(.25,1.,length((axis-feet.xy)*feet.z*vec2(.76,1.4))));
  color=vec4(ink,(.11*gridStrength*line+.24*shade)*(1.-smoothstep(.54,1.7,length(axis))));
}`;

function program(gl, vs, fs) {
  const id = gl.createProgram(),
    preamble = '#version 300 es\nprecision highp float;\n';
  function shader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, preamble + src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(id, s);
    gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER, projection + vs);
  shader(gl.FRAGMENT_SHADER, 'out vec4 color;\n' + fs);
  gl.linkProgram(id);
  if (!gl.getProgramParameter(id, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(id));
  const loc = {};
  for (let i = 0; i < gl.getProgramParameter(id, gl.ACTIVE_UNIFORMS); i++) {
    const n = gl.getActiveUniform(id, i).name;
    loc[n] = gl.getUniformLocation(id, n);
  }
  return { id, loc };
}

function cube() {
  const vertices = [];
  for (let a = 0; a < 3; a++)
    for (const sign of [-1, 1]) {
      for (const k of sign > 0 ? [0, 1, 3, 0, 3, 2] : [0, 3, 1, 0, 2, 3]) {
        const p = [0, 0, 0],
          n = [0, 0, 0];
        p[a] = sign > 0 ? 1 : 0;
        n[a] = sign;
        p[(a + 1) % 3] = k & 1;
        p[(a + 2) % 3] = k >> 1;
        vertices.push(...p, ...n);
      }
    }
  return new Float32Array(vertices);
}

// Soft contact under the actual footprint, shared by both views.
function footprint(result) {
  const n = 128,
    data = new Uint8Array(n * n),
    temp = new Uint8Array(n * n);
  if (!result) return data;
  const { parts, styles, resolution, dims } = result,
    factor = n / (1.4 * resolution);
  for (let i = 0; i < parts.length; i += 7) {
    const x = (parts[i] - dims[0] / 2) * factor + n / 2,
      z = (parts[i + 2] - dims[2] / 2) * factor + n / 2;
    const value = styles[parts[i + 6]].alpha * Math.exp((-parts[i + 1] * 6) / resolution);
    for (let y = Math.floor(z); y < z + parts[i + 5] * factor; y++)
      for (let a = Math.floor(x); a < x + parts[i + 3] * factor; a++) {
        const j = a + n * y;
        data[j] = Math.max(data[j], value);
      }
  }
  for (let pass = 0; pass < 3; pass++)
    for (const stride of [1, n]) {
      const src = stride === 1 ? data : temp,
        dst = stride === 1 ? temp : data;
      for (let y = 4; y < n - 4; y++)
        for (let x = 4; x < n - 4; x++) {
          const i = x + n * y;
          let sum = 0;
          for (let d = -4; d <= 4; d++) sum += src[i + d * stride];
          dst[i] = Math.round(sum / 9);
        }
    }
  return data;
}

const rad = Math.PI / 180;
const wrap = (gl, x) => (x === 1000 ? gl.REPEAT : x === 1002 ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Catalog cards reuse one detached renderer. Every item has its own live
// orbit control. Neither path needs a second copy of the original mesh.
export function blockViewer(canvas, onError, thumbnail = false) {
  return viewer(
    canvas,
    {
      min: [-0.5, -0.5, -0.5],
      max: [0.5, 0.5, 0.5],
      span: 1,
      az: -32,
      el: 20,
      parts: [],
      blocksOnly: true,
      thumbnail,
    },
    onError
  );
}

// Both subjects share one orthographic camera, floor and studs-to-pixels
// conversion. Only the prop uses the adjustable world scale. The source
// bounds, voxel buffers, camera for the single view and export stay separate.
export function referenceFrame(result, unit, rig) {
  const [width, height, depth] = result.bounds.span.map((n) => n * unit);
  const gap = Math.max(0.55, width * 0.055);
  const span = Math.max(width + gap + rig.width, height, rig.height, depth, rig.depth);
  const floor = -Math.max(height, rig.height) / 2;
  const propX = -(rig.width + gap) / 2, rigX = (width + gap) / 2;
  const points = [];
  function box(x, w, h, d) {
    for (let bits = 0; bits < 8; ++bits)
      points.push(
        (x + (bits & 1 ? w : -w) / 2) / span,
        (floor + (bits & 2 ? h : 0)) / span,
        (bits & 4 ? d : -d) / (2 * span)
      );
  }
  box(propX, width, height, depth);
  box(rigX, rig.width, rig.height, rig.depth);
  const origin = result.bounds.pivot.map((v, i) => v - [propX, floor, 0][i] / unit);
  return {
    span, points, origin, floor: floor / span, cells: span / unit, center: [-rigX, -floor, 0],
    shadow: [(result.dims[0] / 2 - origin[0]) * unit / span,
      (result.dims[2] / 2 - origin[2]) * unit / span, span / (result.resolution * unit)],
    feet: [rigX / span, 0, span],
  };
}

export function viewer(canvas, source, onError) {
  const gl = canvas.getContext('webgl2', {
    antialias: true,
    alpha: true,
    premultipliedAlpha: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw Error('Enable WebGL 2 to use the 3D preview.');
  // Orthographic cards can be displayed at a common pixels-per-meter scale.
  // The interactive item and Standard comparison keep their original camera.
  let perspective = source.thumbnail ? 0 : 0.26;
  let reference, rigObjects, originalCamera, pair, referenceSpace;
  let pixelsPerMeter = 0;
  let disposed = false,
    frame = 0,
    mode = 'parts',
    seams = false,
    result = null,
    studs = 12;
  const model = program(gl, modelVertex, modelFragment),
    block = program(gl, blockVertex, blockFragment);
  const plane = program(gl, planeVertex, planeFragment);
  const center = source.min.map((n, i) => (n + source.max[i]) / 2);
  const span = source.span;
  const bind = (target, data) => {
      const b = gl.createBuffer();
      gl.bindBuffer(target, b);
      gl.bufferData(target, data, gl.STATIC_DRAW);
      return b;
    };
  function attribute(i, size, stride = 0, offset = 0, instanced = false) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, gl.FLOAT, false, stride, offset);
    if (instanced) gl.vertexAttribDivisor(i, 1);
  }
  function texture(target, linear, repeat = [1001, 1001]) {
    const t = gl.createTexture();
    gl.bindTexture(target, t);
    gl.texParameteri(target, gl.TEXTURE_WRAP_S, wrap(gl, repeat[0]));
    gl.texParameteri(target, gl.TEXTURE_WRAP_T, wrap(gl, repeat[1]));
    if (target === gl.TEXTURE_3D) gl.texParameteri(target, gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE);
    gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, linear ? gl.LINEAR : gl.NEAREST);
    gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, linear ? gl.LINEAR : gl.NEAREST);
    return t;
  }
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  function upload(source) {
    const objects = [], maps = new Map();
    for (const part of source.parts) {
      const vao = gl.createVertexArray(),
        mat = source.materials[part.material];
      gl.bindVertexArray(vao);
      bind(gl.ARRAY_BUFFER, part.pos);
      attribute(0, 3);
      bind(gl.ARRAY_BUFFER, part.nrm);
      attribute(1, 3);
      bind(gl.ARRAY_BUFFER, part.uv);
      attribute(2, 2);
      bind(gl.ELEMENT_ARRAY_BUFFER, part.idx);
      const key = mat.texture + ':' + (mat.smooth || mat.sharp) + ':' + mat.wrap;
      if (!maps.has(key)) {
        const tex = texture(gl.TEXTURE_2D, mat.smooth || mat.sharp, mat.wrap);
        const img = source.textures[mat.texture] || {
          width: 1,
          height: 1,
          data: Uint8Array.of(255, 255, 255, 255),
        };
        if (img.data) gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          img.width,
          img.height,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          img.data
        );
        else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        maps.set(key, tex);
      }
      objects.push({ vao, mat, tex: maps.get(key), count: part.idx.length });
    }
    objects.sort((a, b) => Number(b.mat.solid) - Number(a.mat.solid));
    return objects;
  }
  const objects = upload(source);
  // One optional Studio scenery upload per open item, outside the voxel
  // buffers and fit calculations. Losing the item context releases it.
  let ground, groundObjects;
  function setGround(scene) {
    if (disposed || !source.blocksOnly || source.thumbnail || scene===ground) return;
    if (scene) groundObjects ??= upload(scene);
    ground = scene || null;
    request();
  }
  const shadow = texture(gl.TEXTURE_2D, true);
  function updateFootprint() {
    gl.bindTexture(gl.TEXTURE_2D, shadow);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 128, 128, 0, gl.RED, gl.UNSIGNED_BYTE, footprint(result));
  }
  updateFootprint();
  const occupancy = texture(gl.TEXTURE_3D, true),
    boxes = gl.createVertexArray();
  gl.bindVertexArray(boxes);
  bind(gl.ARRAY_BUFFER, cube());
  attribute(0, 3, 24);
  attribute(1, 3, 24, 12);
  const instances = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, instances);
  attribute(2, 3, 40, 0, true);
  attribute(3, 3, 40, 12, true);
  attribute(4, 4, 40, 24, true);
  gl.bindVertexArray(null);
  let opaque = 0,
    translucent = [],
    painted = null;
  function setResult(next, orientation) {
    if (orientation && source.blocksOnly) {
      source.az = orientation.az ?? -32;
      source.el = orientation.el ?? 20;
      reset();
    }
    if (fixed && (result?.resolution !== next?.resolution ||
        result?.bounds.span.some((n,i) => n !== next?.bounds.span[i]) ||
        result?.bounds.min.some((n,i) => n !== next?.bounds.min[i]))) fitted = null;
    result = next;
    if (!result) {
      request();
      return;
    }
    const { parts, partCount, dims, styles, grid } = result,
      [w, h, d] = dims;
    if (source.blocksOnly) {
      points.length = 0;
      // Fit the real occupied cuboids. The camera uses their extremal corners.
      const step = 7 * Math.max(1, Math.ceil(partCount / 6000));
      for (let i = 0; i < parts.length; i += step) {
        for (let mask = 0; mask < 8; mask++) {
          for (let j = 0; j < 3; j++) {
            const corner = parts[i + j] + ((mask >> j) & 1) * parts[i + j + 3];
            points.push((corner - dims[j] * 0.5) / result.resolution);
          }
        }
      }
    }
    // The optional occlusion texture never controls geometry. On a small
    // GPU or a huge sparse grid, keep every Part and skip only local AO.
    const shade = result.resolution <= gl.getParameter(gl.MAX_3D_TEXTURE_SIZE)
      && w * h * d <= 8 * 1024 * 1024;
    const volume = new Uint8Array(shade ? w * h * d : 1);
    painted = new Float32Array(partCount * 10);
    opaque = 0;
    translucent = [];
    for (let i = 0; i < parts.length; i += 7) {
      const style = styles[parts[i + 6]],
        a = style.alpha;
      if (a === 255) put(i, opaque++);
      else translucent.push(i);
    }
    if (shade)
      for (let i = 0; i < grid.length; ++i)
        if (grid[i]) volume[result.indices ? result.indices[i] : i] = styles[grid[i]].alpha;
    gl.bindBuffer(gl.ARRAY_BUFFER, instances);
    gl.bufferData(gl.ARRAY_BUFFER, painted, gl.DYNAMIC_DRAW);
    gl.bindTexture(gl.TEXTURE_3D, occupancy);
    gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, shade ? w : 1, shade ? h : 1, shade ? d : 1, 0, gl.RED, gl.UNSIGNED_BYTE, volume);
    updateFootprint();
    request();
  }
  function put(i, j) {
    const { parts, styles } = result;
    const { rgb, alpha } = styles[parts[i + 6]],
      k = j * 10;
    for (let c = 0; c < 6; c++) painted[k + c] = parts[i + c];
    painted[k + 6] = (rgb >> 16) / 255;
    painted[k + 7] = ((rgb >> 8) & 255) / 255;
    painted[k + 8] = (rgb & 255) / 255;
    painted[k + 9] = alpha / 255;
  }
  function drawModel(objects, center, span) {
    const u = model.loc;
    gl.uniform3fv(u.center, center);
    gl.uniform1f(u.span, span);
    gl.uniform1i(u.toon, !!source.toon);
    for (const { mat: m, tex, vao, count } of objects) {
      gl.bindVertexArray(vao);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(u.useAtlas, m.texture >= 0);
      gl.uniform4fv(u.tone, m.tone);
      gl.uniform1f(u.cut, m.cut);
      gl.uniform1f(u.blend, m.blend);
      gl.uniform2fv(u.fromUV, m.from);
      gl.uniform2fv(u.toUV, m.to);
      gl.uniform4fv(u.crop, m.crop || [0, 0, 1, 1]);
      gl.uniform2fv(u.shift, m.shift);
      gl.uniform3fv(u.sun, m.sun);
      gl.uniform2fv(u.lit, m.light);
      gl.uniform1i(u.flipY, m.flip);
      gl.uniform1i(u.linearTone, m.linearTone);
      gl.uniform1i(u.film, m.film);
      gl.uniform1i(u.face, m.face);
      gl.uniform1i(u.solid, m.solid);
      gl.uniform1i(u.outline, m.outline);
      gl.uniform1i(u.sharp, m.sharp);
      if (m.side === 2) gl.disable(gl.CULL_FACE);
      else {
        gl.enable(gl.CULL_FACE);
        gl.cullFace(m.side === 1 ? gl.FRONT : gl.BACK);
      }
      gl.depthMask(m.solid);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
    }
    gl.depthMask(true);
  }
  function drawBlocks(eye) {
    const { dims, parts, resolution } = result;
    gl.bindVertexArray(boxes);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.bindTexture(gl.TEXTURE_3D, occupancy);
    gl.uniform3fv(block.loc.dims, dims);
    gl.uniform3fv(block.loc.gridOrigin, pair ? pair.origin : dims.map((n) => n / 2));
    gl.uniform1f(block.loc.cells, pair ? pair.cells : resolution);
    gl.uniform1i(block.loc.seams, seams);
    gl.uniform1i(block.loc.plaster, !!source.blocksOnly && result.density != null);
    if (translucent.length) {
      const depth = (i) =>
        eye[0] * (parts[i] + parts[i + 3] / 2) +
        eye[1] * (parts[i + 1] + parts[i + 4] / 2) +
        eye[2] * (parts[i + 2] + parts[i + 5] / 2);
      translucent.sort((a, b) => depth(a) - depth(b));
      translucent.forEach((i, j) => put(i, j + opaque));
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      gl.bufferSubData(gl.ARRAY_BUFFER, opaque * 40, painted.subarray(opaque * 10));
    }
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, opaque + translucent.length);
  }

  // Fit a Roblox item once, from its home angle. The orbit moves the camera
  // around one fixed origin, including when the reference is visible.
  const fixed = source.blocksOnly && !source.thumbnail;
  let yaw, pitch, zoom, fitted;
  function reset() {
    yaw = reference ? 0 : source.az;
    pitch = reference ? 6 : clamp(source.el, -55, 62);
    zoom = 1;
    fitted = null;
    request();
  }
  function request() {
    if (!frame && !disposed && !source.thumbnail) frame = requestAnimationFrame(draw);
  }
  // Project the original mesh's actual footprint, not the corners of a cube.
  // Both panes use one camera and one common fit, including on orbit and zoom.
  const points = [];
  for (const p of source.parts) {
    const stride = Math.max(1, Math.floor(p.pos.length / 12000));
    for (let i = 0; i < p.pos.length; i += stride * 3)
      points.push(
        (p.pos[i] - center[0]) / span,
        (p.pos[i + 1] - center[1]) / span,
        (p.pos[i + 2] - center[2]) / span
      );
  }
  function draw() {
    frame = 0;
    if (disposed || (!source.thumbnail && (!canvas.clientWidth || !canvas.clientHeight))) return;
    const ratio = Math.min(
      devicePixelRatio || 1,
      2,
      2048 / Math.max(canvas.clientWidth, canvas.clientHeight)
    );
    const width = source.thumbnail ? canvas.width : Math.round(canvas.clientWidth * ratio),
      height = source.thumbnail ? canvas.height : Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const split = mode === 'compare' && result,
      w = split ? Math.floor(width / 2) : width;
    const aspect = w / height;
    const sa = Math.sin(yaw * rad),
      ca = Math.cos(yaw * rad),
      se = Math.sin(pitch * rad),
      ce = Math.cos(pitch * rad);
    const cam = [ca, -sa * se, sa * ce, 0, ce, se, -sa, -ca * se, ca * ce],
      eye = [cam[2], cam[5], cam[8]];
    if (!fixed || !fitted || fitted.w !== w || fitted.height !== height) {
      pair = reference && result ? referenceFrame(result, studs / result.resolution, reference) : null;
      const corners = pair ? pair.points : points;
      const az = fixed ? (pair ? 0 : source.az) : yaw,
        el = fixed ? (pair ? 6 : clamp(source.el, -55, 62)) : pitch;
      const xs = Math.sin(az * rad), xc = Math.cos(az * rad),
        ys = Math.sin(el * rad), yc = Math.cos(el * rad);
      let left = Infinity, right = -Infinity, top = -Infinity, bottom = Infinity;
      for (let i = 0; i < corners.length; i += 3) {
        const a = corners[i], b = corners[i + 1], c = corners[i + 2];
        const depth = 1 - (xs * yc * a + ys * b + xc * yc * c) * perspective;
        const x = (xc * a - xs * c) / depth,
          y = (-xs * ys * a + yc * b - xc * ys * c) / depth;
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.max(top, y);
        bottom = Math.min(bottom, y);
      }
      const [above, below] = pair && referenceSpace ? referenceSpace() : [0, 0];
      const fitHeight = pair ? 1.9 * (1 - above - below) : 1.62;
      const width = fixed ? 2 * Math.max(-left, right) : right - left,
        extent = fixed ? 2 * Math.max(-bottom, top) : top - bottom;
      fitted = {
        w, height, x: fixed ? 0 : (left + right) / 2, y: fixed ? 0 : (top + bottom) / 2,
        inset: above - below,
        scale: Math.min(fitHeight / Math.max(0.05, extent), (1.72 * aspect) / Math.max(0.05, width)),
      };
    }
    const factor = zoom * fitted.scale;
    if (source.thumbnail && result)
      pixelsPerMeter = (factor * height) / (2 * result.resolution * result.pitch);
    function use(p) {
      gl.useProgram(p.id);
      gl.uniformMatrix3fv(p.loc.camera, false, cam);
      gl.uniform1f(p.loc.perspective, perspective);
      gl.uniform2f(p.loc.scale, factor / aspect, factor);
      gl.uniform2f(p.loc.offset, fitted.x, fitted.y + fitted.inset / factor);
    }
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (let i = 0; i < (split ? 2 : 1); i++) {
      gl.viewport(i * (width - w), 0, w, height);
      const terrain = ground && result && !pair && pitch > 0 && !source.thumbnail;
      if (terrain) {
        // The same camera orbits the procedural plateau. Draw it behind the
        // selected geometry and clear its depth so no tool detail is hidden.
        const {min,max}=ground;
        const level=(result.bounds.min[1]-result.dims[1]/2)/result.resolution;
        const extent=Math.max(max[0]-min[0],max[2]-min[2]) / 3.45;
        const midpoint=[(min[0]+max[0])/2,max[1]-level*extent,(min[2]+max[2])/2];
        gl.enable(gl.DEPTH_TEST);
        use(model);
        drawModel(groundObjects,midpoint,extent);
        gl.clear(gl.DEPTH_BUFFER_BIT);
      }
      if (pitch > 0 && !source.thumbnail) {
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.bindVertexArray(null);
        use(plane);
        const y = pair ? pair.floor : result
          ? (result.bounds.min[1] - result.dims[1] / 2) / result.resolution
          : (source.min[1] - center[1]) / span;
        const size = pair ? pair.span : studs;
        const tick = 10 ** Math.floor(Math.log10(size / 6));
        const spacing = (([1, 2, 5, 10].find((t) => t * tick >= size / 8) || 10) * tick) / size;
        gl.uniform3fv(plane.loc.shadowMap, pair ? pair.shadow : [0, 0, 1]);
        gl.uniform3fv(plane.loc.feet, pair ? pair.feet : [0, 0, 0]);
        gl.uniform1f(plane.loc.spacing, spacing);
        gl.uniform1f(plane.loc.gridStrength,terrain ? 0 : 1);
        gl.uniform1f(plane.loc.bottom, y - 0.001);
        gl.uniform3fv(plane.loc.ink, [0.12, 0.1, 0.09]);
        gl.bindTexture(gl.TEXTURE_2D, shadow);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      gl.enable(gl.DEPTH_TEST);
      if (!result || mode === 'original' || (split && i === 0)) {
        use(model);
        drawModel(objects, center, span);
      } else {
        if (pair) {
          use(model);
          drawModel(rigObjects, pair.center, pair.span);
        }
        use(block);
        drawBlocks(eye);
      }
    }
  }

  const fingers = new Map();
  let pinch = 0;
  const dist = () => {
    const [a, b] = fingers.values();
    return Math.hypot(a.x - b.x, a.y - b.y);
  };
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, e);
    if (fingers.size === 2) pinch = dist();
  };
  canvas.onpointermove = (e) => {
    const last = fingers.get(e.pointerId);
    if (!last) return;
    fingers.set(e.pointerId, e);
    if (fingers.size === 2) {
      const d = dist();
      if (pinch > 1) zoom = clamp((zoom * d) / pinch, 0.4, 4);
      pinch = d;
    } else {
      yaw -= (e.x - last.x) * 0.48;
      pitch = clamp(pitch + (e.y - last.y) * 0.36, -85, 85);
    }
    request();
  };
  canvas.onpointerup =
    canvas.onpointercancel =
    canvas.onlostpointercapture =
      (e) => fingers.delete(e.pointerId);
  canvas.onwheel = (e) => {
    e.preventDefault();
    zoom = clamp(zoom * Math.exp(-e.deltaY * 0.0014), 0.4, 4);
    request();
  };
  canvas.onkeydown = (e) => {
    switch (e.key) {
      case 'ArrowLeft':
        yaw -= 10;
        break;
      case 'ArrowRight':
        yaw += 10;
        break;
      case 'ArrowUp':
        pitch = clamp(pitch + 10, -85, 85);
        break;
      case 'ArrowDown':
        pitch = clamp(pitch - 10, -85, 85);
        break;
      case '+':
      case '=':
        zoom = clamp(zoom * 1.12, 0.4, 4);
        break;
      case '-':
        zoom = clamp(zoom / 1.12, 0.4, 4);
        break;
      case 'Home':
        reset();
        break;
      default:
        return;
    }
    e.preventDefault();
    request();
  };
  canvas.addEventListener('webglcontextlost', () => {
    if (!disposed) onError('3D preview interrupted. Close and reopen Voxelize.');
  });
  const observer = new ResizeObserver(request);
  if (!source.thumbnail) observer.observe(canvas);
  reset();
  return {
    setResult,
    setGround,
    // Palette edits keep the existing instance positions and occupancy texture.
    repaint(styles) {
      if (!result || disposed || !fixed) return;
      result.styles = styles;
      let j = 0;
      for (let i = 0; i < result.parts.length; i += 7)
        if (styles[result.parts[i + 6]].alpha === 255) put(i, j++);
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, painted.subarray(0, opaque * 10));
      request();
    },
    setReference(rig, insets) {
      if (disposed || !source.blocksOnly || source.thumbnail || rig === reference) return;
      referenceSpace = insets;
      fitted = null;
      if (rig) {
        rigObjects ??= upload(rig);
        originalCamera = { yaw, pitch, zoom };
        reference = rig;
        perspective = 0;
        reset();
      } else if (reference) {
        reference = null;
        perspective = 0.26;
        ({ yaw, pitch, zoom } = originalCamera);
        request();
      }
    },
    // The card queue copies this frame to an ordinary, bounded 2D bitmap.
    thumbnail(next, orientation) {
      if (!source.thumbnail) throw Error('Only the shared catalog renderer can draw cards.');
      setResult(next, orientation);
      draw();
      return { canvas, pixelsPerMeter };
    },
    reset,
    update(view, edges, size) {
      mode = view;
      seams = edges;
      if (reference && size && studs !== size) fitted = null;
      studs = size || studs;
      request();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
