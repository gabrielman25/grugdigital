(function(){
'use strict';
const paletteData=[{"id":"apollo","name":"Apollo","author":"AdamCYounis","url":"https://lospec.com/palette-list/apollo","colors":["#172038","#253A5E","#3C5E8B","#4F8FBA","#73BED3","#A4DDDB","#19332D","#25562E","#468232","#75A743","#A8CA58","#D0DA91","#4D2B32","#7A4841","#AD7757","#C09473","#D7B594","#E7D5B3","#341C27","#602C2C","#884B2B","#BE772B","#DE9E41","#E8C170","#241527","#411D31","#752438","#A53030","#CF573C","#DA863E","#1E1D39","#402751","#7A367B","#A23E8C","#C65197","#DF84A5","#090A14","#10141F","#151D28","#202E37","#394A50","#577277","#819796","#A8B5B2","#C7CFCC","#EBEDE9"]},{"id":"sweetie-16","name":"Sweetie 16","author":"GrafxKid","url":"https://lospec.com/palette-list/sweetie-16","colors":["#1A1C2C","#5D275D","#B13E53","#EF7D57","#FFCD75","#A7F070","#38B764","#257179","#29366F","#3B5DC9","#41A6F6","#73EFF7","#F4F4F4","#94B0C2","#566C86","#333C57"]},{"id":"slso8","name":"SLSO8","author":"Luis Miguel Maldonado","url":"https://lospec.com/palette-list/slso8","colors":["#0D2B45","#203C56","#544E68","#8D697A","#D08159","#FFAA5E","#FFD4A3","#FFECD6"]},{"id":"na16","name":"NA16","author":"Nauris","url":"https://lospec.com/palette-list/na16","colors":["#8C8FAE","#584563","#3E2137","#9A6348","#D79B7D","#F5EDBA","#C0C741","#647D34","#E4943A","#9D303B","#D26471","#70377F","#7EC4C1","#34859D","#17434B","#1F0E1C"]},{"id":"endesga-32","name":"ENDESGA 32","author":"ENDESGA","url":"https://lospec.com/palette-list/endesga-32","colors":["#BE4A2F","#D77643","#EAD4AA","#E4A672","#B86F50","#733E39","#3E2731","#A22633","#E43B44","#F77622","#FEAE34","#FEE761","#63C74D","#3E8948","#265C42","#193C3E","#124E89","#0099DB","#2CE8F5","#FFFFFF","#C0CBDC","#8B9BB4","#5A6988","#3A4466","#262B44","#181425","#FF0044","#68386C","#B55088","#F6757A","#E8B796","#C28569"]}];
const samples=["Sword","Pick","Potion","Bow","Key","Axe","Shield","Wand","Sprout","Gem","Book","Maul","Helmet","Shovel","Sword"];
const template="-- Grug Digital | Roblox Custom Inventory and Hotbar Maker | V3\n-- Install once in StarterPlayerScripts. No Tool creation, ownership changes, or server code.\n-- The GUI template is moved into PlayerGui. A pasted copy builds it if absent.\nlocal S = {\n@@SETTINGS@@\n}\n\nlocal Players = game:GetService(\"Players\")\nlocal StarterGui = game:GetService(\"StarterGui\")\nlocal UIS = game:GetService(\"UserInputService\")\nlocal GuiService = game:GetService(\"GuiService\")\nlocal player = Players.LocalPlayer\nlocal host = script.Parent\nlocal face = Font.fromEnum(S.Font)\nlocal controlFace = Font.fromEnum(Enum.Font.BuilderSansBold)\nlocal px = UDim2.fromOffset\nlocal scale = UDim2.fromScale\nlocal floor, min, max, clamp = math.floor, math.min, math.max, math.clamp\nlocal lifetime, containerLinks, toolLinks, views = {}, {}, {}, {}\nlocal slots, indices = {}, {}\nlocal playerGui, screen, root, bar, panel, grid, title, move, close, empty, bagView\nlocal backpack, character, humanoid, leaving, shape\nlocal stopped, active, ownsNative, pending = false, false, false, false\nlocal opened, moving, sourceTool, drag = false, false, nil, nil\nlocal refresh, queue, choose, toggle, markTarget, setMoving, cancelDrag\nlocal stopAllMotion\nlocal slotKeys = {\n    [Enum.KeyCode.One]=1, [Enum.KeyCode.Two]=2, [Enum.KeyCode.Three]=3,\n    [Enum.KeyCode.Four]=4, [Enum.KeyCode.Five]=5, [Enum.KeyCode.Six]=6,\n    [Enum.KeyCode.Seven]=7, [Enum.KeyCode.Eight]=8, [Enum.KeyCode.Nine]=9,\n}\n\nlocal function disconnect(list)\n    for _, connection in ipairs(list) do\n        connection:Disconnect()\n    end\n    table.clear(list)\nend\n\nlocal function restoreNative()\n    if not ownsNative then return end\n    local ok, reason = pcall(function()\n        StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.Backpack, true)\n        assert(StarterGui:GetCoreGuiEnabled(Enum.CoreGuiType.Backpack), \"Backpack still disabled\")\n    end)\n    if ok then\n        ownsNative = false\n    else\n        warn(\"GrugInventory could not restore the Backpack. \" .. tostring(reason))\n    end\nend\n\nlocal function clearFocus()\n    local selected = GuiService.SelectedObject\n    if selected and screen and selected:IsDescendantOf(screen) then\n        GuiService.SelectedObject = nil\n    end\nend\n\nlocal function returnControl()\n    restoreNative()\n    if ownsNative then\n        for _, waitTime in ipairs({0.25, 1, 3}) do\n            task.delay(waitTime, function()\n                -- A fresh character may have mounted a working replacement during this wait.\n                if not active then restoreNative() end\n            end)\n        end\n    end\nend\n\nlocal function shutdown(reason)\n    if stopped then return end\n    stopped = true\n    active = false\n    -- Return native controls before cleaning up our own UI.\n    returnControl()\n    if stopAllMotion then pcall(stopAllMotion,false) end\n    disconnect(lifetime)\n    disconnect(containerLinks)\n    for _, list in pairs(toolLinks) do disconnect(list) end\n    for _, view in pairs(views) do disconnect(view.links) end\n    pcall(clearFocus)\n    if screen then\n        pcall(function() screen.Enabled = false end)\n        pcall(function() screen:Destroy() end)\n    end\n    table.clear(views)\n    table.clear(toolLinks)\n    table.clear(slots)\n    table.clear(indices)\n    if reason then warn(\"GrugInventory stopped. \" .. tostring(reason)) end\nend\n\nlocal function guarded(fn, ...)\n    if stopped then return end\n    local ok, reason = pcall(fn, ...)\n    if not ok then shutdown(reason) end\nend\n\nlocal function listen(signal, fn, list)\n    table.insert(list or lifetime, signal:Connect(function(...)\n        guarded(fn, ...)\n    end))\nend\n\nlocal function changed(obj, key, fn, list)\n    listen(obj:GetPropertyChangedSignal(key), fn, list)\nend\n\nlocal function make(kind, parent, name, properties)\n    local object = Instance.new(kind)\n    object.Name = name\n    for key, value in pairs(properties or {}) do object[key] = value end\n    object.Parent = parent\n    return object\nend\n\n-- Independent wall-clock tracks. The original button stays in place and only its face moves.\n-- TweenService supplies both elapsed time and each eased segment, including the two toggle legs.\nlocal TweenService = game:GetService(\"TweenService\")\nlocal tracks = {}\nlocal panelScale, lastEquipped\nlocal function pose(x,y,size,turn,fade)\n    return {x=x,y=y,scale=size,turn=turn,fade=fade}\nend\nlocal rest = pose(0,0,1,0,0)\nlocal function effectPose(c)\n    local p = pose(0,0,1,0,0)\n    local kind, a = c.Kind, c.Power\n    if kind == \"Slide\" or kind == \"Glide\" or kind == \"Nudge\" then\n        local d = math.max(1,(if kind == \"Nudge\" then 12 else 88)*a)\n        p.x = if c.Side == \"Left\" then -d elseif c.Side == \"Right\" then d else 0\n        p.y = if c.Side == \"Up\" then -d elseif c.Side == \"Down\" then d else 0\n    end\n    if kind == \"Zoom\" then p.scale = 1-.5*a end\n    if kind == \"Glide\" then p.scale = 1-.28*a end\n    if kind == \"Pulse\" then p.scale = 1+.2*a end\n    if kind == \"Press\" then p.scale = 1-.25*a end\n    if kind == \"Tilt\" then p.turn = (if c.Side == \"Left\" then -16 else 16)*a end\n    if kind == \"Slide\" or kind == \"Glide\" or kind == \"Zoom\" or kind == \"Fade\" then p.fade = 1 end\n    return p\nend\nlocal function interpolate(a,b,f)\n    return pose(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f,a.scale+(b.scale-a.scale)*f,\n        a.turn+(b.turn-a.turn)*f,a.fade+(b.fade-a.fade)*f)\nend\nlocal function poseAt(id,c,t,start)\n    local function ease(x)\n        return TweenService:GetValue(clamp(x,0,1),c.Curve,c.Ease)\n    end\n    local effect = effectPose(c)\n    if id == \"toggle\" then\n        if t < S.Peak then return interpolate(start or rest,effect,ease(t/S.Peak)) end\n        return interpolate(effect,rest,ease((t-S.Peak)/(1-S.Peak)))\n    end\n    local opening = id == \"open\"\n    return interpolate(start or (if opening then effect else rest),if opening then rest else effect,ease(t))\nend\n\nlocal function place(target,p)\n    -- UDim offsets store whole pixels. Round the displacement before adding the fixed baseline.\n    local x,y = math.round(p.x),math.round(p.y)\n    if target == panel then\n        if shape then panel.Position = UDim2.new(.5,x,1,-shape.above+y) end\n        panelScale.Scale = p.scale\n        panel.GroupTransparency = clamp(p.fade,0,1)\n    else\n        target.face.Position = UDim2.new(.5,x,.5,y)\n        target.face.Rotation = p.turn\n        target.zoom.Scale = p.scale\n    end\nend\n\n-- Invalidate callbacks and disconnect before Cancel. Cancel may fire Completed synchronously or later.\nlocal function stopTrack(target,reset)\n    local track = tracks[target]\n    if not track then return nil end\n    tracks[target] = nil\n    disconnect(track.links)\n    if track.tween then\n        track.tween:Cancel()\n        track.tween:Destroy()\n    end\n    if track.clock then track.clock:Destroy() end\n    if reset then place(target,rest) end\n    return track.pose\nend\n\nstopAllMotion = function(reset)\n    local pendingStops = {}\n    for target in pairs(tracks) do table.insert(pendingStops,target) end\n    for _, target in ipairs(pendingStops) do stopTrack(target,reset) end\n    if reset and panel then panel.Visible = opened end\nend\n\nlocal hasMotionSetting = pcall(function() return GuiService.ReducedMotionEnabled end)\nlocal function quiet()\n    return S.ReduceMotion or (hasMotionSetting and GuiService.ReducedMotionEnabled)\nend\n\nlocal function animate(target,id,c)\n    local start = stopTrack(target,false)\n    local duration = c.Duration\n    if target == panel and start then\n        duration *= if id == \"open\" then start.fade else 1-start.fade\n    end\n    if c.Kind == \"None\" or quiet() or duration < .001 then\n        place(target,rest)\n        if target == panel then panel.Visible = opened end\n        return\n    end\n    local track = {links={}}\n    tracks[target] = track\n    local function sample(t)\n        if tracks[target] ~= track then return end\n        track.pose = poseAt(id,c,t,start)\n        place(target,track.pose)\n    end\n    sample(0)\n    if target == panel then panel.Visible = true end\n    track.clock = Instance.new(\"NumberValue\")\n    track.clock.Value = 0\n    track.tween = TweenService:Create(track.clock,\n        TweenInfo.new(duration,Enum.EasingStyle.Linear,Enum.EasingDirection.Out),{Value=1})\n    changed(track.clock,\"Value\",function()\n        if tracks[target] == track then sample(track.clock.Value) end\n    end,track.links)\n    listen(track.tween.Completed,function(status)\n        if tracks[target] ~= track then return end\n        -- Our own cancellations have already lost ownership. Unexpected interruption settles safely.\n        if status ~= Enum.PlaybackState.Completed and status ~= Enum.PlaybackState.Cancelled then return end\n        stopTrack(target,true)\n        if target == panel then\n            panel.Visible = opened\n            if not opened then queue() end\n        end\n    end,track.links)\n    track.tween:Play()\nend\n\nlocal function pulse(view)\n    if view == bagView then\n        if S.ToggleTarget == \"Tools\" then return end\n    elseif S.ToggleTarget == \"Bag\" then\n        return\n    end\n    animate(view,\"toggle\",S.Toggle)\nend\n\nlocal function animateSelection(rebound)\n    -- Compare Tool identity after the Backpack/Character snapshot, including external equip changes.\n    local equipped = nil\n    for tool, i in pairs(indices) do\n        if tool.Parent == character and (not equipped or i < indices[equipped]) then equipped = tool end\n    end\n    if equipped == lastEquipped then return end\n    local changedTool = equipped or lastEquipped\n    lastEquipped = equipped\n    local i = indices[changedTool]\n    if active and not rebound and i and views[i] and (i <= shape.count or opened) then pulse(views[i]) end\nend\n\nlocal function take(parent, name, kind)\n    local object = parent:FindFirstChild(name)\n    if not object then object = make(kind, parent, name) end\n    assert(object:IsA(kind), name .. \" has the wrong class\")\n    object.BackgroundTransparency = 1\n    object.BorderSizePixel = 0\n    return object\nend\n\nlocal function outline(button, radius)\n    local corner = make(\"UICorner\", button, \"Corners\", {CornerRadius=UDim.new(0, radius)})\n    local edge = make(\"UIStroke\", button, \"Edge\", {\n        ApplyStrokeMode=Enum.ApplyStrokeMode.Border, BorderStrokePosition=Enum.BorderStrokePosition.Inner,\n        Thickness=S.Stroke, Color=S.Border,\n        Enabled=S.Stroke > 0,\n    })\n    return corner, edge\nend\n\nlocal function text(parent, name, value, size, color)\n    return make(\"TextLabel\", parent, name, {\n        BackgroundTransparency=1, BorderSizePixel=0, Text=value, TextSize=size,\n        FontFace=face, TextColor3=color, TextTruncate=Enum.TextTruncate.AtEnd,\n        TextWrapped=false, RichText=false, AutoLocalize=false, Active=false,\n    })\nend\n\nlocal function button(parent, name, word)\n    return make(\"TextButton\", parent, name, {\n        BackgroundTransparency=1 - S.Opacity/100, BackgroundColor3=S.Slot, BorderSizePixel=0,\n        Text=word, TextSize=14, FontFace=controlFace, TextColor3=S.Text,\n        AutoButtonColor=false, AutoLocalize=false, Active=true, Selectable=true,\n    })\nend\n\nlocal function viewFor(parent, name)\n    local b = button(parent, name, \"\")\n    b.BackgroundTransparency = 1\n    local front = make(\"Frame\",b,\"Face\",{\n        Size=scale(1,1),Position=scale(.5,.5),AnchorPoint=Vector2.new(.5,.5),\n        BackgroundTransparency=1-S.Opacity/100,BackgroundColor3=S.Slot,BorderSizePixel=0,Active=false,\n    })\n    local corner, edge = outline(front, S.Radius)\n    local v = {\n        button=b, face=front, zoom=make(\"UIScale\",front,\"Motion\",{Scale=1}), corner=corner, edge=edge, links={},\n        emoji=text(front, \"Emoji\", \"\", 14, S.Text),\n        image=make(\"ImageLabel\", front, \"Texture\", {\n            BackgroundTransparency=1, BorderSizePixel=0, ScaleType=Enum.ScaleType.Fit,\n            Image=\"\", Visible=false, Active=false,\n        }),\n        key=text(front, \"Key\", \"\", 12, S.Key),\n        label=text(front, \"Label\", \"\", S.FontSize, S.Text),\n        tick=make(\"Frame\", front, \"Equipped\", {\n            BackgroundColor3=S.SelectedInk, BorderSizePixel=0, Visible=false,\n        }),\n    }\n    v.emoji.TextTruncate = Enum.TextTruncate.None\n    v.key.TextXAlignment = Enum.TextXAlignment.Left\n    v.key.FontFace = controlFace\n    return v\nend\n\nlocal function geometry(w, h, touch, overflow, visible)\n    local margin = if touch and w>=500 and w>h*1.3 then min(132, floor(w*.2)) else 12\n    local available = max(92, w-2*margin)\n    local minimum = if touch then 44 else 38\n    local gap = min(S.Gap,max(2,floor((available-2*minimum)/2)))\n    local count = clamp(floor((available+gap)/(minimum+gap))-1,1,S.Slots)\n    local size = max(32,min(S.Size,floor((available-count*gap)/(count+1)),floor(h*.27)))\n    local n = visible or count\n    local barWidth = (n+1)*size+n*gap\n    local bottom = if touch and w<500 and h>=460 then min(130,floor(h*.21)) elseif h>=300 then 16 else 8\n    local panelWidth = min(w-20,max(304,(count+1)*size+count*gap))\n    local pad, head = 12,48\n    local cols = clamp(floor((panelWidth-2*pad+gap)/(size+gap)),1,9)\n    local cell = min(size+10,floor((panelWidth-2*pad-(cols-1)*gap)/cols))\n    local gridWidth = cols*cell+(cols-1)*gap\n    local rows = max(1,math.ceil((overflow or 0)/cols))\n    local scrollHeight = rows*cell+(rows-1)*gap\n    local above = bottom+size+max(10,gap)\n    local gridHeight = max(28,min(scrollHeight,h-above-head-pad-10,3*cell+2*gap))\n    return {\n        count=count,size=size,gap=gap,barWidth=barWidth,bottom=bottom,panelWidth=panelWidth,\n        head=head,cols=cols,cell=cell,gridWidth=gridWidth,gridHeight=gridHeight,\n        scrollHeight=scrollHeight,above=above,panelHeight=gridHeight+head+pad,\n    }\nend\n\nlocal function decorate(v, size, name, texture, emoji, key, equipped, picking)\n    local radius = min(S.Radius,floor(size/2))\n    local textSize = min(S.FontSize,max(11,floor(size*.24)))\n    local keySize = max(10,min(14,floor(size*.2)))\n    local keyX = max(5,floor(radius*.43)+3)\n    local keyY = max(4,floor(radius*.25)+2)\n    local color = if equipped then S.SelectedInk else S.Text\n    v.button.Size = px(size,size)\n    v.face.BackgroundColor3 = if equipped then S.Selected else S.Slot\n    v.face.BackgroundTransparency = if equipped then 0 else 1-S.Opacity/100\n    v.corner.CornerRadius = UDim.new(0, radius)\n    v.edge.Color = if picking and equipped then S.SelectedInk elseif picking or equipped then S.Selected else S.Border\n    v.edge.Thickness = if picking then max(S.Stroke,3) else S.Stroke\n    v.edge.Enabled = picking or S.Stroke > 0\n    if v.image.Image ~= texture then v.image.Image = texture end\n    local loaded = texture ~= \"\" and v.image.IsLoaded\n    v.image.Visible = loaded\n    local showEmoji = not loaded and emoji ~= \"\"\n    local art = loaded or showEmoji\n    local hasName = name ~= \"\" and (v==bagView or S.Names or not art)\n    local labelY = if art then size-6-textSize*.5 else floor(size/2)+(if key ~= \"\" then floor(keySize*.45) else 0)\n    local imageSize = min(48,max(16,floor(size*(if hasName then .44 else .57))))\n    local imageY = floor((size-imageSize-(if hasName then textSize else 0))/2)+(if key ~= \"\" then 2 else 0)\n    v.image.Size = px(imageSize,imageSize)\n    v.image.Position = px(floor((size-imageSize)/2),imageY)\n    v.emoji.Visible = showEmoji\n    if showEmoji then\n        v.emoji.Size, v.emoji.Position = v.image.Size, v.image.Position\n        v.emoji.Text, v.emoji.TextColor3, v.emoji.TextSize = emoji, color, floor(imageSize*.83)\n    end\n    v.key.Visible = key ~= \"\"\n    v.key.Text, v.key.TextSize = key, keySize\n    v.key.TextColor3 = if equipped then color else S.Key\n    v.key.Position, v.key.Size = px(keyX,keyY-1),px(keySize+4,keySize+2)\n    v.label.Visible = hasName\n    v.label.Text, v.label.TextColor3, v.label.TextSize = name, color, textSize\n    v.label.Position, v.label.Size = px(4,floor(labelY-textSize*.75)),px(size-8,math.ceil(textSize*1.5))\n    v.tick.Visible = equipped\n    v.tick.Size, v.tick.Position = px(floor(size*.24),3),px(floor(size*.38),4)\nend\n\n-- Track real instances. A tool moved by Humanoid can fire two Child events in one frame.\n-- One deferred snapshot sees its final parent without treating it as a new item.\nlocal function current(tool)\n    return tool and ((backpack and tool.Parent == backpack) or (character and tool.Parent == character))\nend\n\nlocal function scan()\n    local found, incoming = {}, {}\n    local function collect(parent)\n        if not parent then return end\n        for _, child in ipairs(parent:GetChildren()) do\n            if child:IsA(\"Tool\") and not found[child] then\n                found[child] = true\n                if not indices[child] then table.insert(incoming,child) end\n            end\n        end\n    end\n    collect(backpack)\n    collect(character)\n    local gone = {}\n    for tool in pairs(indices) do\n        if not found[tool] then table.insert(gone,tool) end\n    end\n    for _, tool in ipairs(gone) do\n        if drag and drag.tool == tool then cancelDrag() end\n        if sourceTool == tool then moving, sourceTool = false, nil end\n        slots[indices[tool]] = nil\n        indices[tool] = nil\n        disconnect(toolLinks[tool])\n        toolLinks[tool] = nil\n    end\n    local pos = 1\n    for _, tool in ipairs(incoming) do\n        while slots[pos] do pos += 1 end\n        slots[pos] = tool\n        indices[tool] = pos\n        local list = {}\n        toolLinks[tool] = list\n        changed(tool, \"Name\", queue, list)\n        changed(tool, \"TextureId\", queue, list)\n    end\nend\n\nlocal function bind(bag, avatar, human)\n    disconnect(containerLinks)\n    cancelDrag()\n    opened, moving, sourceTool, lastEquipped = false, false, nil, nil\n    stopAllMotion(true)\n    clearFocus()\n    backpack, character, humanoid = bag, avatar, human\n    local function watch(parent)\n        if not parent then return end\n        local function childChanged(child)\n            if child:IsA(\"Tool\") or child:IsA(\"Humanoid\") then queue() end\n        end\n        listen(parent.ChildAdded, childChanged, containerLinks)\n        listen(parent.ChildRemoved, childChanged, containerLinks)\n        listen(parent.AncestryChanged, queue, containerLinks)\n    end\n    watch(backpack)\n    watch(character)\n    if humanoid then\n        listen(humanoid.Died, queue, containerLinks)\n        local alive = humanoid.Health > 0\n        changed(humanoid, \"Health\", function()\n            if not humanoid then return end\n            local nextAlive = humanoid.Health > 0\n            if nextAlive ~= alive then\n                alive = nextAlive\n                queue()\n            end\n        end, containerLinks)\n    end\nend\n\nlocal function interactive()\n    return active and screen.Enabled and root.Visible and character and character.Parent\n        and player.Character == character and character ~= leaving\n        and backpack and backpack.Parent == player and humanoid and humanoid.Parent == character\n        and humanoid.Health > 0 and not UIS:GetFocusedTextBox() and not GuiService.MenuIsOpen\nend\n\nlocal function swap(a, b)\n    if not a or not b or a == b or not current(slots[a]) then return end\n    if slots[b] and not current(slots[b]) then return end\n    slots[a], slots[b] = slots[b], slots[a]\n    if slots[a] then indices[slots[a]] = a end\n    indices[slots[b]] = b\nend\n\nsetMoving = function(on)\n    moving = S.Reorder and opened and on\n    sourceTool = nil\n    queue()\nend\n\nchoose = function(index)\n    if not interactive() or not shape or (index > shape.count and not opened) then return end\n    local tool = slots[index]\n    if moving then\n        if not sourceTool then\n            if current(tool) then sourceTool = tool end\n        else\n            swap(indices[sourceTool],index)\n            moving, sourceTool = false, nil\n        end\n        queue()\n        return\n    end\n    if not current(tool) then return end\n    if tool.Parent == character then\n        humanoid:UnequipTools()\n    elseif tool.Parent == backpack then\n        -- EquipTool already puts away the current tool. Never call Activate or change CanBeDropped.\n        humanoid:EquipTool(tool)\n    end\n    queue()\nend\n\ntoggle = function(open)\n    if open == opened then return end\n    cancelDrag()\n    opened = open\n    panel.Interactable = opened\n    if not opened then clearFocus() end\n    animate(panel,if opened then \"open\" else \"close\",if opened then S.Open else S.Close)\n    pulse(bagView)\n    setMoving(false)\nend\n\nlocal function inside(obj, x, y)\n    local p, size = obj.AbsolutePosition, obj.AbsoluteSize\n    return x >= p.X and x < p.X+size.X and y >= p.Y and y < p.Y+size.Y\nend\n\nlocal function setEdge(index, highlight)\n    local v = views[index]\n    if not v then return end\n    local equipped = v.tool and v.tool.Parent == character\n    v.edge.Color = if highlight and equipped then S.SelectedInk elseif highlight or equipped then S.Selected else S.Border\n    v.edge.Enabled = highlight or S.Stroke > 0\n    v.edge.Thickness = if highlight then max(3,S.Stroke) else S.Stroke\nend\n\ncancelDrag = function()\n    if not drag then return end\n    if drag.moved then\n        for _, i in ipairs({drag.index, drag.target}) do\n            local v = views[i]\n            if v then\n                v.blockUntil = os.clock()+.16\n                setEdge(i,false)\n            end\n        end\n    end\n    drag = nil\nend\n\nlocal function beginDrag(index, input)\n    if not S.Reorder or drag or moving or not interactive() or index > shape.count then return end\n    if not current(slots[index]) then return end\n    local touch = input.UserInputType == Enum.UserInputType.Touch\n    if not touch and input.UserInputType ~= Enum.UserInputType.MouseButton1 then return end\n    local v = views[index]\n    local p, size = v.button.AbsolutePosition, v.button.AbsoluteSize\n    v.blockUntil = 0\n    -- A displacement from the source center keeps input and GUI in one inset coordinate system.\n    drag = {index=index, tool=slots[index], input=input, touch=touch, moved=false,\n        x=input.Position.X, y=input.Position.Y, cx=p.X+size.X*.5, cy=p.Y+size.Y*.5}\nend\n\nmarkTarget = function(input)\n    if not drag then return end\n    if drag.touch then\n        if input ~= drag.input then return end\n    elseif input.UserInputType ~= Enum.UserInputType.MouseMovement and input ~= drag.input then\n        return\n    end\n    local dx, dy = input.Position.X-drag.x, input.Position.Y-drag.y\n    if not drag.moved and dx*dx+dy*dy < 49 then return end\n    local x, y = drag.cx+dx, drag.cy+dy\n    drag.moved = true\n    local target = nil\n    for i, v in pairs(views) do\n        if i ~= drag.index and v.button.Visible and inside(v.button,x,y)\n            and (i <= shape.count or (opened and inside(grid,x,y))) then\n            target = i\n            break\n        end\n    end\n    if drag.target then setEdge(drag.target,false) end\n    drag.target = target\n    if target then setEdge(target,true) end\n    setEdge(drag.index,true)\nend\n\nlocal function finishDrag(input)\n    if not drag or (input ~= drag.input and (drag.touch or input.UserInputType ~= Enum.UserInputType.MouseButton1)) then return end\n    if input.UserInputState ~= Enum.UserInputState.Cancel then markTarget(input) end\n    local final = drag\n    cancelDrag()\n    if final.moved and final.target and input.UserInputState ~= Enum.UserInputState.Cancel and interactive()\n        and slots[final.index] == final.tool then\n        swap(final.index,final.target)\n        queue()\n    end\nend\n\nlocal function slotView(i, parent)\n    local v = views[i]\n    if not v then\n        v = viewFor(parent,\"Slot\"..i)\n        views[i] = v\n        changed(v.image, \"IsLoaded\", queue, v.links)\n        listen(v.button.InputBegan, function(input) beginDrag(i,input) end, v.links)\n        listen(v.button.Activated, function()\n            if (drag and drag.moved) or os.clock() < (v.blockUntil or 0) then return end\n            if slots[i] == v.tool then choose(i) end\n        end, v.links)\n    elseif v.button.Parent ~= parent then\n        v.button.Parent = parent\n    end\n    return v\nend\n\nlocal function slotContent(v, i, size, key)\n    local tool = slots[i]\n    if v.tool ~= tool then stopTrack(v,true) end\n    v.tool = tool\n    local name, texture, emoji = \"\", \"\", \"\"\n    if tool then\n        name = if tool.Name == \"\" then \"Tool\" else tool.Name\n        if S.Artwork then texture = tool.TextureId end\n        emoji = S.ItemEmoji\n    end\n    local available = (i <= shape.count or opened) and (tool ~= nil or (moving and sourceTool ~= nil))\n    v.button.Visible, v.button.Active, v.button.Selectable = true, available, available\n    decorate(v, size, name, texture, emoji, key, tool ~= nil and tool.Parent == character,\n        tool ~= nil and sourceTool == tool)\nend\n\nlocal function navigation(rows)\n    local selected = GuiService.SelectedObject\n    local valid = false\n    for i, row in ipairs(rows) do\n        local above, below = rows[i-1], rows[i+1]\n        for j, b in ipairs(row) do\n            b.NextSelectionLeft = row[j-1] or b\n            b.NextSelectionRight = row[j+1] or b\n            b.NextSelectionUp = if above then above[min(j,#above)] else b\n            b.NextSelectionDown = if below then below[min(j,#below)] else b\n            if b == selected then valid = true end\n        end\n    end\n    if selected and not valid and selected:IsDescendantOf(screen) then\n        GuiService.SelectedObject = bagView.button\n    end\nend\n\nlocal function render(w, h, rebound)\n    local touch = UIS.PreferredInput == Enum.PreferredInput.Touch\n    local pad = UIS.PreferredInput == Enum.PreferredInput.Gamepad\n    local count = geometry(w,h,touch).count\n    local hot, extra, kept, rows = {}, {}, {}, {}\n    for i=1,count do\n        if slots[i] or S.Empty or moving then table.insert(hot,i) end\n    end\n    for i in pairs(slots) do\n        if i>count then table.insert(extra,i) end\n    end\n    table.sort(extra)\n    local g = geometry(w,h,touch,#extra,#hot)\n    if shape and (shape.count ~= g.count or shape.size ~= g.size) then cancelDrag() end\n    shape = g\n\n    panel.Size = px(g.panelWidth,g.panelHeight)\n    place(panel,if tracks[panel] then tracks[panel].pose else rest)\n    panel.Visible = opened or tracks[panel] ~= nil\n    panel.Active, panel.Interactable = opened, opened\n    close.Active, close.Selectable = opened, opened\n    grid.ScrollingEnabled, grid.Active = opened, opened\n    title.FontFace = if moving then controlFace else face\n    title.Text = if moving then (if sourceTool then \"Pick a slot\" else \"Pick a tool\") else \"Backpack\"\n    title.Size = UDim2.new(1,if S.Reorder then -166 else -90,0,g.head)\n    move.Visible = S.Reorder\n    move.Active = opened and next(indices) ~= nil\n    move.Selectable = move.Active\n    move.Text = if moving then \"Cancel\" else \"Move\"\n    move.TextColor3 = if moving then S.SelectedInk else S.Text\n    move.BackgroundColor3 = if moving then S.Selected else S.Slot\n    move.BackgroundTransparency = if moving then 0 else 1-S.Opacity/100\n    grid.Size = px(g.panelWidth-10,g.gridHeight)\n    grid.Position = px(5,g.head)\n    grid.CanvasSize = px(0,g.scrollHeight)\n    empty.Visible = #extra == 0\n    empty.Text = if next(indices) then \"No spare tools\" else \"No tools yet\"\n    empty.Position, empty.Size = px(12,g.head),px(g.panelWidth-24,g.gridHeight)\n    if panel.Visible then\n        if opened then table.insert(rows, if S.Reorder and move.Active then {move,close} else {close}) end\n        local inset = floor((g.panelWidth-10-g.gridWidth)/2)\n        for j, i in ipairs(extra) do\n            local x, y = (j-1)%g.cols, floor((j-1)/g.cols)\n            local v = slotView(i,grid)\n            kept[i] = true\n            v.button.Position = px(inset+x*(g.cell+g.gap),y*(g.cell+g.gap))\n            slotContent(v,i,g.cell,\"\")\n            if opened then\n                if x == 0 then table.insert(rows,{}) end\n                table.insert(rows[#rows],v.button)\n            end\n        end\n    end\n    bar.Size = px(g.barWidth,g.size)\n    bar.Position = UDim2.new(.5,0,1,-g.bottom)\n    local hotRow = {}\n    for j, i in ipairs(hot) do\n        local v = slotView(i,bar)\n        kept[i] = true\n        v.button.Position = px((j-1)*(g.size+g.gap),0)\n        local key = if S.Keys and not touch and not pad then tostring(i) else \"\"\n        slotContent(v,i,g.size,key)\n        if v.button.Selectable then table.insert(hotRow,v.button) end\n    end\n    bagView.button.Position = px(#hot*(g.size+g.gap),0)\n    local bagKey = if S.Keys and not touch then (if pad then \"Y\" else \"B\") else \"\"\n    decorate(bagView,g.size,\"Bag\",\"\",S.BagEmoji,bagKey,false,false)\n    table.insert(hotRow,bagView.button)\n    table.insert(rows,hotRow)\n    navigation(rows)\n    local remove = {}\n    for i in pairs(views) do\n        if not kept[i] then table.insert(remove,i) end\n    end\n    for _, i in ipairs(remove) do\n        local v = views[i]\n        stopTrack(v,false)\n        disconnect(v.links)\n        v.button:Destroy()\n        views[i] = nil\n    end\n    animateSelection(rebound)\nend\n\nrefresh = function()\n    pending = false\n    if screen.Parent ~= playerGui or not screen.Enabled or root.Parent ~= screen\n        or bar.Parent ~= root or panel.Parent ~= root or grid.Parent ~= panel then\n        shutdown()\n        return\n    end\n    local bag = player:FindFirstChildOfClass(\"Backpack\")\n    local avatar = player.Character\n    if avatar == leaving then avatar = nil end\n    local human = avatar and avatar:FindFirstChildOfClass(\"Humanoid\")\n    local rebound = bag ~= backpack or avatar ~= character or human ~= humanoid\n    if rebound then bind(bag,avatar,human) end\n    scan()\n    local size = root.AbsoluteSize\n    local width, height = floor(size.X), floor(size.Y)\n    if not bag or not avatar or not avatar.Parent or not human or human.Health <= 0 or width<160 or height<180 then\n        active = false\n        returnControl()\n        opened, moving, sourceTool, lastEquipped = false, false, nil, nil\n        cancelDrag()\n        stopAllMotion(true)\n        root.Visible = false\n        clearFocus()\n        return\n    end\n\n    -- Render and wire the replacement before touching any CoreGui setting.\n    render(width,height,rebound)\n    root.Visible = true\n    assert(screen.Enabled and bar.Visible and bagView.button.Parent == bar, \"Missing hotbar\")\n    if not active or rebound then\n        local original = StarterGui:GetCoreGuiEnabled(Enum.CoreGuiType.Backpack)\n        if original then\n            ownsNative = true\n            StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.Backpack, false)\n            assert(not StarterGui:GetCoreGuiEnabled(Enum.CoreGuiType.Backpack), \"Native Backpack refused the switch\")\n        end\n        active = true\n    end\nend\n\nqueue = function()\n    if stopped or pending then return end\n    pending = true\n    task.defer(function() guarded(refresh) end)\nend\n\nlocal function onInput(input, processed)\n    if processed or not interactive() then return end\n    local code = input.KeyCode\n    if input.UserInputType == Enum.UserInputType.Keyboard then\n        if UIS:IsKeyDown(Enum.KeyCode.LeftControl) or UIS:IsKeyDown(Enum.KeyCode.RightControl)\n            or UIS:IsKeyDown(Enum.KeyCode.LeftAlt) or UIS:IsKeyDown(Enum.KeyCode.RightAlt)\n            or UIS:IsKeyDown(Enum.KeyCode.LeftShift) or UIS:IsKeyDown(Enum.KeyCode.RightShift)\n            or UIS:IsKeyDown(Enum.KeyCode.LeftMeta) or UIS:IsKeyDown(Enum.KeyCode.RightMeta) then return end\n        local i = slotKeys[code]\n        if i and i <= shape.count then\n            choose(i)\n        elseif code == Enum.KeyCode.B or code == Enum.KeyCode.Backquote then\n            toggle(not opened)\n        end\n        return\n    end\n    if code ~= Enum.KeyCode.ButtonY and code ~= Enum.KeyCode.ButtonB then return end\n    local selected = GuiService.SelectedObject\n    if selected and not selected:IsDescendantOf(screen) then return end\n    if code == Enum.KeyCode.ButtonY then\n        local enter = not opened\n        toggle(enter)\n        if enter then\n            task.defer(function()\n                guarded(function()\n                    if not interactive() or not opened then return end\n                    local focus = GuiService.SelectedObject\n                    if focus and not focus:IsDescendantOf(screen) then return end\n                    local first = nil\n                    for i, v in pairs(views) do\n                        if v.button.Parent == grid and (not first or i < first) then first = i end\n                    end\n                    GuiService.SelectedObject = if first then views[first].button else close\n                end)\n            end)\n        end\n    elseif moving then\n        setMoving(false)\n    elseif opened then\n        toggle(false)\n    elseif selected then\n        clearFocus()\n    end\nend\n\nlocal function start()\n    playerGui = player:WaitForChild(\"PlayerGui\",15)\n    assert(playerGui, \"PlayerGui unavailable\")\n    if playerGui:FindFirstChild(\"GrugInventoryUI\") then\n        warn(\"GrugInventory already mounted. Keep one copy in StarterPlayerScripts.\")\n        return\n    end\n    screen = script:FindFirstChild(\"GrugInventoryUI\") or make(\"ScreenGui\",nil,\"GrugInventoryUI\")\n    assert(screen:IsA(\"ScreenGui\"), \"Invalid GUI template\")\n    screen.ResetOnSpawn = false\n    screen.ScreenInsets = Enum.ScreenInsets.CoreUISafeInsets\n    screen.ZIndexBehavior = Enum.ZIndexBehavior.Sibling\n    screen.DisplayOrder = 1\n    root = take(screen,\"Viewport\",\"Frame\")\n    root.Visible = false\n    root.Size, root.Position = scale(1,1), scale(0,0)\n    bar = take(root,\"Hotbar\",\"Frame\")\n    bar.AnchorPoint = Vector2.new(.5,1)\n    bar.Visible = true\n    bar.ZIndex = 2\n    panel = take(root,\"Backpack\",\"CanvasGroup\")\n    panelScale = make(\"UIScale\",panel,\"Motion\",{Scale=1})\n    panel.AnchorPoint = Vector2.new(.5,1)\n    panel.BackgroundTransparency, panel.BackgroundColor3 = 1-S.Opacity/100, S.Panel\n    panel.Visible, panel.Active = false, true\n    outline(panel, if S.Radius == 0 then 0 else S.Radius+4)\n    grid = take(panel,\"Contents\",\"ScrollingFrame\")\n    grid.ScrollBarThickness = 4\n    grid.ScrollBarImageColor3 = S.Border\n    grid.ScrollingDirection = Enum.ScrollingDirection.Y\n    grid.ClipsDescendants = true\n    grid.Active, grid.Selectable = true, false\n    title = text(panel, \"Heading\", \"Backpack\", clamp(S.FontSize+5,16,22), S.Text)\n    title.Position = px(16,0)\n    title.TextXAlignment = Enum.TextXAlignment.Left\n    empty = text(panel,\"Empty\",\"No spare tools\",14,S.Key)\n    move = button(panel,\"Move\",\"Move\")\n    move.Size, move.Position = px(70,32),UDim2.new(1,-140,0,8)\n    outline(move, min(13,S.Radius))\n    close = button(panel,\"Close\",\"Close\")\n    close.Size, close.Position = px(54,32),UDim2.new(1,-64,0,8)\n    close.TextSize = 13\n    outline(close, min(13,S.Radius))\n    bagView = viewFor(bar,\"Bag\")\n    bagView.button.Visible = true\n\n    listen(bagView.button.Activated, function() if interactive() then toggle(not opened) end end)\n    listen(close.Activated, function() if opened and interactive() then toggle(false) end end)\n    listen(move.Activated, function() if opened and interactive() then setMoving(not moving) end end)\n    listen(UIS.InputBegan, onInput)\n    listen(UIS.InputChanged, markTarget)\n    listen(UIS.InputEnded, finishDrag)\n    listen(UIS.WindowFocusReleased, cancelDrag)\n    changed(UIS,\"PreferredInput\",queue)\n    if hasMotionSetting then\n        changed(GuiService,\"ReducedMotionEnabled\",function()\n            if quiet() then stopAllMotion(true) end\n            queue()\n        end)\n    end\n    changed(root,\"AbsoluteSize\",queue)\n    listen(player.CharacterAdded, function()\n        leaving = nil\n        queue()\n    end)\n    listen(player.CharacterRemoving, function(obj)\n        leaving = obj\n        queue()\n    end)\n    changed(player,\"Character\",queue)\n    local function playerChild(child)\n        if child:IsA(\"Backpack\") then queue() end\n    end\n    listen(player.ChildAdded,playerChild)\n    listen(player.ChildRemoved,playerChild)\n    listen(script.Destroying,function() shutdown() end)\n    listen(script.AncestryChanged,function()\n        if script.Parent ~= host then shutdown() end\n    end)\n    screen.Parent = playerGui\n    screen.Enabled = true\n    listen(screen.Destroying,function() shutdown() end)\n    listen(screen.AncestryChanged,function()\n        if screen.Parent ~= playerGui or playerGui.Parent ~= player then shutdown() end\n    end)\n    changed(screen,\"Enabled\",function() if not screen.Enabled then shutdown() end end)\n    changed(root,\"Visible\",function() if active and not root.Visible then shutdown() end end)\n    changed(bar,\"Visible\",function() if active and not bar.Visible then shutdown() end end)\n    changed(bagView.button,\"Visible\",function() if active and not bagView.button.Visible then shutdown() end end)\n    for _, piece in ipairs({root,bar,panel,grid,bagView.button}) do\n        listen(piece.AncestryChanged,queue)\n    end\n    queue()\nend\n\nguarded(start)\n";
// Enum names are the Studio values. The other strings name bundled preview faces.
const FONTS = {
  'Builder Sans': {
    BuilderSans: ['Builder Sans', '', 400], BuilderSansMedium: ['Builder Sans Medium', '', 500],
    BuilderSansBold: ['Builder Sans Bold', '', 700], BuilderSansExtraBold: ['Builder Sans Extra Bold', '', 800]
  },
  'Sans serif': {
    Arimo: ['Arimo', 'arimo'], ArimoBold: ['Arimo Bold', 'arimo', 700],
    Highway: ['Highway', 'oswald'], JosefinSans: ['Josefin Sans', 'josefin-sans'],
    Jura: ['Jura', 'jura'], Nunito: ['Nunito', 'nunito'], Oswald: ['Oswald', 'oswald'],
    Roboto: ['Roboto', 'roboto'], RobotoCondensed: ['Roboto Condensed', 'roboto-condensed'],
    SourceSans: ['Source Sans', 'source-sans-pro'], SourceSansLight: ['Source Sans Light', 'source-sans-pro', 300],
    SourceSansItalic: ['Source Sans Italic', 'source-sans-pro', 400, 'italic'],
    SourceSansSemibold: ['Source Sans Semibold', 'source-sans-pro', 600],
    SourceSansBold: ['Source Sans Bold', 'source-sans-pro', 700],
    TitilliumWeb: ['Titillium Web', 'titillium-web'], Ubuntu: ['Ubuntu', 'ubuntu']
  },
  'Serif': {
    Antique: ['Antique', 'cinzel'], Bodoni: ['Bodoni', 'bodoni-moda'], Fantasy: ['Fantasy', 'balthazar'],
    Fondamento: ['Fondamento', 'fondamento'], Garamond: ['Garamond', 'eb-garamond'],
    GrenzeGotisch: ['Grenze Gotisch', 'grenze-gotisch'], Merriweather: ['Merriweather', 'merriweather']
  },
  'Display & handwriting': {
    AmaticSC: ['Amatic SC', 'amatic-sc'], Bangers: ['Bangers', 'bangers'], Cartoon: ['Cartoon', 'comic-neue'],
    Creepster: ['Creepster', 'creepster'], DenkOne: ['Denk One', 'denk-one'],
    FredokaOne: ['Fredoka One', 'fredoka-one'], IndieFlower: ['Indie Flower', 'indie-flower'],
    Kalam: ['Kalam', 'kalam'], LuckiestGuy: ['Luckiest Guy', 'luckiest-guy'],
    PatrickHand: ['Patrick Hand', 'patrick-hand'], PermanentMarker: ['Permanent Marker', 'permanent-marker'],
    SpecialElite: ['Special Elite', 'special-elite']
  },
  'Pixel, tech & mono': {
    Arcade: ['Arcade', 'press-start-2p'], Code: ['Code', 'inconsolata'], Michroma: ['Michroma', 'michroma'],
    RobotoMono: ['Roboto Mono', 'roboto-mono'], Sarpanch: ['Sarpanch', 'sarpanch'], SciFi: ['Sci Fi', 'orbitron']
  }
};
const faces = new Map(Object.values(FONTS).flatMap(group => Object.entries(group)));
function setFont(node, key) {
  const [, family, weight=400, type='normal'] = faces.get(key);
  node.style.fontFamily = family ? '"Preview-' + family + '", var(--g-font)' : 'var(--g-font)';
  node.style.fontWeight = weight;
  node.style.fontStyle = type;
}

// One clip per interaction. Everything in a saved style is primitive and allowlisted.
const clips=['open','close','toggle'];
const clipTitles={open:'Open',close:'Close',toggle:'Toggle'};
const panelKinds={Glide:'Glide',Slide:'Slide',Zoom:'Zoom',Fade:'Fade',None:'None'};
const toggleKinds={Pulse:'Pulse',Press:'Press',Nudge:'Nudge',Tilt:'Tilt',None:'None'};
const toggleTargets={Both:'Items and bag',Tools:'Items',Bag:'Bag'};
const sides={Down:'Below',Up:'Above',Left:'Left',Right:'Right'};
const eases={
  Linear:['Linear','Out','Linear'],
  QuadOut:['Quad','Out','Quad out'], QuadIn:['Quad','In','Quad in'], QuadInOut:['Quad','InOut','Quad in-out'],
  CubicOut:['Cubic','Out','Cubic out'], CubicIn:['Cubic','In','Cubic in'], CubicInOut:['Cubic','InOut','Cubic in-out'],
  SineOut:['Sine','Out','Sine out'], SineIn:['Sine','In','Sine in'], SineInOut:['Sine','InOut','Sine in-out']
};
const motionLimits={
  Time:['Time',60,1600,'ms'],Power:['Strength',1,100,'%'],Peak:['Turns back at',15,85,'%']
};
const motionDefaults={
  openType:'Glide',openTime:320,openEase:'CubicOut',openPower:50,openSide:'Down',
  closeType:'Slide',closeTime:220,closeEase:'QuadIn',closePower:38,closeSide:'Down',
  toggleType:'Pulse',toggleTime:240,toggleEase:'SineInOut',togglePower:60,toggleSide:'Up',
  togglePeak:35,toggleTarget:'Both',reduceMotion:false
};
const includesKey=(table,x)=>typeof x==='string' && Object.hasOwn(table,x);
const within=(v,[,lo,hi])=>Number.isInteger(v) && v>=lo && v<=hi;
function validMotion(s){
  return typeof s.reduceMotion==='boolean' && includesKey(toggleTargets,s.toggleTarget) &&
    within(s.togglePeak,motionLimits.Peak) && clips.every(id=>
      includesKey(id==='toggle'?toggleKinds:panelKinds,s[id+'Type']) &&
      includesKey(eases,s[id+'Ease']) && includesKey(sides,s[id+'Side']) &&
      (s[id+'Type']!=='Tilt' || ['Left','Right'].includes(s[id+'Side'])) &&
      within(s[id+'Time'],motionLimits.Time) && within(s[id+'Power'],motionLimits.Power));
}
function clipOf(s,id){
  return {kind:s[id+'Type'],ms:s[id+'Time'],ease:s[id+'Ease'],power:s[id+'Power'],
          side:s[id+'Side'],peak:s.togglePeak/100};
}
// The browser mirrors TweenService:GetValue for the monotone easing families offered here.
function easeFraction(name,t){
  if(t<=0 || t>=1)return clamp(t,0,1);
  const [curve,dir]=eases[name];
  if(curve==='Linear')return t;
  const inside=x=>curve==='Sine'?1-Math.cos(x*Math.PI/2):curve==='Quad'?x*x:x*x*x;
  if(dir==='In')return inside(t);
  if(dir==='Out')return 1-inside(1-t);
  if(curve==='Sine')return (1-Math.cos(t*Math.PI))/2;
  return t<.5?inside(t*2)/2:1-inside((1-t)*2)/2;
}
const rest={x:0,y:0,scale:1,turn:0,fade:0};
function effectPose(c){
  const a=c.power/100;
  const pose={...rest};
  if(['Slide','Glide','Nudge'].includes(c.kind)){
    const d=Math.max(1,(c.kind==='Nudge'?12:88)*a);
    pose.x=c.side==='Left'?-d:c.side==='Right'?d:0;
    pose.y=c.side==='Up'?-d:c.side==='Down'?d:0;
  }
  if(c.kind==='Zoom')pose.scale=1-.5*a;
  if(c.kind==='Glide')pose.scale=1-.28*a;
  if(c.kind==='Pulse')pose.scale=1+.2*a;
  if(c.kind==='Press')pose.scale=1-.25*a;
  if(c.kind==='Tilt')pose.turn=(c.side==='Left'?-16:16)*a;
  if(includesKey(panelKinds,c.kind) && c.kind!=='None')pose.fade=1;
  return pose;
}
function interpolatePose(a,b,f){
  const result={};
  for(const key in rest)result[key]=a[key]+(b[key]-a[key])*f;
  return result;
}
function poseAt(id,c,t,start){
  const effect=effectPose(c);
  if(id==='toggle'){
    return t<c.peak?interpolatePose(start||rest,effect,easeFraction(c.ease,t/c.peak)):
      interpolatePose(effect,rest,easeFraction(c.ease,(t-c.peak)/(1-c.peak)));
  }
  const open=id==='open';
  return interpolatePose(start||(open?effect:rest),open?rest:effect,easeFraction(c.ease,t));
}
function curveHeight(id,c,t){
  if(id!=='toggle'){
    const v=easeFraction(c.ease,t);
    return id==='open'?v:1-v;
  }
  return t<c.peak?easeFraction(c.ease,t/c.peak):1-easeFraction(c.ease,(t-c.peak)/(1-c.peak));
}

// Palette roles are exact Lospec swatches.
const emojiChoices=new Map([["","None"],["⭐","Star"],["❤️","Heart"],["💎","Gem"],["🔥","Fire"],["✨","Sparkles"],["💥","Impact"],["⚡","Bolt"],["🛡️","Shield"],["🗡️","Sword"],["🎒","Bag"],["🎁","Gift"],["🪙","Coin"],["🔑","Key"],["💬","Speech"],["👋","Wave"],["😊","Smile"],["👍","Thumbs up"],["🌿","Leaf"],["🎯","Target"],["🚀","Rocket"],["⚠️","Warning"],["✅","Check"],["❌","Cross"]]);

const $ = id => document.getElementById(id);
const all = selector => Array.from(document.querySelectorAll(selector));
const clamp = (n,lo,hi) => Math.min(hi,Math.max(lo,n));
const roles = {panel:'Bag',slot:'Slot',border:'Border',selected:'In hand',text:'Text',key:'Numbers'};
const limits = {
  slots:['Slots',1,9,''], size:['Slot size',48,88,'px'], gap:['Spacing',2,16,'px'],
  radius:['Round corners',0,32,'px'], stroke:['Border',0,4,'px'], fontSize:['Text size',11,18,'px'],
  opacity:['Opacity',20,100,'%']
};
const switches = {
  artwork:['Pictures','Use the supplied Tool’s TextureId when loaded. The sample has no textures.'],
  names:['Names','Show names under artwork or emoji. A name always appears if no other content is available.'],
  keys:['Numbers','Keep 1–9 and B active even when hidden.'],
  empty:['Empty slots','Show unused hotbar positions.'],
  reorder:['Players can move items','Drag on the hotbar or use Move in the bag.']
};
const colors = {};
function bindFamily(i, values) {
  const {id,colors:list}=paletteData[i];
  const get=val=>{
    if (!list.includes('#'+val)) throw Error('Invalid palette swatch in '+id);
    return '#'+val;
  };
  colors[id]=Object.fromEntries(Object.keys(roles).map((k,j)=>[k,get(values.split(' ')[j])]));

}
bindFamily(0,'10141F 172038 3C5E8B 73BED3 EBEDE9 A4DDDB');
bindFamily(1,'1A1C2C 333C57 566C86 FFCD75 F4F4F4 73EFF7');
bindFamily(2,'0D2B45 203C56 544E68 FFAA5E FFECD6 FFD4A3');
bindFamily(3,'1F0E1C 3E2137 584563 7EC4C1 F5EDBA D79B7D');
bindFamily(4,'C0CBDC FFFFFF 8B9BB4 265C42 181425 193C3E');
const layouts={
  Adventure:{slots:5,size:66,gap:8,radius:12,stroke:2,fontSize:13,names:true,keys:true,empty:true},
  Arena:{slots:4,size:60,gap:5,radius:5,stroke:2,fontSize:12,names:true,keys:true,empty:false},
  Survival:{slots:9,size:54,gap:4,radius:2,stroke:1,fontSize:12,names:true,keys:true,empty:true},
  Cozy:{slots:4,size:78,gap:11,radius:22,stroke:2,fontSize:15,names:true,keys:false,empty:true},
  Classic:{slots:6,size:60,gap:5,radius:0,stroke:1,fontSize:14,names:true,keys:true,empty:true}
};
const baseDefaults={palette:'apollo',...colors.apollo,...layouts.Adventure,opacity:100,font:'BuilderSansBold',bagEmoji:'🎒',itemEmoji:'',artwork:true,reorder:true};
const defaults={...baseDefaults,...motionDefaults};
const allKeys=Object.keys(defaults);
const swatch=value=>typeof value==='string' && /^#[0-9A-F]{6}$/.test(value);
const family=s=>paletteData.find(p=>p.id===s.palette);
const same=(a,b)=>Object.keys(b).every(k=>b[k]===a[k]);
function validStyle(s) {
  if(!s || typeof s!=='object' || Array.isArray(s) || Object.keys(s).length!==allKeys.length ||
     !allKeys.every(k=>Object.hasOwn(s,k)) || !family(s) || !faces.has(s.font)) return false;
  return validMotion(s) && Object.keys(roles).every(k=>swatch(s[k])) && emojiChoices.has(s.bagEmoji) && emojiChoices.has(s.itemEmoji) &&
    (s.names || s.artwork || Boolean(s.itemEmoji)) &&
    Object.keys(switches).every(k=>typeof s[k]==='boolean') &&
    Object.entries(limits).every(([k,[,lo,hi]])=>Number.isInteger(s[k]) && s[k]>=lo && s[k]<=hi);
}
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
function luminance(value){
  const [r,g,b]=(typeof value==='string' ? rgb(value) : value).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  return .2126*r+.7152*g+.0722*b;
}
const ratio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
const mix=(front,back,t)=>rgb(front).map((v,i)=>v*t+back[i]*(1-t));
function worst(ink,intervals){
  const inkL=luminance(ink);
  return Math.min(...intervals.map(([a,b])=>ratio(inkL,clamp(inkL,a,b))));
}
function best(choices,ranges){
  return choices.reduce((a,b)=>worst(b,ranges)>worst(a,ranges)?b:a);
}
function selectedInk(s){
  const l=luminance(s.selected), ranges=[[l,l]];
  const pick=best([s.panel,s.text,...family(s).colors],ranges);
  return worst(pick,ranges)>=4.5 ? pick : best(['#000000','#FFFFFF'],ranges);
}
function contrast(s) {
  // Include the bar over a dark or light world, the panel, and slots over that panel.
  const t=s.opacity/100;
  const range=fn=>[luminance(fn([0,0,0])),luminance(fn([255,255,255]))];
  const panel=bg=>mix(s.panel,bg,t);
  const plain=bg=>mix(s.slot,bg,t);
  const inBag=bg=>plain(panel(bg));
  const ranges=[range(plain),range(inBag)], allRanges=[...ranges,range(panel)];
  const text=worst(s.text,allRanges), key=worst(s.key,allRanges);
  const active=worst(s.selected,ranges), selectedText=ratio(luminance(s.selected),luminance(selectedInk(s)));
  return {text,key,active,selectedText,ok:text>=4.5 && key>=4.5 && active>=3 && selectedText>=4.5,allRanges,ranges};
}
function fixContrast(value){
  const s={...value,opacity:100};
  const check=contrast(s), list=family(s).colors;
  if(check.text<4.5) s.text=best(list,check.allRanges);
  if(check.key<4.5) s.key=best(list,check.allRanges);
  if(check.active<3) s.selected=best(list,check.ranges);
  if(!contrast(s).ok) Object.assign(s,colors[s.palette]);
  return s;
}
// Kept in sync with the exported LocalScript. Width and height exclude Roblox safe insets.
function geometry(w,h,s,touch,overflow=-1,visible=-1){
  const margin=touch && w>=500 && w>h*1.3 ? Math.min(132,Math.floor(w*.2)) : 12;
  const available=Math.max(92,w-2*margin);
  const min=touch?44:38;
  const gap=Math.min(s.gap,Math.max(2,Math.floor((available-2*min)/2)));
  const count=clamp(Math.floor((available+gap)/(min+gap))-1,1,s.slots);
  const size=Math.max(32,Math.min(s.size,Math.floor((available-count*gap)/(count+1)),Math.floor(h*.27)));
  const n=visible<0?count:visible;
  const barWidth=(n+1)*size+n*gap;
  const bottom=touch && w<500 && h>=460 ? Math.min(130,Math.floor(h*.21)) : h>=300?16:8;
  const panelWidth=Math.min(w-20,Math.max(304,(count+1)*size+count*gap));
  const pad=12, head=48;
  const cols=clamp(Math.floor((panelWidth-2*pad+gap)/(size+gap)),1,9);
  const cell=Math.min(size+10,Math.floor((panelWidth-2*pad-(cols-1)*gap)/cols));
  const gridWidth=cols*cell+(cols-1)*gap;
  const rows=Math.max(1,Math.ceil(Math.max(0,overflow)/cols));
  const scrollHeight=rows*cell+(rows-1)*gap;
  const above=bottom+size+Math.max(10,gap);
  const gridHeight=Math.max(28,Math.min(scrollHeight,h-above-head-pad-10,3*cell+2*gap));
  const panelHeight=gridHeight+head+pad;
  return {count,size,gap,barWidth,bottom,panelWidth,pad,head,cols,cell,gridWidth,gridHeight,scrollHeight,above,panelHeight};
}

// The only values interpolated into code are validated numbers, booleans, RGB tuples enum names and allowlisted Unicode.
const upper=k=>k[0].toUpperCase()+k.slice(1);
const color3=hex=>'Color3.fromRGB('+rgb(hex).join(', ')+')';
function source(s){
  if(!validStyle(s)) throw Error('Check the layout, colors and motion settings.');
  const lines=[];
  for(const k of Object.keys(roles)) lines.push('\t'+upper(k)+' = '+color3(s[k])+',');
  lines.push('\tSelectedInk = '+color3(selectedInk(s))+',');
  lines.push('\tBagEmoji = '+JSON.stringify(s.bagEmoji)+', ItemEmoji = '+JSON.stringify(s.itemEmoji)+',');
  lines.push('\tFont = Enum.Font.'+s.font+',');
  for(const k of [...Object.keys(limits),...Object.keys(switches)]) lines.push('\t'+upper(k)+' = '+s[k]+',');
  for(const id of clips){
    const c=clipOf(s,id),[curve,dir]=eases[c.ease];
    lines.push('\t'+upper(id)+' = { Kind = "'+c.kind+'", Duration = '+c.ms+'/1000, Power = '+c.power+
      '/100, Side = "'+c.side+'", Curve = Enum.EasingStyle.'+curve+', Ease = Enum.EasingDirection.'+dir+' },');
  }
  lines.push('\tPeak = '+s.togglePeak+'/100, ToggleTarget = "'+s.toggleTarget+'", ReduceMotion = '+s.reduceMotion+',');
  return template.replace('@@SETTINGS@@',lines.join('\n'));
}
const xmlStart='<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" version="4">\n';
const refs='<External>null</External><External>nil</External>\n';
const escapeXML=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
const prop=(t,k,v)=>'<'+t+' name="'+k+'">'+v+'</'+t+'>\n';
const bool=(key,v)=>prop('bool',key,v);
const str=(key,v)=>prop('string',key,escapeXML(v));
function item(cls,id,name,properties='',children=''){
  return '<Item class="'+cls+'" referent="RBX'+id.toString(16).padStart(32,'0')+'">\n<Properties>\n'+
    str('Name',name)+properties+'</Properties>\n'+children+'</Item>\n';
}
function model(s){
  const code=source(s).replaceAll(']]>',']]]]><![CDATA[>');
  const settings=JSON.stringify(Object.fromEntries(allKeys.map(k=>[k,s[k]])));
  const clear=prop('float','BackgroundTransparency',1)+prop('int','BorderSizePixel',0);
  const content=item('ScrollingFrame',6,'Contents',clear);
  const panel=item('CanvasGroup',5,'Backpack',clear+bool('Visible',false),content);
  const bar=item('Frame',4,'Hotbar',clear);
  const root=item('Frame',3,'Viewport',clear+prop('UDim2','Size','<XS>1</XS><XO>0</XO><YS>1</YS><YO>0</YO>'),bar+panel);
  const screen=item('ScreenGui',2,'GrugInventoryUI',bool('Enabled',false)+bool('ResetOnSpawn',false),root);
  const main=item('LocalScript',1,'GrugInventory',bool('Disabled',false)+prop('ProtectedString','Source','<![CDATA['+code+']]>'),screen);
  return xmlStart+'<!--GrugInventory/3 '+settings+'-->\n'+refs+main+'</roblox>\n';
}
function sampleModel(){
  // Direct Tool roots. Studio's normal StarterPack behavior supplies copies to the test player.
  const tools=samples.map((name,i)=>{
    return item('Tool',2*i+1,name,bool('RequiresHandle',false)+bool('CanBeDropped',false)+
      bool('Enabled',true)+str('ToolTip',name+' · sample '+(i+1)));
  });
  return xmlStart+refs+tools.join('')+'</roblox>\n';
}
async function readStyle(file) {
  // Read only a bounded, versioned snapshot. No XML, script, or path supplied by a file is executed.
  if(!file || file.size>512*1024 || !/\.rbxmx$/i.test(file.name)) throw Error('Invalid model');
  const header=await file.slice(0,4096).text();
  const match=header.match(/<!--GrugInventory\/([123]) (\{[^\r\n]{1,3000}\})-->/);
  if(!match) throw Error('Missing style data');
  let value=JSON.parse(match[2]);
  if(match[1]!=='3'){
    if(!value||typeof value.icons!=='boolean'||'artwork' in value||'itemEmoji' in value||'bagEmoji' in value)throw Error('Invalid previous style');
    value.artwork=value.icons;delete value.icons;
    value.bagEmoji='';value.itemEmoji='';
  }
  if(match[1]==='1'){
    const keys=Object.keys(baseDefaults);
    if(!value || typeof value!=='object' || Array.isArray(value) || Object.keys(value).length!==keys.length ||
       !keys.every(k=>Object.hasOwn(value,k)))throw Error('Invalid legacy style');
    value={...value,...motionDefaults,openType:'None',closeType:'None',toggleType:'None'};
  }
  if(!validStyle(value)) throw Error('Invalid style');
  return Object.fromEntries(allKeys.map(k=>[k,value[k]]));
}


const preview=$('screen'), bag=$('bag'), bar=$('bar'), grid=$('grid'), bagKey=$('bagKey');
const demo={
  device:matchMedia('(pointer:coarse)').matches || innerWidth<=580 ? 'touch':'desktop',
  open:true, order:[], equipped:null, set:'full', moving:false, from:null, geom:null
};
const slotViews=new Map();
let pointer=null, blockClick=null, gameLoop=0, previousButtons=[];
const px=v=>v+'px';
const varSet=(node,key,value)=>node.style.setProperty('--'+key,value);
const rgba=(value,opacity)=>'rgba('+rgb(value).join(',')+','+opacity/100+')';
function populate(which) {
  endInspection(false);clearLive();cancelDrag();
  demo.set=which;
  for(const b of all('[data-kit]'))pressed(b,b.dataset.kit===which);
  const ids=which==='none'?[]:which==='pair'?[0,14,3,4,6,5,2]:
      Array.from({length:which==='plain'?9:which==='small'?3:samples.length},(_,i)=>i);
  demo.order=ids.map(i=>({id:i,name:samples[i],plain:which==='plain'}));
  demo.equipped=demo.order[0]??null;
  demo.moving=false;
  demo.from=null;
  grid.scrollTop=0;
}
function toggleBag(show=!demo.open){
  const prior=inspection && inspection.id!=='toggle'?poseAt(inspection.id,inspection.c,inspection.t):null;
  endInspection();cancelDrag();
  if(demo.open===show)return;
  demo.moving=false;
  demo.from=null;
  const restoreFocus=bag.contains(document.activeElement);
  demo.open=show;
  animateBag(show,prior);
  paint();
  if(!show && restoreFocus) bagKey.focus({preventScroll:true});
}
function moveMode(active){
  endInspection();
  demo.moving=active && demo.open && style.reorder;
  demo.from=null;
  paint();
}
function swap(a,b) {
  if(a===b || !demo.order[a]) return;
  for(const i of [a,b])if(slotViews.has(i))cancelLive(slotViews.get(i));
  const from=demo.order[a];
  demo.order[a]=demo.order[b]??null;
  demo.order[b]=from;
}
function choose(index){
  endInspection();
  if(index<0 || !demo.geom || (index>=demo.geom.count && !demo.open)) return;
  const tool=demo.order[index];
  if(demo.moving){
    if(demo.from===null){
      if(!tool)return;
      demo.from=index;
    }else{
      swap(demo.from,index);
      demo.moving=false;
      demo.from=null;
    }
  }else if(tool){
    demo.equipped=tool===demo.equipped ? null : tool;
    animateChoice(slotViews.get(index));
  }else return;
  paint();
}
function makeSlot(index) {
  const b=document.createElement('button');
  b.type='button';
  b.dataset.index=index;
  b.className='slot';
  b.innerHTML='<span class="slotFace"><span class="hintKey"></span><span class="slotEmoji"></span><span class="toolName"></span></span>';
  b.addEventListener('click',e=>{
    if(e.detail && blockClick && performance.now()<blockClick.until){
      blockClick=null;return;
    }
    choose(index);
  });
  b.addEventListener('pointerdown',e=>startDrag(e,b,index));
  b.addEventListener('contextmenu',e=>{if(style.reorder && b.parentElement===bar)e.preventDefault()});
  slotViews.set(index,b);
  return b;
}
function styleSlot(b,size,emoji,title,key,active=false,image=''){
  const s=style;
  const radius=Math.min(s.radius,Math.floor(size/2));
  const textSize=Math.min(s.fontSize,Math.max(11,Math.floor(size*.24)));
  const keySize=Math.max(10,Math.min(14,Math.floor(size*.2)));
  const keyX=Math.max(5,Math.floor(radius*.43)+3);
  const keyY=Math.max(4,Math.floor(radius*.25)+2);
  const nameY=emoji?size-6-textSize*.5:Math.floor(size/2)+(key?Math.floor(keySize*.45):0);
  const imageSize=Math.min(48,Math.max(16,Math.floor(size*(title ? .44 : .57))));
  const imageY=Math.floor((size-imageSize-(title?textSize:0))/2)+(key?2:0);
  for(const [name,value] of Object.entries({'size':size,'r':radius,'text-size':textSize,'key-size':keySize,
    'label-y':nameY,'key-x':keyX,'key-y':keyY,'emoji-size':imageSize,'emoji-y':imageY})){
    varSet(b,name,px(value));
  }
  b.dataset.active=String(active);
  const [hint,pic,label]=b.firstElementChild.children;
  hint.hidden=!key;hint.textContent=key;
  label.hidden=!title;label.textContent=title;
  pic.hidden=!emoji;
  if(image){
    if(pic.dataset.image!==image){pic.dataset.image=image;const img=new Image();img.src='./pics/'+image+'.webp';img.alt='';pic.replaceChildren(img)}
  }else{delete pic.dataset.image;pic.textContent=emoji}
  pic.style.fontSize=px(Math.floor(imageSize*.83));
}
function paint(){
  const s=style, touch=demo.device==='touch', pad=demo.device==='gamepad';
  const room=$('stage').clientWidth,tall=$('stage').clientHeight;
  const fit=clamp(Math.min(room/(touch?390:560),tall/(room<500?300:touch?430:345)),room<500?.7:1,1.8);
  preview.style.width=px(Math.floor(touch?Math.min(366,room/fit):room/fit));
  preview.style.height=px(Math.floor(tall/fit));
  varSet(preview,'fit',fit);
  const w=preview.clientWidth,h=preview.clientHeight;
  if(!w || !h)return;
  const first=geometry(w,h,s,touch);
  const hot=[],spares=[];
  for(let i=0;i<Math.max(first.count,demo.order.length);i++){
    if(i<first.count){
      if(demo.order[i] || s.empty || demo.moving)hot.push(i);
    }else if(demo.order[i])spares.push(i);
  }
  const g=demo.geom=geometry(w,h,s,touch,spares.length,hot.length);
  varSet(preview,'lift',px(touch&&room>=500?0:-Math.round(Math.max(0,h-g.above-g.panelHeight-g.bottom)/2*fit)));
  const active=document.activeElement;
  const oldScroll=grid.scrollTop;
  const ink=selectedInk(s);
  setFont(preview,s.font);
  for(const [k,v] of Object.entries({panel:rgba(s.panel,s.opacity),slot:rgba(s.slot,s.opacity),text:s.text,
    key:s.key,border:s.border,selected:s.selected,'on-selected':ink,stroke:px(s.stroke),
    'panel-r':px(s.radius===0?0:s.radius+4),'small-r':px(Math.min(13,s.radius)),'heading-size':px(Math.min(22,Math.max(16,s.fontSize+5)))}))varSet(preview,k,v);
  preview.dataset.device=demo.device;
  preview.dataset.reorder=String(s.reorder && !demo.moving);
  for(const button of all('[data-device][aria-pressed]'))pressed(button,button.dataset.device===demo.device);
  panelState();
  $('bagHead').dataset.moving=String(demo.moving);
  $('bagTitle').textContent=demo.moving ? (demo.from===null?'Pick a tool':'Pick a slot') : 'Backpack';
  $('move').hidden=!s.reorder;
  $('move').textContent=demo.moving?'Cancel':'Move';
  $('move').disabled=demo.order.every(t=>!t);
  pressed($('move'),demo.moving);
  Object.assign(bag.style,{width:px(g.panelWidth),height:px(g.panelHeight),bottom:px(g.above)});
  Object.assign(grid.style,{width:px(g.panelWidth-10),height:px(g.gridHeight),gap:px(g.gap),
    gridTemplateColumns:'repeat('+g.cols+', '+px(g.cell)+')',gridAutoRows:px(g.cell)});
  $('emptyBag').hidden=spares.length!==0;
  $('emptyBag').textContent=demo.order.some(Boolean)?'No spare tools':'No tools yet';
  Object.assign(bar.style,{width:px(g.barWidth),bottom:px(g.bottom),gap:px(g.gap)});
  const used=new Set([...hot,...spares]);
  for(const [i,b] of slotViews) if(!used.has(i)){cancelLive(b);b.remove();slotViews.delete(i)}
  let hotPosition=0, sparePosition=0;
  for(const i of used){
    const b=slotViews.get(i)||makeSlot(i);
    const isHot=i<g.count, tool=demo.order[i];
    const parent=isHot?bar:grid;
    const target=parent.children[isHot?hotPosition++:sparePosition++];
    if(target!==b)parent.insertBefore(b,target||null);
    const active=!!tool && tool===demo.equipped, image=tool&&!tool.plain&&s.artwork?tool.name.toLowerCase():'', emoji=image||(tool&&!tool.plain?s.itemEmoji:'');
    const title=tool && (s.names || !emoji)?tool.name:'';
    const key=s.keys && isHot && !touch && !pad ? String(i+1):'';
    styleSlot(b,isHot?g.size:g.cell,emoji,title,key,active,image);
    b.disabled=!tool && !(demo.moving && demo.from!==null);
    b.dataset.empty=String(!tool);
    b.dataset.picked=String(demo.moving && demo.from===i);
    b.setAttribute('aria-label',(isHot?'Hotbar '+(i+1):'Backpack '+(i-g.count+1))+' · '+(tool?tool.name:'Empty'));
    b.title=tool?tool.name+(active?' · Equipped':'')+(isHot && s.reorder?' · Drag to move':''):'Empty slot';
    pressed(b,active);
  }
  if(bagKey!==bar.lastElementChild) bar.append(bagKey);
  styleSlot(bagKey,g.size,s.bagEmoji,'Bag',s.keys && !touch?(pad?'Y':'B'):'');
  bagKey.setAttribute('aria-expanded',String(demo.open));
  bagKey.title=pad?'Backpack (Y)':touch?'Backpack':'Backpack (B)';
  grid.scrollTop=oldScroll;
  const feedback=demo.moving ? (demo.from===null?'Choose a tool':demo.order[demo.from].name+' selected'):
    demo.equipped?demo.equipped.name+' equipped':'Nothing equipped';
  if($('feedback').textContent!==feedback)$('feedback').textContent=feedback;
  $('bagAct').dataset.name=demo.open?'Close bag':'Open bag';
  $('hint').textContent=demo.moving ? (demo.from===null?'Then choose a destination':'Tap a destination'):
    touch?(s.reorder?'Tap to equip · Drag to swap':'Tap a tool to equip'):
    pad?'Y bag · Arrows + Enter':(g.count===1?'1':'1–'+g.count)+' equip · B backpack';
  $('fitNote').textContent=(g.count<s.slots ? g.count+' of '+s.slots+' slots fit. ' : 'Up to '+s.slots+(s.slots===1?' slot. ':' slots. '))+
    'The rest go in the bag.';
  if(active!==document.activeElement && preview.contains(active) && !active.disabled && active.offsetParent)active.focus({preventScroll:true});
}
function cancelDrag(){
  if(!pointer)return;
  const p=pointer;
  pointer=null;
  delete p.button.dataset.dragging;
  if(p.target)delete p.target.dataset.target;
  if(p.button.hasPointerCapture?.(p.id))p.button.releasePointerCapture(p.id);
}
function startDrag(e,b,i){
  blockClick=null;
  if(pointer || !style.reorder || demo.moving || !e.isPrimary || e.button!==0 || !demo.order[i] || i>=demo.geom.count)return;
  pointer={button:b,id:e.pointerId,index:i,x:e.clientX,y:e.clientY,drag:false,target:null};
  try{b.setPointerCapture(e.pointerId)}catch(_){}
}
function dragOver(e) {
  const p=pointer;
  if(!p || p.id!==e.pointerId)return;
  if(!p.drag && Math.hypot(e.clientX-p.x,e.clientY-p.y)<7)return;
  p.drag=true;
  p.button.dataset.dragging='true';
  if(p.target)delete p.target.dataset.target;
  const slot=document.elementFromPoint(e.clientX,e.clientY)?.closest('button.slot[data-index]:not([inert] *)');
  p.target=slot && preview.contains(slot) && slot!==p.button?slot:null;
  if(p.target)p.target.dataset.target='true';
}
function endDrag(e){
  const p=pointer;
  if(!p || p.id!==e.pointerId)return;
  if(e.type==='pointerup') dragOver(e);
  cancelDrag();
  if(!p.drag)return;
  blockClick={until:performance.now()+400};
  if(e.type==='pointerup' && p.target){
    swap(p.index,Number(p.target.dataset.index));paint();
  }
}
function focusPad(b){
  for(const n of all('#screen .padFocus'))n.classList.remove('padFocus');
  if(!b || b.disabled || !b.offsetParent)return;
  if(grid.contains(b)){
    const r=b.getBoundingClientRect(),box=grid.getBoundingClientRect();
    if(r.bottom>box.bottom)grid.scrollTop+=r.bottom-box.bottom;
    if(r.top<box.top)grid.scrollTop-=box.top-r.top;
  }
  b.focus({preventScroll:true});
  if(demo.device==='gamepad')b.classList.add('padFocus');
}
function padAction(key){
  if(guide.open || document.hidden)return;
  let active=document.activeElement;
  if(key==='bag'){
    toggleBag();
    focusPad(demo.open?(grid.querySelector('button')||$('closeBag')):bagKey);
    return;
  }
  if(key==='back'){
    if(demo.moving){moveMode(false);focusPad($('move'))}
    else if(demo.open){toggleBag(false);focusPad(bagKey)}
    return;
  }
  const buttons=all('#screen button:not(:disabled)').filter(b=>b.offsetParent!==null && (demo.open || !bag.contains(b)));
  if(!buttons.includes(active)){focusPad(bar.querySelector('button:not(:disabled)')||bagKey);return}
  if(key==='accept'){active.click();if(!active.offsetParent)focusPad(bagKey);return}
  const loc=b=>{
    const box=b.getBoundingClientRect();
    let x=box.left+box.width/2,y=box.top+box.height/2;
    if(grid.contains(b)){
      const bounds=grid.getBoundingClientRect();
      y=bounds.top+(y-bounds.top+grid.scrollTop)*bounds.height/Math.max(bounds.height,grid.scrollHeight);
    }
    return {x,y};
  };
  const {x,y}=loc(active),horizontal=['left','right'].includes(key),sign=['left','up'].includes(key)?-1:1;
  let best=null,score=Infinity;
  for(const b of buttons){
    const r=loc(b), dx=r.x-x,dy=r.y-y;
    const forward=(horizontal?dx:dy)*sign, off=Math.abs(horizontal?dy:dx);
    if(forward<2 || (horizontal && off>5))continue;
    const distance=forward+off*1.4;
    if(distance<score){score=distance;best=b}
  }
  if(best)focusPad(best);
}
function padPoll(){
  if(demo.device!=='gamepad')return;
  const map={0:'accept',1:'back',3:'bag',12:'up',13:'down',14:'left',15:'right'};
  let gamepad;
  try{gamepad=Array.from(navigator.getGamepads?.()||[]).find(p=>p && p.mapping==='standard')}catch(_){}
  const now=gamepad?.buttons.map(b=>b.pressed)||[];
  const busy=document.activeElement?.matches('input,textarea,select,[contenteditable]') || guide.open || document.hidden;
  if(!busy)for(const [i,key] of Object.entries(map))if(now[i] && !previousButtons[i])padAction(key);
  previousButtons=now;
  gameLoop=requestAnimationFrame(padPoll);
}
function device(name){
  cancelAnimationFrame(gameLoop);previousButtons=[];cancelDrag();
  endInspection();demo.device=name;paint();
  if(name==='gamepad'){
    focusPad(demo.open?(grid.querySelector('button')||bagKey):bagKey);
    padPoll();
  }else for(const b of all('#screen .padFocus'))b.classList.remove('padFocus');
}

let style={...defaults}, group=null;
const undo=[],redo=[];
const guide=$('guide');
const pressed=(button,on)=>button.setAttribute('aria-pressed',String(on));
const field=(tag,cls='',text='')=>{
  const node=document.createElement(tag);
  node.className=cls;
  if(text)node.textContent=text;
  return node;
};
function note(id,message=''){
  $(id).textContent=message;
  $(id).hidden=!message;
}
function apply(value,token=null){
  if(!validStyle(value) || same(style,value))return;
  if(!token || group!==token){
    undo.push({...style});
    if(undo.length>100)undo.shift();
  }
  group=token;
  redo.length=0;
  style=value;
  render();
}
function change(k,value,token=null){
  const next={...style,[k]:value};
  if(!next.artwork && !next.itemEmoji)next.names=true;
  if(k==='panel')demo.open=true;
  apply(next,token);
}
function historyStep(from,to){
  if(!from.length)return;
  group=null;
  to.push(style);
  style=from.pop();
  render();
}
function choosePanel(name){
  endInspection();
  for(const b of all('[data-panel]')){
    const active=b.dataset.panel===name;
    pressed(b,active);$(b.dataset.panel).hidden=!active;
  }
  renderMotion();
}
function controls(){
  for(const p of paletteData){
    const s=colors[p.id],button=field('button','preset');
    button.dataset.preset=p.id;
    button.title=p.name+' by '+p.author;
    button.setAttribute('aria-label',p.name);
    const tile=field('span','preset-card');
    tile.style.background=s.panel;
    for(const n of [0,1,2,3]){const slot=field('i');slot.style.background=n===1?s.selected:s.slot;slot.style.boxShadow='inset 0 0 0 2px '+(n===1?s.selected:s.border);tile.append(slot)}
    button.append(tile,field('span','',p.name.replace('ENDESGA 32','Endesga')));
    button.addEventListener('click',()=>apply({...style,...s,palette:p.id}));
    $('presets').append(button);
    const li=field('li'),a=field('a','g-link',p.name+' by '+p.author);
    a.href=p.url;a.target='_blank';a.rel='noopener noreferrer';
    li.append(a,' · '+p.colors.length+' colors');$('sourceList').append(li);
  }
  for(const [heading,values] of Object.entries(FONTS)){
    const group=field('optgroup');
    group.label=heading;
    for(const [key,[label]] of Object.entries(values))group.append(new Option(label,key));
    $('font').append(group);
    for(const [key,[label]] of Object.entries(values)){const b=field('button','',label);b.type='button';b.dataset.font=key;b.title=label;setFont(b,key);b.addEventListener('click',()=>change('font',key));$('fonts').append(b)}
  }
  for(const key of Object.keys(layouts))$('layoutPreset').append(new Option(key,key));
  for(const [key,l] of Object.entries(layouts)){
    const b=field('button','tile'),thumb=field('span','thumb'),bar=field('span','mini-bar');b.type='button';b.dataset.layout=key;
    const n=Math.min(l.slots,6),one=Math.min(24,(92-(n-1)*3)/n);
    for(let i=0;i<n;i++){const slot=field('i',i===1||n===1?'on':'');slot.style.width=slot.style.height=px(one);slot.style.borderRadius=px(Math.round(l.radius*one/l.size));bar.append(slot)}
    bar.style.gap=px(Math.max(1.5,l.gap*one/l.size));thumb.append(bar);b.append(thumb,field('span','caption',key));
    b.addEventListener('click',()=>{$('layoutPreset').value=key;$('layoutPreset').dispatchEvent(new Event('change'))});$('layoutTiles').append(b);
  }
  for(const [value,label,shown] of [['full','All 15',['sword','bow','gem','potion']],['small','Three',['sword','pick','potion']],['plain','No pictures',[]],['none','Empty',[]]]){
    const b=field('button','tile'),thumb=field('span','thumb kit');b.type='button';b.dataset.kit=value;
    for(const name of shown){const img=new Image();img.src='./pics/'+name+'.webp';img.alt='';thumb.append(img)}
    if(value==='plain')thumb.append(field('b','','Aa'));if(value==='none')thumb.append(field('i','hole'));
    b.append(thumb,field('span','caption',label));b.addEventListener('click',()=>{$('demoSet').value=value;$('demoSet').dispatchEvent(new Event('change'))});$('kits').append(b);
  }
  const custom=new Option('Custom','custom');custom.disabled=true;$('layoutPreset').append(custom);
  for(const [name,label] of Object.entries(roles)){
    const wrap=field('div'),title=field('label','g-field-label',label);
    const box=field('div','color-box'),color=field('input'),hex=field('input','hex');
    color.type='color';color.id=name+'Color';color.setAttribute('aria-label',label+' color');
    hex.id=name+'Hex';hex.maxLength=7;hex.autocomplete='off';hex.spellcheck=false;
    hex.setAttribute('aria-label',label+' hex');hex.setAttribute('aria-describedby','colorError');
    title.htmlFor=hex.id;
    for(const input of [color,hex]){
      input.addEventListener('focus',()=>{$('swatchTarget').value=name;markSwatch()});
      input.addEventListener('blur',()=>group=null);
    }
    color.addEventListener('input',()=>change(name,color.value.toUpperCase(),color));
    color.addEventListener('change',()=>group=null);
    const parse=()=>('#'+hex.value.trim().replace(/^#/,'')).toUpperCase();
    function complete(){
      const v=parse();
      if(!swatch(v)){
        hex.value=style[name];
        note('colorError','Use six hex digits. The last valid color was kept.');
      }else{
        change(name,v,hex);hex.value=style[name];note('colorError');
      }
      group=null;
    }
    hex.addEventListener('input',()=>{
      note('colorError');
      if(swatch(parse()))change(name,parse(),hex);
    });
    hex.addEventListener('change',complete);
    hex.addEventListener('keydown',e=>{
      if(e.key==='Enter')hex.blur();
      if(e.key==='Escape'){hex.value=style[name];hex.blur()}
    });
    box.append(color,hex);wrap.append(title,box);$('wells').append(wrap);
    $('swatchTarget').append(new Option(label,name));
    const pick=field('button','',label);pick.type='button';pick.dataset.swatchFor=name;pick.addEventListener('click',()=>{$('swatchTarget').value=name;markSwatch()});$('swatchFor').append(pick);
  }
  for(const [key,[label,lo,hi,unit]] of Object.entries(limits)){
    const row=field('div','mk-slide'),title=field('label','',label);
    const range=field('input','g-range'),number=field('input','g-input');
    range.type='range';range.id=key;title.htmlFor=key;
    number.type='number';number.inputMode='numeric';number.step=1;number.id=key+'Number';
    number.setAttribute('aria-label',label+' value');
    for(const control of [range,number]){
      control.min=lo;control.max=hi;control.title=label+(unit?' ('+unit+')':'');
      control.addEventListener('input',()=>{
        const v=control.valueAsNumber;
        if(Number.isInteger(v) && v>=lo && v<=hi)change(key,v,control);
      });
      control.addEventListener('change',()=>{
        const v=control.valueAsNumber;
        if(Number.isFinite(v))change(key,clamp(Math.round(v),lo,hi),control);
        control.value=style[key];group=null;
      });
      control.addEventListener('blur',()=>{control.value=style[key];group=null});
    }
    number.addEventListener('keydown',e=>{if(e.key==='Enter')number.blur()});
    const box=field('span','mk-unit');box.append(number);if(unit)box.append(field('span','',unit));
    row.append(title,range,box);
    $(key==='opacity'?'opacityLine':'ranges').append(row);
  }
  for(const key of ['bagEmoji','itemEmoji']){
    for(const [value,name] of emojiChoices){const o=new Option(value?value+' '+name:name,value);o.dataset.short=value||'None';$(key).add(o)}
    $(key).onchange=()=>change(key,$(key).value);
  }
  for(const [key,[title,copy]] of Object.entries(switches)){
    const label=field('label','mk-switch'),text=field('span','',title),input=field('input','g-switch');
    label.title=copy;
    input.type='checkbox';input.setAttribute('role','switch');input.id=key;
    input.setAttribute('aria-label',title);
    input.addEventListener('change',()=>change(key,input.checked));
    label.append(text,input);$('toggles').append(label);
  }
}
function markSwatch(){
  const color=style[$('swatchTarget').value];
  for(const b of all('#swatches button'))pressed(b,b.dataset.hex===color);
  for(const b of all('[data-swatch-for]'))pressed(b,b.dataset.swatchFor===$('swatchTarget').value);
}
function paintSwatches(){
  const tray=$('swatches'),p=family(style);
  if(tray.dataset.id!==p.id){
    tray.dataset.id=p.id;tray.replaceChildren();
    for(const hex of p.colors){
      const b=field('button');b.style.backgroundColor=hex;
      b.title=hex;b.dataset.hex=hex;b.setAttribute('aria-label','Use '+hex);
      b.addEventListener('click',()=>change($('swatchTarget').value,hex));
      tray.append(b);
    }
  }
  markSwatch();
}
function render(){
  const keepFrame=inspection && !inspection.playing ? inspection.t:null;
  endInspection(false);clearLive();cancelDrag();
  if(!style.reorder){demo.moving=false;demo.from=null}
  $('undo').disabled=undo.length===0;
  $('redo').disabled=redo.length===0;
  $('font').value=style.font;
  $('layoutPreset').value=Object.keys(layouts).find(k=>same(style,layouts[k]))||'custom';
  for(const b of all('[data-layout]'))pressed(b,b.dataset.layout===$('layoutPreset').value);
  for(const b of all('[data-font]'))pressed(b,b.dataset.font===style.font);
  const p=family(style),exact=same(style,colors[p.id]);
  for(const button of all('[data-preset]'))pressed(button,exact && button.dataset.preset===p.id);
  $('paletteLink').href=p.url;
  $('paletteLink').querySelector('span').textContent='Palette: '+p.name+' by '+p.author;
  $('paletteLink').title='View '+p.name+' on Lospec';
  $('swatchTitle').textContent=p.name+' swatches'+(exact?'':' · Custom colors');
  for(const key of Object.keys(roles)){
    $(key+'Color').value=style[key];
    if($(key+'Hex')!==document.activeElement)$(key+'Hex').value=style[key];
  }
  for(const [key,[,,,unit]] of Object.entries(limits)){
    $(key).value=style[key];
    $(key).setAttribute('aria-valuetext',String(style[key])+unit);
    if($(key+'Number')!==document.activeElement)$(key+'Number').value=style[key];
  }
  for(const key of Object.keys(switches))$(key).checked=style[key];
  for(const key of ['bagEmoji','itemEmoji'])$(key).value=style[key];
  $('names').disabled=!style.itemEmoji&&!style.artwork;
  paintSwatches();
  const c=contrast(style);
  $('score').textContent='Text '+c.text.toFixed(1)+':1   ·   Keys '+c.key.toFixed(1)+':1   ·   Selected '+c.active.toFixed(1)+':1';
  $('score').title='Minimum fill contrast over dark and light scenes. Selected text '+c.selectedText.toFixed(1)+':1.';
  $('fix').hidden=c.ok;
  note('warning',c.ok?'':'Some words are hard to read.');
  paint();
  renderMotion();
  if(keepFrame!==null && !$('motionPlayer').hidden)inspect(keepFrame);
}

// Playback uses fixed hit areas. Only a slot's inner face moves, so rapid taps and dragging still land.
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const quiet=()=>style.reduceMotion || motionPreference.matches;
const liveTracks=new Map();
let clipId='open',inspection=null;
const roundPixel=n=>Math.sign(n)*Math.round(Math.abs(n));
function setPose(node,p){
  const x=roundPixel(p.x),y=roundPixel(p.y);
  if(node===bag){
    bag.style.transform='translateX(-50%) translate('+x+'px,'+y+'px) scale('+p.scale+')';
    bag.style.opacity=String(1-p.fade);
  }else{
    node.firstElementChild.style.transform=p===rest?'':'translate('+x+'px,'+y+'px) rotate('+p.turn+'deg) scale('+p.scale+')';
  }
}
function panelState(){
  const closing=liveTracks.has(bag) || inspection?.id==='close';
  bag.hidden=!demo.open && !closing;
  bag.inert=!demo.open;
  bag.setAttribute('aria-hidden',String(!demo.open));
  bagKey.setAttribute('aria-expanded',String(demo.open));
}
function cancelLive(node,reset=true){
  const old=liveTracks.get(node);
  if(!old)return;
  liveTracks.delete(node);
  cancelAnimationFrame(old.raf);
  if(reset)setPose(node,rest);
  return old.pose;
}
function clearLive(){
  for(const node of liveTracks.keys())cancelLive(node);
  panelState();
}
function animateLive(node,id,prior=null){
  const c=clipOf(style,id);
  const start=cancelLive(node,false)||prior;
  if(quiet() || c.kind==='None'){
    setPose(node,rest);
    panelState();
    return;
  }
  const distance=node!==bag || !start?1:(id==='open'?start.fade:1-start.fade);
  const length=c.ms*distance;
  if(length<1){setPose(node,rest);panelState();return}
  const track={start:performance.now(),id,pose:null,raf:0};
  liveTracks.set(node,track);
  panelState();
  function frame(now){
    if(liveTracks.get(node)!==track)return;
    const t=clamp((now-track.start)/length,0,1);
    if(clipId===id && !$('motionPlayer').hidden)meter(t);
    if(t>=1 || !node.isConnected || quiet()){
      cancelLive(node);
      if(node===bag)panelState();
      return;
    }
    track.pose=poseAt(id,c,t,start);
    setPose(node,track.pose);
    track.raf=requestAnimationFrame(frame);
  }
  frame(track.start);
}
function animateChoice(node){
  if(!node || (node===bagKey?style.toggleTarget==='Tools':style.toggleTarget==='Bag'))return;
  animateLive(node,'toggle');
}
function animateBag(show,prior){
  animateLive(bag,show?'open':'close',prior);
  animateChoice(bagKey);
}
function meter(t){
  const total=style[clipId+'Time'];
  const x=String(t*200);
  $('playhead').setAttribute('x1',x);$('playhead').setAttribute('x2',x);
  const ms=Math.round(t*total);
  $('scrub').value=ms;
  $('scrub').setAttribute('aria-valuetext',ms+' of '+total+' milliseconds');
  $('elapsed').textContent=ms+' ms';
}
function playLabel(){
  const paused=inspection && !inspection.playing;
  const word=inspection?(paused?'Resume':'Pause'):'Play '+clipTitles[clipId].toLowerCase();
  const b=$('playClip');
  b.querySelector('span').textContent=word;b.setAttribute('aria-label',word);
  const icon=inspection&&!paused?'pause':'play';if(b.dataset.icon!==icon){b.dataset.icon=icon;const i=b.querySelector('[data-g-icon]');i.dataset.gIcon=icon;i.innerHTML=GRUG.icon(icon)}
  b.title=inspection?(paused?'Continue this preview':'Pause at this frame'):'Play from the start';
  $('finishClip').disabled=!inspection;
}
function endInspection(finish=true){
  const old=inspection;
  if(!old)return;
  inspection=null;
  cancelAnimationFrame(old.raf);
  for(const node of old.nodes)setPose(node,rest);
  panelState();
  playLabel();
  meter(finish?1:0);
}
function togglePreviewNodes(){
  const list=[];
  if(style.toggleTarget!=='Tools')list.push(bagKey);
  if(style.toggleTarget!=='Bag'){
    const available=[...slotViews.values()].filter(b=>!b.disabled && b.offsetParent && (demo.open || bar.contains(b)));
    let chosen=available.find(b=>b.dataset.active==='true')||available[0];
    if(chosen){
      if(grid.contains(chosen)){
        const bounds=grid.getBoundingClientRect(),pos=chosen.getBoundingClientRect();
        if(pos.bottom>bounds.bottom)grid.scrollTop+=pos.bottom-bounds.bottom;
        if(pos.top<bounds.top)grid.scrollTop-=bounds.top-pos.top;
      }
      list.push(chosen);
    }
  }
  return list;
}
function startInspection(){
  cancelDrag();
  clearLive();
  demo.moving=false;demo.from=null;
  if(clipId!=='toggle')demo.open=clipId==='open';
  const p=inspection={id:clipId,c:clipOf(style,clipId),t:0,playing:false,raf:0,nodes:[]};
  paint();
  p.nodes=clipId==='toggle'?togglePreviewNodes():[bag];
  playLabel();
  return p;
}
function inspect(t,play=false){
  if(quiet() || style[clipId+'Type']==='None')return;
  const p=inspection||startInspection();
  cancelAnimationFrame(p.raf);
  p.playing=play;
  playLabel();
  const length=p.c.ms/Number($('previewSpeed').value);
  const start=performance.now()-t*length;
  function frame(now){
    if(inspection!==p)return;
    p.t=clamp((now-start)/length,0,1);
    if(p.t>=1 && play){endInspection();return}
    const pose=poseAt(p.id,p.c,p.t);
    for(const node of p.nodes)setPose(node,pose);
    meter(p.t);
    if(play)p.raf=requestAnimationFrame(frame);
  }
  frame(start+t*length);
}
function playClip(fresh=false){
  if(fresh)endInspection(false);
  if(quiet() || style[clipId+'Type']==='None'){
    if(clipId!=='toggle')toggleBag(clipId==='open');
    return;
  }
  if(inspection?.playing)inspect(inspection.t);
  else inspect(inspection && inspection.t<1?inspection.t:0,true);
}
function drawCurve(c){
  const pts=[];
  const fractions=Array.from({length:101},(_,i)=>i/100);
  for(const t of fractions)pts.push((t*200).toFixed(1)+','+(32-curveHeight(clipId,c,t)*28).toFixed(2));
  const curve='M'+pts.join(' L');
  $('lineCurve').setAttribute('d',curve);
  $('fillCurve').setAttribute('d',curve+' L200,36 L0,36 Z');
  $('peakMark').toggleAttribute('hidden',clipId!=='toggle');
  $('peakMark').setAttribute('x1',200*c.peak);
  $('peakMark').setAttribute('x2',200*c.peak);
}
function setMotion(key,value,token=null){
  const next={...style,[key]:value};
  if(next.toggleType==='Tilt' && !['Left','Right'].includes(next.toggleSide))next.toggleSide='Right';
  apply(next,token);
}
function motionControls(){
  const ease=$('clipEase');
  for(const [value,[,,name]] of Object.entries(eases))ease.append(new Option(name,value));
  for(const [k,v] of Object.entries(toggleTargets))$('clipTarget').append(new Option(v,k));
  for(const [suffix,[label,lo,hi,unit]] of Object.entries(motionLimits)){
    const row=field('div','mk-slide'),title=field('label','',label);
    row.id='row'+suffix;
    const slider=field('input','g-range'),number=field('input','g-input');
    slider.type='range';slider.id='clip'+suffix;title.htmlFor=slider.id;
    number.type='number';number.inputMode='numeric';number.id=slider.id+'Number';
    number.setAttribute('aria-label',label+' in '+(unit==='%'?'percent':'milliseconds'));
    const box=field('span','mk-unit');box.append(number,field('span','',unit));
    const update=(input,commit)=>{
      const k=clipId+suffix;
      let v=input.valueAsNumber;
      if(commit && Number.isFinite(v))v=clamp(Math.round(v),lo,hi);
      if(within(v,motionLimits[suffix]))setMotion(k,v,input);
      if(commit){input.value=style[k];group=null}
    };
    for(const input of [slider,number]){
      input.min=lo;input.max=hi;input.step=1;
      input.addEventListener('input',()=>update(input,false));
      input.addEventListener('change',()=>update(input,true));
      input.addEventListener('blur',()=>update(input,true));
    }
    number.addEventListener('keydown',e=>{if(e.key==='Enter')number.blur()});
    row.append(title,slider,box);
    $('clipRanges').append(row);
  }
  for(const b of all('[data-clip]'))b.addEventListener('click',()=>{
    if(clipId===b.dataset.clip)return;
    endInspection(false);clearLive();group=null;clipId=b.dataset.clip;
    renderMotion();
  });
  for(const name of ['Type','Ease','Side'])$('clip'+name).addEventListener('change',e=>setMotion(clipId+name,e.target.value));
  $('clipTarget').addEventListener('change',e=>setMotion('toggleTarget',e.target.value));
  $('reduceMotion').addEventListener('change',e=>change('reduceMotion',e.target.checked));
  const quietChange=()=>{endInspection(false);clearLive();renderMotion()};
  if(motionPreference.addEventListener)motionPreference.addEventListener('change',quietChange);
  else motionPreference.addListener(quietChange);
  $('previewSpeed').addEventListener('change',()=>{
    if(inspection?.playing)inspect(inspection.t,true);
  });
  $('scrub').addEventListener('input',e=>inspect(e.target.valueAsNumber/style[clipId+'Time']));
  $('playClip').addEventListener('click',()=>playClip());
  $('finishClip').addEventListener('click',()=>endInspection());
  $('playHere').addEventListener('click',()=>{
    if($('stage').getBoundingClientRect().top<0)$('stage').scrollIntoView({block:'center',behavior:'instant'});
    playClip(true);
  });
}
function describe(c){
  const p=effectPose(c),distance=Math.round(Math.hypot(p.x,p.y));
  const percent=Math.round(Math.abs(p.scale-1)*1000)/10;
  const label=clipId==='open'?'Opens':clipId==='close'?'Closes':'Toggles';
  if(c.kind==='None')return label+' instantly. Choose an effect to edit this action.';
  if(clipId==='toggle' && style.toggleTarget==='Tools' && !demo.order.some(Boolean))return 'Choose demo tools to preview tool effects.';
  if(c.kind==='Slide')return 'Slides '+distance+' px and fades.';
  if(c.kind==='Glide')return 'Slides '+distance+' px, zooms '+percent+'% and fades.';
  if(c.kind==='Zoom')return 'Zooms '+percent+'% and fades from the bottom edge.';
  if(c.kind==='Fade')return 'Changes opacity without moving the backpack.';
  const peak=' at '+Math.round(c.peak*c.ms)+' ms, then returns.';
  if(c.kind==='Tilt')return 'Turns '+Math.round(Math.abs(p.turn)*10)/10+'°'+peak;
  if(c.kind==='Nudge')return 'Moves '+distance+' px'+peak;
  return (c.kind==='Pulse'?'Grows ':'Shrinks ')+percent+'%'+peak;
}
function renderMotion(){
  const id=clipId,toggle=id==='toggle',c=clipOf(style,id);
  const instant=c.kind==='None',off=instant || quiet();
  const empty=toggle && style.toggleTarget==='Tools' && !demo.order.some(Boolean);
  for(const b of all('[data-clip]')){
    const name=b.dataset.clip;
    pressed(b,name===id);
    b.querySelector('small').textContent=style[name+'Type']==='None'?'None':style[name+'Time']+' ms';
  }
  const type=$('clipType');
  if(type.dataset.group!==(toggle?'toggle':'panel')){
    type.dataset.group=toggle?'toggle':'panel';type.replaceChildren();
    for(const [k,v] of Object.entries(toggle?toggleKinds:panelKinds))type.append(new Option(v,k));
  }
  type.value=c.kind;
  $('clipEase').value=c.ease;
  $('easeField').hidden=instant;
  const direction=['Slide','Glide','Nudge','Tilt'].includes(c.kind);
  $('sideField').hidden=!direction;
  $('targetField').hidden=!toggle || instant;
  $('clipTarget').value=style.toggleTarget;
  $('sideLabel').textContent=id==='open'?'From':id==='close'?'Toward':'Direction';
  $('clipSide').replaceChildren();
  for(const [k,v] of Object.entries(sides)){
    if(c.kind==='Tilt' && !['Left','Right'].includes(k))continue;
    $('clipSide').append(new Option(id==='open'?v:k,k));
  }
  $('clipSide').value=c.side;
  $('clipRanges').hidden=instant;
  $('rowPower').hidden=c.kind==='Fade';
  $('rowPeak').hidden=!toggle;
  for(const [suffix,[,,,unit]] of Object.entries(motionLimits)){
    if(!toggle && suffix==='Peak')continue;
    const field=$('clip'+suffix),number=$(field.id+'Number'),v=style[id+suffix];
    field.value=v;field.setAttribute('aria-valuetext',v+' '+unit);
    if(number!==document.activeElement)number.value=v;
  }
  $('reduceMotion').checked=style.reduceMotion;
  $('reduceNote').textContent=style.reduceMotion?'Preview and export skip all effects.':
    motionPreference.matches?'Device setting active. Preview skips effects.':'Player preferences are always respected.';
  $('motionNote').textContent=describe(c);
  $('previewOptions').hidden=off || empty;
  $('motionPlayer').hidden=off || empty;
  $('scrub').max=c.ms;
  $('scrub').setAttribute('aria-label','Scrub '+clipTitles[id].toLowerCase()+' animation');
  drawCurve(c);
  playLabel();
  meter(inspection?.t||0);
}

function showGuide(message=''){
  endInspection();
  note('downloadStatus',message);note('copyError');
  $('source').value=source(style);
  if(!guide.open){
    for(const section of guide.querySelectorAll('details'))section.open=false;
    guide.showModal();
  }
  guide.scrollTop=0;
}
function download(sample=false){
  const xml=sample?sampleModel():model(style);
  const name=sample?'GrugSampleToolsV3.rbxmx':'GrugInventoryV3.rbxmx';
  GRUG.download(name,xml,'application/octet-stream');
  showGuide(sample?'Sample download started. Import the Tools into StarterPack.':'Download started. Install the model once.');
}
async function openStyle(file){
  if(!file)return;
  try{
    const next=await readStyle(file);
    apply(next);
    note('fileError');
    textFeedback('Opened',{at:$('restore'),bad:false});
  }catch(_){
    note('fileError','Choose an original V1, V2 or V3 .rbxmx from this maker. Your style is unchanged.');
  }
}
$('restore').addEventListener('click',()=>$('openFile').click());
$('openFile').addEventListener('change',e=>{
  const file=e.target.files[0];e.target.value='';openStyle(file);
});
$('export').addEventListener('click',()=>download());
$('setup').addEventListener('click',()=>showGuide());
$('guideExport').addEventListener('click',()=>download());
$('sampleGuide').addEventListener('click',()=>download(true));
$('downloadSample').addEventListener('click',()=>download(true));
$('closeGuide').addEventListener('click',()=>guide.close());
guide.addEventListener('click',e=>{
  if(e.target!==guide)return;
  const box=guide.getBoundingClientRect();
  if(e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom)guide.close();
});
$('credits').addEventListener('toggle',()=>{
  if($('credits').open && !$('notices').textContent)$('notices').textContent=$('fontNotices').textContent;
});
$('downloadCode').addEventListener('click',()=>{
  GRUG.download('GrugInventoryV3.client.luau',source(style),'text/plain;charset=utf-8');
  textFeedback('Saved',{at:$('downloadCode')});
});
$('copy').addEventListener('click',async()=>{
  note('copyError');
  let copied=false;
  try{await navigator.clipboard.writeText($('source').value);copied=true}catch(_){
    $('source').focus();$('source').select();
    try{copied=document.execCommand('copy')}catch(_){}
  }
  if(copied)textFeedback('Copied',{at:$('copy')});
  else note('copyError','Copy the selected text with your browser’s Copy command.');
});
$('bagAct').addEventListener('click',()=>toggleBag());
$('shuffle').addEventListener('click',()=>{
  const any=MK.any,roll=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const hsl=(h,s,l)=>{const f=n=>{const k=(n+h/30)%12,a=s/100*Math.min(l/100,1-l/100);return Math.round(255*(l/100-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return('#'+f(0)+f(8)+f(4)).toUpperCase()};
  const h=roll(0,359),h2=(h+any([0,40,150,180,210,320]))%360,light=Math.random()<.35;
  const look=light?{panel:hsl(h,55,82),slot:hsl(h,70,95),border:hsl(h,45,62),selected:hsl(h2,70,32),text:hsl(h,45,12),key:hsl(h,50,24)}
    :{panel:hsl(h,38,11),slot:hsl(h,36,21),border:hsl(h,40,42),selected:hsl(h2,88,66),text:'#FFFFFF',key:hsl(h2,85,82)};
  let next={...style,...look,...layouts[any(Object.keys(layouts))],radius:any([0,4,10,16,24,32]),gap:roll(4,12),stroke:roll(1,4),keys:true,
    font:any(['FredokaOne','LuckiestGuy','Bangers','BuilderSansBold','DenkOne','Nunito','Oswald','Ubuntu','Sarpanch','TitilliumWeb','JosefinSans','PatrickHand'])};
  if(!contrast(next).ok)next={...next,text:light?'#000000':'#FFFFFF',key:light?'#000000':'#FFFFFF'};
  demo.open=true;apply(next);
});
$('undo').addEventListener('click',()=>historyStep(undo,redo));
$('redo').addEventListener('click',()=>historyStep(redo,undo));
$('reset').addEventListener('click',()=>{note('colorError');apply({...defaults})});
$('font').addEventListener('change',e=>change('font',e.target.value));
$('swatchTarget').addEventListener('change',markSwatch);
$('fix').addEventListener('click',()=>apply(fixContrast(style)));
$('layoutPreset').addEventListener('change',e=>apply({...style,...layouts[e.target.value]}));
$('demoSet').addEventListener('change',e=>{populate(e.target.value);demo.open=true;paint();renderMotion()});
$('move').addEventListener('click',()=>moveMode(!demo.moving));
$('closeBag').addEventListener('click',()=>toggleBag(false));
bagKey.addEventListener('click',()=>toggleBag());
for(const b of all('[data-panel]'))b.addEventListener('click',()=>choosePanel(b.dataset.panel));
for(const b of all('button[data-device]'))b.addEventListener('click',()=>device(b.dataset.device));
window.addEventListener('pointermove',dragOver);
for(const event of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(event,endDrag,true);
window.addEventListener('blur',cancelDrag);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelDrag()});
window.addEventListener('keydown',e=>{
  if(guide.open || e.defaultPrevented || e.isComposing || e.target.closest('input:not([type=range]):not([type=checkbox]),select,textarea,[contenteditable]'))return;
  if((e.ctrlKey || e.metaKey) && !e.altKey && ['KeyZ','KeyY'].includes(e.code)){
    e.preventDefault();
    if(e.shiftKey || e.code==='KeyY')historyStep(redo,undo);else historyStep(undo,redo);
    return;
  }
  if(e.target.closest('input') || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat)return;
  if(e.code==='Escape'){
    if(inspection)endInspection();
    else if(pointer)cancelDrag();
    else if(demo.moving)moveMode(false);
    else if(demo.open)toggleBag(false);
    return;
  }
  if(e.code==='KeyB' || e.code==='Backquote'){e.preventDefault();toggleBag();return}
  if(/^Digit[1-9]$/.test(e.code)){
    const index=Number(e.code.slice(5))-1;
    if(index<demo.geom.count){e.preventDefault();choose(index)}
    return;
  }
  if(demo.device==='gamepad' && e.code==='KeyY'){e.preventDefault();padAction('bag');return}
  if(preview.contains(e.target) && ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)){
    e.preventDefault();padAction(e.code.slice(5).toLowerCase());
  }
});
new ResizeObserver(()=>{cancelDrag();paint()}).observe($('stage'));
GRUG.favicon();
controls();
motionControls();
populate('full');
render();


// Report feedback at the action without replacing its children, keyboard focus or label.
function textFeedback(message,{at,bad=false,hush=false}={}){
 const host=at?.closest('dialog[open]')||document.body;
 let status=host.querySelector('.maker-feedback');
 if(!status){status=document.createElement('span');status.className='maker-feedback';status.setAttribute('role','status');host.append(status)}
 status.textContent=message;
 const b=at?.closest('button');
 if(!b||hush)return;
 if(!bad&&message.length<=12&&b.clientWidth>=message.length*6+6){
   b.setAttribute('data-confirm',message);
   clearTimeout(b._feedback);b._feedback=setTimeout(()=>b.removeAttribute('data-confirm'),1150);
 }else if(bad){
   const label=document.createElement('span');label.className='maker-error';label.textContent=message;
   at.insertAdjacentElement('afterend',label);setTimeout(()=>label.remove(),4200);
 }
}

})();