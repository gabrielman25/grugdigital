-- Sells the code of the hour and shows it to the buyer.
--
-- WORKS IN ROBLOX STUDIO ONLY, on purpose (OPEN, below): in a live game nothing is for sale. Selling a code that is used outside
-- Roblox needs Roblox's written approval first.
--
-- PRODUCT_ID 0: a pretend purchase window, so the file can be tried straight away.
-- PRODUCT_ID set to a developer product of this game: Roblox's own purchase window, which Studio runs as a test purchase.
local PRODUCT_ID = 0
local PRICE = 25 -- what the button says; the product's own price is set on Roblox
local PLAY_MINUTES = 15 -- or play this long for it. Standing still for two minutes stops the clock
local TEST_SPEED = 30 -- in Studio the clock runs this many times faster: 15 minutes take 30 seconds

local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local MarketplaceService = game:GetService("MarketplaceService")
local DataStoreService = game:GetService("DataStoreService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local SkinCode = require(script:WaitForChild("SkinCode"))
local Remote = ReplicatedStorage:WaitForChild("SkinShop")
local OPEN = RunService:IsStudio()

local owned = {} -- [UserId] = { at = when it was bought, ids = { receipts already given } }
local played = {} -- [UserId] = seconds played towards a free code, this visit
local stood = {} -- [UserId] = { where = position, at = when they last moved }
local asking = {} -- [UserId] = true while the pretend window is up

-- saved so a code survives leaving and coming back. Studio without API access has no store: memory does for a test
local store
pcall(function()
	store = DataStoreService:GetDataStore("SkinCode1")
end)

local function load(player)
	local ok, saved = pcall(function()
		return store:GetAsync("u" .. player.UserId)
	end)
	if ok and type(saved) == "table" and not owned[player.UserId] then
		owned[player.UserId] = saved
	end
end

-- the buyer is told an hour; the site takes the code until the end of the next clock hour, which is never less
local function show(player, open)
	local mine = owned[player.UserId]
	local now = os.time()
	if mine and now - mine.at < 3600 then
		Remote:FireClient(player, "code", SkinCode.forHour(SkinCode.hourOf(mine.at)), 3600 - (now - mine.at), open)
		return true
	end
	return false
end

-- returns true only once the purchase is kept: Roblox asks again later otherwise
local function give(player, receipt)
	local mine = owned[player.UserId] or { at = 0, ids = {} }
	local seen = false
	for _, id in ipairs(mine.ids) do
		if id == receipt then
			seen = true
		end
	end
	if not seen then
		local new = { at = os.time(), ids = { receipt } }
		for i = 1, math.min(#mine.ids, 19) do
			table.insert(new.ids, mine.ids[i])
		end
		local saved = pcall(function()
			store:SetAsync("u" .. player.UserId, new)
		end)
		if not saved and not RunService:IsStudio() then
			return false
		end
		owned[player.UserId] = new
		played[player.UserId] = 0
	end
	show(player, true)
	return true
end

local function buy(player)
	if show(player, true) then
		return
	end
	if not OPEN then
		Remote:FireClient(player, "closed")
	elseif PRODUCT_ID > 0 then
		MarketplaceService:PromptProductPurchase(player, PRODUCT_ID)
	else
		asking[player.UserId] = true
		Remote:FireClient(player, "test", PRICE)
	end
end

MarketplaceService.ProcessReceipt = function(info)
	local player = Players:GetPlayerByUserId(info.PlayerId)
	if not OPEN or not player or PRODUCT_ID == 0 or info.ProductId ~= PRODUCT_ID then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	if give(player, info.PurchaseId) then
		return Enum.ProductPurchaseDecision.PurchaseGranted
	end
	return Enum.ProductPurchaseDecision.NotProcessedYet
end

Remote.OnServerEvent:Connect(function(player, what)
	if what == "ready" then
		Remote:FireClient(player, "shop", PRICE, OPEN)
		load(player)
		show(player, false)
	elseif what == "buy" then
		buy(player)
	elseif what == "yes" and OPEN and PRODUCT_ID == 0 and asking[player.UserId] then
		asking[player.UserId] = nil
		give(player, "test-" .. os.time())
	elseif what == "no" then
		asking[player.UserId] = nil
	end
end)

-- once a second: whoever is playing gets closer to a free code, and has it after PLAY_MINUTES
local function second()
	for _, player in ipairs(Players:GetPlayers()) do
		local id = player.UserId
		local mine = owned[id]
		local root = player.Character and player.Character:FindFirstChild("HumanoidRootPart")
		if root and not (mine and os.time() - mine.at < 3600) then
			local last = stood[id]
			if not last or (root.Position - last.where).Magnitude > 1 then
				last = { where = root.Position, at = os.time() }
				stood[id] = last
			end
			if os.time() - last.at < 120 then
				played[id] = (played[id] or 0) + (RunService:IsStudio() and TEST_SPEED or 1)
			end
			if played[id] and played[id] >= PLAY_MINUTES * 60 then
				give(player, "play-" .. os.time())
			end
		end
		player:SetAttribute("CodeIn", math.max(0, PLAY_MINUTES * 60 - (played[id] or 0)))
	end
end
if OPEN then
	task.spawn(function()
		while true do
			task.wait(1)
			second()
		end
	end)
end

Players.PlayerRemoving:Connect(function(player)
	played[player.UserId] = nil
	stood[player.UserId] = nil
	owned[player.UserId] = nil
	asking[player.UserId] = nil
end)

-- the machine
local screen = workspace:WaitForChild("CodeMachine"):WaitForChild("Screen")
local prompt = Instance.new("ProximityPrompt")
prompt.ActionText = "Get code"
prompt.ObjectText = ""
prompt.HoldDuration = 0
prompt.MaxActivationDistance = 12
prompt.RequiresLineOfSight = false
prompt.Parent = screen
prompt.Triggered:Connect(buy)
local face = Instance.new("SurfaceGui")
face.Face = Enum.NormalId.Back
face.CanvasSize = Vector2.new(600, 400)
face.LightInfluence = 0
face.Parent = screen
local sign = Instance.new("TextLabel")
sign.Size = UDim2.new(1, 0, 1, 0)
sign.BackgroundTransparency = 1
sign.Text = "CODE"
sign.TextColor3 = Color3.fromRGB(23, 23, 26)
sign.Font = Enum.Font.GothamBlack
sign.TextSize = 190
sign.Parent = face

if RunService:IsStudio() then
	local hour = SkinCode.hourOf(os.time())
	print("[Skin code] now " .. SkinCode.forHour(hour) .. ", last hour " .. SkinCode.forHour(hour - 1))
end
