-- EffectPlayer: plays an effect made of plain parts from a recipe (a table of numbers).
--
--   local fx = EffectPlayer.play(recipe, workspace.Sword)   -- a Part to follow, or a CFrame
--   fx:Stop()                                               -- loops play until you stop them
--   EffectPlayer.play(recipe, part, { Scale = 1.5 })        -- options: Scale, Loop, Parent, OnDone
--
-- Call it from a client script. It makes its own parts (Block, Ball, Cylinder, Wedge, CornerWedge in Neon or
-- SmoothPlastic), moves them each frame and clears them away again. Nothing else in your place is touched.
-- It sends nothing, asks the web for nothing and loads no other assets.
--
-- How it works: every piece belongs to a layer of the recipe. Its place, turn, size and color at any moment are
-- worked out from the time and the recipe's seed, so the same recipe always looks the same.
local EffectPlayer = {}

local TAU, M = math.pi * 2, 2147483647
local sin, cos, sqrt, exp, floor, abs = math.sin, math.cos, math.sqrt, math.exp, math.floor, math.abs
local min, max, atan2 = math.min, math.max, math.atan2

local function rnd(a, b, c, d)
	local h = (a * 7919 + b * 104729 + c * 1299709 + d * 15485863 + 12345) % M
	for _ = 1, 4 do h = (h * ((h % 32749) + 16807) + 12043) % M end
	return h / M
end
local function lerp(a, b, u) return a + (b - a) * u end
local function clamp(x, a, b) if x < a then return a elseif x > b then return b end return x end
local function smooth(u) if u <= 0 then return 0 elseif u >= 1 then return 1 end return u * u * (3 - 2 * u) end

