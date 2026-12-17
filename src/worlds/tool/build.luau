-- %TITLE%
-- 1. Studio > File > Import each .glb in the kits folder (%KITS%). Leave the scale unit on Stud.
-- 2. Put the imported models in ServerStorage.
-- 3. Paste this into the Command Bar to build the map in your place, or keep it as a Script in ServerScriptService.
-- If pieces face the wrong way, set TURN to 180 and run it again: it replaces the last build.
local TURN, AT = 0, Vector3.new(0, 0, 0)

local NAMES = %NAMES%
local MID = %MID% -- the middle of each piece, measured from its own origin
local ZONES = %ZONES%
local MOVERS = %MOVERS%

local RunService = game:GetService("RunService")
local store = game:GetService("ServerStorage")
local found = {}
for _, d in store:GetDescendants() do
	if d:IsA("MeshPart") then found[d.Name] = d end
end
local fix = CFrame.Angles(0, math.rad(TURN), 0)
local missing = {}
local HURTS = {Props_Spike_Patch = true, Props_Fire_Jet = true}
local function deadly(part)
	if not RunService:IsRunning() then return end
	part.Touched:Connect(function(hit)
		local human = hit.Parent and hit.Parent:FindFirstChildOfClass("Humanoid")
		if human then human.Health = 0 end
	end)
end
local function copy(i, cf, parent)
	local src = found[NAMES[i]]
	if not src then missing[NAMES[i]] = true return end
	local p, m = src:Clone(), MID[i]
	p.Anchored = true
	p.CFrame = cf * CFrame.new(m[1], m[2], m[3]) * fix
	p.Parent = parent
	if HURTS[p.Name] then deadly(p) end
	return p
end

local old = workspace:FindFirstChild("Block World")
if old then old:Destroy() end
local map = Instance.new("Folder")
map.Name = "Block World"
local base = CFrame.new(AT)
for _, zone in ZONES do
	local folder = Instance.new("Folder")
	folder.Name = zone.name
	folder.Parent = map
	for piece in zone.data:gmatch("[^;]+") do
		local v = piece:split(",") -- piece, x and z in steps of 7.5 studs, quarter turns, height in studs if not 0
		local i = tonumber(v[1])
		local at = base * CFrame.new(tonumber(v[2]) * 7.5, tonumber(v[5]) or 0, tonumber(v[3]) * 7.5) * CFrame.Angles(0, tonumber(v[4]) * math.pi / 2, 0)
		copy(i, at, folder)
		if NAMES[i]:find("_Pool") or NAMES[i]:find("_Step_") or NAMES[i]:find("_Bridge") then -- falling in is deadly
			local pool = Instance.new("Part")
			local side = NAMES[i]:find("_Pool_Large") and 45 or 15
			pool.Name = "Pool"
			pool.Size = Vector3.new(side, 0.5, side)
			pool.CFrame = at * CFrame.new(0, 2.4, 0)
			pool.Anchored = true
			pool.CanCollide = false
			pool.Transparency = 1
			pool.Parent = folder
			deadly(pool)
		end
	end
end

-- moving pieces
local live = {}
if #MOVERS > 0 then
	local folder = Instance.new("Folder")
	folder.Name = "Moving"
	folder.Parent = map
	for _, m in MOVERS do
		local cf = base * CFrame.new(m.at[1], m.at[2], m.at[3]) * CFrame.Angles(0, m.r * math.pi / 2, 0)
		local part = copy(m.n, cf, folder)
		if part and m.k then
			local c = MID[m.n]
			table.insert(live, {m = m, cf = cf, part = part, mid = CFrame.new(c[1], c[2], c[3]) * fix})
			if m.hurts then deadly(part) end
		end
	end
end
map.Parent = workspace
for name in missing do warn("Block World: no piece called " .. name .. " in ServerStorage. Import its kit first.") end

local function ease(x) return 0.5 - 0.5 * math.cos(2 * math.pi * x) end
local function pose(m, t)
	local x = (t / m.T + m.ph) % 1
	local k, h, d = m.k, m.h, m.d
	if k == "slide" then
		local e = ease(x)
		local p = Vector3.new(d[1] * e, d[2] * e, d[3] * e)
		if not m.sp then return CFrame.new(p) end
		local rot = CFrame.Angles(0, 0, -t / m.sp * 2 * math.pi)
		return CFrame.new(p + Vector3.new(0, h / 2, 0)) * rot * CFrame.new(0, -h / 2, 0)
	elseif k == "crush" then
		local e = x < 0.12 and 1 - (x / 0.12) ^ 2 or x < 0.34 and 0 or x < 0.85 and (x - 0.34) / 0.51 or 1
		return CFrame.new(0, d[2] * e, 0)
	elseif k == "spin" then return CFrame.Angles(0, x * 2 * math.pi, 0)
	elseif k == "swing" then
		return CFrame.new(0, h, 0) * CFrame.Angles(0, 0, math.sin(x * 2 * math.pi) * math.rad(m.a)) * CFrame.new(0, -h, 0)
	elseif k == "roll" then
		local z = d[3] * ease(x)
		local a = z / (h / 2)
		local up = m.sq and math.abs(math.sin(a)) + math.abs(math.cos(a)) or 1 -- a square thing rolls over its corners
		return CFrame.new(0, h / 2 * up, z) * CFrame.Angles(a, 0, 0) * CFrame.new(0, -h / 2, 0)
	elseif k == "loop" then
		local p, total = m.p, 0
		for i = 1, #p do local q = p[i % #p + 1] total += math.sqrt((q[1] - p[i][1]) ^ 2 + (q[2] - p[i][2]) ^ 2) end
		local s = x * total
		for i = 1, #p do
			local a, b = p[i], p[i % #p + 1]
			local l = math.sqrt((b[1] - a[1]) ^ 2 + (b[2] - a[2]) ^ 2)
			if s <= l or i == #p then local f = l > 0 and s / l or 0 return CFrame.new(a[1] + (b[1] - a[1]) * f, 0, a[2] + (b[2] - a[2]) * f) end
			s -= l
		end
	elseif k == "orbit" then return CFrame.new(math.cos(x * 2 * math.pi) * m.R, 0, math.sin(x * 2 * math.pi) * m.R)
	elseif k == "pop" then
		return CFrame.new(0, 3 * (x < 0.42 and -0.02 or x < 0.5 and 0.22 or x < 0.54 and 0.22 + (x - 0.5) / 0.04 * 0.78 or x < 0.92 and 1 or 1 - (x - 0.92) / 0.08 * 1.02), 0)
	elseif k == "fall" then
		local f = x < 0.65 and 0 or x < 0.85 and ((x - 0.65) / 0.2) ^ 2 or 0
		return CFrame.new(x > 0.55 and x < 0.65 and math.sin(t * 60) * 0.12 or 0, -f * 16, 0)
	end
	return CFrame.identity
end
if #live > 0 and RunService:IsRunning() then
	RunService.Heartbeat:Connect(function(dt)
		local t = workspace:GetServerTimeNow() % 3600
		for _, v in live do
			local cf = v.cf * pose(v.m, t) * v.mid
			if v.m.ride then v.part.AssemblyLinearVelocity = (cf.Position - v.part.Position) / math.max(dt, 1e-3) end -- carries whoever stands on it
			v.part.CFrame = cf
		end
	end)
end
