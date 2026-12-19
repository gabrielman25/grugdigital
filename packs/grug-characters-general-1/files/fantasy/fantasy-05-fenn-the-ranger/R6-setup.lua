-- Grug Avatar Studio: R6 setup. Select the imported character model, paste this into the Command Bar (View > Command Bar), press Enter.
local model = game:GetService("Selection"):Get()[1]
if model and not model:IsA("Model") then model = model:FindFirstAncestorWhichIsA("Model") end
assert(model, "Select the imported character model first")
local NAMES = { "HumanoidRootPart", "Torso", "Head", "Right Arm", "Left Arm", "Right Leg", "Left Leg" }
local function clean(s) return (s:gsub("_Node$", ""):gsub("_Geo$", "")) end
local found = {}
for _, d in ipairs(model:GetDescendants()) do
	if d:IsA("BasePart") then
		for _, n in ipairs(NAMES) do
			if not found[n] and (clean(d.Name) == n or (d.Parent ~= model and clean(d.Parent.Name) == n)) then found[n] = d break end
		end
	end
end
for _, n in ipairs(NAMES) do assert(found[n], "Couldn't find the " .. n .. " part") end
local WORN = { Glasses = "Head", Earrings = "Head", Necklace = "Torso", Sword = "Torso", Bag = "Torso" }
local worn = {}
for _, d in ipairs(model:GetDescendants()) do
	if d:IsA("BasePart") then
		local n = WORN[clean(d.Name)] and clean(d.Name) or (d.Parent ~= model and WORN[clean(d.Parent.Name)] and clean(d.Parent.Name))
		if n then worn[d] = n end
	end
end
for _, d in ipairs(model:GetDescendants()) do
	if d:IsA("JointInstance") or d:IsA("WeldConstraint") or d:IsA("AnimationConstraint") then d:Destroy() end
end
local isOurs = {}
for _, n in ipairs(NAMES) do local p = found[n]; p.Name = n; p.Parent = model; p.Anchored = false; isOurs[p] = true end
for p, n in pairs(worn) do p.Name = n; p.Parent = model; p.Anchored = false; p.CanCollide = false; p.Massless = true; isOurs[p] = true end
for _, c in ipairs(model:GetChildren()) do
	if not isOurs[c] and (c:IsA("Model") or c:IsA("BasePart") or c:IsA("Bone")) then c:Destroy() end
end
local T, H = found["Torso"], found["HumanoidRootPart"]
local right = found["Right Arm"].Position - found["Left Arm"].Position
right = Vector3.new(right.X, 0, right.Z).Unit
local F = CFrame.fromMatrix(T.Position, right, Vector3.yAxis)   -- the character's own frame: right = +X, facing -Z
H.CFrame = F
local function motor(name, p0, p1, c0)
	local m = Instance.new("Motor6D")
	m.Name = name; m.Part0 = p0; m.Part1 = p1
	m.C0 = p0.CFrame:ToObjectSpace(F * c0); m.C1 = p1.CFrame:ToObjectSpace(F * c0)
	m.Parent = p0
end
motor("RootJoint", H, T, CFrame.new(0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 1, 0))
motor("Neck", T, found["Head"], CFrame.new(0, 1, 0, -1, 0, 0, 0, 0, 1, 0, 1, 0))
motor("Right Shoulder", T, found["Right Arm"], CFrame.new(1, 0.5, 0, 0, 0, 1, 0, 1, 0, -1, 0, 0))
motor("Left Shoulder", T, found["Left Arm"], CFrame.new(-1, 0.5, 0, 0, 0, -1, 0, 1, 0, 1, 0, 0))
motor("Right Hip", T, found["Right Leg"], CFrame.new(1, -1, 0, 0, 0, 1, 0, 1, 0, -1, 0, 0))
motor("Left Hip", T, found["Left Leg"], CFrame.new(-1, -1, 0, 0, 0, -1, 0, 1, 0, 1, 0, 0))
for p, n in pairs(worn) do
	local w = Instance.new("WeldConstraint"); w.Part0 = found[WORN[n]]; w.Part1 = p; w.Parent = p
end
H.Transparency = 1; H.CanCollide = false
for _, n in ipairs({ "Right Arm", "Left Arm", "Right Leg", "Left Leg" }) do found[n].CanCollide = false end
model.PrimaryPart = H
local hum = model:FindFirstChildOfClass("Humanoid")
if not hum then hum = Instance.new("Humanoid"); Instance.new("Animator").Parent = hum; hum.Parent = model end
hum.RigType = Enum.HumanoidRigType.R6
hum.HipHeight = 0
print("R6 rig ready: " .. model.Name)