local EASE = {
	lin = function(u) return u end,
	in2 = function(u) return u * u end,
	in3 = function(u) return u * u * u end,
	out2 = function(u) return 1 - (1 - u) * (1 - u) end,
	out3 = function(u) return 1 - (1 - u) * (1 - u) * (1 - u) end,
	out5 = function(u) return 1 - (1 - u) ^ 5 end,
	io = smooth,
	back = function(u) local v = u - 1; return 1 + 2.4 * v * v * v + 1.4 * v * v end,
	hump = function(u) return sin(math.pi * u) end,
}
local function K(k, u)
	local ty = type(k)
	if ty == "number" then return k end
	if ty == "string" then return EASE[k](clamp(u, 0, 1)) end
	if u <= k[1] then return k[2] end
	for i = 3, #k, 2 do
		if u < k[i] then return lerp(k[i - 1], k[i + 1], smooth((u - k[i - 2]) / (k[i] - k[i - 2]))) end
	end
	return k[#k]
end

local function qmul(ax, ay, az, aw, bx, by, bz, bw)
	return aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx,
		aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz
end
local function qaxis(x, y, z, a) local s = sin(a / 2); return x * s, y * s, z * s, cos(a / 2) end
local function qrot(x, y, z, w, a, b, c)
	local tx, ty, tz = 2 * (y * c - z * b), 2 * (z * a - x * c), 2 * (x * b - y * a)
	return a + w * tx + y * tz - z * ty, b + w * ty + z * tx - x * tz, c + w * tz + x * ty - y * tx
end
local function qalong(dx, dy, dz)
	local l = sqrt(dx * dx + dy * dy + dz * dz)
	if l < 1e-6 then return 0, 0, 0, 1 end
	local y = dy / l
	if y < -0.99999 then return 1, 0, 0, 0 end
	local w, x, z = 1 + y, dz / l, -dx / l
	local m = sqrt(x * x + z * z + w * w)
	return x / m, 0, z / m, w / m
end
local function qblend(ax, ay, az, aw, bx, by, bz, bw, u)
	local s = (ax * bx + ay * by + az * bz + aw * bw < 0) and -1 or 1
	local x, y, z, w = lerp(ax, bx * s, u), lerp(ay, by * s, u), lerp(az, bz * s, u), lerp(aw, bw * s, u)
	local m = sqrt(x * x + y * y + z * z + w * w)
	return x / m, y / m, z / m, w / m
end

--DEFAULTS--
local DEFMETA = { __index = DEF }

function EffectPlayer.prepare(recipe) -- fills in the settings a recipe leaves out
	for _, l in ipairs(recipe.layers) do
		if getmetatable(l) == nil then setmetatable(l, DEFMETA) end
	end
	return recipe
end

local function anchorAt(a, t, T, st)
	if not a then return 0, 0, 0 end
	if a.type == "go" then
		local e = K(a.e, clamp((t - a.t0) / (a.t1 - a.t0), 0, 1))
		return lerp(a.a[1], a.b[1], e), lerp(a.a[2], a.b[2], e) + a.h * 4 * e * (1 - e), lerp(a.a[3], a.b[3], e)
	end
	local p = t / T
	local g, r = TAU * (a.turns * p + a.ph + st), a.r + a.rv * sin(TAU * (a.rn * p + st))
	return r * cos(g), a.y + a.yv * sin(TAU * (a.yn * p + st + 0.25)), r * sin(g)
end

-- e: S, li, id (random stream), f, st, fl (resting height)
local function pathAt(L, e, u, age)
	local S, li, id = e.S, e.li, e.id
	if L.path == "cyl" then
		local pick = rnd(S, li, id, 1)
		if L.disc ~= 0 then pick = sqrt(pick) end
		local r0 = lerp(L.r0[1], L.r0[2], pick)
		local r1 = L.r1 and lerp(L.r1[1], L.r1[2], pick) or r0
		local y0 = lerp(L.y0[1], L.y0[2], rnd(S, li, id, 2))
		local y1 = L.y1 and lerp(L.y1[1], L.y1[2], rnd(S, li, id, 3)) or y0
		local a = TAU * (L.a0 + e.f * L.arc + e.st + (rnd(S, li, id, 4) - 0.5) * L.aj) + lerp(L.w[1], L.w[2], rnd(S, li, id, 5)) * K(L.ak, u)
		local r, y = lerp(r0, r1, K(L.rk, u)) + e.f * L.fr, lerp(y0, y1, K(L.yk, u)) + e.f * L.fy
		local x, z = r * cos(a), r * sin(a)
		if L.sway ~= 0 then
			local s = L.sway * smooth(u * 2.5)
			x = x + s * sin(TAU * (L.swayN * u + rnd(S, li, id, 6)))
			z = z + s * sin(TAU * (L.swayN * 0.8 * u + rnd(S, li, id, 7)))
		end
		return x, y, z
	end
	local a = TAU * (L.a0 + e.f * L.arc + e.st + (rnd(S, li, id, 4) - 0.5) * L.aj)
	local r0, vo = lerp(L.r0[1], L.r0[2], rnd(S, li, id, 1)), lerp(L.vo[1], L.vo[2], rnd(S, li, id, 5))
	local d = L.drag > 0 and (1 - exp(-L.drag * age)) / L.drag or age
	local y = L.box[2] * (rnd(S, li, id, 9) * 2 - 1) + lerp(L.y0[1], L.y0[2], rnd(S, li, id, 2))
	local v, t, h = lerp(L.vy[1], L.vy[2], rnd(S, li, id, 3)), age, r0 + vo * d
	if L.bounce > 0 then
		for b = 0, 3 do
			local hit = (v + sqrt(max(0, v * v + 2 * L.g * (y - e.fl)))) / L.g
			if t < hit or b == 3 then
				if b == 3 then y = e.fl; v = 0; t = 0 end
				break
			end
			t = t - hit; v = (L.g * hit - v) * L.bounce; y = e.fl
		end
	end
	y = y + v * t - 0.5 * L.g * t * t
	return h * cos(a) + L.box[1] * (rnd(S, li, id, 8) * 2 - 1), y, h * sin(a) + L.box[3] * (rnd(S, li, id, 10) * 2 - 1)
end

local function restTime(L, e)
	local y = L.box[2] * (rnd(e.S, e.li, e.id, 9) * 2 - 1) + lerp(L.y0[1], L.y0[2], rnd(e.S, e.li, e.id, 2))
	local v, s = lerp(L.vy[1], L.vy[2], rnd(e.S, e.li, e.id, 3)), 0
	for _ = 1, 3 do
		local hit = (v + sqrt(max(0, v * v + 2 * L.g * (y - e.fl)))) / L.g
		s = s + hit; v = (L.g * hit - v) * L.bounce; y = e.fl
	end
	return s
end

local function boltPt(L, S, li, st, j, p)
	local u, id = j / L.segs, 1000 + st * 64 + j
	local ax, ay, az, bx, by, bz = L.from[1], L.from[2], L.from[3], L.to[1], L.to[2], L.to[3]
	local sph = L.sph ~= 0
	if sph then
		local th = TAU * (rnd(S, li, st, 901) + L.sphTurn * p * (st % 2 == 1 and -1 or 1))
		local y = rnd(S, li, st, 902) * 1.6 - 0.8
		local q, yy = sqrt(1 - y * y), y + 0.18 * sin(TAU * (p + rnd(S, li, st, 903)))
		bx, by, bz = L.to[1] + L.sph * q * cos(th), L.to[2] + L.sph * yy, L.to[3] + L.sph * q * sin(th)
	elseif st > 0 then
		local k, g = 1 + (st * 2 - 1) % (L.segs - 2), TAU * (st * 0.382 + rnd(S, li, st, 904) * 0.2)
		ax, ay, az = boltPt(L, S, li, 0, k, p)
		bx, by, bz = ax + L.br * cos(g), ay - L.br * 0.75, az + L.br * sin(g)
	end
	local A = L.amp * ((st > 0 and not sph) and 0.45 or 1) * sin(math.pi * clamp(u, 0, 1))
	local function wob(d, k) return (rnd(S, li, id, d) * 2 - 1) + L.wob * sin(TAU * (k * p + rnd(S, li, id, d + 5))) end
	return lerp(ax, bx, u) + A * wob(1, L.wn), lerp(ay, by, u) + A * 0.35 * wob(2, L.wn + 1), lerp(az, bz, u) + A * wob(3, L.wn)
end

local function mixCol(P, idx, v)
	local n = #idx - 1
	local x = clamp(v, 0, 1) * n
	local i = min(floor(x), max(n - 1, 0))
	local a, b, k = P[idx[i + 1] + 1], P[idx[min(i + 1, n) + 1] + 1], x - i
	return lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)
