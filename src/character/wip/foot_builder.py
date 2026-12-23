"""Build an extruded foot from the user's drawing and stitch it onto each ankle.

Called from cheep_build.py while the body is a bmesh. The drawing has the top view on the right
and the sole on the left; both silhouettes are identical, offset by SOLE_DX pixels.

Top face  = the drawing's outline exactly (UVs 1:1 with the image).
Sole face = the same outline, mapped to the sole drawing.
Rounding  = extra rings pushed OUTWARD from that outline (adds mass, never trims the drawing).
Top mesh  = constrained Delaunay with interior points, heights from a smooth field that rises
            into the ankle (instep / Achilles) so the leg joins without ledges.
"""
import numpy as np, cv2, math, triangle
from mathutils import Vector
from PIL import Image

IMG = '/home/claude/foot/FootTopBottom.png'
W_IMG, H_IMG = 678, 503
SOLE_DX = -323            # sole drawing = top drawing shifted left by 323 px
LENGTH = 0.24             # heel to toe tip (m)
Y_HEEL = 0.065            # back of the heel (character faces -y)
HEEL_BACK_TO_ANKLE = 0.058   # leaves a rounded heel bulge behind the ankle
R_ANKLE = 0.036           # ankle radius after slimming
H_TOE, H_HEEL = 0.045, 0.078       # centre-line thickness toe tip -> heel
D_EDGE = 0.032                     # dome: how far in from the edge it reaches full height (m)
ANK_RISE, ANK_FALL = 0.024, 0.050  # instep: extra height at the ankle and how far it spreads
ROUND_OUT = 0.007         # how far the rounded edge bulges outside the drawing (m)
GRID_PX = 18              # interior point spacing on the top face (px)
INFO = {}
ALT = {}          # rim vert -> (sharp position, round position) for the edge-roundness keys
ROOM_BIG = []     # how far the 'round' edge may bulge out at each outline point


def to_px(x, y):
    """Blender (x, y) on either foot -> pixel in the top drawing."""
    sgn = 1 if x > 0 else -1
    return INFO['heel_cx'] - (sgn * x - 0.148) / INFO['scale'], INFO['py_max'] + (y - Y_HEEL) / INFO['scale']


def _smooth(t):
    t = min(1, max(0, t)); return t * t * (3 - 2 * t)


# edge height as a fraction of centre height: nearly flat on the toes (nails stay true), strong at the heel
def e_min(t): return 0.85 + (0.50 - 0.85) * _smooth((t - 0.30) / 0.25) + (0.28 - 0.50) * _smooth((t - 0.58) / 0.30)


def _contour(mask, eps=1.4):
    m = mask.astype(np.uint8) * 255
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cs, key=cv2.contourArea)
    return cv2.approxPolyDP(c, eps, True)[:, 0, :].astype(float)


def _outward(poly, mask, max_px):
    """Per-vertex outward unit normal, and how far we may push out before meeting another toe."""
    n = len(poly); H, W = mask.shape; nrm = []; room = []
    for i in range(n):
        p0, p1, p2 = poly[i - 1], poly[i], poly[(i + 1) % n]
        e1 = p1 - p0; e1 /= (np.linalg.norm(e1) + 1e-9)
        e2 = p2 - p1; e2 /= (np.linalg.norm(e2) + 1e-9)
        t = e1 + e2; t /= (np.linalg.norm(t) + 1e-9)
        nv = np.array([t[1], -t[0]])
        q = p1 + nv * 3
        xi, yi = int(round(q[0])), int(round(q[1]))
        if 0 <= xi < W and 0 <= yi < H and mask[yi, xi]: nv = -nv
        free, big = max_px, max_px * 2.2   # march outward; in toe gaps stop well before the next toe
        for d in np.arange(2, max_px * 5, 1.0):
            q = p1 + nv * d; xi, yi = int(round(q[0])), int(round(q[1]))
            if not (0 <= xi < W and 0 <= yi < H): break
            if mask[yi, xi]: free = min(max_px, d * 0.42); big = min(max_px * 2.2, d * 0.45); break
        nrm.append(nv); room.append(free); ROOM_BIG.append(big)
    return np.array(nrm), np.array(room)


