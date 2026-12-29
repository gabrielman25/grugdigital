// Template for an occupant-only LocalScript. No StarterPlayer changes.
export const driver=String.raw`-- Copied into the current driver's PlayerGui by the car, for this ride only.
-- Roblox's standard PlayerModule maps WASD, gamepads and the touch stick to these axes.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local Input = game:GetService("UserInputService")
local Actions = game:GetService("ContextActionService")
local player = Players.LocalPlayer
local car = script:WaitForChild("Car").Value
if not car then return end
local seat = car:WaitForChild("DriverSeat", 8)
local remote = car:WaitForChild("Controls", 8)
if not seat or not remote then return end
local session = script:GetAttribute("Session")
local hasNitro = script:GetAttribute("Nitro")
local action = "GrugNitro_" .. tostring(os.clock())
local connections = {}
local done, focus, down, tapped = false, true, false, false
local started, last, burnUntil, readyAt = os.clock(), -10, 0, 0
local status
if hasNitro then
    status = Instance.new("TextLabel")
    status.Name = "Nitro"
    status.AnchorPoint = Vector2.new(0.5, 1)
    status.Position = UDim2.new(0.5, 0, 1, -52)
    status.Size = UDim2.fromOffset(184, 30)
    status.BackgroundColor3 = Color3.fromRGB(23, 28, 34)
    status.BackgroundTransparency = 0.18
    status.TextColor3 = Color3.fromRGB(242, 251, 255)
    status.Font = Enum.Font.GothamBold
    status.TextSize = 14
    status.Text = ""
    status.Parent = script.Parent
    local corners = Instance.new("UICorner")
    corners.CornerRadius = UDim.new(0, 9)
    corners.Parent = status
end
local function bind(signal, callback)
    table.insert(connections, signal:Connect(callback))
end
local function clean()
    if done then return end
    done = true
    for _, c in ipairs(connections) do c:Disconnect() end
    if hasNitro then Actions:UnbindAction(action) end
    if status then status:Destroy() end
end
if hasNitro then
    Actions:BindActionAtPriority(action, function(_, state)
        if state == Enum.UserInputState.Begin and focus and not Input:GetFocusedTextBox() then
            tapped, down = true, true
        elseif state == Enum.UserInputState.End or state == Enum.UserInputState.Cancel then
            down = false
        end
        return Enum.ContextActionResult.Sink
    end, true, Enum.ContextActionPriority.High.Value + 1, Enum.KeyCode.LeftShift, Enum.KeyCode.ButtonY)
    Actions:SetTitle(action, "Boost")
    Actions:SetPosition(action, UDim2.fromScale(0.36, 0.18))
end
bind(Input.WindowFocusReleased, function()
    focus, down, tapped = false, false, false
end)
bind(Input.WindowFocused, function() focus = true end)
bind(remote.OnClientEvent, function(kind, serial, length, cooldown)
    if serial ~= session then return end
    if kind == "leave" then clean() end
    if kind == "boost" then
        burnUntil = os.clock() + length
        readyAt = burnUntil + cooldown
    end
end)
bind(script.Destroying, clean)
bind(car.AncestryChanged, function() if not car:IsDescendantOf(workspace) then clean() end end)
local seated = false
bind(RunService.Heartbeat, function()
    local now = os.clock()
    if done or now - last < 1 / 24 then return end
    local avatar = player.Character
    local h = avatar and avatar:FindFirstChildOfClass("Humanoid")
    if not h or h.SeatPart ~= seat or h.Health <= 0 or not seat.Parent then
        if seated or now - started > 3 then clean() end
        return
    end
    seated = true
    last = now
    local active = focus and not Input:GetFocusedTextBox()
    local throttle = if active then math.clamp(seat.ThrottleFloat, -1, 1) else 0
    local steer = if active then math.clamp(seat.SteerFloat, -1, 1) else 0
    remote:FireServer(session, throttle, steer, active and (down or tapped) or false)
    tapped = false
    if status then
        local label = if now < burnUntil then "Boost active"
            elseif now < readyAt then "Recharge  " .. math.ceil(readyAt - now) .. "s"
            elseif Input.TouchEnabled then "Tap Boost"
            elseif Input.GamepadEnabled then "Y   •   Boost"
            else "Left Shift   •   Boost"
        if status.Text ~= label then status.Text = label end
    end
end)`;
