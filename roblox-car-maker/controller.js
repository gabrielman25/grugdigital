// Constant Luau source. All user tuning is typed data in the model.
export const controller=String.raw`-- Grug Digital • Experimental car. The server owns physics and boost timing.
-- Four sprung tire contacts drive a single low center-of-mass assembly.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local car = script.Parent
local root = car.Chassis
local seat = car.DriverSeat
local prompt = seat.Drive
local remote = car.Controls
local settings = car.Tuning
local clamp = math.clamp
local function tune(key, lo, hi)
    return clamp(settings[key].Value, lo, hi)
end
local radius = tune("TireRadius", 1, 4)
local travel = tune("Travel", 0.45, 1.4)
local omega = 2 * math.pi * tune("SpringHz", 2.2, 4.8)
local damping = tune("Damping", 0.5, 1.3)
local grip = tune("Grip", 3, 14)
local steering = math.rad(tune("SteerAngle", 16, 40))
local maximum = tune("TopSpeed", 38, 180)
local accel = tune("Acceleration", 14, 72)
local brakes = tune("Braking", 28, 110)
local boostEnabled = settings.Nitro.Value
local boost = tune("BoostPercent", 10, 65) * 0.01
local duration = tune("BurnSeconds", 1, 5)
local cooldown = tune("RechargeSeconds", 3, 16)
local length = tune("PlumeLength", 2, 10)
local drive = settings.Drive.Value
local ray = RaycastParams.new()
ray.FilterType = Enum.RaycastFilterType.Exclude
ray.FilterDescendantsInstances = {car}
ray.IgnoreWater = true
ray.RespectCanCollide = true
ray.CollisionGroup = root.CollisionGroup
local wheels = {}
for i, name in ipairs({"FrontLeft","FrontRight","RearLeft","RearRight"}) do
    local motor = car[name].Hub.Axle
    local front = i <= 2
    wheels[i] = {
        motor = motor, p = motor.C0.Position, roll = 0, steer = front, lift = 0,
        drive = drive == "All" or ((drive == "Front") == front),
    }
end
local exhaust = {}
if boostEnabled then
    for i = 1, 12 do
        local block = car.Exhaust["Block" .. i]
        exhaust[i] = {part = block, motor = block.Flame, base = block.Flame.C0}
    end
end
local driver, panel
local serial, gas, turn, wantBoost, lastPacket = 0, 0, 0, false, -10
local burnUntil, readyAt, steeringInput = 0, 0, 0
local function secure()
    if root.Parent and root:CanSetNetworkOwnership() then root:SetNetworkOwner(nil) end
end
local function releaseDriver()
    gas, turn, wantBoost, burnUntil, lastPacket = 0, 0, false, 0, -10
    if panel then
        local previous = panel
        panel = nil
        if driver and driver.Parent then remote:FireClient(driver, "leave", serial) end
        task.delay(0.8, function() if previous.Parent then previous:Destroy() end end)
    end
    driver = nil
end
local function driverChanged()
    releaseDriver()
    serial += 1
    local human = seat.Occupant
    prompt.Enabled = not human
    ray.FilterDescendantsInstances = if human and human.Parent then {car, human.Parent} else {car}
    secure()
    if not human or not human.Parent then return end
    local player = Players:GetPlayerFromCharacter(human.Parent)
    if not player then return end
    local gui = player:FindFirstChildOfClass("PlayerGui")
    if not gui then return end
    driver = player
    panel = Instance.new("ScreenGui")
    panel.Name = "GrugDriving"
    panel.ResetOnSpawn = true
    panel.DisplayOrder = 2
    local input = script.Driver:Clone()
    input.Car.Value = car
    input:SetAttribute("Session", serial)
    input:SetAttribute("Nitro", boostEnabled)
    input.Disabled = false
    input.Parent = panel
    panel.Parent = gui
end
prompt.Triggered:Connect(function(player)
    if seat.Occupant or seat.Disabled or not prompt.Enabled then return end
    local avatar = player.Character
    local human = avatar and avatar:FindFirstChildOfClass("Humanoid")
    local pivot = avatar and avatar:FindFirstChild("HumanoidRootPart")
    if human and pivot and human.Health > 0 and not human.SeatPart and
        (pivot.Position - seat.Position).Magnitude <= prompt.MaxActivationDistance + 1.5 then
        seat:Sit(human)
    end
end)
local function axis(v)
    return type(v) == "number" and v == v and v >= -1 and v <= 1
end
remote.OnServerEvent:Connect(function(player, session, throttle, steer, nitro)
    if player ~= driver or session ~= serial then return end
    local human = seat.Occupant
    if not human or human.Parent ~= player.Character or human.Health <= 0 then return end
    if not axis(throttle) or not axis(steer) or type(nitro) ~= "boolean" then return end
    local now = os.clock()
    if now - lastPacket < 1 / 40 then return end
    lastPacket, gas, turn = now, throttle, steer
    if nitro and not wantBoost and boostEnabled and now >= readyAt and gas >= 0 and
        root.AssemblyLinearVelocity:Dot(root.CFrame.LookVector) > -2 then
        burnUntil = now + duration
        readyAt = burnUntil + cooldown
        remote:FireClient(player, "boost", serial, duration, cooldown)
    end
    wantBoost = nitro
end)
seat:GetPropertyChangedSignal("Occupant"):Connect(driverChanged)
driverChanged()
local lastFX, wasBurning, lastOwner = 0, false, -10
local function animateExhaust(now, burning)
    if not boostEnabled then return end
    if wasBurning ~= burning then
        for _, block in ipairs(exhaust) do block.part.Transparency = if burning then 0 else 1 end
        wasBurning = burning
    end
    if not burning or now - lastFX < 1 / 20 then return end
    lastFX = now
    local mode = settings.Trail.Value
    local drift = if mode == "Sparks" then 0.9 elseif mode == "Flame" then 0.15 else 0.35
    for i, block in ipairs(exhaust) do
        local k = i - 1
        local t = ((now - burnUntil + duration) * 1.6 + math.floor(k / 2) / 6) % 1
        block.motor.C0 = block.base * CFrame.new(
            math.sin(k * 11.73) * t * drift, math.cos(k * 7.28) * t * drift + t * t * 0.45,
            0.2 + length * 0.85 * t)
    end
end
local function driveStep(step)
    if not root.Parent or root.Anchored then return end
    local mass = root.AssemblyMass
    if mass <= 0 or mass == math.huge then return end
    local dt = math.min(step, 1 / 24)
    if dt <= 0 then return end
    local now = os.clock()
    if driver and now - lastOwner > 2 then
        lastOwner = now
        if root:GetNetworkOwner() ~= nil then secure() end
    end
    local human = seat.Occupant
    local live = driver and human and driver.Character == human.Parent and human.Health > 0 and now - lastPacket < 0.55
    if not live then gas, turn, burnUntil = 0, 0, 0 end
    if gas < -0.05 then burnUntil = 0 end
    local cf, velocity = root.CFrame, root.AssemblyLinearVelocity
    local up, gravity = cf.UpVector, workspace.Gravity
    local speed = velocity:Dot(cf.LookVector)
    local burning = now < burnUntil and up.Y > 0.2
    animateExhaust(now, burning)
    local demand = if burning then 1 else gas
    local target = demand * (if demand < 0 then math.min(maximum * 0.42, 48)
        else maximum * (if burning then 1 + boost else 1))
    local active = math.abs(demand) > 0.04
    local braking = active and speed * demand < -0.25
    local power = if braking then brakes else accel * (if burning then 1 + boost * 1.8 else 1)
    local push = if active then clamp((target - speed) * 2.25, -power, power)
        else clamp(-speed * (if live then 0.75 else 7), -brakes, brakes)
    steeringInput += (turn - steeringInput) * math.min(1, 9 * dt)
    local yaw = -steeringInput * steering / (1 + math.abs(speed) * 0.018)
    local margin = travel + 0.7
    local lengthRay = radius + margin + travel
    local rate = 2 * damping * omega + dt * omega * omega
    local quarterImpulse = mass * dt * 0.25
    -- Evaluate all tire velocities before applying any impulses, so right and
    -- left tires see exactly the same assembly state within a simulation step.
    for _, wheel in ipairs(wheels) do
        local anchor = cf:PointToWorldSpace(wheel.p)
        local steer = if wheel.steer then yaw else 0
        local hit = if up.Y > 0.15 then workspace:Raycast(anchor + up * margin, -up * lengthRay, ray) else nil
        wheel.impulse = nil
        local compression = -travel
        local rollSpeed = speed
        if hit and hit.Normal:Dot(up) > 0.4 and hit.Normal.Y > 0.15 then
            local n = hit.Normal
            compression = clamp(radius + margin - hit.Distance, -travel, travel)
            local v = root:GetVelocityAtPosition(anchor)
            if hit.Instance:IsA("BasePart") and not hit.Instance.Anchored then
                v -= hit.Instance:GetVelocityAtPosition(hit.Position)
            end
            -- Implicit damped spring with static weight support at neutral ride.
            local support = clamp(gravity * n.Y + (compression * omega * omega - rate * v:Dot(n)) /
                (1 + dt * rate), 0, 3.5 * math.max(gravity, 40))
            local heading = (cf * CFrame.Angles(0, steer, 0)).LookVector
            local forward = (heading - n * heading:Dot(n)).Unit
            local side = forward:Cross(n)
            local thrust = if not active or braking or drive == "All" then push elseif wheel.drive then push * 2 else 0
            rollSpeed = v:Dot(forward)
            local force = forward * thrust - side * v:Dot(side) * grip
            local cap = support * 1.12
            if force.Magnitude > cap then force = force.Unit * cap end
            wheel.impulse = (force + n * support) * quarterImpulse
            wheel.point = anchor
        end
        wheel.roll = (wheel.roll - rollSpeed * dt / radius) % (math.pi * 2)
        wheel.lift += (compression - wheel.lift) * math.min(1, 22 * dt)
        local p = wheel.p + Vector3.new(0, wheel.lift, 0)
        -- C0 replicates to observers. Motor6D.Transform is local only.
        if math.abs(rollSpeed) > 0.02 or math.abs(wheel.lift - (wheel.shown or 10)) > 0.002
            or math.abs(steer - (wheel.angle or 10)) > 0.001 then
            wheel.motor.C0 = CFrame.new(p) * CFrame.Angles(0, steer, 0) * CFrame.Angles(wheel.roll, 0, 0)
            wheel.shown, wheel.angle = wheel.lift, steer
        end
    end
    for _, wheel in ipairs(wheels) do
        if wheel.impulse then root:ApplyImpulseAtPosition(wheel.impulse, wheel.point) end
    end
end
local connection = RunService.PreSimulation:Connect(driveStep)
car.Destroying:Connect(function()
    connection:Disconnect()
    releaseDriver()
end)`;