def build_feet(bm, dl, shp, uvl, gname_to_index, foot_mat_index):
    mask = np.load('/home/claude/foot/mask_top.npy')
    rgba = np.array(Image.open(IMG).convert('RGBA')).astype(int)
    ys, xs = np.nonzero(mask)
    py_min, py_max = ys.min(), ys.max()
    scale = LENGTH / (py_max - py_min)                       # metres per pixel
    heel_rows = mask[int(py_max - 0.12 * (py_max - py_min)):py_max + 1]
    _, hx = np.nonzero(heel_rows); heel_cx = hx.mean()
    outline = _contour(mask)
    nout, room = _outward(outline, mask, ROUND_OUT / scale)
    n = len(outline)
    tpar = lambda py: (py - py_min) / (py_max - py_min)      # 0 = toe tip, 1 = heel
    base_h = lambda py: H_TOE + (H_HEEL - H_TOE) * _smooth((tpar(py) - 0.25) / 0.5)
    uv_top = lambda px, py: (px / W_IMG, 1 - py / H_IMG)
    uv_sole = lambda px, py: ((px + SOLE_DX) / W_IMG, 1 - py / H_IMG)
    skin = mask & (np.abs(rgba[..., 0] - 255) < 6) & (np.abs(rgba[..., 1] - 170) < 6) & (np.abs(rgba[..., 2] - 96) < 6)
    dist = cv2.distanceTransform(skin.astype(np.uint8), cv2.DIST_L2, 5)
    sy_, sx_ = np.unravel_index(dist.argmax(), dist.shape)
    SKIN_UV = ((sx_ + 0.5) / W_IMG, 1 - (sy_ + 0.5) / H_IMG)   # plain skin for the rounded rim
    edge_d = cv2.distanceTransform(mask.astype(np.uint8), cv2.DIST_L2, 5)
    interior = []
    for r, y in enumerate(np.arange(py_min, py_max, GRID_PX)):
        for x in np.arange(xs.min(), xs.max(), GRID_PX):
            x2 = x + (GRID_PX / 2 if r % 2 else 0)
            if 0 <= int(x2) < mask.shape[1] and edge_d[int(y), int(x2)] > GRID_PX * 0.6: interior.append((x2, y))

    global INFO
    INFO = dict(heel_cx=heel_cx, scale=scale, py_min=py_min, py_max=py_max)   # for shape keys built later
    made = []
    for side, s in (('L', 1), ('R', -1)):
        ax = s * 0.148
        to_xy = lambda px, py, s=s: (s * (0.148 - (px - heel_cx) * scale), Y_HEEL + (py - py_max) * scale)
        to_px = lambda x, y, s=s: (heel_cx - (s * x - 0.148) / scale, py_max + (y - Y_HEEL) / scale)
        hole_cy = Y_HEEL - HEEL_BACK_TO_ANKLE
        INFO['hole_cy'] = hole_cy
        def height(px, py):
            x, y = to_xy(px, py)
            d = max(0.0, math.hypot(x - ax, y - hole_cy) - R_ANKLE)
            xi, yi = int(round(px)), int(round(py))
            de = edge_d[yi, xi] * scale if (0 <= yi < edge_d.shape[0] and 0 <= xi < edge_d.shape[1]) else 0.0
            t = tpar(py); wh = _smooth((t - 0.62) / 0.30)            # 0 toward the toes .. 1 at the heel
            em = e_min(t) * (1 - wh) + 0.10 * wh
            u = de / (D_EDGE * (1 - wh) + 0.055 * wh)
            circ = math.sqrt(max(0.0, 1 - (1 - min(1.0, u)) ** 2))     # quarter-circle: a ball-like heel
            prof = _smooth(u) * (1 - wh) + circ * wh
            dome = em + (1 - em) * prof
            rise = ANK_RISE * math.exp(-(d / ANK_FALL) ** 2) * (1 - wh * (1 - prof))
            return base_h(py) * dome + rise
        INFO['height_' + side] = height; INFO['to_xy_' + side] = to_xy
        def mkvert(x, y, z, py):
            co = Vector((x, y, z)); v = bm.verts.new(co)
            for nm, L in shp: v[L] = co.copy()
            t = tpar(py); wt = min(1, max(0, (0.40 - t) / 0.12)); w = v[dl]
            if wt > 0: w[gname_to_index['toes.' + side]] = wt
            if wt < 1: w[gname_to_index['foot.' + side]] = 1 - wt
            return v

        # --- ankle ring: boundary verts left after deleting the old foot, slimmed and set into the instep ---
        ring = [v for v in bm.verts if v.is_boundary and 0.03 < v.co.z < 0.1 and abs(v.co.x - ax) < 0.09]
        cx = sum(v.co.x for v in ring) / len(ring); cy = sum(v.co.y for v in ring) / len(ring)
        ring.sort(key=lambda v: math.atan2(v.co.y - cy, v.co.x - cx))
        rmax = max(math.hypot(v.co.x - cx, v.co.y - cy) for v in ring)
        ring_px = []
        for v in ring:
            k = R_ANKLE / rmax
            nx, ny = ax + (v.co.x - cx) * k, hole_cy + (v.co.y - cy) * k
            px, py = to_px(nx, ny); ring_px.append((px, py))
            new = Vector((nx, ny, height(px, py)))
            d = new - v.co; v.co = new
            for nm, L in shp: v[L] = v[L] + d
            w = v[dl]; w.clear()
            w[gname_to_index['lower_leg.' + side]] = 0.5; w[gname_to_index['foot.' + side]] = 0.5

        faces = []
        def face(vs, uvs):
            f = bm.faces.new(vs); f.material_index = foot_mat_index; f.smooth = True
            for l, uv in zip(f.loops, uvs): l[uvl].uv = uv
            faces.append(f); return f

        # --- top face: constrained Delaunay over the exact outline + ankle hole + interior points ---
        hc = np.mean(ring_px, axis=0)
        inner = [(x, y) for x, y in interior if math.hypot(x - hc[0], y - hc[1]) > R_ANKLE / scale + GRID_PX * 0.6]
        nr = len(ring_px)
        V = np.vstack([outline, np.array(ring_px), np.array(inner)])
        seg = [[i, (i + 1) % n] for i in range(n)] + [[n + i, n + (i + 1) % nr] for i in range(nr)]
        T = triangle.triangulate({'vertices': V, 'segments': np.array(seg), 'holes': np.array([hc])}, 'pY')
        TV, TT = T['vertices'], T['triangles']
        assert len(TV) == len(V), "triangle added boundary points"
        topv = []
        for i, (px, py) in enumerate(TV):
            if n <= i < n + nr: topv.append(ring[i - n]); continue
            x, y = to_xy(px, py); topv.append(mkvert(x, y, height(px, py), py))
        for a, b, c in TT:
            face([topv[a], topv[b], topv[c]], [uv_top(*TV[k]) for k in (a, b, c)])

        # --- rounded rim pushed outward from the outline: top edge -> bulge -> sole edge ---
        top_edge = topv[:n]
        rings = [top_edge]
        def ring_at(fo, zf, zsharp, zround):
            rr = []
            for i, (px, py) in enumerate(outline):
                o = room[i] * fo; h = height(px, py)
                qx, qy = px + nout[i][0] * o, py + nout[i][1] * o
                x, y = to_xy(qx, qy); v = mkvert(x, y, zf(h), py); rr.append(v)
                sx, sy = to_xy(px + nout[i][0] * room[i], py + nout[i][1] * room[i])
                ob = ROOM_BIG[i] * fo
                rx, ry = to_xy(px + nout[i][0] * ob, py + nout[i][1] * ob)
                ALT[v] = (Vector((sx, sy, zsharp(h))), Vector((rx, ry, zround(h))))
            return rr
        rt = lambda h: min(0.010, h * 0.30)
        rt_round = lambda h: h * 0.62
        for fo, fd in [(0.50, 0.13), (0.87, 0.50), (1.00, 1.00)]:
            rings.append(ring_at(fo, lambda h, fd=fd: h - rt(h) * fd, lambda h: h, lambda h, fd=fd: h - rt_round(h) * fd))
        for fo, fz in [(1.00, 1.00), (0.87, 0.50), (0.50, 0.13)]:
            rings.append(ring_at(fo, lambda h, fz=fz: rt(h) * fz, lambda h: 0.0, lambda h, fz=fz: h * 0.38 * fz))
        sole_edge = [mkvert(*to_xy(px, py), 0.0, py) for px, py in outline]
        rings.append(sole_edge)
        for r0, r1 in zip(rings[:-1], rings[1:]):
            for i in range(n):
                j = (i + 1) % n
                face([r0[i], r0[j], r1[j], r1[i]], [SKIN_UV] * 4)
        # --- sole: same outline, sole drawing ---
        S = triangle.triangulate({'vertices': np.vstack([outline, np.array(inner)]), 'segments': np.array(seg[:n])}, 'pY')
        solev = list(sole_edge) + [mkvert(*to_xy(px, py), 0.0, py) for px, py in S['vertices'][n:]]
        for a, b, c in S['triangles']:
            face([solev[a], solev[b], solev[c]], [uv_sole(*S['vertices'][k]) for k in (a, b, c)])
        made += faces
    return made


