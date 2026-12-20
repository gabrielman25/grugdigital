# The second (and third) UV map: run by cheep_build.py once per layout, with HEM (where the top ends and the legs
# start) and ruv (the layer to write) set. Layout 'Roblox': HEM = 0.875. 'RobloxShort' (the experimental short top): 1.10.
parts={}; cen={}
for p_ in me.polygons:
    if p_.material_index!=0: continue
    c_=p_.center; cen[p_.index]=c_
    pt=part_of(p_)
    uvc=sum((uv0[li].uv for li in p_.loop_indices), Vector((0,0)))/p_.loop_total
    px_=min(511,max(0,int(uvc.x*512))); py_=min(511,max(0,int((1-uvc.y)*512)))
    if nek[py_,px_,3]<128: pt='clear'                      # outfit-only overlay (hidden in the base texture)
    elif pt in ('torso','neck'):
        # bare skin: the neck itself above the collar; the shoulder tops stay shirt (as on R6)
        if c_.z>COLLAR_Z and pt=='neck': pt='skin'
        elif c_.z<HEM: pt='rleg' if c_.x<0 else 'lleg'
        else: pt='torso'
    parts[p_.index]=pt
import sys as _sys; _sys.path.insert(0, '/home/claude/scripts'); from ring_uv import side_of, u_on
RECTS = {'torso': TORSO_R, 'rleg': RLIMB, 'lleg': LLIMB, 'rarm': RLIMB, 'larm': LLIMB}
# The atlas is NOT the template: each part's sides are copied from the template into one gapless strip (the page does
# the copying, character/wip/wip.js STRIPS: keep the two in step), with the first side repeated at the end, so a face
# across the wrap-around seam just runs on into the copy. Rows 128 tall, 8 apart, all starting at x 0.
STRIPS = {'torso': (4, 'BRFLB'), 'rarm': (140, 'LBRFL'), 'larm': (276, 'FLBRF'), 'rleg': (412, 'LBRFL'), 'lleg': (548, 'FLBRF')}
# each part is wrapped like a sleeve: cut into slices along its length, and every slice goes once around the
# template's strip (side, front, side, back), so neighbouring faces always take neighbouring pixels
AX = {'torso': (2, 0, 1), 'rleg': (2, 0, 1), 'lleg': (2, 0, 1), 'rarm': (0, 1, 2), 'larm': (0, 1, 2)}   # (along, a, b)
NB = 28
def slices(pt, extra=()):
    al, ia, ib = AX[pt]
    vs = {vi for i_, q in parts.items() if q == pt for vi in me.polygons[i_].vertices} | set(extra)
    P = [me.vertices[vi].co for vi in vs]
    lo, hi = min(q[al] for q in P), max(q[al] for q in P)
    bins = [[] for _ in range(NB)]
    for q in P: bins[min(NB - 1, int((q[al] - lo) / (hi - lo + 1e-9) * NB))].append(q)
    S = []
    for b in bins:
        if b: S.append([(min(q[ia] for q in b) + max(q[ia] for q in b)) / 2, (max(q[ia] for q in b) - min(q[ia] for q in b)) / 2,
                        (min(q[ib] for q in b) + max(q[ib] for q in b)) / 2, (max(q[ib] for q in b) - min(q[ib] for q in b)) / 2])
        else: S.append(None)
    for k in range(NB):          # fill empty bins from the nearest filled one
        if S[k] is None: S[k] = next(S[j] for d in range(1, NB) for j in (k - d, k + d) if 0 <= j < NB and S[j] is not None)
    for _ in range(3):           # soften slice-to-slice jumps
        S = [[(S[max(0, k - 1)][c] + 2 * S[k][c] + S[min(NB - 1, k + 1)][c]) / 4 for c in range(4)] for k in range(NB)]
    return lo, hi, S
SL = {pt: slices(pt) for pt in RECTS}
def ring(pt, co):
    al, ia, ib = AX[pt]; lo, hi, S = SL[pt]
    t = min(NB - 1.0, max(0.0, (co[al] - lo) / (hi - lo + 1e-9) * NB - 0.5)); k = int(t); f = t - k; k2 = min(NB - 1, k + 1)
    ca, ha, cb, hb = [S[k][c] * (1 - f) + S[k2][c] * f for c in range(4)]
    return (co[ia] - ca) / max(ha, 1e-4), (co[ib] - cb) / max(hb, 1e-4), (co[al] - lo) / (hi - lo + 1e-9)
def length_v(pt, co, along):
    if pt == 'torso': return 1 - unit(co.z, HEM, SHOULDER_TOP)
    if pt in ('rleg', 'lleg'): return 1 - unit(co.z, SL[pt][0], HEM)
    return along if pt == 'larm' else 1 - along            # arms: the shoulder end is the top of the sleeve
