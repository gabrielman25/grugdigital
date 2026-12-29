// Constant Luau source. All user tuning is typed data in the model.
export const controller=String.raw`-- Grug Digital • Experimental car. The server owns physics and boost timing.
-- Four sprung cylinders roll on physical hinges. No scripted chassis velocity.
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
local wheels = {}
local owners = {root}
for i, name in ipairs({"FrontLeft","FrontRight","RearLeft","RearRight"}) do
    local unit = car[name]
    local front = i <= 2
    local joint = if front then unit.Yoke.Steer else unit.Yoke.Mount
    table.insert(owners, unit.Hub)
    table.insert(owners, unit.Tire)
    wheels[i] = {
        spring = unit.Hub.Suspension, axle = unit.Hub.Axle,
        tire = unit.Tire, hub = unit.Hub, origin = joint.C0,
        steer = if front then joint else nil,
        drive = drive == "All" or ((drive == "Front") == front),
    }
end
local wheelbase = math.max(1, math.abs(wheels[1].origin.Position.Z - wheels[3].origin.Position.Z))
local lastMass, lastGravity = 0, -1
local function suspension(mass, gravity)
    if mass == lastMass and gravity == lastGravity then return end
    lastMass, lastGravity = mass, gravity
    -- Set the equilibrium at the chosen ride height even with a seated driver.
    local quarter = mass * 0.25
    for _, wheel in ipairs(wheels) do
        local spring = wheel.spring
        spring.Stiffness = quarter * omega * omega
        spring.Damping = 2 * damping * quarter * omega
        spring.MaxForce = quarter * math.max(40, gravity) * 6
        spring.FreeLength = travel + 1.25 + gravity / (omega * omega)
    end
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
    for _, part in ipairs(owners) do
        if part.Parent and part:CanSetNetworkOwnership() then part:SetNetworkOwner(nil) end
    end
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
        for _, part in ipairs(owners) do
            if part.Parent and not part.Anchored and part:GetNetworkOwner() ~= nil then secure(); break end
        end
    end
    local human = seat.Occupant
    local live = driver and human and driver.Character == human.Parent and human.Health > 0 and now - lastPacket < 0.55
    if not live then gas, turn, burnUntil = 0, 0, 0 end
    if gas < -0.05 then burnUntil = 0 end
    local cf, velocity = root.CFrame, root.AssemblyLinearVelocity
    local up = cf.UpVector
    suspension(mass, workspace.Gravity)
    local speed = velocity:Dot(cf.LookVector)
    local burning = now < burnUntil and up.Y > 0.2
    animateExhaust(now, burning)
    local demand = if burning then 1 else gas
    local target = demand * (if demand < 0 then math.min(maximum * 0.42, 48)
        else maximum * (if burning then 1 + boost else 1))
    local active = math.abs(demand) > 0.04
    local braking = active and speed * demand < -0.25
    local powered = active and not braking
    local slowing = powered and math.abs(speed) > math.abs(target) + 2
    local force = if braking or not live or slowing then brakes
        elseif not active then math.min(brakes, math.max(12, math.abs(speed) * 0.75))
        else accel * (if burning then 1 + boost * 1.8 else 1)
    if not powered then target = 0 end
    local totalMass = mass
    for _, wheel in ipairs(wheels) do
        totalMass += wheel.tire.AssemblyMass + wheel.hub.AssemblyMass
    end
    if totalMass == math.huge then return end
    local driven = if not powered or slowing or drive == "All" then 4 else 2
    local torque = totalMass * force * radius / driven
    steeringInput += (turn - steeringInput) * math.min(1, 9 * dt)
    local yaw = -steeringInput * steering / (1 + math.abs(speed) * 0.018)
    local curve = math.tan(yaw)
    for _, wheel in ipairs(wheels) do
        -- Ackermann geometry and separate wheel speeds reduce tire scrub.
        local path = math.max(0.4, 1 + wheel.origin.Position.X * curve / wheelbase)
        if wheel.steer then
            local angle = math.atan(curve / path)
            if not wheel.angle or math.abs(wheel.angle - angle) > 0.0005 then
                wheel.steer.C0 = wheel.origin * CFrame.Angles(0, angle, 0)
                wheel.angle = angle
            end
            path /= math.cos(angle)
        end
        -- The axle is local +X. A negative rate rolls toward local -Z.
        -- A torque of zero leaves an unpowered wheel free to coast.
        local limit = if powered and not slowing and not wheel.drive then 0 else torque
        local rate = -target * path / radius
        if wheel.limit ~= limit then wheel.axle.MotorMaxTorque = limit; wheel.limit = limit end
        if not wheel.rate or math.abs(wheel.rate - rate) > 0.005 or (rate == 0 and wheel.rate ~= 0) then
            wheel.axle.AngularVelocity = rate
            wheel.rate = rate
        end
    end
end
local connection = RunService.PreSimulation:Connect(driveStep)
car.Destroying:Connect(function()
    connection:Disconnect()
    releaseDriver()
end)`;