# ----------------------------------------------------------------------------------------------
SOLE_T = 0.018            # foam sole thickness (m); the viewer lifts the body by this when sandals are on
STRAP_PY = (215, 275)     # strap band across the midfoot (drawing pixels, toes are at small py)


def build_sandals(bm, dl, shp, uvl, gname_to_index, mat_sole, mat_strap):
    """Sole under the foot outline (toe gaps filled) + one thick strap over the midfoot.
    Lives in the body mesh so every foot shape key moves it too."""
    mask = np.load('/home/claude/foot/mask_top.npy')
    py_min, py_max, scale = INFO['py_min'], INFO['py_max'], INFO['scale']
    tpar = lambda py: (py - py_min) / (py_max - py_min)
    # classic sandal footbed: hull of a wide toe circle and a narrower heel circle (rounded "bean"), no toe bumps.
    # It must cover the foot plus its rounded rim, so grow the circles until every rim point is inside.
    margin = 24                                                     # px (~13 mm) past the foot rim
    rimmed = cv2.dilate(mask.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * 13 + 1, 2 * 13 + 1)))
    ry, rx = np.nonzero(rimmed)
    fore = rimmed[:int(py_min + 0.55 * (py_max - py_min))]; fy, fx = np.nonzero(fore)
    back = rimmed[int(py_min + 0.80 * (py_max - py_min)):]; _, bx = np.nonzero(back)
    Rt = (fx.max() - fx.min()) / 2 + margin; ct = np.array([(fx.max() + fx.min()) / 2, ry.min() - margin + Rt])
    Rh = (bx.max() - bx.min()) / 2 + margin; ch = np.array([(bx.max() + bx.min()) / 2, ry.max() + margin - Rh])
    pts_r = np.stack([rx, ry], 1)[::7].astype(float)
    def hull_poly(Rt, Rh, n=160):
        ang = np.linspace(0, 2 * np.pi, n, endpoint=False)
        cloud = np.vstack([ct + Rt * np.stack([np.cos(ang), np.sin(ang)], 1), ch + Rh * np.stack([np.cos(ang), np.sin(ang)], 1)])
        return cloud[cv2.convexHull(cloud.astype(np.float32), returnPoints=False)[:, 0]]
    for _ in range(40):
        hp = hull_poly(Rt, Rh)
        inside = cv2.pointPolygonTest
        bad = [p for p in pts_r[::3] if inside(hp.astype(np.float32), (float(p[0]), float(p[1])), False) < 0]
        if not bad: break
        Rt += 2; Rh += 1
    # resample the hull evenly (~6 px spacing) so the edge is smooth and evenly meshed
    seg_len = np.linalg.norm(np.roll(hp, -1, 0) - hp, axis=1); tot = seg_len.sum()
    d = np.concatenate([[0], np.cumsum(seg_len)]); ts = np.arange(0, tot, 6.0); souter = []
    for t in ts:
        k = np.searchsorted(d, t, side='right') - 1; f = (t - d[k]) / max(seg_len[k], 1e-9)
        souter.append(hp[k] + (hp[(k + 1) % len(hp)] - hp[k]) * f)
    souter = np.array(souter)
    sm = np.zeros(mask.shape, np.uint8); cv2.fillPoly(sm, [souter.astype(np.int32)], 1)
    ed = cv2.distanceTransform(sm, cv2.DIST_L2, 5)
    ys_, xs_ = np.nonzero(sm)
    pts = [(x, y) for y in np.arange(ys_.min(), ys_.max(), 34) for x in np.arange(xs_.min(), xs_.max(), 34) if ed[int(y), int(x)] > 14]
    n = len(souter)
    seg = np.array([[i, (i + 1) % n] for i in range(n)])
    T = triangle.triangulate({'vertices': np.vstack([souter, np.array(pts)]), 'segments': seg}, 'pY')
    TV, TT = T['vertices'], T['triangles']
    UV0 = (0.5, 0.5)
    sole_faces, strap_faces, sole_bottom, sandal_verts = [], [], [], []
    for side, s in (('L', 1), ('R', -1)):
        to_xy, height = INFO['to_xy_' + side], INFO['height_' + side]
        def mkvert(px, py, z):
            x, y = to_xy(px, py); co = Vector((x, y, z)); v = bm.verts.new(co)
            for nm, L in shp: v[L] = co.copy()
            t = tpar(min(max(py, py_min), py_max)); wt = min(1, max(0, (0.40 - t) / 0.12)); w = v[dl]
            if wt > 0: w[gname_to_index['toes.' + side]] = wt
            if wt < 1: w[gname_to_index['foot.' + side]] = 1 - wt
            sandal_verts.append(v); return v
        FLAG = {}
        su = 0.25 if side == 'L' else 0.75
        def face(vs, mat, bucket):
            f = bm.faces.new(vs); f.material_index = mat; f.smooth = True
            for l in f.loops: l[uvl].uv = FLAG.get(l.vert, UV0)
            bucket.append(f)
        # --- sole: top (z=0) + bottom (z=-T), rounded side ---
        top = [mkvert(px, py, 0.0) for px, py in TV]
        bot = [mkvert(px, py, -SOLE_T) for px, py in TV]
        for v in top: FLAG[v] = (su, 0.05)        # Blender v; glTF flips it -> 0.95 = top (rides on the foot)
        for v in bot: FLAG[v] = (su, 0.95)        # -> 0.05 = bottom (pinned flat to the floor plane in the viewer)
        sole_bottom += bot
        for a, b, c in TT:
            face([top[a], top[b], top[c]], mat_sole, sole_faces); face([bot[c], bot[b], bot[a]], mat_sole, sole_faces)
        mid = []
        for px, py in souter:
            v = mkvert(px, py, -SOLE_T * 0.5); mid.append(v); sole_bottom.append(v); FLAG[v] = (su, 0.5)
        for i in range(n):
            j = (i + 1) % n
            face([top[i], top[j], mid[j], mid[i]], mat_sole, sole_faces)
            face([mid[i], mid[j], bot[j], bot[i]], mat_sole, sole_faces)
        # --- strap: inner + outer layer following the foot top, down both sides to the sole ---
        rows = np.linspace(STRAP_PY[0], STRAP_PY[1], 7)
        inner_rows, outer_rows = [], []
        for py in rows:
            xs = np.nonzero(mask[int(round(py))])[0]; lpx, rpx = xs.min(), xs.max()
            hl, hr = height(lpx, py), height(rpx, py)
            def side_path(edge_px, sgn, h, layer):
                off = (0.010, 0.010, 0.009, 0.004) if layer == 0 else (0.017, 0.017, 0.015, 0.009)
                zz = (0.0, 0.5 * h, h - 0.004, h + 0.002) if layer == 0 else (0.0, 0.5 * h, h + 0.002, h + 0.009)
                return [(edge_px + sgn * o / scale, py, z) for o, z in zip(off, zz)]
            cols = np.linspace(lpx + 3, rpx - 3, 14)
            for layer, store in ((0, inner_rows), (1, outer_rows)):
                lift = 0.003 if layer == 0 else 0.010
                path = side_path(lpx, -1, hl, layer) + [(px, py, height(px, py) + lift) for px in cols] + side_path(rpx, 1, hr, layer)[::-1]
                store.append([mkvert(px, py_, z) for px, py_, z in path])
        m = len(inner_rows[0])
        for r in range(len(rows) - 1):
            for k in range(m - 1):
                face([inner_rows[r][k], inner_rows[r + 1][k], inner_rows[r + 1][k + 1], inner_rows[r][k + 1]], mat_strap, strap_faces)
                face([outer_rows[r][k], outer_rows[r][k + 1], outer_rows[r + 1][k + 1], outer_rows[r + 1][k]], mat_strap, strap_faces)
            for k in (0, m - 1):     # bottom ends on the sole
                face([inner_rows[r][k], outer_rows[r][k], outer_rows[r + 1][k], inner_rows[r + 1][k]], mat_strap, strap_faces)
        for r in (0, len(rows) - 1):  # front and back edges of the strap
            for k in range(m - 1):
                face([inner_rows[r][k], inner_rows[r][k + 1], outer_rows[r][k + 1], outer_rows[r][k]], mat_strap, strap_faces)
    return sole_faces, strap_faces, sole_bottom, sandal_verts