unit = lambda a_, lo, hi: min(0.985, max(0.015, (a_ - lo) / max(hi - lo, 1e-6)))
def strip_x(pt, side, u):
    R_ = RECTS[pt]; seq = STRIPS[pt][1]; x = 0
    for c in seq[:4]:
        if c == side: return x + u * R_[c][2]
        x += R_[c][2]
# The torso is mapped by distance around the body, not by angle: in every slice, a point's place along the strip comes
# from how far it is around the surface from the front centre, at one density (TORSO_D, template px per metre) for the
# front and back of every slice, so a pattern keeps its size from the hips to the bust. The sides take up the rest
# smoothly (SIDE_SHARE of each half-ring), so the ring still closes with no seam.
NA = 96
def _outline():
    lo, hi, S_ = SL['torso']; al, ia, ib = AX['torso']
    vs = {vi for i_, q in parts.items() if q == 'torso' for vi in me.polygons[i_].vertices}
    R = [[0.0] * NA for _ in range(NB)]
    for vi in vs:
        co = me.vertices[vi].co; t = min(NB - 1, max(0, int((co[al] - lo) / (hi - lo + 1e-9) * NB)))
        ca, cb = S_[t][0], S_[t][2]; a_, b_ = co[ia] - ca, co[ib] - cb
        th = _m.atan2(a_, -b_); j = int((th + _m.pi) / (2 * _m.pi) * NA) % NA
        R[t][j] = max(R[t][j], _m.hypot(a_, b_))
    for t in range(NB):                       # fill empty angle bins, then smooth the outline
        row = R[t]; known = [j for j in range(NA) if row[j] > 0]
        for j in range(NA):
            if row[j] == 0 and known:
                l = max([k for k in known if k < j] or [known[-1] - NA]); r_ = min([k for k in known if k > j] or [known[0] + NA])
                f = (j - l) / (r_ - l); row[j] = row[l % NA] * (1 - f) + row[r_ % NA] * f
        for _ in range(2): row[:] = [(row[j - 1] + 2 * row[j] + row[(j + 1) % NA]) / 4 for j in range(NA)]
    for _ in range(2):                        # and across slices
        R = [[(R[max(0, t - 1)][j] + 2 * R[t][j] + R[min(NB - 1, t + 1)][j]) / 4 for j in range(NA)] for t in range(NB)]
    # cumulative arc length from the front centre (theta = 0 at bin NA/2), signed: + toward +x
    ARC = []
    for t in range(NB):
        pts = [(R[t][j] * _m.sin(-_m.pi + (j + .5) * 2 * _m.pi / NA), -R[t][j] * _m.cos(-_m.pi + (j + .5) * 2 * _m.pi / NA)) for j in range(NA)]
        seg = [_m.dist(pts[j], pts[(j + 1) % NA]) for j in range(NA)]
        c0 = NA // 2; arc = [0.0] * NA
        for j in range(c0 + 1, NA): arc[j] = arc[j - 1] + seg[j - 1]
        for j in range(c0 - 1, -1, -1): arc[j] = arc[j + 1] - seg[j]
        ARC.append((arc, sum(seg)))
    return ARC
ARC = _outline()
TORSO_D = 210.0          # template px per metre around the body (up and down it is 128 px over the torso's 0.69 m)
SIDE_SHARE = 0.40        # of each half-ring: the stretch over the side that takes up the difference
SIDE_CAP = 2.6           # the side is squeezed at most this much; past that, a soft seam at the side's middle skips the rest
print('torso girth by slice (m):', [round(p_, 2) for _, p_ in ARC][::3])
def torso_arc(co):
    """signed distance around the body from the front centre (m), and half the ring (m)"""
    lo, hi, S_ = SL['torso']; al, ia, ib = AX['torso']
    tt = min(NB - 1.0, max(0.0, (co[al] - lo) / (hi - lo + 1e-9) * NB - 0.5)); k = int(tt); f = tt - k; k2 = min(NB - 1, k + 1)
    ca = S_[k][0] * (1 - f) + S_[k2][0] * f; cb = S_[k][2] * (1 - f) + S_[k2][2] * f
    th = _m.atan2(co[ia] - ca, -(co[ib] - cb)); jf = (th + _m.pi) / (2 * _m.pi) * NA - 0.5
    j0 = int(_m.floor(jf)); g = jf - j0
    def arc_at(kk):
        arc, P = ARC[kk]
        a0_ = arc[NA - 1] - P if j0 < 0 else arc[j0]
        a1_ = arc[0] + P if j0 + 1 >= NA else arc[j0 + 1]
        return a0_ * (1 - g) + a1_ * g, P
    s0, P0 = arc_at(k); s1_, P1 = arc_at(k2)
    return s0 * (1 - f) + s1_ * f, (P0 * (1 - f) + P1 * f) / 2
