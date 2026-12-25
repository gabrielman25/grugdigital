"""Runs EffectPlayer.lua in a plain Lua 5.2 interpreter (lupa) and compares every number with core.js,
then runs play() against stand-in Roblox objects. compare.py exportdir numbersdir ids..."""
import json, sys, lupa.lua52 as lupa, xml.etree.ElementTree as ET
exp, num, ids = sys.argv[1], sys.argv[2], sys.argv[3:]
TS = [0, .37, .81, 1.03, 1.27, 1.6, 2.11, 2.6, 3.3, 3.93]
MOCK = '''
local conns = {}
local calls = { move = 0, size = 0, color = 0, tr = 0, parts = 0, destroyed = 0 }
local function obj(cls) local d = { ClassName = cls }
  return setmetatable({}, { __index = function(_, k) if k == "Destroy" then return function() calls.destroyed = calls.destroyed + 1 end end return d[k] end,
    __newindex = function(_, k, v) if k == "Size" then calls.size = calls.size + 1 elseif k == "Color" then calls.color = calls.color + 1 elseif k == "Transparency" then calls.tr = calls.tr + 1 end d[k] = v end }) end
Instance = { new = function(c) assert(c == "Part" or c == "Folder", "not a standard part: " .. c) if c == "Part" then calls.parts = calls.parts + 1 end return obj(c) end }
local OK = { ["PartType.Block"]=1, ["PartType.Ball"]=1, ["PartType.Cylinder"]=1, ["PartType.Wedge"]=1, ["PartType.CornerWedge"]=1, ["Material.Neon"]=1, ["Material.SmoothPlastic"]=1, ["SurfaceType.Smooth"]=1, ["BulkMoveMode.FireCFrameChanged"]=1 }
Enum = setmetatable({}, { __index = function(_, a) return setmetatable({}, { __index = function(_, b) local n = a .. "." .. b assert(OK[n], "not standard: " .. n) return n end }) end })
Vector3 = { new = function(...) return { ... } end }  Color3 = Vector3
local cf = {} cf.__mul = function(a, b) return b end
CFrame = { new = function(...) return setmetatable({ ... }, cf) end, Angles = function(...) return setmetatable({ ... }, cf) end }
typeof = function(v) return getmetatable(v) == cf and "CFrame" or type(v) end
workspace = { BulkMoveTo = function(_, p, c) assert(#p == #c, "lists differ") calls.move = calls.move + #p end }
game = { GetService = function() return { PreRender = { Connect = function(_, f) conns[#conns + 1] = f return { Disconnect = function() conns = {} end } end } } end }
function run(V, rec, secs) V.play(rec, CFrame.new(0,0,0)) local n = 0 for _ = 1, secs * 60 do for _, f in ipairs(conns) do f(1/60) end n = n + 1 end return calls, #conns end
'''
def one(i):
    L = lupa.LuaRuntime(unpack_returned_tuples=True)
    root = ET.parse(f'{exp}/{i}.rbxmx').getroot()
    assert root.tag == 'roblox' and root.get('version') == '4'
    refs = [x.get('referent') for x in root.iter('Item')]; assert len(set(refs)) == len(refs) == 5
    src = {x.find("Properties/string[@name='Name']").text: x.find("Properties/ProtectedString[@name='Source']").text for x in root.iter('Item') if x.get('class') in ('ModuleScript', 'Script')}
    L.compile(src['Play'])                                  # the sources inside the file parse
    V, rec = L.execute(src['EffectPlayer']), L.execute(src['Recipe'])
    V.prepare(rec); js = json.load(open(f'{num}/{i}.json')); k = 0; worst = 0; live = 0
    for t in TS:
        o = V.sample(rec, t, L.table())
        for j in range(1, len(o) + 1):
            p, q = o[j], js[k]; k += 1
            assert bool(p.on) == bool(q), (i, t, j)
            if q:
                live += 1; a = [p.x, p.y, p.z, p.qx, p.qy, p.qz, p.qw, p.sx, p.sy, p.sz, p.r, p.g, p.b, p.tr]
                if sum(a[n] * q[n] for n in range(3, 7)) < 0: a[3:7] = [-v for v in a[3:7]]  # q and -q are the same turn
                worst = max(worst, max(abs(x - y) for x, y in zip(a, q)))
    assert k == len(js)
    secs = 8 if rec.loop else rec.dur / rec.speed + .2
    L.execute(MOCK); c, left = L.globals().run(V, rec, secs); fr = secs * 60
    return i, live, worst, c.parts, c.move / fr, c.size / fr, c.color / fr, left, bool(rec.loop)
if __name__ == '__main__':
    from multiprocessing import Pool
    print('id           parts compared  biggest difference | parts  moved/frame resized/frame recolored/frame  ended')
    with Pool(4) as p:
        for r in p.imap(one, ids): print(f'{r[0]:12} {r[1]:8}  {r[2]:.1e}          | {r[3]:4}  {r[4]:6.0f} {r[5]:8.0f} {r[6]:8.0f}        {"loops on" if r[8] and r[7] else "yes" if not r[7] and not r[8] else "WRONG"}')
