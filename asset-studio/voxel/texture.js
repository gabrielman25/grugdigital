// Studio stores color texels as sRGB bytes. Lighting, highlights and sky are
// view-dependent and deliberately excluded from a Part's intrinsic Color3.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function address(x, size, wrap) {
  if (wrap === 1000) return ((x % size) + size) % size; // RepeatWrapping
  if (wrap === 1002) {
    x = ((x % (2 * size)) + 2 * size) % (2 * size);
    return x < size ? x : 2 * size - 1 - x;
  }
  return clamp(x, 0, size - 1);
}
function read(tex, mat, u, v, out) {
  const { data, width: w, height: h } = tex;
  let x = u * w,
    y = v * h;
  if (mat.crop) {
    x = clamp(x, mat.crop[0] + 0.5, mat.crop[2] - 0.5) + mat.shift[0];
    y = clamp(y, mat.crop[1] + 0.5, mat.crop[3] - 0.5) + mat.shift[1];
  }
  if (mat.flip) y = h - y;
  const [wrapX, wrapY] = mat.wrap;
  if (!mat.smooth) {
    const at = (address(Math.floor(x), w, wrapX) + address(Math.floor(y), h, wrapY) * w) * 4;
    for (let i = 0; i < 4; i++) out[i] = data[at + i];
    return;
  }
  const ix = Math.floor(x - 0.5),
    iy = Math.floor(y - 0.5),
    fx = x - 0.5 - ix,
    fy = y - 0.5 - iy;
  const x0 = address(ix, w, wrapX) * 4,
    x1 = address(ix + 1, w, wrapX) * 4;
  const y0 = address(iy, h, wrapY) * 4 * w,
    y1 = address(iy + 1, h, wrapY) * 4 * w;
  for (let i = 0; i < 4; i++)
    out[i] =
      (1 - fy) * ((1 - fx) * data[y0 + x0 + i] + fx * data[y0 + x1 + i]) +
      fy * ((1 - fx) * data[y1 + x0 + i] + fx * data[y1 + x1 + i]);
}
function tint(byte, f, linear) {
  if (f === 1 || !linear) return clamp(Math.round(byte * f), 0, 255);
  const c = byte / 255,
    light = f * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return clamp(
    Math.round(255 * (light <= 0.0031308 ? 12.92 * light : 1.055 * light ** (1 / 2.4) - 0.055)),
    0,
    255
  );
}
export function sampler(mat, textures) {
  const tex = textures[mat.texture],
    a = new Float64Array(4),
    b = new Float64Array(4);
  a.fill(255);
  const [r, g, blue, opacity] = mat.tone;
  return (u, v) => {
    if (tex) {
      read(tex, mat, u + mat.from[0], v + mat.from[1], a);
      if (mat.face && mat.blend) {
        read(tex, mat, u + mat.to[0], v + mat.to[1], b);
        for (let i = 0; i < 3; i++) a[i] += (b[i] - a[i]) * mat.blend;
      }
    }
    let alpha = (mat.face || mat.film ? 255 : a[3]) * opacity;
    if (alpha <= 0 || alpha < mat.cut * 255) return 0;
    alpha = mat.solid ? 255 : clamp(Math.round(alpha), 0, 255);
    if (!alpha) return 0;
    return (
      alpha * 16777216 +
      tint(a[0], r, mat.linearTone) * 65536 +
      tint(a[1], g, mat.linearTone) * 256 +
      tint(a[2], blue, mat.linearTone)
    );
  };
}
