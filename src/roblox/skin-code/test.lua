-- dry run of Shop.lua with a pretend Roblox: texlua test.lua
local NOW = 495000 * 3600 + 59 * 60
local function run(studio, product, storeWorks)
	local sent, data, conn = {}, {}, {}
	local function sig(n) return { Connect = function(_, f) conn[n] = f end } end
	local remote = { FireClient = function(_, p, ...) table.insert(sent, { ... }) end, OnServerEvent = sig("remote") }
	local V = {} V.__sub = function(a, b) return setmetatable({ Magnitude = math.abs(a.x - b.x) }, V) end
	local root = { Position = setmetatable({ x = 0 }, V) }
	local at, tick = {}, nil
	local P = { UserId = 7, Character = { FindFirstChild = function() return root end }, SetAttribute = function(_, k, v) at[k] = v end }
	local MPS = { PromptProductPurchase = function(_, p, id) table.insert(sent, { "prompt", id }) end }
	local store = { GetAsync = function(_, k) return data[k] end, SetAsync = function(_, k, v) if not storeWorks then error("no") end data[k] = v end }
	local S = { Players = { GetPlayers = function() return { P } end, GetPlayerByUserId = function(_, id) return id == 7 and P or nil end, PlayerRemoving = sig("leave") },
		RunService = { IsStudio = function() return studio end }, MarketplaceService = MPS,
		DataStoreService = { GetDataStore = function() if not storeWorks then error("unpublished") end return store end },
		ReplicatedStorage = { WaitForChild = function() return remote end } }
	local any; any = setmetatable({}, { __index = function() return any end, __call = function() return any end })
	local obj = function() return setmetatable({ Triggered = sig("prompt") }, { __newindex = rawset }) end
	local clock = NOW
	local env = setmetatable({ game = { GetService = function(_, n) return S[n] end }, script = { WaitForChild = function() return "m" end },
		require = function() return dofile("SkinCode.lua") end, workspace = any, Instance = { new = obj }, Vector2 = any, UDim2 = any, Color3 = any, print = function() end,
		Enum = { ProductPurchaseDecision = { PurchaseGranted = "granted", NotProcessedYet = "later" }, NormalId = any, Font = any },
		task = { spawn = function(f) tick = coroutine.wrap(f) tick() end, wait = coroutine.yield },
		os = { time = function() return clock end } }, { __index = _G })
	local src = io.open("Shop.lua"):read("a"):gsub("PRODUCT_ID = 0", "PRODUCT_ID = " .. product, 1)
	assert(load(src, "Shop", "t", env))()
	return { at = at, play = function(s, still) for _ = 1, s do clock = clock + 1 if not still then root.Position = setmetatable({ x = root.Position.x + 2 }, V) end if tick then tick() end end end,
		say = function(...) conn.remote(P, ...) end, leave = function() conn.leave(P) end, receipt = function(id, r) return MPS.ProcessReceipt({ PlayerId = id, ProductId = product, PurchaseId = r }) end,
		last = function() return sent[#sent] end, count = function() return #sent end, go = function(s) clock = clock + s end }
end
local want = dofile("SkinCode.lua").forHour(495000)
local function is(a, b, m) assert(a == b, m .. ": " .. tostring(a) .. " / " .. tostring(b)) end
local t = run(true, 0, false)
t.say("ready"); is(t.last()[1], "shop", "shop") t.say("yes"); is(t.count(), 1, "no code without asking")
t.say("buy"); is(t.last()[1], "test", "test window") t.say("no") t.say("yes"); is(t.last()[1], "test", "cancel gives nothing")
t.say("buy") t.say("yes"); is(t.last()[1], "code", "code") is(t.last()[2], want, "this hour's code") is(t.last()[3], 3600, "a full hour, bought a minute before the next")
t.go(1800) t.say("buy"); is(t.last()[2], want, "still theirs, not sold twice") is(t.last()[3], 1800, "half an hour left")
t.go(1801) t.say("buy"); is(t.last()[1], "test", "run out: for sale again")
t = run(true, 55, true) t.say("ready") t.say("buy"); is(t.last()[1], "prompt", "Roblox's window") t.say("yes"); is(t.last()[1], "prompt", "no way round it")
is(t.receipt(8, "a"), "later", "buyer gone") is(t.receipt(7, "a"), "granted", "granted") is(t.last()[2], want, "code") t.go(60) t.receipt(7, "a") is(t.last()[3], 3540, "same receipt, same purchase")
t.leave() t.say("ready"); is(t.last()[1], "code", "came back: still there")
t = run(true, 0, false) t.say("ready") t.play(29); is(t.at.CodeIn, 30, "nearly") is(t.last()[1], "shop", "not yet") t.play(1); is(t.last()[1], "code", "played for it") t.play(5) is(t.count(), 2, "once")
t = run(true, 0, false) t.say("ready") t.play(1) t.play(200, true) t.leave()
t = run(false, 55, true) t.play(2000) is(t.count(), 0, "live: no free code") t.say("ready"); is(t.last()[3], false, "live: closed") t.say("buy"); is(t.last()[1], "closed", "live: nothing for sale") is(t.receipt(7, "z"), "later", "live: nothing granted")
for _, f in ipairs({ "Shop.lua", "ShopUI.lua", "SkinCode.lua" }) do assert(loadfile(f)) end
print("shop: all good")