end

-- Fills out[1..parts]. Each entry: on, x y z, qx qy qz qw, sx sy sz, r g b, tr
function EffectPlayer.sample(rec, time, out)
	local T, t, k0, SC = rec.dur, time * (rec.speed or 1), 0, rec.scale or 1
	if rec.loop then t = t % T end
	for li0, L in ipairs(rec.layers) do
		local li, S, P = li0 - 1, rec.seed, rec.pal
		local per, env = floor(L.n / L.strands), K(L.env, t / T)
		local ax, ay, az, aw = qaxis(0, 1, 0, L.yaw * TAU + L.turn * TAU * t / T)
		ax, ay, az, aw = qmul(ax, ay, az, aw, qaxis(0, 0, 1, L.bank * TAU))
		local fx, fy, fz, fw = qmul(ax, ay, az, aw, qaxis(1, 0, 0, L.pitch * TAU))
		local whole = L.arc % 1 == 0 and L.path ~= "bolt" and L.path ~= "grid" and L.order ~= "seq"
		for i = 0, L.n - 1 do
			k0 = k0 + 1
			local part = out[k0]
			if not part then part = {}; out[k0] = part end
			part.on = false
			local st, fi = floor(i / per), i % per
			local f = per > 1 and fi / (whole and per or per - 1) or 0
			local c, birth, age, live = 0, 0, 0, st < L.strands
			if L.cyc > 0 then
				local D = T / L.cyc
				local ph = (L.order == "seq" and f * (per - 1) / per or (i + rnd(S, li, i, 77) * 0.9) / L.n * 0.99999) * (L.spread > 0 and L.spread or 1) + L.t0
				local x = t / D - ph
				local k = floor(x)
				c = k % L.cyc; age = (x - k) * D; birth = ((k + ph) * D) % T
			else
				birth = L.t0 + L.spread * (L.order == "seq" and f or L.order == "ctr" and abs(f * 2 - 1) or rnd(S, li, i, 77))
				if L.path == "bolt" and st > 0 and L.sph == 0 then
					birth = L.t0 + L.spread * ((1 + (st * 2 - 1) % (L.segs - 2)) / L.segs + f * 0.6)
				end
				age = t - birth
			end
			local id = i + c * 512
			local life = lerp(L.life[1], L.life[2], rnd(S, li, id, 20))
			if live and age >= 0 and age < life then
				local u = age / life
				local base = lerp(L.size[1], L.size[2], rnd(S, li, id, 21))
				local s0 = base * K(L.sk, u) * K(L.sf, f) * env
				local sx = s0 * L.dim[1] * (1 + L.jit * (rnd(S, li, id, 22) * 2 - 1))
				local sy = s0 * L.dim[2] * (1 + L.jit * (rnd(S, li, id, 23) * 2 - 1)) * K(L.syk, u)
				local sz = s0 * L.dim[3] * (1 + L.jit * (rnd(S, li, id, 24) * 2 - 1))
				local e = { S = S, li = li, id = id, f = f, st = st / L.strands, fl = L.path == "bal" and L.floor + 0.45 * base * L.dim[2] - L.at[2] or 0 }
				local x, y, z, qx, qy, qz, qw = 0, 0, 0, 0, 0, 0, 1
				local cv = L.colBy == "f" and f or u
				if L.path == "bolt" then
					local px, py, pz = boltPt(L, S, li, st, fi, t / T)
					local ex, ey, ez = boltPt(L, S, li, st, fi + 1, t / T)
					local dx, dy, dz = ex - px, ey - py, ez - pz
					x, y, z = px + dx / 2, py + dy / 2, pz + dz / 2
					qx, qy, qz, qw = qalong(dx, dy, dz)
					sy = sqrt(dx * dx + dy * dy + dz * dz) + s0 * 0.7
					if st > 0 and L.sph == 0 then sx = sx * 0.6; sz = sz * 0.6 end
				elseif L.path == "grid" then
					x = (fi % L.nx - (L.nx - 1) / 2) * L.gap
					z = (floor(fi / L.nx) - (L.nx - 1) / 2) * L.gap
					local r = sqrt(x * x + z * z)
					if r > L.gr then live = false else
						local h = 0
						for _, w in ipairs(L.waves) do
							h = h + w[1] * sin(TAU * ((w[2] ~= 0 and r or 0) * w[3] + x * w[4] + z * w[5] - w[6] * (L.cyc > 0 and t / T or age))) * (w[7] ~= 0 and exp(-w[7] * r) or 1)
						end
						local hk, sk = h * K(L.wk, u), K(L.sk, u)
						sx = L.gap * L.fill * sk; sz = sx
						sy = max(0.05, (L.base + hk) * K(L.gk, r / L.gr)) * sk
						y = sy / 2; cv = (hk / L.wmax + 1) / 2
					end
				else
					x, y, z = pathAt(L, e, u, age)
					local lx, ly, lz, lw = 0, 0, 0, 1
					if L.roll ~= 0 then lx, ly, lz, lw = qaxis(0, 1, 0, rnd(S, li, id, 30) * TAU) end
					if L.rot == "tumble" then
						local yy, g = rnd(S, li, id, 31) * 2 - 1, rnd(S, li, id, 32) * TAU
						local m, w = sqrt(1 - yy * yy), lerp(L.spin[1], L.spin[2], rnd(S, li, id, 33))
						local ang = rnd(S, li, id, 34) * TAU + w * (L.drag > 0 and (1 - exp(-L.drag * age)) / L.drag or age)
						local bx, by, bz, bw = qaxis(m * cos(g), yy, m * sin(g), ang)
						qx, qy, qz, qw = qmul(bx, by, bz, bw, lx, ly, lz, lw)
						if L.path == "bal" and L.bounce > 0 then
							qx, qy, qz, qw = qblend(qx, qy, qz, qw, lx, ly, lz, lw, smooth((age / restTime(L, e) - 0.45) / 0.55))
						end
					elseif L.rot == "up" then
						qx, qy, qz, qw = qmul(lx, ly, lz, lw, qaxis(0, 1, 0, lerp(L.spin[1], L.spin[2], rnd(S, li, id, 33)) * age))
					elseif L.rot == "out" then
						local bx, by, bz, bw = qaxis(0, 1, 0, -atan2(z, x))
						bx, by, bz, bw = qmul(bx, by, bz, bw, qaxis(0, 0, 1, -lerp(L.tilt[1], L.tilt[2], rnd(S, li, id, 35))))
						bx, by, bz, bw = qmul(bx, by, bz, bw, lx, ly, lz, lw)
						qx, qy, qz, qw = qmul(bx, by, bz, bw, qaxis(0, 1, 0, lerp(L.spin[1], L.spin[2], rnd(S, li, id, 33)) * age))
					elseif L.rot == "disc" then
						qx, qy, qz, qw = qaxis(0, 0, 1, math.pi / 2)
					else
						local h = 0.004
						local px, py, pz = pathAt(L, e, max(0, u - h), max(0, age - h * life))
						local ex, ey, ez = pathAt(L, e, u + h, age + h * life)
						local dx, dy, dz = ex - px, ey - py, ez - pz
						local bx, by, bz, bw = qalong(dx, dy, dz)
						qx, qy, qz, qw = qmul(bx, by, bz, bw, lx, ly, lz, lw)
						if L.stretch ~= 0 then sy = sy * (1 + min(3, L.stretch * sqrt(dx * dx + dy * dy + dz * dz) / (2 * h * life))) end
					end
				end
				if live and max(sx, sy, sz) >= 0.04 and min(sx, sy, sz) > 0.004 then
					x, y, z = qrot(fx, fy, fz, fw, x, y, z)
					qx, qy, qz, qw = qmul(fx, fy, fz, fw, qx, qy, qz, qw)
					local ox, oy, oz = anchorAt(L.anchor, (L.bornOn and L.bornOn ~= 0) and birth or t, T, st / L.strands)
					if L.shape == "ball" then local m = min(sx, sy, sz); sx, sy, sz = m, m, m end
					part.on = true
					part.x, part.y, part.z = (x + ox + L.at[1]) * SC, (y + oy + L.at[2]) * SC, (z + oz + L.at[3]) * SC
					part.qx, part.qy, part.qz, part.qw = qx, qy, qz, qw
					part.sx, part.sy, part.sz = sx * SC, sy * SC, sz * SC
					part.r, part.g, part.b = mixCol(P, L.col, cv + (rnd(S, li, id, 40) - 0.5) * L.cj)
					part.tr = K(L.tr, u)
				end
			end
		end
	end
	return out
