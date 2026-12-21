-- One button; a pretend purchase window (Studio tests only); the code.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")

local Remote = ReplicatedStorage:WaitForChild("SkinShop")
local LIME = Color3.fromRGB(155, 227, 56)
local INK = Color3.fromRGB(23, 23, 26)
local PANEL = Color3.fromRGB(34, 34, 38)
local SOFT = Color3.fromRGB(52, 52, 58)
local WHITE = Color3.fromRGB(255, 255, 255)
local GREY = Color3.fromRGB(180, 180, 188)

local function make(class, parent, props)
	local o = Instance.new(class)
	for k, v in pairs(props) do
		o[k] = v
	end
	o.Parent = parent
	return o
end

local function round(o, r)
	make("UICorner", o, { CornerRadius = UDim.new(0, r) })
	return o
end

local function text(parent, words, size, y, height, colour, font)
	return make("TextLabel", parent, {
		BackgroundTransparency = 1,
		Size = UDim2.new(1, -40, 0, height),
		Position = UDim2.new(0, 20, 0, y),
		Text = words,
		TextSize = size,
		TextColor3 = colour or WHITE,
		Font = font or Enum.Font.GothamBold,
	})
end

local function button(parent, words, back, front, props)
	local b = make("TextButton", parent, {
		BackgroundColor3 = back,
		TextColor3 = front,
		Text = words,
		TextSize = 24,
		Font = Enum.Font.GothamBlack,
		AutoButtonColor = true,
	})
	for k, v in pairs(props) do
		b[k] = v
	end
	return round(b, 18)
end

local gui = make("ScreenGui", Players.LocalPlayer:WaitForChild("PlayerGui"), { Name = "SkinShop", ResetOnSpawn = false })

local main = button(gui, "", LIME, INK, {
	AnchorPoint = Vector2.new(0.5, 1),
	Position = UDim2.new(0.5, 0, 1, -24),
	Size = UDim2.new(0, 300, 0, 78),
	TextYAlignment = Enum.TextYAlignment.Top,
})
make("UIPadding", main, { PaddingTop = UDim.new(0, 14) })
local free = make("TextLabel", main, {
	BackgroundTransparency = 1,
	Size = UDim2.new(1, 0, 0, 20),
	Position = UDim2.new(0, 0, 0, 30),
	Text = "",
	TextSize = 17,
	TextColor3 = INK,
	Font = Enum.Font.GothamBold,
})

local function panel(height)
	local p = make("Frame", gui, {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.new(0.5, 0, 0.5, 0),
		Size = UDim2.new(0, 420, 0, height),
		BackgroundColor3 = PANEL,
		BorderSizePixel = 0,
		Visible = false,
	})
	round(p, 28)
	make("UIScale", p, { Name = "Pop" })
	return p
end

-- as big as fits: the panels are drawn 420 wide
local function fit()
	local view = workspace.CurrentCamera.ViewportSize
	return math.clamp(math.min(view.X / 480, view.Y / 420), 0.6, 1.2)
end

local function open(p)
	local size = fit()
	p.Pop.Scale = size * 0.8
	p.Visible = true
	main.Visible = false
	TweenService:Create(p.Pop, TweenInfo.new(0.35, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Scale = size }):Play()
end

local function close(p)
	p.Visible = false
	main.Visible = true
end

-- the pretend purchase
local test = panel(250)
text(test, "Test purchase", 30, 26, 36, WHITE, Enum.Font.GothamBlack)
local cost = text(test, "", 44, 74, 50, LIME, Enum.Font.GothamBlack)
text(test, "Nothing is charged", 18, 126, 24, GREY)
local no = button(test, "Cancel", SOFT, WHITE, { Position = UDim2.new(0, 24, 1, -84), Size = UDim2.new(0.5, -32, 0, 60) })
local yes = button(test, "Buy", LIME, INK, { Position = UDim2.new(0.5, 8, 1, -84), Size = UDim2.new(0.5, -32, 0, 60) })

-- the code: a text box that can't be typed in, so it can be selected and copied
local card = panel(300)
text(card, "Your code", 30, 26, 36, WHITE, Enum.Font.GothamBlack)
local box = round(make("TextBox", card, {
	Position = UDim2.new(0, 24, 0, 80),
	Size = UDim2.new(1, -48, 0, 92),
	BackgroundColor3 = INK,
	TextColor3 = LIME,
	Text = "",
	TextSize = 58,
	Font = Enum.Font.Code,
	TextEditable = false,
	ClearTextOnFocus = false,
}), 18)
local clock = text(card, "", 18, 180, 24, GREY)
local done = button(card, "Done", LIME, INK, { Position = UDim2.new(0, 24, 1, -84), Size = UDim2.new(1, -48, 0, 60) })

box.Focused:Connect(function()
	box.SelectionStart = 1
	box.CursorPosition = #box.Text + 1
end)

local label = ""
local ends = 0

main.Activated:Connect(function()
	Remote:FireServer("buy")
end)
no.Activated:Connect(function()
	Remote:FireServer("no")
	close(test)
end)
yes.Activated:Connect(function()
	Remote:FireServer("yes")
	close(test)
end)
done.Activated:Connect(function()
	close(card)
end)

Remote.OnClientEvent:Connect(function(what, a, b, c)
	if what == "shop" then
		label = b and (a .. " Robux") or "Coming soon"
		main.Text = label
	elseif what == "closed" then
		main.Text = "Coming soon"
	elseif what == "test" then
		cost.Text = a .. " Robux"
		open(test)
	elseif what == "code" then
		box.Text = a
		ends = os.clock() + b
		main.Text = "My code"
		if c then
			test.Visible = false
			open(card)
		end
	end
end)
Remote:FireServer("ready")

while true do
	local left = math.max(0, math.ceil(ends - os.clock()))
	if ends > 0 and left == 0 then
		ends = 0
		main.Text = label
		if card.Visible then
			close(card)
		end
	end
	clock.Text = string.format("%d:%02d left", math.floor(left / 60), left % 60)
	local wait = Players.LocalPlayer:GetAttribute("CodeIn")
	if ends > 0 then
		free.Text = clock.Text
	elseif wait then
		free.Text = string.format("or play %d:%02d", math.floor(wait / 60), wait % 60)
	end
	task.wait(0.25)
end