SEAM_BACK = 0.95         # where across the side the seam runs (0 front edge of the side, 1 back edge): toward the back
def seam_at(Hp): return Hp * (0.5 - SIDE_SHARE / 2) + Hp * SIDE_SHARE * SEAM_BACK
def torso_t(co, back_branch=None):
    """template px from the front centre (signed). back_branch: for a face across a side seam, the side its centre is on"""
    s_, Hp = torso_arc(co); Ht = 192.0
    s_ = max(-Hp, min(Hp, s_)); sg = 1 if s_ >= 0 else -1; a_ = abs(s_)
    side0, side1 = Hp * (0.5 - SIDE_SHARE / 2), Hp * (0.5 + SIDE_SHARE / 2)
    t0, t1, L = side0 * TORSO_D, Ht - (Hp - side1) * TORSO_D, side1 - side0
    if a_ <= side0: return sg * a_ * TORSO_D
    if a_ >= side1: return sg * (Ht - (Hp - a_) * TORSO_D)
    if (t1 - t0) <= SIDE_CAP * TORSO_D * L:          # fits: straight across, no seam
        return sg * (t0 + (t1 - t0) * (a_ - side0) / L)
    cap = SIDE_CAP * TORSO_D
    back = (a_ >= seam_at(Hp)) if back_branch is None else back_branch
    return sg * (t1 - (side1 - a_) * cap if back else t0 + (a_ - side0) * cap)
H_STRIP = 192.0
LIMB_OUTER = {'rarm': 'R', 'larm': 'L', 'rleg': 'R', 'lleg': 'L'}
LIMB_K = {'rarm': 0.5, 'larm': 0.5, 'rleg': 0.6, 'lleg': 0.6}
def wrap(pt, poly):
    R_ = RECTS[pt]; y0 = STRIPS[pt][0]; Ls = sum(R_[c][2] for c in STRIPS[pt][1][:4]); L_ = []
    for li in poly.loop_indices:
        co = me.vertices[me.loops[li].vertex_index].co; a, b, along = ring(pt, co)
        sd, u = side_of(pt, a, b); L_.append([li, strip_x(pt, sd, u), length_v(pt, co, along), co])
    if pt == 'torso':
        tf = strip_x(pt, 'F', 0.5); d0 = None
        sc_, Hc_ = torso_arc(poly.center); bb = abs(sc_) >= seam_at(Hc_)     # which side of a side seam the face is on
        for q in L_:
            d = torso_t(q[3], bb)
            if d0 is not None and abs(d - d0) > H_STRIP: d += Ls if d < d0 else -Ls     # a face across the back centre
            if d0 is None: d0 = d
            q[1] = tf + d
    else:
        # Limbs are long and thin next to Roblox's: wrapping the whole strip round them squeezed a sleeve about 4 times.
        # So a limb shows LIMB_K of the strip, centred on its outer side, at one scale; the rest is skipped at a seam
        # down the inner side (under the arm, between the legs), where real sleeves and trouser legs have theirs.
        H2 = Ls / 2; to = strip_x(pt, LIMB_OUTER[pt], 0.5)
        dist = lambda x_: (x_ - to + H2) % Ls - H2
        ac, bc, _ = ring(pt, poly.center); sc, uc = side_of(pt, ac, bc); dc = dist(strip_x(pt, sc, uc))
        for q in L_:
            d = dist(q[1])
            if abs(d - dc) > H2: d += Ls if d < dc else -Ls          # a face across the inner seam stays on its centre's side
            q[1] = to + d * LIMB_K[pt]
    for li, x, v, _ in L_: ruv[li].uv = (x / AW, 1 - (y0 + v * 128) / AH)
counts = collections.Counter()
for i_, pt in parts.items():
    p_ = me.polygons[i_]; counts[pt] += 1
    if pt in ('skin', 'clear'):
        q = SKIN_PX if pt == 'skin' else CLEAR_PX
        for li in p_.loop_indices: ruv[li].uv = ((q[0] + 0.5) / AW, 1 - (q[1] + 0.5) / AH)
        continue
    wrap(pt, p_)
# the shirt panel across the bust (its own material, shown only with a top on): the torso's front
for p_ in me.polygons:
    if p_.material_index == PANEL_MI: wrap('torso', p_); counts['panel'] += 1
# feet / sandals: any pixel (their materials don't use this map)
for p_ in me.polygons:
    if p_.material_index not in (0, PANEL_MI):
        for li in p_.loop_indices: ruv[li].uv=(0.0,0.0)
print(_LAYER, "UV parts:", dict(counts))
