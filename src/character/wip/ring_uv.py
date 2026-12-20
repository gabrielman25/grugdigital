# Shared by the build and its check: where a point on a part's ring falls in the Roblox template.
# a, b: the point across the slice, scaled so the slice's box is -1..1 (torso / legs: a = x, b = y with y<0 = front;
# arms: a = y (front <0), b = z (up >0)). Returns (side, u) with u 0..1 inside that side's rectangle.
def side_of(kind, a, b):
    m = max(abs(a), abs(b), 1e-9); a, b = a / m, b / m
    if kind in ('torso', 'rleg', 'lleg'):
        if abs(b) >= abs(a): return ('F', (a + 1) / 2) if b < 0 else ('B', (1 - a) / 2)
        return ('L', (b + 1) / 2) if a > 0 else ('R', (1 - b) / 2)
    # arms in T-pose along x: a = y (front/back), b = z (top/bottom)
    r = kind == 'rarm'; y, z = (a + 1) / 2, (b + 1) / 2
    if abs(a) >= abs(b): return ('F', 1 - z if r else z) if a < 0 else ('B', z if r else 1 - z)
    if b > 0: return ('R', 1 - y) if r else ('L', y)
    return ('L', y) if r else ('R', 1 - y)
def u_on(kind, side, a, b):
    """u for a point forced onto a given side (for faces across the strip's seam): clamped"""
    m = max(abs(a), abs(b), 1e-9); a, b = a / m, b / m
    if kind in ('torso', 'rleg', 'lleg'):
        u = {'F': (a + 1) / 2, 'B': (1 - a) / 2, 'L': (b + 1) / 2, 'R': (1 - b) / 2}[side]
    else:
        r = kind == 'rarm'; y, z = (a + 1) / 2, (b + 1) / 2
        u = {'F': 1 - z if r else z, 'B': z if r else 1 - z}.get(side)
        if u is None: u = (1 - y) if side == 'R' else y
    return min(1, max(0, u))