# ----------------------------------------------------------------------------------------------
def shape_heels(bm, shp, foot_faces, gname_to_index, dl):
    """Meld a ground-resting ellipsoid into each heel: every heel vertex (top, rim, sides, the back of the
    ankle) is pulled onto one smooth ball, blended toward the midfoot, then Taubin-smoothed. The flat
    sole stays at z=0 but its heel outline is pulled in to the ball's footprint so nothing sticks out."""
    ffs = set(foot_faces)
    moved_total = 0
    for side, s in (('L', 1), ('R', -1)):
        ax = s * 0.148
        footv = {v for f in ffs for v in f.verts if (v.co.x > 0) == (s > 0)}
        back_y = max(v.co.y for v in footv)                       # back of the heel incl. rim
        heel = [v for v in footv if v.co.y > back_y - 0.05]
        rx = max(abs(v.co.x - ax) for v in heel)                  # heel half-width
        ry, rz = 0.062, 0.056
        C = Vector((ax, back_y - ry, 0.6 * rz))                   # ball sits on the floor (cuts it at 0.8*r)
        foot_r = math.sqrt(1 - (C.z / rz) ** 2)                   # footprint radius fraction at z=0
        def w_of(v):                                              # 0 in front of the ball centre .. 1 behind it
            t = (v.co.y - (C.y - 0.03)) / 0.045; t = min(1, max(0, t)); return t * t * (3 - 2 * t)
        leg = [v for v in bm.verts if v not in footv and abs(v.co.x - ax) < 0.12 and v.co.z < 0.16
               and v[dl].get(gname_to_index['lower_leg.' + side], 0) > 0.01 and v.co.y > C.y - 0.01]
        region = {}
        for v in footv | set(leg):
            w = w_of(v)
            if w <= 0: continue
            p = v.co.copy(); d = p - C
            if v in footv and p.z < 1e-5:
                # sole bottom: stay on the floor, pull the outline in to the ball's footprint ellipse
                e = math.sqrt((d.x / (rx * foot_r)) ** 2 + (d.y / (ry * foot_r)) ** 2)
                tgt = p if e <= 1 else Vector((C.x + d.x / e, C.y + d.y / e, 0.0))
            else:
                if v not in footv and p.z > C.z + rz * 0.9: continue          # leg well above the ball: smoothing only
                n = math.sqrt((d.x / rx) ** 2 + (d.y / ry) ** 2 + (d.z / rz) ** 2)
                tgt = C + d / max(n, 1e-6)
                if tgt.z < 0:                                                  # below the floor -> footprint edge
                    e = math.sqrt((d.x / (rx * foot_r)) ** 2 + (d.y / (ry * foot_r)) ** 2)
                    tgt = Vector((C.x + d.x / max(e, 1e-6), C.y + d.y / max(e, 1e-6), 0.0))
            new = p + (tgt - p) * w
            dd = new - v.co; v.co = new
            for nm, L in shp: v[L] = v[L] + dd
            if v in ALT: ALT[v] = tuple(a + (new - a) * w for a in ALT[v])     # edge-roundness keys leave the ball alone
            region[v] = w
        # Taubin smoothing over the heel + ankle back to melt any remaining kinks (floor verts stay on the floor)
        for it in range(10):
            for lam in (0.5, -0.53):
                new = {}
                for v, w in region.items():
                    ns = [e.other_vert(v) for e in v.link_edges]
                    if not ns: continue
                    avg = sum((u.co for u in ns), Vector()) / len(ns)
                    c = v.co + (avg - v.co) * lam * w * 0.8
                    if v.co.z < 1e-5: c.z = 0.0
                    new[v] = c
                for v, c in new.items():
                    dd = c - v.co; v.co = c
                    for nm, L in shp: v[L] = v[L] + dd
        moved_total += len(region)
        print(f"heel {side}: rx {rx:.3f} ry {ry} rz {rz} centre y {C.y:.3f} verts {len(region)}")
    return moved_total
