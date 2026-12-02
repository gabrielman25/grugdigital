"""Voxel head accessories for blocky 8x8 heads.

Grid: head occupies cells [0,N)^3 (N = 8 or 16). +x right, +y up, +z = face front.
Every accessory voxel is one head-pixel in size and sits on the same grid,
strictly outside the head volume, so nothing overlaps or z-fights.
"""
import math, json, base64, os, struct

def hx(*a):
    h = 2166136261
    for v in a:
        h ^= (int(v) + 0x9e37) & 0xffffffff
        h = (h * 16777619) & 0xffffffff
    h ^= h >> 13; h = (h * 0x5bd1e995) & 0xffffffff; h ^= h >> 15
    return h / 0xffffffff

def C(s):
    s = s.lstrip('#'); return tuple(int(s[i:i+2], 16) for i in (0, 2, 4))

def mul(c, f):
    return tuple(max(0, min(255, round(v * f))) for v in c)

def mix(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


class Model:
    def __init__(self, N):
        self.N, self.s, self.c = N, N // 8, N / 2
        self.v = {}          # (x,y,z) -> (rgb, emissive)

    def inhead(self, x, y, z):
        N = self.N
        return 0 <= x < N and 0 <= y < N and 0 <= z < N

    def put(self, x, y, z, col, noise=0.05, over=False, emit=False):
        x, y, z = int(x), int(y), int(z)
        if self.inhead(x, y, z): return
        if (x, y, z) in self.v and not over: return
        if noise:
            col = mul(col, 1 + (hx(x, y, z, len(col)) - 0.5) * 2 * noise)
        self.v[(x, y, z)] = (col, emit)

    def has(self, x, y, z):
        return (x, y, z) in self.v

    def ring(self, y, t=1):
        """Cells of a square shell of thickness t hugging the head at row y."""
        N = self.N
        for x in range(-t, N + t):
            for z in range(-t, N + t):
                ox = max(-x, x - (N - 1), 0); oz = max(-z, z - (N - 1), 0)
                if 1 <= max(ox, oz) <= t:
                    yield x, z

    def disk(self, cx, cz, r, always=True):
        out = []
        for x in range(math.floor(cx - r) - 1, math.ceil(cx + r) + 1):
            for z in range(math.floor(cz - r) - 1, math.ceil(cz + r) + 1):
                if (x + .5 - cx) ** 2 + (z + .5 - cz) ** 2 <= r * r:
                    out.append((x, z))
        if not out and always:
            out.append((math.floor(cx), math.floor(cz)))
        return out

    def rrect(self, half, rad, cx=None, cz=None):
        """Rounded square footprint centred on the head."""
        cx = self.c if cx is None else cx; cz = self.c if cz is None else cz
        out = []
        for x in range(math.floor(cx - half) - 1, math.ceil(cx + half) + 1):
            for z in range(math.floor(cz - half) - 1, math.ceil(cz + half) + 1):
                px, pz = abs(x + .5 - cx), abs(z + .5 - cz)
                qx, qz = px - (half - rad), pz - (half - rad)
                d = math.hypot(max(qx, 0), max(qz, 0)) + min(max(qx, qz), 0) - rad
                if d <= 0:
                    out.append((x, z))
        return out

    def sphere(self, px, py, pz, r, col, noise=0.05, emit=False, over=False):
        for x in range(math.floor(px - r) - 1, math.ceil(px + r) + 1):
            for y in range(math.floor(py - r) - 1, math.ceil(py + r) + 1):
                for z in range(math.floor(pz - r) - 1, math.ceil(pz + r) + 1):
                    if (x + .5 - px) ** 2 + (y + .5 - py) ** 2 + (z + .5 - pz) ** 2 <= r * r:
                        self.put(x, y, z, col(x, y, z) if callable(col) else col, noise, over, emit)
        self.put(math.floor(px), math.floor(py), math.floor(pz),
                 col(px, py, pz) if callable(col) else col, noise, over, emit)


# ---------------------------------------------------------------- head skin
SKIN, SKIN_D = C('d9a07a'), C('c38a66')
HAIR, HAIR_L = C('4a2e1e'), C('5d3a26')
PAL = {'H': HAIR, 'h': HAIR_L, 'S': SKIN, 'W': C('f4f1ec'), 'E': C('3d6fb8'),
       'k': C('1f2a44'), 'b': C('3a2418'), 'n': SKIN_D, 'p': C('e39a86'),
       'M': C('8e4a3e'), 'm': C('b0645a')}

FRONT8 = ["HHHHHHHH",
          "HSSSSSSH",
          "SSSSSSSS",
          "SWESSEWS",
          "SSSSSSSS",
          "SSSnnSSS",
          "SSSMMSSS",
          "SSSSSSSS"]
FRONT16 = ["HHHHHHHHHHHHHHHH",
           "HHHHHhHHHHHHhHHH",
           "HHHHHHHHHHHHHHHH",
           "HHSSSHHSSSSSHSHH",
           "HSSSSSSSSSSSSSSH",
           "SSSSSSSSSSSSSSSS",
           "SSbbbSSSSSSbbbSS",
           "SSSSSSSSSSSSSSSS",
           "SSWEkWSSSSWkEWSS",
           "SSWEEWSSSSWEEWSS",
           "SSSSSSSSSSSSSSSS",
           "SSSSSSSnnSSSSSSS",
           "SSppSSSSSSSSppSS",
           "SSSSSMMMMMMSSSSS",
           "SSSSSSmmmmSSSSSS",
           "SSSSSSSSSSSSSSSS"]


def head_faces(N):
    """6 face textures indexed by in-plane cell coords. Order: +x,-x,+y,-y,+z,-z.
    +-x: [y][z]   +-y: [z][x]   +-z: [y][x]"""
    s = N // 8
    front = FRONT8 if N == 8 else FRONT16
    def n(c, *k):
        return mul(c, 1 + (hx(*k, N) - .5) * .09)
    def side(y, z):          # row index from top
        r = N - 1 - y
        hair_rows = 3 * s if z < N - 2 * s else 2 * s   # shorter near the face
        if r < hair_rows: return HAIR
        if z < 2 * s and r < N - 2 * s: return HAIR      # hair wraps to the back
        return SKIN
    faces = []
    for f in range(6):
        g = [[None] * N for _ in range(N)]
        for a in range(N):
            for b in range(N):
                if f in (0, 1):   # a=y b=z
                    col = side(a, b)
                elif f == 2:      # top a=z b=x
                    col = HAIR_L if hx(a, b, 7) > .8 else HAIR
                elif f == 3:
                    col = SKIN_D
                elif f == 4:      # front a=y b=x
                    col = PAL[front[N - 1 - a][b]]
                else:             # back
                    col = HAIR if (N - 1 - a) < N - 2 * s else SKIN
                g[a][b] = n(col, f, a, b)
        faces.append(g)
    return faces


# ---------------------------------------------------------------- accessories
GOLD, GOLD_L, GOLD_D = C('f0b429'), C('ffd86b'), C('c4851a')

def crown(N):
    m = Model(N); s, c = m.s, m.c
    band0 = N - 2 * s
    for y in range(band0, N):
        for x, z in m.ring(y):
            edge = (y == band0 or y == N - 1) and s > 1
            m.put(x, y, z, GOLD_L if edge else GOLD, .05)
    # gems on the band
    def side_i(x, z):
        return x if z in (-1, N) else z
    gem_rows = range(band0 + (1 if s > 1 else 0), band0 + (3 if s > 1 else 2))
    gems = {'f': C('d8263a'), 'b': C('2f9a5b'), 'l': C('2f6fd8'), 'r': C('2f6fd8')}
    for y in gem_rows:
        for x, z in m.ring(y):
            i = side_i(x, z)
            if c - s <= i < c + s and not (x in (-1, N) and z in (-1, N)):
                key = 'f' if z == N else 'b' if z == -1 else 'l' if x == -1 else 'r'
                col = gems[key]
                if s > 1 and y == gem_rows[-1] and i == c - s:
                    col = mix(col, (255, 255, 255), .55)
                m.put(x, y, z, col, .03, over=True)
    if s > 1:   # front jewel stands proud of the band
        for x in range(int(c) - 1, int(c) + 1):
            for y in gem_rows:
                m.put(x, y, N + 1, C('e8384a') if y == gem_rows[-1] else C('b81d2f'), .03)
        for x in (3, 12):
            m.put(x, band0 + 2, N, C('2f6fd8'), .03, over=True)
            m.put(x, band0 + 1, N, C('2f6fd8'), .03, over=True)
    # points: peaks at corners and centre of each side
    H = 3 * s
    peaks = [-1, (N - 1) / 2, N]
    for x, z in m.ring(N - 1):
        i = side_i(x, z)
        d = min(abs(i - p) for p in peaks)
        h = H * (1 - d / (N / 4))
        top = math.ceil(h) - 1
        for k in range(max(0, top + 1)):
            col = GOLD if k < top else (C('fff3d6') if s > 1 and d == min(abs(i - p) for p in peaks) and h >= H - .01 else GOLD_L)
            m.put(x, N + k, z, col, .05)
    if s > 1:   # pearls on the tips
        for x, z in m.ring(N - 1):
            i = side_i(x, z)
            if any(abs(i - p) < .01 for p in (-1, N)) and x in (-1, N) and z in (-1, N):
                m.put(x, N + H, z, C('f6efe6'), .03)
    # velvet cap
    VEL = C('8c1d40')
    for x in range(N):
        for z in range(N):
            m.put(x, N, z, VEL, .06)
    layers = 2 * s
    for k in range(1, layers):
        r = (c) * math.sqrt(max(0, 1 - (k / layers) ** 2)) - .2 * s
        for x, z in m.disk(c, c, r):
            m.put(x, N + k, z, VEL if k < layers - 1 or s == 1 else C('a12a50'), .06)
    # orb / nub on top
    top = N + layers
    if s == 1:
        for x in (3, 4):
            for z in (3, 4):
                m.put(x, top, z, GOLD_L, .04)
    else:
        m.sphere(c, top + 1.2, c, 1.6, lambda x, y, z: GOLD_L if y > top + 1 else GOLD, .04)
        for dx, dy in ((0, 2), (0, 3), (-1, 3)):
            pass
        m.put(7, top + 3, 7, GOLD, .03); m.put(7, top + 4, 7, GOLD_L, .03)
        m.put(6, top + 4, 7, GOLD, .03); m.put(8, top + 4, 7, GOLD, .03)
        m.put(7, top + 5, 7, GOLD_L, .03)
    return m


def tophat(N):
    m = Model(N); s, c = m.s, m.c
    BLK, BLK_L, BAND = C('26252b'), C('34333b'), C('b3302d')
    brim = m.rrect(c + 2 * s, 2 * s)
    for x, z in brim:
        lift = 0
        if s > 1 and abs(x + .5 - c) > c + 2 * s - 1.2:
            lift = 1          # curled brim edges on the sides
        m.put(x, N + lift, z, BLK_L if lift else BLK, .04)
        if lift: m.put(x, N, z, BLK, .04)
    half = c - s
    H = 6 * s
    band_h = s if s == 1 else 3
    for k in range(1, H + 1):
        flare = .5 if (s > 1 and k > H - 2) else 0
        for x, z in m.rrect(half + flare, s + flare):
            col = BAND if k <= band_h else BLK
            if col is BLK and s > 1 and x == int(c - half) + 1 and z >= c:
                col = mul(BLK_L, 1.15)   # sheen stripe
            m.put(x, N + k, z, col, .04)
    # gold buckle on the band front
    if s > 1:
        zf = max(z for x, z in m.rrect(half, s) if x == int(c))
        for x in range(int(c) - 2, int(c) + 2):
            for k in range(1, 4):
                if x in (int(c) - 2, int(c) + 1) or k in (1, 3):
                    m.put(x, N + k, zf + 1, GOLD, .04)
    else:
        m.put(int(c), N + 1, N - 1 - s + 1, GOLD, .03)
    return m


def wizard(N):
    m = Model(N); s, c = m.s, m.c
    IND, IND_D, STAR, BANDC = C('3c2f8f'), C('2d2370'), C('ffd84a'), C('e2a92b')
    yb = N - 2 * s
    for x, z in m.disk(c, c, c + 2.6 * s):
        m.put(x, yb, z, IND_D, .05)
    for y in range(yb + 1, N):
        for x, z in m.ring(y):
            m.put(x, y, z, BANDC if y == yb + 1 else IND, .05)
    for x in range(-1, N + 1):
        for z in range(-1, N + 1):
            m.put(x, N, z, IND, .05)
    Hc = 9 * s
    for k in range(1, Hc + 1):
        t = k / Hc
        r = (c + .6) * (1 - t) ** 0.95
        cz = c - 2.6 * s * t ** 2.4
        cx = c + 0.6 * s * t ** 3
        for x, z in m.disk(cx, cz, r):
            star = hx(x, N + k, z, 3) > (0.93 if s == 1 else 0.95) and t < .8
            m.put(x, N + k, z, STAR if star else IND, .06, emit=star)
    # tip
    tx, tz = math.floor(c + .6 * s), math.floor(c - 2.6 * s)
    m.put(tx, N + Hc + 1, tz, STAR, .02, emit=True)
    return m


def viking(N):
    m = Model(N); s, c = m.s, m.c
    STEEL, STEEL_D, BRONZE, RIVET = C('9aa1ab'), C('7b828d'), C('b07a3a'), C('e3c27a')
    y0 = N - 3 * s
    for y in range(y0, N):
        for x, z in m.ring(y):
            col = BRONZE if y < y0 + s else STEEL
            if y == y0 + s // 2 and (x + z) % (2 * s) == 0 and s > 1:
                col = RIVET
            m.put(x, y, z, col, .05)
    if s > 1:   # rim stands one voxel proud
        for y in range(y0, y0 + s):
            for x, z in m.ring(y, 2):
                m.put(x, y, z, BRONZE, .05)
    R, Hd = c + 1, 3 * s
    for k in range(Hd):
        r = R * math.sqrt(1 - (k / Hd) ** 2)
        for x, z in (m.rrect(c + 1, s) if k == 0 else m.disk(c, c, r)):
            m.put(x, N + k, z, STEEL if (x + z + k) % 7 else STEEL_D, .05)
    # ridge front-to-back
    for z in range(-1, N + 1):
        for x in (int(c) - 1, int(c)):
            ys = [y for y in range(N, N + Hd + 2) if m.has(x, y, z)]
            if ys:
                m.put(x, max(ys) + 1, z, BRONZE, .05)
    # nasal guard
    for y in range(y0 - 2 * s + (1 if s == 1 else 0), y0):
        for x in (int(c) - 1, int(c)):
            m.put(x, y, N, STEEL, .05)
    # horns
    HORN, TIP = C('eee2c4'), C('8a7354')
    def horn(mirror):
        P0 = (-.4, N - 1.6 * s, c + .3 * s)
        P1 = (-4.6 * s, N - 1.4 * s, c + .8 * s)
        P2 = (-4.4 * s, N + 3.4 * s, c + 1.6 * s)
        steps = 120
        for i in range(steps + 1):
            t = i / steps
            p = [(1 - t) ** 2 * P0[j] + 2 * (1 - t) * t * P1[j] + t * t * P2[j] for j in range(3)]
            r = 1.25 * s * (1 - t) + .45 * s * t
            g = min(1, max(0, (t - .45) / .55))
            ring_band = s > 1 and int(t * 9) % 2 == 1 and t < .6
            col = mix(HORN, TIP, g ** 1.3)
            if ring_band: col = mul(col, .9)
            x = p[0] if not mirror else N - p[0]
            m.sphere(x, p[1], p[2], r, col, .03)
    horn(False); horn(True)
    return m


def cowboy(N):
    m = Model(N); s, c = m.s, m.c
    TAN, TAN_D, BAND, SILVER = C('9a6337'), C('7e4f2a'), C('3b261a'), C('d7dde4')
    yb = N - 2 * s
    half = c + 3.2 * s
    for x, z in m.rrect(half, 2.5 * s):
        ex = abs(x + .5 - c)
        lift = 0
        if ex > c + 1.6 * s: lift = 1
        if ex > c + 2.6 * s: lift = 2
        for k in range(lift + 1):
            if k < lift and ex <= c + (1.6 + k) * s: continue
            m.put(x, yb + k, z, TAN_D if k == 0 else TAN, .05)
        # fill under curl so the brim stays one surface
        for k in range(lift):
            m.put(x, yb + k, z, TAN_D, .05)
    for y in range(yb + 1, N):
        for x, z in m.ring(y):
            m.put(x, y, z, BAND, .05)
    H = 3 * s
    for k in range(H):
        hh = c + .9 - .5 * s * (k / H)
        for x, z in m.rrect(hh, 2 * s):
            if k == H - 1 and abs(x + .5 - c) < s * .9 and 0 < z < N - 1:
                continue          # crease on top
            m.put(x, N + k, z, TAN if k > 0 or s > 1 else BAND, .05)
    # crease floor
    for x in range(int(c - s * .9 + .5), int(c + s * .9 + .5)):
        for z in range(1, N - 1):
            m.put(x, N + H - 2, z, TAN_D, .04)
    # band concho
    if s > 1:
        for x in (7, 8):
            for y in (yb + 1, yb + 2):
                m.put(x, y, N + 1, SILVER if (x, y) != (7, yb + 2) else (255, 255, 255), .03)
    else:
        for x in (3, 4):
            m.put(x, N - 1, N, SILVER, .03, over=True)
    return m


def headphones(N):
    m = Model(N); s, c = m.s, m.c
    BANDC, PAD, SHELL, SHELL_L = C('2b2d34'), C('3b3e48'), C('19a99a'), C('6be0cf')
    zs = range(int(c) - s, int(c) + s)
    cy, cz = 3.5 * s, c
    # arc over the top
    prev = None
    for x in range(-1, N + 1):
        u = (x + .5 - c) / (c + 1)
        h = round(1.4 * s * (1 - u ** 4))
        for z in zs:
            m.put(x, N + h, z, BANDC, .05)
            lo = h if prev is None else min(h, prev)
            for k in range(lo, h):
                m.put(x, N + k, z, BANDC, .05)
            if prev is not None:
                for k in range(min(h, prev), max(h, prev)):
                    m.put(x, N + k, z, BANDC, .05)
        prev = h
    # sliders down the sides
    for side in (-1, N):
        for y in range(int(cy + 2.2 * s), N):
            for z in zs:
                m.put(side, y, z, mul(BANDC, 1.2), .04)
    # cups
    r = 2.4 * s
    for mirror in (False, True):
        for d in range(1, 1 + 2 * s):
            x = -d if not mirror else N - 1 + d
            rr = r - (.6 * s if d == 2 * s else 0)
            for yz in m.disk(cy, cz, rr):
                y, z = yz
                if d <= s:
                    col = PAD
                else:
                    edge = (y + .5 - cy) ** 2 + (z + .5 - cz) ** 2 > (rr - .9) ** 2
                    col = SHELL if edge or s == 1 else SHELL_L
                    if s > 1 and d == 2 * s and (y + .5 - cy) ** 2 + (z + .5 - cz) ** 2 < .7 ** 2 * s * s:
                        col = (255, 255, 255)
                m.put(x, y, z, col, .04, emit=(col == SHELL_L))
    return m


def partyhat(N):
    m = Model(N); s, c = m.s, m.c
    PINK, YEL, TEAL, WHITE = C('ff5aa5'), C('ffd23f'), C('22b8c9'), C('fbf7f2')
    R0, H = 2.6 * s, 7 * s
    # frilly base
    for x, z in m.disk(c, c, R0 + .9 * s):
        if (x + .5 - c) ** 2 + (z + .5 - c) ** 2 > (R0 - .2) ** 2:
            ang = math.atan2(z + .5 - c, x + .5 - c)
            m.put(x, N, z, TEAL if int((ang + math.pi) / (2 * math.pi) * 10 * s) % 2 else WHITE, .04)
    for k in range(H):
        t = k / H
        r = R0 * (1 - t) + .3
        cx = c + (1.2 * s if s > 1 else .5) * t ** 1.5
        for x, z in m.disk(cx, c, r):
            ang = math.atan2(z + .5 - c, x + .5 - cx)
            stripe = (k % 2) if s == 1 else int((k / s + ang / (2 * math.pi) * 3) // 1.5) % 2
            col = PINK if stripe else YEL
            if s > 1 and hx(x, k, z, 9) > .965: col = WHITE
            m.put(x, N + k, z, col, .05)
    tipx = c + (1.2 * s if s > 1 else .5)
    m.sphere(tipx, N + H + .8 * s, c, 1.3 * s,
             lambda x, y, z: WHITE if hx(x, y, z, 2) > .25 else C('e9e1d6'), .03) if s > 1 else [
        m.put(x, N + H + yy, z, WHITE, .03) for x in (3, 4) for yy in (0, 1) for z in (3, 4)]
    return m


def halo(N):
    m = Model(N); s, c = m.s, m.c
    G1, G2 = C('ffe37a'), C('fff4c2')
    y = N + 2 * s
    ri, ro = 2.6 * s, 3.8 * s
    for x, z in m.disk(c, c, ro):
        d2 = (x + .5 - c) ** 2 + (z + .5 - c) ** 2
        if d2 >= ri * ri:
            m.put(x, y, z, G1, .03)
            if s > 1: m.put(x, y + 1, z, G2, .03)
    return m


HATS = [crown, tophat, wizard, viking, cowboy, headphones, partyhat, halo]
NAMES = ['crown', 'top_hat', 'wizard_hat', 'viking_helmet', 'cowboy_hat', 'headphones', 'party_hat', 'halo']


# ---------------------------------------------------------------- export
DIRS = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]
QUADS = {  # CCW from outside, unit cube corners
    (1, 0, 0): [(1, 0, 0), (1, 1, 0), (1, 1, 1), (1, 0, 1)],
    (-1, 0, 0): [(0, 0, 0), (0, 0, 1), (0, 1, 1), (0, 1, 0)],
    (0, 1, 0): [(0, 1, 0), (0, 1, 1), (1, 1, 1), (1, 1, 0)],
    (0, -1, 0): [(0, 0, 0), (1, 0, 0), (1, 0, 1), (0, 0, 1)],
    (0, 0, 1): [(0, 0, 1), (1, 0, 1), (1, 1, 1), (0, 1, 1)],
    (0, 0, -1): [(0, 0, 0), (0, 1, 0), (1, 1, 0), (1, 0, 0)],
}

def write_obj(m, path, name):
    """Accessory only, in blocky model units: head cube = (-4,24,-4)..(4,32,4),
    face toward -Z (north). Faces touching the head are removed, so nothing is
    coplanar with the head surface."""
    N, c, u = m.N, m.c, 8 / m.N
    mats, verts, vidx, faces = {}, [], {}, []
    def V(X, Y, Z):
        p = (round(-(X - c) * u, 4), round(24 + Y * u, 4), round(-(Z - c) * u, 4))
        if p not in vidx:
            vidx[p] = len(verts) + 1; verts.append(p)
        return vidx[p]
    for (x, y, z), (col, _) in sorted(m.v.items()):
        key = '%02x%02x%02x' % col
        mats.setdefault(key, col)
        for d in DIRS:
            nx, ny, nz = x + d[0], y + d[1], z + d[2]
            if m.has(nx, ny, nz) or m.inhead(nx, ny, nz):
                continue
            q = [V(x + a, y + b, z + cc) for a, b, cc in QUADS[d]]
            faces.append((key, q))
    with open(path + '.mtl', 'w') as f:
        for k, col in sorted(mats.items()):
            f.write('newmtl c%s\nKd %.4f %.4f %.4f\nKa 0 0 0\nKs 0 0 0\nd 1\nillum 1\n\n' % (k, *(v / 255 for v in col)))
    with open(path + '.obj', 'w') as f:
        f.write('# %s, %dx%d head. 1 unit = 1 pixel; voxel = %g units.\n' % (name, N, N, u))
        f.write('# Head cube sits at (-4,24,-4)-(4,32,4), facing -Z. Faces touching the head are culled.\n')
        f.write('mtllib %s.mtl\no %s\n' % (os.path.basename(path), name))
        for p in verts: f.write('v %g %g %g\n' % p)
        cur = None
        for key, q in sorted(faces, key=lambda t: t[0]):
            if key != cur:
                f.write('usemtl c%s\n' % key); cur = key
            f.write('f %d %d %d %d\n' % tuple(q))
    return len(faces)


def pack_model(m):
    b = bytearray()
    for (x, y, z), (col, emit) in m.v.items():
        b += struct.pack('bbbBBBB', x, y, z, *col, 1 if emit else 0)
    return base64.b64encode(bytes(b)).decode()


def pack_head(N):
    b = bytearray()
    for g in head_faces(N):
        for row in g:
            for col in row:
                b += bytes(col)
    return base64.b64encode(bytes(b)).decode()