end

-- ---------------------------------------------------------------- Roblox side
local SHAPE = { block = "Block", ball = "Ball", cylinder = "Cylinder", wedge = "Wedge", corner = "CornerWedge" }

-- Effects are drawn facing the front of the Part or CFrame they are played at.
function EffectPlayer.play(recipe, where, options)
	options = options or {}
	EffectPlayer.prepare(recipe)
	local RunService = game:GetService("RunService")
	local scale = options.Scale or 1
	local loop = options.Loop
	if loop == nil then loop = recipe.loop end
	local length = recipe.dur / (recipe.speed or 1)

	local folder = Instance.new("Folder")
	folder.Name = "VFX_" .. recipe.name
	folder.Parent = options.Parent or workspace

	-- Parts are borrowed while a piece is showing and handed on after, so far fewer are made.
	local kind = {}
	for _, L in ipairs(recipe.layers) do
		for _ = 1, L.n do kind[#kind + 1] = L end
	end
	local spare, using, made = {}, {}, 0
	local function borrow(L)
		local key = L.shape .. L.mat
		local pool = spare[key]
		if not pool then pool = {}; spare[key] = pool end
		local rec = pool[#pool]
		if rec then pool[#pool] = nil; return rec end
		local p = Instance.new("Part")
		p.Anchored = true
		p.CanCollide = false
		p.CanTouch = false
		p.CanQuery = false
		p.Massless = true
		p.CastShadow = L.mat ~= "neon"
		p.Shape = Enum.PartType[SHAPE[L.shape]]
		p.Material = L.mat == "neon" and Enum.Material.Neon or Enum.Material.SmoothPlastic
		p.TopSurface = Enum.SurfaceType.Smooth
		p.BottomSurface = Enum.SurfaceType.Smooth
		p.Parent = folder
		made = made + 1
		return { part = p, key = key, sx = 0, sy = 0, sz = 0, r = -1, g = -1, b = -1, tr = -1 }
	end

	local state, moveParts, moveTo, now, playing = {}, {}, {}, 0, true
	local handle = { Folder = folder }
	local front = CFrame.Angles(0, math.pi, 0)
	local conn
	function handle:PartsMade() return made end
	function handle:Stop()
		if not playing then return end
		playing = false
		conn:Disconnect()
		folder:Destroy()
	end

	local function step(dt)
		now = now + dt
		if not loop and now >= length then
			handle:Stop()
			if options.OnDone then options.OnDone() end
			return
		end
		local origin = (typeof(where) == "CFrame" and where or where.CFrame) * front
		EffectPlayer.sample(recipe, now % length, state)
		for i, s in ipairs(state) do -- first hand back what just ended
			local h = using[i]
			if h and not s.on then
				using[i] = nil
				if h.tr ~= 1 then h.tr = 1; h.part.Transparency = 1 end
				local pool = spare[h.key]
				pool[#pool + 1] = h
			end
		end
		local n = 0
		for i, s in ipairs(state) do
			if s.on then
				local h = using[i]
				if not h then h = borrow(kind[i]); using[i] = h end
				local p = h.part
				n = n + 1
				moveParts[n] = p
				moveTo[n] = origin * CFrame.new(s.x * scale, s.y * scale, s.z * scale, s.qx, s.qy, s.qz, s.qw)
				-- resizing and recoloring cost more than moving, so skip changes nobody can see
				local lim = 0.015 * max(s.sx, s.sy, s.sz) + 0.005
				if abs(h.sx - s.sx) > lim or abs(h.sy - s.sy) > lim or abs(h.sz - s.sz) > lim then
					h.sx, h.sy, h.sz = s.sx, s.sy, s.sz
					p.Size = Vector3.new(s.sx * scale, s.sy * scale, s.sz * scale)
				end
				if abs(h.r - s.r) + abs(h.g - s.g) + abs(h.b - s.b) > 0.02 then
					h.r, h.g, h.b = s.r, s.g, s.b
					p.Color = Color3.new(s.r, s.g, s.b)
				end
				if h.tr ~= s.tr then h.tr = s.tr; p.Transparency = s.tr end
			end
		end
		for i = n + 1, #moveParts do moveParts[i] = nil; moveTo[i] = nil end
		workspace:BulkMoveTo(moveParts, moveTo, Enum.BulkMoveMode.FireCFrameChanged)
	end
	conn = RunService.PreRender:Connect(step)
	return handle
end

return EffectPlayer
