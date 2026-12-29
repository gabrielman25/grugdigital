(function(){
'use strict';
// Color presets and editable style values are local.
const $ = id => document.getElementById(id);
const all = selector => Array.from(document.querySelectorAll(selector));
const C = window.GRUG_COLORS;
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const SHADES = Object.freeze({
  background: 'Background', border: 'Border', key: 'Key', keyText: 'Key text',
  object: 'Object text', action: 'Action text', progress: 'Progress', track: 'Track'
});
const RANGES = Object.freeze({
  width: ['Width', 180, 304], keySize: ['Key size', 36, 64], textSize: ['Text size', 14, 26],
  padding: ['Padding', 8, 22], radius: ['Roundness', 0, 64], thickness: ['Border width', 0, 5]
});
// Each preset uses only swatches from its credited Lospec palette.
const sources = {
  Peach: {name:'SLSO8', author:'Luis Miguel Maldonado', url:'https://lospec.com/palette-list/slso8'},
  Frost: {name:'Apollo', author:'AdamCYounis', url:'https://lospec.com/palette-list/apollo'},
  Azure: {name:'Sweetie 16', author:'GrafxKid', url:'https://lospec.com/palette-list/sweetie-16'},
  Pine: {name:'ENDESGA 32', author:'ENDESGA', url:'https://lospec.com/palette-list/endesga-32'},
  Rose: {name:'NA16', author:'Nauris', url:'https://lospec.com/palette-list/na16'}
};
const presets = {
  Peach: {
    background:'#0D2B45', border:'#203C56', key:'#FFAA5E', keyText:'#0D2B45',
    object:'#FFAA5E', action:'#FFECD6', progress:'#FFD4A3', track:'#8D697A'
  },
  Frost: {
    background:'#10141F', border:'#394A50', key:'#73BED3', keyText:'#10141F',
    object:'#A8B5B2', action:'#EBEDE9', progress:'#A4DDDB', track:'#577277'
  },
  Azure: {
    background:'#F4F4F4', border:'#333C57', key:'#3B5DC9', keyText:'#F4F4F4',
    object:'#333C57', action:'#1A1C2C', progress:'#1A1C2C', track:'#566C86'
  },
  Pine: {
    background:'#FFFFFF', border:'#193C3E', key:'#265C42', keyText:'#FFFFFF',
    object:'#265C42', action:'#193C3E', progress:'#181425', track:'#3E8948'
  },
  Rose: {
    background:'#1F0E1C', border:'#3E2137', key:'#D26471', keyText:'#1F0E1C',
    object:'#D26471', action:'#F5EDBA', progress:'#F5EDBA', track:'#9A6348'
  }
};
// Settings are flat so Undo and the saved style have one immutable snapshot.
const motionEvents = {
  open: ['Open', ['Zoom','Slide','Fade','None'], 'Appears when a prompt comes into range.'],
  close: ['Close', ['Slide','Zoom','Fade','None'], 'Leaves when Roblox hides the prompt.'],
  toggle: ['Toggle', ['Grow','KeyGrow','Slide','None'], 'Plays once when Roblox confirms the action.'],
  hover: ['Hover', ['Grow','KeyGrow','Slide','None'], 'Responds to a mouse over a clickable prompt.'],
  press: ['Press', ['Shrink','KeyShrink','Slide','None'], 'A short pulse on a tap or at the start of a hold.'],
  hold: ['Hold', ['KeyShrink','Shrink','Grow','Slide','None'], 'Stays active while held. The bar uses Roblox hold time.']
};
const effectNames={Zoom:'Zoom',Slide:'Slide',Fade:'Fade',None:'None',Grow:'Grow',Shrink:'Shrink',KeyGrow:'Key pop',KeyShrink:'Key dip'};
const easings={
  Linear:['Linear','Linear','In'], QuadOut:['Ease out','Quad','Out'], QuadIn:['Ease in','Quad','In'],
  QuadInOut:['Ease in-out','Quad','InOut'], CubicOut:['Quick out','Cubic','Out'], SineInOut:['Smooth','Sine','InOut']
};
const directions={Up:[0,-1],Down:[0,1],Left:[-1,0],Right:[1,0]};
const standardMotion={reduceMotion:false};
for(const [k,type,ms,curve,amount,dir] of [
  ['open','Zoom',240,'CubicOut',18,'Down'], ['close','Slide',180,'QuadIn',18,'Down'],
  ['toggle','Grow',240,'SineInOut',6,'Up'], ['hover','Slide',140,'QuadOut',4,'Up'],
  ['press','Shrink',160,'QuadOut',5,'Down'], ['hold','KeyShrink',140,'QuadOut',8,'Down']
]) {
  Object.assign(standardMotion,{[k+'Type']:type,[k+'Time']:ms,[k+'Ease']:curve,[k+'Amount']:amount,[k+'Dir']:dir});
}
const terminal = k=>k==='open'||k==='close';
const maxAmount = k=>terminal(k)?24:10;
const maxTime = k=>terminal(k)?1000:600;
function validMotion(s){
  if(typeof s.reduceMotion!=='boolean') return false;
  for(const [k,[,types]] of Object.entries(motionEvents)){
    if(!types.includes(s[k+'Type'])) return false;
    if(typeof s[k+'Ease']!=='string'||!Object.hasOwn(easings,s[k+'Ease'])) return false;
    if(typeof s[k+'Dir']!=='string'||!Object.hasOwn(directions,s[k+'Dir'])) return false;
    const ms=s[k+'Time'],amount=s[k+'Amount'];
    if(!Number.isInteger(ms)||ms<0||ms>maxTime(k))return false;
    if(!Number.isInteger(amount)||amount<1||amount>maxAmount(k))return false;
  }
  return true;
}
const baseStyle = {
  ...presets.Peach,
  font: 'BuilderSansBold', width: 238, keySize: 50, textSize: 21, padding: 14,
  thickness: 2, radius: 16, keyRight: false
};

const defaults={...baseStyle,...standardMotion};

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

// Native codes and integer enum values for the optional sample only.
const keyboard = [
  ...Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ', (c, idx) => [c, c, 97 + idx, 'Key'+c]),
  ...'Zero One Two Three Four Five Six Seven Eight Nine'.split(' ').map((n, i)=>[n,String(i),48+i,'Digit'+i]),
  ['Space','Space',32,'Space'], ['Return','Enter',13,'Enter'], ['LeftShift','LShift',304,'ShiftLeft'],
  ['RightShift','RShift',303,'ShiftRight']
];
// Element 3 is the browser's standard gamepad button index.
const pads = [
  ['ButtonX','X',1000,2], ['ButtonY','Y',1001,3], ['ButtonA','A',1002,0], ['ButtonB','B',1003,1],
  ['ButtonL1','LB',1005,4], ['ButtonR1','RB',1004,5], ['ButtonL2','LT',1007,6], ['ButtonR2','RT',1006,7],
  ['ButtonL3','LS',1009,10], ['ButtonR3','RS',1008,11],
  ['DPadUp','Up',1014,12], ['DPadDown','Down',1015,13], ['DPadLeft','Left',1012,14], ['DPadRight','Right',1013,15]
];
const sample = {device: 'keyboard', keyboard: 'E', gamepad: 'ButtonX', action: 'Open',
  object: 'Vault door', duration: 1, hold: true};
let style = {...defaults};
const currentKey = (d=sample) => keyboard.find(k => k[0] === d.keyboard);
const currentPad = (d=sample) => pads.find(k => k[0] === d.gamepad);
const keyCaption = (d=sample) => d.device==='touch' ? (d.hold ? 'Hold' : 'Tap') :
  d.device==='gamepad' ? currentPad(d)[1] : currentKey(d)[1];

function validStyle(s) {
  if (!s || typeof s!=='object' || Array.isArray(s) || Object.keys(s).length !== Object.keys(defaults).length) return false;
  if (!validMotion(s) || !faces.has(s.font) || typeof s.keyRight !== 'boolean') return false;
  for (const name of Object.keys(SHADES)) {
    if (typeof s[name]!=='string' || !/^#[a-f0-9]{6}$/i.test(s[name])) return false;
  }
  for (const [name, [, min, max]] of Object.entries(RANGES)) {
    if (!Number.isInteger(s[name]) || s[name]<min || s[name]>max) return false;
  }
  return true;
}

const gapFor = s => Math.max(8, Math.floor(s.padding*0.85));
const minWidth = s => Math.max(RANGES.width[1], 2*(s.padding+s.thickness)+s.keySize+gapFor(s)+96);
function layout(s, demo) {
  const hasText = Boolean(demo.object || demo.action);
  const inset = s.padding + s.thickness;
  const key = s.keySize, gap = gapFor(s);
  const keyWidth = Math.max(key,Math.min(96,10+10*Array.from(keyCaption(demo)).length));
  const width = hasText ? Math.max(s.width, inset*2+keyWidth+gap+96) : keyWidth+inset*2;
  const objectSize = Math.max(12, Math.floor(s.textSize*0.73));
  const line1 = demo.object ? objectSize + 4 : 0;
  const line2 = demo.action ? s.textSize + 5 : 0;
  const barSpace = demo.hold ? 11 : 0;
  const textHeight = line1+line2+barSpace;
  const inner = hasText ? Math.max(key,textHeight) : key+barSpace;
  const height = inner+2*inset;
  const radius = Math.min(s.radius, Math.floor(height/2));
  const keyX = s.keyRight ? width-inset-keyWidth : inset;
  const keyY = inset+(hasText ? Math.floor((inner-key)/2) : 0);
  const textX = s.keyRight ? inset : inset+keyWidth+gap;
  const textWidth = hasText ? width-keyWidth-gap-inset*2 : 0;
  const top = inset+Math.floor((inner-textHeight)/2);
  return {width, height, radius, keyRadius: Math.min(Math.floor(key/2),Math.floor(radius*0.7)),
    objectSize, key: [keyX,keyY,keyWidth,key], object: [textX,top,textWidth,line1],
    action: [textX,top+line1,textWidth,line2],
    track: hasText ? [textX,top+line1+line2+6,textWidth,5] : [inset,inset+key+6,keyWidth,5]};
}

function rgb(hex) {
  return [1,3,5].map(at=>parseInt(hex.slice(at,at+2),16));
}
function luminance(color) {
  const [r,g,b] = rgb(color).map(n=>n/255).map(v=>v<=0.04045 ? v/12.92 : ((v+0.055)/1.055)**2.4);
  return 0.2126*r + 0.7152*g + 0.0722*b;
}
function contrast(a,b) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);
}
const contrastPairs = [['action','background',4.5],['object','background',4.5],['keyText','key',4.5],['progress','track',3]];
const conflicts = s => contrastPairs.filter(([fore,back,min])=>contrast(s[fore],s[back])<min);
function fixedContrast(s) {
  const next = {...s};
  for (const [fore,back,min] of conflicts(s)) {
    const choices = [C.ink,C.white,'#000000'];
    next[fore] = choices.find(color => contrast(color,next[back])>=min);
  }
  return next;
}

// A style file has one visible LocalScript. The optional practice block has zero scripts.
const rendererTemplate = "-- Grug Digital | Custom Proximity Prompt Maker\n-- Install ONE copy under StarterPlayer > StarterPlayerScripts.\n-- Only prompts set to Style = Custom are drawn. Your existing gameplay stays in charge.\n-- The appearance is stored here. There are no remote calls or required modules.\nlocal style = {\n@@STYLE@@\n}\n\nlocal Players = game:GetService(\"Players\")\nlocal Prompts = game:GetService(\"ProximityPromptService\")\nlocal Inputs = game:GetService(\"UserInputService\")\nlocal Tweens = game:GetService(\"TweenService\")\nlocal Gui = game:GetService(\"GuiService\")\nlocal hasPref, prefChanged = pcall(function()\n\treturn Gui:GetPropertyChangedSignal(\"ReducedMotionEnabled\")\nend)\nlocal player = Players.LocalPlayer\nlocal playerGui = player:WaitForChild(\"PlayerGui\")\nlocal fontFace = Font.fromEnum(style.Font)\nlocal touch = Enum.ProximityPromptInputType.Touch\nlocal gamepad = Enum.ProximityPromptInputType.Gamepad\nlocal mouse1 = Enum.UserInputType.MouseButton1\nlocal finger = Enum.UserInputType.Touch\n\nlocal live = {}\nlocal global = {}\nlocal stopped = false\n\nlocal function listen(list, signal, fn)\n\tlocal connection = signal:Connect(fn)\n\ttable.insert(list, connection)\n\treturn connection\nend\n\nlocal function disconnect(list)\n\tfor _, connection in ipairs(list) do\n\t\tconnection:Disconnect()\n\tend\n\ttable.clear(list)\nend\n\nlocal function rounded(target, radius)\n\tlocal corner = Instance.new(\"UICorner\")\n\tcorner.CornerRadius = UDim.new(0, radius)\n\tcorner.Parent = target\n\treturn corner\nend\n\nlocal function rect(parent, name, color, depth)\n\tlocal frame = Instance.new(\"Frame\")\n\tframe.Name = name\n\tframe.BackgroundColor3 = color\n\tframe.BorderSizePixel = 0\n\tframe.ZIndex = depth\n\tframe.Parent = parent\n\treturn frame\nend\n\nlocal function label(parent, name, color, alignment)\n\tlocal text = Instance.new(\"TextLabel\")\n\ttext.Name = name\n\ttext.BackgroundTransparency = 1\n\ttext.BorderSizePixel = 0\n\ttext.Text = \"\"\n\ttext.TextColor3 = color\n\ttext.FontFace = fontFace\n\ttext.RichText = false\n\ttext.TextWrapped = false\n\ttext.TextTruncate = Enum.TextTruncate.AtEnd\n\ttext.TextXAlignment = alignment\n\ttext.TextYAlignment = Enum.TextYAlignment.Center\n\ttext.ZIndex = 3\n\ttext.Parent = parent\n\treturn text\nend\n\nlocal function bounds(object, x, y, width, height)\n\tobject.Position = UDim2.fromOffset(x, y)\n\tobject.Size = UDim2.fromOffset(width, height)\nend\n\nlocal function translated(text, value, prompt, allowLocalization)\n\ttext.RootLocalizationTable = allowLocalization and prompt.RootLocalizationTable or nil\n\ttext.AutoLocalize = allowLocalization and prompt.AutoLocalize\n\ttext.Text = value\nend\n\nlocal shortNames = {\n\tSpace = \"Space\", Backspace = \"Bksp\", Return = \"Enter\",\n\tLeftShift = \"LShift\", RightShift = \"RShift\", LeftControl = \"LCtrl\", RightControl = \"RCtrl\",\n\tLeftAlt = \"LAlt\", RightAlt = \"RAlt\", DPadLeft = \"Left\", DPadRight = \"Right\",\n\tDPadUp = \"Up\", DPadDown = \"Down\", ButtonTriangle = \"△\", ButtonCircle = \"○\",\n\tButtonSquare = \"□\", ButtonCross = \"×\", ButtonTouchpad = \"Pad\",\n}\n\nlocal function keyName(prompt, mode)\n\tif mode == touch then\n\t\treturn prompt.HoldDuration > 0 and \"Hold\" or \"Tap\"\n\tend\n\tlocal code = mode == gamepad and prompt.GamepadKeyCode or prompt.KeyboardKeyCode\n\tlocal display = Inputs:GetStringForKeyCode(code)\n\tif display == \"\" or string.match(display, \"^%s+$\") then\n\t\tdisplay = code.Name\n\tend\n\treturn shortNames[display] or shortNames[code.Name] or (string.gsub(display, \"^Button\", \"\"))\nend\n\nlocal function adornee(prompt)\n\tlocal host = prompt.Parent\n\tif not host then return nil end\n\tif host:IsA(\"Attachment\") or host:IsA(\"BasePart\") then return host end\n\tif host:IsA(\"Model\") then return host.PrimaryPart end\n\treturn nil\nend\n\n-- Values are x and y in pixels, scale deltas for the frame and key, and opacity.\n-- The stationary input button is a sibling of the animated frame.\nlocal function neutral()\n\treturn {0, 0, 0, 0, 1}\nend\n\nlocal function effectPose(fx, hidden)\n\tlocal p = neutral()\n\tif hidden then p[5] = 0 end\n\tlocal kind, amount = fx.Kind, fx.Amount\n\tif kind == \"Slide\" then\n\t\tlocal dir = fx.Direction\n\t\tif dir == \"Up\" then p[2] = -amount\n\t\telseif dir == \"Down\" then p[2] = amount\n\t\telseif dir == \"Left\" then p[1] = -amount\n\t\telse p[1] = amount end\n\telseif kind == \"Zoom\" or kind == \"Shrink\" then p[3] = -amount / 100\n\telseif kind == \"Grow\" then p[3] = amount / 100\n\telseif kind == \"KeyShrink\" then p[4] = -amount / 100\n\telseif kind == \"KeyGrow\" then p[4] = amount / 100 end\n\treturn p\nend\n\nlocal function combined(r)\n\tlocal pose = table.clone(r.poses.Gate)\n\tfor key, part in pairs(r.poses) do\n\t\tif key ~= \"Gate\" then\n\t\t\tfor i = 1, 4 do pose[i] += part[i] end\n\t\tend\n\tend\n\tpose[1] = math.clamp(pose[1], -24, 24)\n\tpose[2] = math.clamp(pose[2], -24, 24)\n\tpose[3] = math.clamp(pose[3], -0.30, 0.12)\n\tpose[4] = math.clamp(pose[4], -0.18, 0.10)\n\treturn pose\nend\n\nlocal function paint(r)\n\tlocal p = r.parts\n\tif not p or not p.outerScale then return end\n\tlocal v = combined(r)\n\tp.outer.Position = UDim2.new(0.5, v[1], 0.5, v[2])\n\tp.outerScale.Scale = 1 + v[3]\n\tp.keyScale.Scale = 1 + v[4]\n\tlocal transparency = 1 - v[5]\n\tif p.alpha ~= transparency then\n\t\tp.alpha = transparency\n\t\tfor _, frame in ipairs(p.painted) do frame.BackgroundTransparency = transparency end\n\t\tfor _, text in ipairs(p.texts) do text.TextTransparency = transparency end\n\t\tr.flash.Transparency = transparency\n\tend\nend\n\nlocal function cancelTrack(r, key)\n\tlocal track = r.tracks[key]\n\tif not track then return end\n\tr.tracks[key] = nil\n\ttrack.changed:Disconnect()\n\ttrack.completed:Disconnect()\n\ttrack.tween:Cancel()\n\ttrack.tween:Destroy()\n\ttrack.value:Destroy()\nend\n\nlocal function resetTracks(r, base)\n\tfor key in pairs(table.clone(r.tracks)) do cancelTrack(r, key) end\n\tr.poses = {Gate = base or neutral()}\nend\n\nlocal function samePose(a, b)\n\tfor i = 1, 5 do\n\t\tif a[i] ~= b[i] then return false end\n\tend\n\treturn true\nend\n\nlocal function reduced()\n\treturn style.ReduceMotion or (hasPref and Gui.ReducedMotionEnabled)\nend\n\nlocal function animate(r, key, fx, target, millis, onFinish)\n\tcancelTrack(r, key)\n\tlocal origin = r.poses[key] or neutral()\n\tif millis <= 0 or reduced() or fx.Kind == \"None\" or samePose(origin, target) then\n\t\tr.poses[key] = target\n\t\tpaint(r)\n\t\tif onFinish then onFinish() end\n\t\treturn\n\tend\n\n\tlocal value = Instance.new(\"NumberValue\")\n\tlocal info = TweenInfo.new(millis / 1000, fx.Ease, fx.Way)\n\tlocal track = {value = value, tween = Tweens:Create(value, info, {Value = 1})}\n\tr.tracks[key] = track\n\ttrack.changed = value:GetPropertyChangedSignal(\"Value\"):Connect(function()\n\t\tif r.tracks[key] ~= track then return end\n\t\tlocal t = value.Value\n\t\tlocal pose = {}\n\t\tfor i = 1, 5 do pose[i] = origin[i] + (target[i] - origin[i]) * t end\n\t\tr.poses[key] = pose\n\t\tpaint(r)\n\tend)\n\ttrack.completed = track.tween.Completed:Connect(function(state)\n\t\tif r.tracks[key] ~= track or state ~= Enum.PlaybackState.Completed then return end\n\t\tcancelTrack(r, key)\n\t\tr.poses[key] = target\n\t\tpaint(r)\n\t\tif onFinish then onFinish() end\n\tend)\n\ttrack.tween:Play()\nend\n\nlocal function gate(r, opening, fresh, onFinish)\n\tlocal fx = opening and style.Motion.Open or style.Motion.Close\n\tlocal origin = fresh and effectPose(fx, true) or combined(r)\n\tlocal target = opening and neutral() or effectPose(fx, true)\n\t-- Sample all live tracks before stopping them. A reversal starts from this exact pose.\n\tresetTracks(r, origin)\n\tpaint(r)\n\tanimate(r, \"Gate\", fx, target, fx.Millis * math.abs(target[5] - origin[5]), onFinish)\nend\n\nlocal function motionState(r, key, on)\n\tif r.kind ~= \"full\" or r.closing then return end\n\tlocal fx = style.Motion[key]\n\tlocal active = on and r.shown and not reduced() and fx.Kind ~= \"None\"\n\tanimate(r, key, fx, active and effectPose(fx, false) or neutral(), fx.Millis)\nend\n\nlocal function pulse(r, key)\n\tlocal fx = style.Motion[key]\n\tlocal half = fx.Millis / 2\n\tif half == 0 or fx.Kind == \"None\" or reduced() or not r.shown or r.closing then return end\n\tanimate(r, key, fx, effectPose(fx, false), half, function()\n\t\tanimate(r, key, fx, neutral(), half)\n\tend)\nend\n\nlocal function release(r)\n\tif not r.pointer then return end\n\tr.pointer = nil\n\tif r.pointerState then\n\t\tr.pointerState:Disconnect()\n\t\tr.pointerState = nil\n\tend\n\t-- An input can be interrupted by removal, focus loss or a change of mode.\n\tif r.prompt.Parent then\n\t\tr.prompt:InputHoldEnd()\n\tend\nend\n\nlocal function stopProgress(r)\n\tr.epoch += 1\n\tif r.tween then\n\t\tr.tween:Cancel()\n\t\tr.tween:Destroy()\n\t\tr.tween = nil\n\tend\n\tif r.fill then r.fill.Size = UDim2.fromScale(0, 1) end\n\tif r.flash then r.flash.Enabled = false end\nend\n\nlocal function unmount(r)\n\tdisconnect(r.view)\n\tresetTracks(r)\n\tr.closing = false\n\tstopProgress(r)\n\tif r.gui then r.gui:Destroy() end\n\tr.gui, r.kind, r.parts, r.fill, r.flash = nil, nil, nil, nil, nil\n\trelease(r)\nend\n\nlocal function forget(prompt)\n\tlocal r = live[prompt]\n\tif not r then return end\n\tlive[prompt] = nil\n\tdisconnect(r.watches)\n\tif r.primary then r.primary:Disconnect() end\n\tunmount(r)\nend\n\nlocal function clear()\n\t-- Removing GUI can end a touch hold and dispatch a second event.\n\tfor prompt in pairs(table.clone(live)) do\n\t\tforget(prompt)\n\tend\nend\n\nlocal function beginPointer(r, input)\n\tlocal kind = input.UserInputType\n\tlocal prompt = r.prompt\n\tif r.pointer or live[prompt] ~= r or not r.shown or r.closing or not r.gui or not r.gui.Enabled then return end\n\tif not Prompts.Enabled or not prompt.Enabled or prompt.Style ~= Enum.ProximityPromptStyle.Custom then return end\n\tif not prompt:IsDescendantOf(workspace) or not adornee(prompt) then return end\n\tif kind ~= mouse1 and kind ~= finger then return end\n\tif not prompt.ClickablePrompt and not (kind == finger and r.mode == touch) then return end\n\t-- A quick tap can already be at End by the time a deferred event runs.\n\tlocal state = input.UserInputState\n\tif state ~= Enum.UserInputState.Begin and state ~= Enum.UserInputState.End then return end\n\tr.pointer = input\n\tr.pointerState = input:GetPropertyChangedSignal(\"UserInputState\"):Connect(function()\n\t\tlocal state = input.UserInputState\n\t\tif state == Enum.UserInputState.End or state == Enum.UserInputState.Cancel then\n\t\t\tif r.pointer == input then release(r) end\n\t\tend\n\tend)\n\tprompt:InputHoldBegin()\n\tif state == Enum.UserInputState.End and r.pointer == input then release(r) end\nend\n\nlocal function endPointer(r, input)\n\tlocal first = r.pointer\n\tif first and (first == input or (first.UserInputType == mouse1 and input.UserInputType == mouse1)) then\n\t\trelease(r)\n\tend\nend\n\nlocal function mount(r, kind)\n\tlocal gui = Instance.new(\"BillboardGui\")\n\tr.gui, r.kind = gui, kind\n\tgui.Name = kind == \"full\" and \"GrugPrompt\" or \"GrugIndicator\"\n\tgui.AlwaysOnTop = true\n\tgui.LightInfluence = 0\n\tgui.ClipsDescendants = false\n\tgui.ResetOnSpawn = false\n\tgui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling\n\tgui.Active = false\n\tlocal p = {}\n\tr.parts = p\n\tp.outer = rect(gui, \"Outline\", style.Border, 1)\n\tp.outer.Size = UDim2.fromScale(1, 1)\n\tp.round = rounded(p.outer, 0)\n\tp.body = rect(p.outer, \"Panel\", style.Background, 1)\n\tp.bodyRound = rounded(p.body, 0)\n\tif kind == \"dot\" then\n\t\tp.outer.BackgroundColor3 = style.Background\n\t\tp.body.BackgroundColor3 = style.Progress\n\t\tp.round.CornerRadius = UDim.new(0, 9)\n\t\tp.bodyRound.CornerRadius = UDim.new(0, 5)\n\t\tbounds(p.body, 4, 4, 10, 10)\n\t\treturn\n\tend\n\tp.outer.AnchorPoint = Vector2.new(0.5, 0.5)\n\tp.outer.Position = UDim2.fromScale(0.5, 0.5)\n\tp.outerScale = Instance.new(\"UIScale\")\n\tp.outerScale.Parent = p.outer\n\tp.slot = rect(p.outer, \"KeySlot\", style.Key, 2)\n\tp.slot.BackgroundTransparency = 1\n\tp.key = rect(p.slot, \"Key\", style.Key, 2)\n\tp.key.Size = UDim2.fromScale(1, 1)\n\tp.key.AnchorPoint = Vector2.new(0.5, 0.5)\n\tp.key.Position = UDim2.fromScale(0.5, 0.5)\n\tp.keyScale = Instance.new(\"UIScale\")\n\tp.keyScale.Parent = p.key\n\tp.keyRound = rounded(p.key, 0)\n\tp.keyText = label(p.key, \"KeyText\", style.KeyText, Enum.TextXAlignment.Center)\n\tp.keyText.TextScaled = true\n\tp.keyText.TextTruncate = Enum.TextTruncate.None\n\tlocal limit = Instance.new(\"UITextSizeConstraint\")\n\tlimit.MinTextSize = 9\n\tlimit.MaxTextSize = math.floor(style.KeySize * 0.51)\n\tlimit.Parent = p.keyText\n\tp.object = label(p.outer, \"ObjectText\", style.Object, Enum.TextXAlignment.Left)\n\tp.action = label(p.outer, \"ActionText\", style.Action, Enum.TextXAlignment.Left)\n\tp.track = rect(p.outer, \"Track\", style.Track, 2)\n\tr.fill = rect(p.track, \"Progress\", style.Progress, 1)\n\tr.fill.Size = UDim2.fromScale(0, 1)\n\trounded(p.track, math.min(3, style.Radius))\n\trounded(r.fill, math.min(3, style.Radius))\n\tr.flash = Instance.new(\"UIStroke\")\n\tr.flash.Name = \"Activated\"\n\tr.flash.Enabled = false\n\tr.flash.Color = style.Progress\n\tr.flash.Thickness = 2\n\tr.flash.Parent = p.key\n\tp.painted = {p.outer, p.body, p.key, p.track, r.fill}\n\tp.texts = {p.object, p.action, p.keyText}\n\n\tlocal hit = Instance.new(\"TextButton\")\n\tp.hit = hit\n\thit.Name = \"TouchOrClick\"\n\thit.Size = UDim2.fromScale(1, 1)\n\thit.BackgroundTransparency = 1\n\thit.Text = \"\"\n\thit.AutoButtonColor = false\n\thit.Selectable = false\n\thit.ZIndex = 5\n\thit.Parent = gui\n\tlisten(r.view, hit.MouseEnter, function()\n\t\tif r.mode ~= touch and r.shown and hit.Active and r.parts == p then\n\t\t\tmotionState(r, \"Hover\", true)\n\t\tend\n\tend)\n\tlisten(r.view, hit.MouseLeave, function()\n\t\tif r.parts == p then motionState(r, \"Hover\", false) end\n\tend)\n\tlisten(r.view, hit.InputBegan, function(input)\n\t\tif r.parts == p and hit.Active then beginPointer(r, input) end\n\tend)\n\tlisten(r.view, hit.InputEnded, function(input)\n\t\tif r.parts == p then endPointer(r, input) end\n\tend)\nend\n\nlocal function layout(r)\n\tlocal prompt, p = r.prompt, r.parts\n\tlocal holding = prompt.HoldDuration > 0\n\tlocal hasObject, hasAction = prompt.ObjectText ~= \"\", prompt.ActionText ~= \"\"\n\tlocal hasText = hasObject or hasAction\n\tlocal border = style.Thickness\n\tlocal inset = style.Padding + border\n\tlocal key, gap = style.KeySize, math.max(8, math.floor(style.Padding * 0.85))\n\tlocal caption = keyName(prompt, r.mode)\n\t-- Longer key names get a wider cap instead of being squeezed into a square.\n\tlocal keyWidth = math.max(key, math.min(96, 10 + 10*(utf8.len(caption) or #caption)))\n\tlocal width = hasText and math.max(style.Width, inset*2 + keyWidth + gap + 96) or keyWidth + inset*2\n\tlocal objectSize = math.max(12, math.floor(style.TextSize * 0.73))\n\tlocal line1 = hasObject and (objectSize + 4) or 0\n\tlocal line2 = hasAction and (style.TextSize + 5) or 0\n\tlocal barSpace = holding and 11 or 0\n\tlocal textHeight = line1 + line2 + barSpace\n\tlocal inner = hasText and math.max(key, textHeight) or key + barSpace\n\tlocal height = inner + 2*inset\n\tlocal radius = math.min(style.Radius, math.floor(height/2))\n\tlocal keyX = style.KeyRight and width-inset-keyWidth or inset\n\tlocal keyY = inset + (hasText and math.floor((inner-key)/2) or 0)\n\tlocal textX = style.KeyRight and inset or inset+keyWidth+gap\n\tlocal textWidth = hasText and width-keyWidth-gap-inset*2 or 0\n\tlocal top = inset + math.floor((inner-textHeight)/2)\n\tp.round.CornerRadius = UDim.new(0, radius)\n\tp.bodyRound.CornerRadius = UDim.new(0, math.max(0, radius-border))\n\tbounds(p.body, border, border, width-2*border, height-2*border)\n\tbounds(p.slot, keyX, keyY, keyWidth, key)\n\tp.keyRound.CornerRadius = UDim.new(0, math.min(math.floor(key/2), math.floor(radius*0.7)))\n\tbounds(p.keyText, 5, 2, keyWidth-10, key-4)\n\ttranslated(p.keyText, caption, prompt, r.mode == touch)\n\tp.object.Visible, p.action.Visible = hasObject, hasAction\n\tp.object.TextSize, p.action.TextSize = objectSize, style.TextSize\n\ttranslated(p.object, prompt.ObjectText, prompt, true)\n\ttranslated(p.action, prompt.ActionText, prompt, true)\n\tbounds(p.object, textX, top, textWidth, line1)\n\tbounds(p.action, textX, top+line1, textWidth, line2)\n\tp.track.Visible = holding\n\tif hasText then\n\t\tbounds(p.track, textX, top+line1+line2+6, textWidth, 5)\n\telse\n\t\tbounds(p.track, inset, inset+key+6, keyWidth, 5)\n\tend\n\tlocal clickable = prompt.ClickablePrompt or r.mode == touch\n\tp.hit.Visible, p.hit.Active, r.gui.Active = clickable, clickable, clickable\n\tif not clickable then\n\t\trelease(r)\n\t\tmotionState(r, \"Hover\", false)\n\tend\n\treturn width, height\nend\n\nlocal function refresh(r)\n\tlocal prompt = r.prompt\n\tif live[prompt] ~= r then return end\n\tif stopped or not Prompts.Enabled or not prompt.Enabled or prompt.Style ~= Enum.ProximityPromptStyle.Custom\n\t\tor not prompt:IsDescendantOf(workspace) then\n\t\tforget(prompt)\n\t\treturn\n\tend\n\n\t-- Once PromptHidden arrives the fading copy can never accept input.\n\tif not r.shown and r.kind == \"full\" then\n\t\tif r.closing then return end\n\t\tr.closing = true\n\t\tr.parts.hit.Visible, r.parts.hit.Active, r.gui.Active = false, false, false\n\t\tstopProgress(r)\n\t\trelease(r)\n\t\tif live[prompt] ~= r or r.shown or not r.closing then return end\n\t\tgate(r, false, false, function()\n\t\t\tif live[prompt] ~= r or r.shown or not r.closing then return end\n\t\t\tunmount(r)\n\t\t\trefresh(r)\n\t\tend)\n\t\treturn\n\tend\n\tif not r.shown and not r.indicator then\n\t\tforget(prompt)\n\t\treturn\n\tend\n\n\tlocal kind = r.shown and \"full\" or \"dot\"\n\tlocal fresh = r.kind ~= kind\n\tlocal reversing = r.closing\n\tif fresh then\n\t\tunmount(r)\n\t\tif live[prompt] ~= r then return end\n\t\tmount(r, kind)\n\tend\n\tr.closing = false\n\tlocal width, height = 18, 18\n\tif kind == \"full\" then width, height = layout(r) end\n\tlocal gui = r.gui\n\tif not gui or live[prompt] ~= r then return end\n\tlocal part = adornee(prompt)\n\tgui.Size = UDim2.fromOffset(width, height)\n\tgui.SizeOffset = Vector2.new(prompt.UIOffset.X/width, prompt.UIOffset.Y/height)\n\tgui.Adornee = part\n\tgui.Enabled = part ~= nil\n\tif not part then\n\t\tstopProgress(r)\n\t\trelease(r)\n\t\tresetTracks(r)\n\t\tpaint(r)\n\telseif kind == \"full\" and (fresh or reversing) then\n\t\tgate(r, true, fresh)\n\tend\n\tif live[prompt] == r and not gui.Parent then gui.Parent = playerGui end\nend\n\nlocal function observeHost(r)\n\tif r.primary then r.primary:Disconnect() r.primary = nil end\n\tlocal host = r.prompt.Parent\n\tif host and host:IsA(\"Model\") then\n\t\tr.primary = host:GetPropertyChangedSignal(\"PrimaryPart\"):Connect(function() refresh(r) end)\n\tend\nend\n\nlocal watched = {\n\tActionText = true, ObjectText = true, KeyboardKeyCode = true, GamepadKeyCode = true,\n\tAutoLocalize = true, RootLocalizationTable = true, ClickablePrompt = true,\n\tHoldDuration = true, UIOffset = true, Enabled = true, Style = true,\n}\n\nlocal function show(prompt, indicator, mode)\n\tif stopped or prompt.Style ~= Enum.ProximityPromptStyle.Custom or not prompt.Enabled then return end\n\tlocal r = live[prompt]\n\tif not r then\n\t\tr = { prompt = prompt, watches = {}, view = {}, epoch = 0, tracks = {}, poses = {Gate = neutral()} }\n\t\tlive[prompt] = r\n\t\tobserveHost(r)\n\t\tlisten(r.watches, prompt.AncestryChanged, function()\n\t\t\tif live[prompt] ~= r then return end\n\t\t\tobserveHost(r)\n\t\t\trefresh(r)\n\t\tend)\n\t\tlisten(r.watches, prompt.Destroying, function() forget(prompt) end)\n\t\tlisten(r.watches, prompt.Changed, function(property)\n\t\t\tif not watched[property] or live[prompt] ~= r then return end\n\t\t\tif property == \"HoldDuration\" then\n\t\t\t\tstopProgress(r)\n\t\t\t\tmotionState(r, \"Hold\", false)\n\t\t\tend\n\t\t\trefresh(r)\n\t\tend)\n\tend\n\tif indicator then\n\t\tr.indicator = true\n\telse\n\t\tif r.mode and mode ~= r.mode then\n\t\t\trelease(r)\n\t\t\tstopProgress(r)\n\t\t\tmotionState(r, \"Hover\", false)\n\t\t\tmotionState(r, \"Hold\", false)\n\t\tend\n\t\tr.mode, r.shown = mode, true\n\tend\n\trefresh(r)\nend\n\nlisten(global, Prompts.PromptShown, function(prompt, mode) show(prompt, false, mode) end)\nlisten(global, Prompts.PromptHidden, function(prompt)\n\tlocal r = live[prompt]\n\tif r then r.shown = false refresh(r) end\nend)\n\n-- Older clients can still show the full prompt without indicator events.\nlocal hasIndicators, indicatorShown, indicatorHidden = pcall(function()\n\treturn Prompts.IndicatorShown, Prompts.IndicatorHidden\nend)\nif hasIndicators and indicatorShown and indicatorHidden then\n\tlisten(global, indicatorShown, function(prompt) show(prompt, true) end)\n\tlisten(global, indicatorHidden, function(prompt)\n\t\tlocal r = live[prompt]\n\t\tif r then r.indicator = false refresh(r) end\n\tend)\nend\n\nlisten(global, Prompts.PromptButtonHoldBegan, function(prompt, who)\n\tlocal r = live[prompt]\n\tif not r or not r.shown or who ~= player or prompt.HoldDuration <= 0 then return end\n\tstopProgress(r)\n\tpulse(r, \"Press\")\n\tmotionState(r, \"Hold\", true)\n\tr.tween = Tweens:Create(r.fill, TweenInfo.new(prompt.HoldDuration, Enum.EasingStyle.Linear), {\n\t\tSize = UDim2.fromScale(1, 1),\n\t})\n\tr.tween:Play()\nend)\nlisten(global, Prompts.PromptButtonHoldEnded, function(prompt, who)\n\tlocal r = live[prompt]\n\tif r and r.shown and who == player and not r.flash.Enabled then\n\t\tstopProgress(r)\n\t\tmotionState(r, \"Hold\", false)\n\tend\nend)\nlisten(global, Prompts.PromptTriggered, function(prompt, who)\n\tlocal r = live[prompt]\n\tif not r or not r.shown or who ~= player then return end\n\tstopProgress(r)\n\tif prompt.HoldDuration > 0 then\n\t\tr.fill.Size = UDim2.fromScale(1, 1)\n\t\tmotionState(r, \"Hold\", false)\n\telse\n\t\tpulse(r, \"Press\")\n\tend\n\tpulse(r, \"Toggle\")\n\tr.flash.Enabled = true\n\tlocal epoch = r.epoch\n\ttask.delay(0.8, function()\n\t\tif live[prompt] == r and r.epoch == epoch then stopProgress(r) end\n\tend)\nend)\n\n-- InputEnded on the service also catches a release outside the button.\nlisten(global, Inputs.InputEnded, function(input)\n\tif input.UserInputType == mouse1 or input.UserInputType == finger then\n\t\tfor _, r in pairs(live) do endPointer(r, input) end\n\tend\nend)\nlisten(global, Inputs.WindowFocusReleased, function()\n\tfor _, r in pairs(table.clone(live)) do\n\t\trelease(r)\n\t\tstopProgress(r)\n\t\tif r.kind == \"full\" and not r.closing then\n\t\t\tresetTracks(r)\n\t\t\tpaint(r)\n\t\tend\n\tend\nend)\nlisten(global, Prompts:GetPropertyChangedSignal(\"Enabled\"), function()\n\tif not Prompts.Enabled then clear() end\nend)\nif hasPref then\n\tlisten(global, prefChanged, function()\n\t\tif not reduced() then return end\n\t\tfor prompt, r in pairs(table.clone(live)) do\n\t\t\tif live[prompt] == r and r.kind == \"full\" then\n\t\t\t\tif r.closing then\n\t\t\t\t\tunmount(r)\n\t\t\t\t\trefresh(r)\n\t\t\t\telse\n\t\t\t\t\tresetTracks(r)\n\t\t\t\t\tpaint(r)\n\t\t\t\tend\n\t\t\tend\n\t\tend\n\tend)\nend\nlisten(global, player.CharacterRemoving, clear)\nlocal function shutdown()\n\tif stopped then return end\n\tstopped = true\n\tdisconnect(global)\n\tclear()\nend\nlisten(global, script.Destroying, shutdown)\nlisten(global, script.AncestryChanged, function()\n\tif not script:IsDescendantOf(game) then shutdown() end\nend)\n";
const keyName = value => value[0].toUpperCase()+value.slice(1);
function renderSource(value=style) {
  if (!validStyle(value)) throw Error('Check the style values.');
  const lines = Object.keys(SHADES).map(k =>
    '\t'+keyName(k)+' = Color3.fromRGB('+rgb(value[k]).join(', ')+'),');
  lines.push('\tFont = Enum.Font.'+value.font+',');
  for (const k of Object.keys(RANGES)) lines.push('\t'+keyName(k)+' = '+value[k]+',');
  lines.push('\tKeyRight = '+value.keyRight+',');
  lines.push('\tReduceMotion = '+value.reduceMotion+',','\tMotion = {');
  for(const k of Object.keys(motionEvents)){
    const [,ease,way]=easings[value[k+'Ease']];
    const fx='Kind = "'+value[k+'Type']+'", Millis = '+value[k+'Time']+', Amount = '+value[k+'Amount']+', Direction = "'+value[k+'Dir']+'"';
    lines.push('\t\t'+keyName(k)+' = { '+fx+', Ease = Enum.EasingStyle.'+ease+', Way = Enum.EasingDirection.'+way+' },');
  }
  lines.push('\t},');
  return rendererTemplate.replace('@@STYLE@@', lines.join('\n'));
}

const xmlStart = '<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" version="4">\n';
const xmlRefs = '<External>null</External><External>nil</External>\n';
function rendererXML(value=style) {
  const source = renderSource(value).replaceAll(']]>',']]]]><![CDATA[>');
  return xmlStart + '<!--GrugPromptStyle/2 '+JSON.stringify(value)+'-->\n' + xmlRefs +
    '<Item class="LocalScript" referent="RBX00000000000000000000000000000001">\n<Properties>\n'+
    '<string name="Name">GrugPromptRenderer</string>\n<bool name="Disabled">false</bool>\n'+
    '<ProtectedString name="Source"><![CDATA['+source+']]></ProtectedString>\n'+
    '</Properties>\n</Item>\n</roblox>\n';
}

// Recover only the small validated style snapshot. Never parse or execute a file's code.
async function readStyle(file) {
  if (!file || file.size>256*1024 || !/\.rbxmx$/i.test(file.name)) throw Error();
  const header = await file.slice(0,4096).text();
  const match = header.match(/<!--GrugPromptStyle\/([12]) (\{[^\r\n]{1,2400}\})-->/);
  if (!match) throw Error();
  let value = JSON.parse(match[2]);
  if(match[1]==='1') {
    if(!value || Array.isArray(value) || Object.keys(value).length!==Object.keys(baseStyle).length ||
       Object.keys(baseStyle).some(k=>!Object.hasOwn(value,k)))throw Error();
    value={...value,...standardMotion};
  }
  if (!validStyle(value)) throw Error();
  return Object.fromEntries(Object.keys(defaults).map(key => [key,value[key]]));
}

function safeXML(value) {
  return String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF\uD800-\uDFFF]/gu,'\uFFFD')
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
}
function exampleXML() {
  const id = i => 'RBX'+i.toString(16).padStart(32,'0');
  const prop = (type,name,value) => '<'+type+' name="'+name+'">'+value+'</'+type+'>\n';
  const item = (type,idx,name,props,children='') =>
    '<Item class="'+type+'" referent="'+id(idx)+'">\n<Properties>\n'+prop('string','Name',safeXML(name))+
    props+'</Properties>\n'+children+'</Item>\n';
  const xyz = (x,y,z) => '<X>'+Number(x.toFixed(4))+'</X><Y>'+Number(y.toFixed(4))+'</Y><Z>'+Number(z.toFixed(4))+'</Z>';
  const cf = (x,y,z) => prop('CoordinateFrame','CFrame',xyz(x,y,z)+
    '<R00>1</R00><R01>0</R01><R02>0</R02><R10>0</R10><R11>1</R11><R12>0</R12><R20>0</R20><R21>0</R21><R22>1</R22>');
  const examplePrompt = item('ProximityPrompt',3,'ProximityPrompt',
    prop('token','Style',1)+prop('string','ActionText',safeXML(sample.action))+
    prop('string','ObjectText',safeXML(sample.object))+prop('float','HoldDuration',sample.hold ? sample.duration : 0)+
    prop('token','KeyboardKeyCode',currentKey()[2])+prop('token','GamepadKeyCode',currentPad()[2]));
  // A single anchored block holds the prompt in a blank test place.
  const anchor = item('Attachment',2,'PromptAnchor',cf(0,2.5,0),examplePrompt);
  const block = item('Part',10,'Block',prop('bool','Anchored',true)+
    prop('bool','CanCollide',false)+prop('bool','CanTouch',false)+prop('token','Material',272)+
    prop('token','TopSurface',0)+prop('token','BottomSurface',0)+
    prop('Color3uint8','Color3uint8',0xB4B4B4)+prop('Vector3','size',xyz(3,3,1))+
    cf(0,1.5,-7),anchor);
  return xmlStart+xmlRefs+item('Model',1,'GrugPromptSample',prop('Ref','PrimaryPart',id(10)),block)+'</roblox>\n';
}

const demo = $('demo');
const guide = $('guide');
const undo = [], redo = [];
let grouping = null;
let deviceLoop = 0;
let press = null, animation = 0, pulse = 0;
const boxes = new Map(), sliders = new Map();
const setPressed = (element, value) => element.setAttribute('aria-pressed',String(value));
const option = (title,value) => new Option(title,value);
const same = (a,b) => Object.keys(defaults).every(key=>a[key]===b[key]);
const newNode = (tag, cls='', content='') => {
  const node = document.createElement(tag);
  if (cls) node.className=cls;
  if (content) node.textContent=content;
  return node;
};
const diagnostic = (id,message='') => {
  $(id).textContent = message;
  $(id).hidden = !message;
};
function endGroup() { grouping=null; }

function apply(next, group=null) {
  next.width=Math.max(minWidth(next),next.width);
  if (!validStyle(next) || same(style,next)) return;
  if (!group || group!==grouping) {
    undo.push({...style});
    if(undo.length>100) undo.shift();
  }
  grouping=group;
  redo.length=0;
  style=next;
  render();
}
function change(key, value, group=null) {
  apply({...style,[key]:value},group);
}
function step(history,future) {
  if (!history.length) return;
  endGroup();
  future.push({...style});
  style=history.pop();
  render();
}
const PANELS=['colors','words','fonts','layout','motion'];
function choosePanel(name) {
  for(const id of PANELS){
    setPressed($(id+'Tab'),id===name);
    $(id).hidden=id!==name;
  }
  document.querySelector('.mk-scroll').scrollTop=0;
  if(name!=='motion'&&later) {
    cancelRehearsal();
    if(!expanded)setVisible(true);
  }
}

function buildControls() {
  for (const [name, preset] of Object.entries(presets)) {
    const button=newNode('button','preset');
    const source=sources[name];
    button.title=name+' · '+source.name+' by '+source.author;
    button.setAttribute('aria-label',name+' ('+source.name+')');
    const credit=newNode('li');
    const link=newNode('a','g-link',source.name+' by '+source.author);
    link.target='_blank';
    link.rel='noopener noreferrer';
    link.href=source.url;
    credit.append(name+' · ',link);
    $('sourceList').append(credit);
    button.dataset.preset=name;
    const card=newNode('span','preset-card');
    card.setAttribute('aria-hidden','true');
    card.style.setProperty('--tile',preset.background);
    card.style.setProperty('--tile-border',preset.border);
    const key=newNode('span','mini-key','E');
    key.style.background=preset.key;
    key.style.color=preset.keyText;
    key.style.borderRadius='28%';
    setFont(key,defaults.font);
    const lines=newNode('span','mini-lines');
    for(const color of [preset.object,preset.action,preset.progress]) {
      const line=newNode('i');
      line.style.background=color;
      lines.append(line);
    }
    card.append(key,lines);
    button.append(card,newNode('span','',name));
    button.addEventListener('click',()=>apply({...style,...preset}));
    $('presets').append(button);
  }
  for (const [name,fonts] of Object.entries(FONTS)) {
    const group=newNode('optgroup');
    group.label=name;
    for (const [value,[title]] of Object.entries(fonts)) {
      const opt=option(title,value);
      opt.title='Enum.Font.'+value;
      group.append(opt);
    }
    $('font').append(group);
  }
  for (const list of Object.values(FONTS)) for (const [value,[title]] of Object.entries(list)) {
    const btn=newNode('button','',title);
    btn.type='button'; btn.dataset.font=value; btn.title=title; setFont(btn,value);
    btn.addEventListener('click',()=>change('font',value));
    $('fontGrid').append(btn);
  }
  $('font').addEventListener('change',e=>change('font',e.target.value));

  for (const [name,title] of Object.entries(SHADES)) {
    const row=newNode('div');
    if(name==='progress'||name==='track') row.className='rail-color';
    const label=newNode('label','g-field-label',title);
    label.htmlFor=name+'Hex';
    const box=newNode('div','color-box');
    const swatch=newNode('input');
    swatch.type='color';
    swatch.id=name+'Picker';
    swatch.setAttribute('aria-label',title+' color');
    swatch.title='Choose '+title.toLowerCase()+' color';
    const hex=newNode('input','hex');
    hex.id=name+'Hex'; hex.maxLength=7; hex.spellcheck=false; hex.autocomplete='off';
    hex.setAttribute('aria-label',title+' hex');
    hex.title='Enter a hex color';
    box.append(swatch,hex);
    row.append(label,box);
    $('palette').append(row);
    boxes.set(name,{hex,swatch,box});
    swatch.addEventListener('input',()=>change(name,swatch.value.toUpperCase(),swatch));
    swatch.addEventListener('change',()=>{
      change(name,swatch.value.toUpperCase(),swatch);
      endGroup();
    });
    hex.addEventListener('focus',()=>hex.select());
    function updateHex(commit) {
      let raw=hex.value.trim().replace(/^#/,'');
      if(commit && /^[A-Fa-f0-9]{3}$/.test(raw)) raw=Array.from(raw).map(c=>c+c).join('');
      const valid=/^[A-Fa-f0-9]{6}$/.test(raw);
      if(valid) {
        box.classList.remove('bad');
        hex.removeAttribute('aria-invalid');
        diagnostic('colorError');
        change(name,'#'+raw.toUpperCase(),hex);
      } else if (!commit) {
        box.classList.add('bad');
        hex.setAttribute('aria-invalid','true');
      }
      if(commit) {
        hex.value=style[name];
        box.classList.remove('bad');
        hex.removeAttribute('aria-invalid');
        if(!valid) diagnostic('colorError',title+' kept its previous color. Use 3 or 6 hex digits.');
        endGroup();
      }
    }
    hex.addEventListener('input',()=>updateHex(false));
    hex.addEventListener('blur',()=>updateHex(true));
    hex.addEventListener('keydown',e=>{
      if(e.key==='Escape') hex.value=style[name];
      if(e.key==='Enter' || e.key==='Escape') hex.blur();
    });
  }

  for (const [name,[title,min,max]] of Object.entries(RANGES)) {
    const row=newNode('div','range-line');
    const label=newNode('label','g-field-label',title);
    label.htmlFor=name+'Slider';
    const range=newNode('input','g-range');
    const number=newNode('input','g-input');
    range.type='range'; number.type='number';
    range.id=label.htmlFor; number.id=name+'Number'; number.inputMode='numeric';
    number.setAttribute('aria-label',title+' in pixels');
    for(const el of [range,number]) {
      el.min=min; el.max=max; el.step=1;
      el.addEventListener('input',()=>{
        if (el.value!=='' && el.validity.valid) change(name,Number(el.value),el);
      });
      el.addEventListener('change',()=>{
        const n=el.value==='' ? style[name] : clamp(Math.round(Number(el.value)),Number(el.min),max);
        change(name,n,el);
        el.value=style[name];
        endGroup();
      });
      el.addEventListener('blur',()=>{el.value=style[name];endGroup()});
    }
    number.addEventListener('keydown',event=>{if (event.key==='Enter') number.blur()});
    row.append(label,range,number);
    sliders.set(name,{range,number});
    $('ranges').append(row);
  }
}
function hintText() {
  const action=sample.hold?'Hold':'Tap';
  if(sample.device==='touch') return action+' the prompt';
  return action+' '+keyCaption()+' or the prompt';
}
function resetDemo() {
  if (animation) cancelAnimationFrame(animation);
  if (pulse) clearTimeout(pulse);
  animation=pulse=0;
  press=null;
  $('progress').style.width='0%';
  demo.dataset.state='idle';
  const hint=expanded?hintText():'Prompt hidden';
  if($('hint').textContent!==hint) $('hint').textContent=hint;
}
function activate() {
  if (!press) return;
  press.complete=true;
  if(sample.hold)stateMotion('hold',false);
  pulseMotion('toggle');
  if (sample.hold) $('progress').style.width='100%';
  demo.dataset.state='done';
  $('hint').textContent='Activated';
  pulse=setTimeout(resetDemo,800);
}
function startPress(id) {
  if(!expanded||guide.open || (press && !press.complete && press.id!=='example')) return;
  cancelRehearsal();
  resetDemo();
  pulseMotion('press');
  press={id,then:performance.now(),complete:false};
  if(!sample.hold) {activate();return}
  stateMotion('hold',true);
  demo.dataset.state='holding';
  function tick(now) {
    if (!press || press.id!==id) return;
    const t=clamp((now-press.then)/(sample.duration*1000),0,1);
    $('progress').style.width=(100*t)+'%';
    if(t>=1) activate();
    else animation=requestAnimationFrame(tick);
  }
  animation=requestAnimationFrame(tick);
}
function stopPress(id,cancelled=false) {
  if (!press || press.id!==id || press.complete) return;
  if (!cancelled&&performance.now()-press.then>=sample.duration*1000)activate();
  else {stateMotion('hold',false);resetDemo()}
}
function watchGamepad() {
  cancelAnimationFrame(deviceLoop);
  deviceLoop=0;
  if(sample.device!=='gamepad' || !navigator.getGamepads) return;
  let held=false;
  function poll() {
    if(sample.device!=='gamepad') return;
    let down=false;
    try {
      down=!document.hidden && !guide.open && document.hasFocus() &&
        Array.from(navigator.getGamepads()).some(p=>p && p.mapping==='standard' && p.buttons[currentPad()[3]]?.pressed);
    } catch (_) {return}
    if(down!==held) {
      held=down;
      if(down) startPress('gamepad');
      else stopPress('gamepad');
    }
    deviceLoop=requestAnimationFrame(poll);
  }
  deviceLoop=requestAnimationFrame(poll);
}
function deviceControls() {
  all('[data-device]').forEach(b=>setPressed(b,b.dataset.device===sample.device));
  const touch=sample.device==='touch', pad=sample.device==='gamepad';
  $('keyTitle').textContent=pad?'Button':'Key';
  $('keyChoice').replaceChildren();
  if(touch) $('keyChoice').append(option(keyCaption(),'touch'));
  else {
    for (const [key,display] of pad?pads:keyboard) $('keyChoice').append(option(display,key));
    $('keyChoice').value=sample[sample.device];
  }
  $('keyChoice').disabled=touch;
  watchGamepad();
}
function bounds(el,[x,y,w,h]) {
  Object.assign(el.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
}
const meter=document.createElement('canvas').getContext('2d');
function typeCheck() {
  const l=$('keyText');
  const font=getComputedStyle(l);
  const size=Math.floor(style.keySize*.51);
  meter.font=[font.fontStyle,font.fontWeight,size+'px',font.fontFamily].join(' ');
  const measure=meter.measureText(l.textContent).width;
  l.style.fontSize=Math.max(9,Math.floor(Math.min(size,size*(l.clientWidth-1)/Math.max(measure,1))))+'px';
  $('clipping').hidden=![$('object'),$('action')].some(el=>el.textContent && el.scrollWidth>el.clientWidth+1);
}
function fit() {
  const dims=layout(style,sample);
  const w=$('stage').clientWidth, h=$('stage').clientHeight;
  let dx=0,dy=0,zoom=0;
  if(!reduced()){
    for(const k of Object.keys(motionEvents)){
      if(style[k+'Type']==='None'||(!style[k+'Time']&&k!=='hold'&&k!=='hover'))continue;
      const [x,y,scale]=targetPose(k);
      dx+=Math.abs(x);dy+=Math.abs(y);
      zoom+=Math.max(0,scale);
    }
  }
  const padW=2*Math.min(24,dx),padH=2*Math.min(24,dy),scale=1+Math.min(.12,zoom);
  const ratio=Math.min(2,.56*w/(dims.width*scale+padW)*(w<520?1.35:1),.34*h/(dims.height*scale+padH));
  demo.style.setProperty('--fit',Math.max(.25,ratio));
}
function renderDemo() {
  resetDemo();
  settle(true);
  const dims=layout(style,sample);
  const edge=style.thickness;
  setFont(demo,style.font);
  demo.style.width=dims.width+'px';
  demo.style.height=dims.height+'px';
  demo.style.borderRadius=dims.radius+'px';
  $('box').style.backgroundColor=style.border;
  demo.style.setProperty('--progress',style.progress);
  demo.setAttribute('aria-label',[sample.action,sample.object].filter(Boolean).join(' ')||'Test prompt');
  bounds($('panel'),[edge,edge,dims.width-2*edge,dims.height-2*edge]);
  $('panel').style.backgroundColor=style.background;
  $('panel').style.borderRadius=Math.max(0,dims.radius-edge)+'px';
  bounds($('key'),dims.key);
  $('key').style.backgroundColor=style.key;
  $('key').style.borderRadius=dims.keyRadius+'px';
  $('keyText').textContent=keyCaption();
  $('keyText').style.color=style.keyText;
  for (const id of ['action','object']) {
    const el=$(id);
    const [,,,height]=dims[id];
    bounds(el,dims[id]);
    el.style.lineHeight=height+'px';
    el.style.fontSize=(id==='action'?style.textSize:dims.objectSize)+'px';
    el.style.color=style[id];
    el.textContent=sample[id];
  }
  bounds($('track'),dims.track);
  $('track').hidden=!sample.hold;
  for(const id of ['track','progress']) {
    $(id).style.backgroundColor=style[id];
    $(id).style.borderRadius=Math.min(3,style.radius)+'px';
  }
  $('size').textContent=dims.width+' × '+dims.height+' px';
  fit();
  typeCheck();
}
function render() {
  for (const [key,{hex,swatch,box}] of boxes) {
    if (hex!==document.activeElement) {
      hex.value=style[key];
      box.classList.remove('bad');
      hex.removeAttribute('aria-invalid');
    }
    if(swatch.value!==style[key].toLowerCase()) swatch.value=style[key];
  }
  diagnostic('colorError');
  for (const [key,{range,number}] of sliders) {
    if(key==='width') range.min=number.min=minWidth(style);
    range.value=style[key];
    if(document.activeElement!==number) number.value=style[key];
    range.setAttribute('aria-valuetext',style[key]+' pixels');
  }
  $('font').value=style.font;
  for(const b of all('[data-font]'))setPressed(b,b.dataset.font===style.font);
  $('font').title='Enum.Font.'+style.font;
  setPressed($('leftKey'),!style.keyRight);
  setPressed($('rightKey'),style.keyRight);
  let chosen;
  for(const btn of all('[data-preset]')) {
    const name=btn.dataset.preset;
    const exact=Object.keys(SHADES).every(k=>style[k].toUpperCase()===presets[name][k]);
    setPressed(btn,exact);
    if(exact) chosen=sources[name];
  }
  const link=$('paletteLink');
  link.hidden=!chosen;
  $('customLabel').hidden=!!chosen;
  if(chosen) {
    link.href=chosen.url;
    link.title='View '+chosen.name+' on Lospec';
    link.setAttribute('aria-label',chosen.name+' by '+chosen.author+' on Lospec (new tab)');
    link.querySelector('span').textContent=chosen.name+' · '+chosen.author;
  } else {
    link.removeAttribute('href');
    link.querySelector('span').textContent='';
  }
  $('undo').disabled=undo.length===0;
  $('redo').disabled=redo.length===0;
  const bad=conflicts(style);
  $('warning').hidden=!bad.length;
  $('warningText').textContent=bad.length ? 'Low contrast for '+bad.map(([key])=>SHADES[key].toLowerCase()).join(', ')+'.' : '';
  updateMotionUI();
  renderDemo();
}

// The preview and Luau renderer use a fixed hit target and independent motion tracks.
// Each pose is [x px, y px, scale delta, key scale delta, opacity].
const vbox=$('box');
const mediaMotion=matchMedia('(prefers-reduced-motion: reduce)');
const reduced=()=>style.reduceMotion||mediaMotion.matches;
const restPose=()=>[0,0,0,0,1];
const tracks=new Map();
const values={gate:restPose()};
const interactions=['hover','press','hold','toggle'];
let frameId=0, expanded=true, rehearsal=0, later=0;
let editingFx='open', previewTrack='', lastAlpha=-1;
const fadeLayers=[
  ['box','backgroundColor','border'],['panel','backgroundColor','background'],
  ['key','backgroundColor','key'],['keyText','color','keyText'],['track','backgroundColor','track'],
  ['progress','backgroundColor','progress'],['object','color','object'],['action','color','action']
];
function eased(curve,x) {
  if(curve==='QuadOut')return x*(2-x);
  if(curve==='QuadIn')return x*x;
  if(curve==='QuadInOut')return x<.5?2*x*x:1-2*(1-x)*(1-x);
  if(curve==='CubicOut')return 1-(1-x)**3;
  if(curve==='SineInOut')return (1-Math.cos(Math.PI*x))*.5;
  return x;
}
function targetPose(key) {
  const effect=style[key+'Type'], amount=style[key+'Amount'];
  const pose=restPose();
  if(terminal(key))pose[4]=0;
  if(effect==='Slide') {
    const d=directions[style[key+'Dir']];
    pose[0]=d[0]*amount;
    pose[1]=d[1]*amount;
  }
  if(effect==='Zoom'||effect==='Shrink')pose[2]=-amount/100;
  if(effect==='Grow')pose[2]=amount/100;
  if(effect==='KeyGrow')pose[3]=amount/100;
  if(effect==='KeyShrink')pose[3]=-amount/100;
  return pose;
}
function combined(){
  const merged=values.gate.slice();
  for(const key of interactions) {
    const part=values[key];
    if(part)for(let i=0;i<4;i++)merged[i]+=part[i];
  }
  merged[0]=clamp(merged[0],-24,24);
  merged[1]=clamp(merged[1],-24,24);
  merged[2]=clamp(merged[2],-.30,.12);
  merged[3]=clamp(merged[3],-.18,.10);
  return merged;
}
function paintMotion(){
  const [x,y,ds,dk,alpha]=combined();
  // Roblox fades each Frame, label and outline directly, without a texture-backed group.
  if(alpha!==lastAlpha) {
    const color=k=>alpha===1?style[k]:'rgba('+rgb(style[k]).join(',')+','+alpha+')';
    for(const [id,prop,key] of fadeLayers)$(id).style[prop]=color(key);
    demo.style.setProperty('--progress',color('progress'));
    lastAlpha=alpha;
  }
  vbox.style.transform='translate('+x+'px,'+y+'px) scale('+(1+ds)+')';
  $('key').style.transform='scale('+(1+dk)+')';
}
function advance(now){
  frameId=0;
  for(const [key,t] of Array.from(tracks)){
    if(tracks.get(key)!==t)continue;
    const time=clamp((now-t.start)/t.ms,0,1);
    const p=eased(t.curve,time);
    values[key]=time===1 ? t.to : t.from.map((v,i)=>v+(t.to[i]-v)*p);
    if(time===1){
      tracks.delete(key);
      if(t.done)t.done();
    }
  }
  paintMotion();
  if(tracks.size&&!frameId)frameId=requestAnimationFrame(advance);
}
function animate(key,event,to,ms,done){
  tracks.delete(key);
  const from=values[key]||restPose();
  if(ms<=0||reduced()||style[event+'Type']==='None'||from.every((x,i)=>x===to[i])){
    values[key]=to;
    paintMotion();
    if(done)done();
    return;
  }
  tracks.set(key,{from,to,start:performance.now(),ms,curve:style[event+'Ease'],done});
  if(!frameId)frameId=requestAnimationFrame(advance);
}
function stateMotion(key,on) {
  const enabled=on && expanded && !reduced() && style[key+'Type']!=='None';
  animate(key,key,enabled?targetPose(key):restPose(),style[key+'Time']);
}
function pulseMotion(key){
  const half=style[key+'Time']/2;
  if(!expanded||!half||reduced()||style[key+'Type']==='None')return;
  animate(key,key,targetPose(key),half,()=>animate(key,key,restPose(),half));
}
function dropInteractions(){
  for(const k of interactions){tracks.delete(k);delete values[k];}
}
function visibilityStatus(phase){
  demo.dataset.phase=phase;
  demo.disabled=!expanded;
  const label=expanded?'Hide':'Show';
  const btn=$('showHide');
  btn.innerHTML=GRUG.icon(expanded?'eye':'eye_closed')+'<span hidden></span>';btn.dataset.name=label;
  btn.title=label+' prompt';
  btn.setAttribute('aria-label',btn.title);
  const hint=expanded?(press?.complete?'Activated':hintText()):'Prompt hidden';
  if($('hint').textContent!==hint)$('hint').textContent=hint;
}
function cancelRehearsal(){
  ++rehearsal;
  clearTimeout(later);
  later=0;
  if(previewTrack) {
    const k=previewTrack;
    previewTrack='';
    stateMotion(k,false);
  }
}
function settle(show=true){
  cancelRehearsal();
  cancelAnimationFrame(frameId);
  frameId=0;
  tracks.clear();
  dropInteractions();
  expanded=show;
  values.gate=show?restPose():targetPose('open');
  visibilityStatus(show?'open':'hidden');
  paintMotion();
}
function setVisible(show,after) {
  const k=show?'open':'close';
  const wasHidden=demo.dataset.phase==='hidden';
  let current=combined();
  if(show&&wasHidden)current=targetPose('open');
  dropInteractions();
  tracks.delete('gate');
  values.gate=current;
  expanded=show;
  resetDemo();
  visibilityStatus(show?'opening':'closing');
  paintMotion();
  const target=show?restPose():targetPose(k);
  const ms=style[k+'Time']*Math.abs(target[4]-current[4]);
  animate('gate',k,target,ms,()=>{
    visibilityStatus(show?'open':'hidden');
    if(after)after();
  });
}
function replayPair() {
  cancelRehearsal();
  const token=rehearsal;
  if(demo.dataset.phase==='hidden'){setVisible(true);return;}
  setVisible(false,()=>{
    if(token!==rehearsal)return;
    later=setTimeout(()=>{if(token===rehearsal)setVisible(true)},220);
  });
}
function rehearse(key) {
  if(guide.open||document.hidden||reduced()||style[key+'Type']==='None')return;
  resetDemo();
  if(key==='open'){settle(false);setVisible(true);return;}
  if(key==='close'){settle(true);replayPair();return;}
  settle(true);
  if(key==='hover'){
    previewTrack=key;
    stateMotion(key,true);
    later=setTimeout(cancelRehearsal,style.hoverTime+420);
  }else if(key==='hold'){
    if(sample.hold)startPress('example');
    else{
      previewTrack='hold';
      stateMotion('hold',true);
      later=setTimeout(cancelRehearsal,style.holdTime+480);
    }
  }else pulseMotion(key);
}
function scheduleTest(delay=110){
  cancelRehearsal();
  if(!$('motion').hidden&&!reduced()){
    const token=rehearsal;
    later=setTimeout(()=>{if(token===rehearsal)rehearse(editingFx)},delay);
  }
}

function updateMotionUI(){
  const k=editingFx, type=style[k+'Type'];
  const none=type==='None', slide=type==='Slide', fade=type==='Fade';
  const effect=$('effect');
  if(effect.dataset.forEvent!==k) {
    effect.replaceChildren(...motionEvents[k][1].map(type=>option(effectNames[type],type)));
    effect.dataset.forEvent=k;
  }
  effect.value=type;
  $('easing').value=style[k+'Ease'];
  $('easing').disabled=none;
  $('slideRow').hidden=!slide;
  $('directionTitle').textContent=k==='open'?'Slide from':'Slide to';
  $('amountTitle').textContent=slide?'Distance':'Strength';
  $('amountUnit').textContent=slide?'px':'%';
  $('amountNumber').setAttribute('aria-label',slide?'Distance in pixels':'Strength in percent');
  for(const button of all('[data-event]'))setPressed(button,button.dataset.event===k);
  for(const button of all('[data-dir]'))setPressed(button,button.dataset.dir===style[k+'Dir']);
  for(const name of ['time','amount']){
    const input=$(name+'Number'), slider=$(name+'Slider'), duration=name==='time';
    const value=style[k+(duration?'Time':'Amount')];
    input.disabled=slider.disabled=none||(!duration&&fade);
    input.max=slider.max=duration?maxTime(k):maxAmount(k);
    if(document.activeElement!==input)input.value=value;
    slider.value=value;
    slider.setAttribute('aria-valuetext',value+(duration?' milliseconds':slide?' pixels':' percent'));
  }
  $('reduce').checked=style.reduceMotion;
  $('testEffect').disabled=reduced()||none;
  $('testEffect').querySelector('span').textContent='Preview '+motionEvents[k][0].toLowerCase();
  $('motionHint').textContent=style.reduceMotion?'Motion is off in the preview and export. Hold time is unchanged.':
    mediaMotion.matches?'Your device requests reduced motion. Players use their own setting.':
    none?'This event has no animation.':motionEvents[k][2];
}
function setupMotion() {
  for(const [event,[name]] of Object.entries(motionEvents)){
    const btn=newNode('button','',name);
    btn.dataset.event=event;
    btn.addEventListener('click',()=>{
      endGroup();
      editingFx=event;
      resetDemo();
      settle(true);
      updateMotionUI();
      scheduleTest(60);
    });
    $('motionEvents').append(btn);
  }
  for(const [value,[text]] of Object.entries(easings))$('easing').append(option(text,value));
  for(const key of Object.keys(directions)){
    const btn=newNode('button','',({Up:'Top',Down:'Bottom'})[key]||key);
    btn.dataset.dir=key;
    btn.addEventListener('click',()=>{
      change(editingFx+'Dir',key);
      scheduleTest();
    });
    $('directions').append(btn);
  }
  for(const [id,field] of [['effect','Type'],['easing','Ease']]) {
    $(id).addEventListener('change',event=>{
      change(editingFx+field,event.target.value);
      scheduleTest();
    });
  }
  for(const [name,suffix] of [['time','Time'],['amount','Amount']]){
    for(const input of [$(name+'Slider'),$(name+'Number')]){
      function commit(){
        const key=editingFx+suffix;
        const n=input.value===''?style[key]:clamp(Math.round(Number(input.value)),Number(input.min),Number(input.max));
        change(key,n,input);
        input.value=style[key];
        endGroup();
      }
      input.addEventListener('input',()=>{
        if(input.value!==''&&input.validity.valid)change(editingFx+suffix,Number(input.value),input);
        scheduleTest(270);
      });
      input.addEventListener('change',()=>{commit();scheduleTest(100)});
      input.addEventListener('blur',commit);
      input.addEventListener('keydown',e=>{
        if(e.key==='Enter'&&input.type==='number'){e.preventDefault();input.blur()}
      });
    }
  }
  $('reduce').addEventListener('change',()=>change('reduceMotion',$('reduce').checked));
  $('showHide').addEventListener('click',()=>{cancelRehearsal();setVisible(!expanded)});
  $('replay').addEventListener('click',replayPair);
  $('testEffect').addEventListener('click',()=>rehearse(editingFx));
  let hovering=false;
  function hover(on,e){
    if((e.pointerType&&e.pointerType!=='mouse')||e.sourceCapabilities?.firesTouchEvents)return;
    if(hovering===on&&(!on||values.hover||tracks.has('hover')))return;
    hovering=on;
    if(!expanded||sample.device==='touch')return;
    if(on)cancelRehearsal();
    stateMotion('hover',on);
  }
  for(const type of ['pointerenter','mouseenter'])demo.addEventListener(type,e=>hover(true,e));
  for(const type of ['pointerleave','mouseleave'])demo.addEventListener(type,e=>hover(false,e));
  mediaMotion.addEventListener('change',()=>{
    updateMotionUI();
    settle(expanded);
    fit();
  });
}

function showGuide(message='') {
  resetDemo();
  settle(true);
  diagnostic('downloadStatus',message);
  diagnostic('copyError');
  $('source').value=renderSource();
  if (!guide.open) {
    $('viewScript').open=false;
    $('paletteCredits').open=false;
    $('credits').open=false;
    guide.showModal();
  }
  guide.scrollTop=0;
}

function saveModel(isSample=false) {
  const file=isSample?'GrugPromptSample.rbxmx':'GrugPromptRenderer.rbxmx';
  const xml=isSample?exampleXML():rendererXML();
  GRUG.download(file,xml,'application/octet-stream');
  showGuide(isSample?'Sample download started. Import it into Workspace.':'Renderer download started. Install it once.');
}
async function openLocal(file) {
  if(!file) return;
  try {
    const parsed=await readStyle(file);
    apply(parsed);
    diagnostic('fileError');
    textFeedback('Opened',{at:$('restore'),bad:false});
  } catch (_) {
    diagnostic('fileError','Choose a renderer .rbxmx exported by this maker. Your style is unchanged.');
  }
}
$('restore').addEventListener('click',()=>$('openFile').click());
$('openFile').addEventListener('change',event=>{
  const file=event.target.files[0];
  event.target.value='';
  openLocal(file);
});
$('setup').addEventListener('click',()=>showGuide());
$('closeGuide').addEventListener('click',()=>guide.close());
$('export').addEventListener('click',()=>saveModel());
$('guideExport').addEventListener('click',()=>saveModel());
$('downloadSample').addEventListener('click',()=>saveModel(true));
$('sampleGuide').addEventListener('click',()=>saveModel(true));
$('downloadCode').addEventListener('click',()=>{
  GRUG.download('GrugPromptRenderer.client.luau',renderSource(),'text/plain;charset=utf-8');
  textFeedback('Exported',{at:$('downloadCode')});
});
$('copy').addEventListener('click',async()=>{
  diagnostic('copyError');
  let copied=false;
  try {await navigator.clipboard.writeText($('source').value);copied=true} catch (_) {
    $('source').focus();
    $('source').select();
    try {copied=document.execCommand('copy')} catch (_) {}
  }
  if(copied) textFeedback('Copied',{at:$('copy')});
  else diagnostic('copyError','Copy the selected text using your browser’s Copy command.');
});
$('credits').addEventListener('toggle',()=>{
  if ($('credits').open && !$('notices').textContent) $('notices').textContent=$('fontNotices').textContent;
});
guide.addEventListener('click',event=>{
  if(event.target!==guide) return;
  const rect=guide.getBoundingClientRect();
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom) guide.close();
});

$('undo').addEventListener('click',()=>step(undo,redo));
$('redo').addEventListener('click',()=>step(redo,undo));
$('reset').addEventListener('click',()=>apply({...defaults}));
$('fix').addEventListener('click',()=>apply(fixedContrast(style)));
for(const id of PANELS)$(id+'Tab').addEventListener('click',()=>choosePanel(id));
$('leftKey').addEventListener('click',()=>change('keyRight',false));
$('rightKey').addEventListener('click',()=>change('keyRight',true));
all('[data-device]').forEach(button=>button.addEventListener('click',()=>{
  sample.device=button.dataset.device;
  deviceControls();
  renderDemo();
}));
$('duration').addEventListener('change',event=>{
  sample.duration=Number(event.target.value);
  sample.hold=sample.duration>0;
  deviceControls();
  renderDemo();
});
$('keyChoice').addEventListener('change',event=>{
  if(sample.device!=='touch') sample[sample.device]=event.target.value;
  renderDemo();
});
function sampleWords(){
  const prefix=$('actionEmoji').value,action=$('actionField').value;
  sample.action=prefix+(prefix&&action?' ':'')+action;
  sample.object=$('objectField').value;
  renderDemo();
}
for(const key of ['object','action']) $(key+'Field').addEventListener('input',sampleWords);
$('actionEmoji').addEventListener('change',sampleWords);
all('[data-prop]').forEach(b=>b.addEventListener('click',()=>{
  all('[data-prop]').forEach(o=>setPressed(o,o===b));
  $('prop').src='./pics/'+b.dataset.prop+'.webp';
  $('objectField').value=b.dataset.object;$('actionField').value=b.dataset.action;
  sampleWords();
}));
// Shuffle rolls the look in one step, so one Undo brings the old one back. The words stay.
$('shuffle').addEventListener('click',()=>{
  const any=MK.any,int=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const fonts=Object.values(FONTS).flatMap(o=>Object.keys(o)),next={...style,...any(Object.values(presets))};
  next.font=any(fonts);next.keyRight=Math.random()<.35;next.keySize=int(38,58);next.textSize=int(16,23);
  next.radius=any([0,8,16,28,64]);next.thickness=any([0,2,3,4]);next.padding=int(9,18);
  next.openType=any(['Zoom','Slide','Fade']);next.openDir=any(Object.keys(directions));
  if(next.openType!=='Fade')next.openAmount=clamp(int(10,24),1,maxAmount('open'));
  endGroup();apply(next);replayPair();
});

demo.addEventListener('contextmenu',event=>event.preventDefault());
demo.addEventListener('pointerdown',event=>{
  if(!expanded||event.button!==0 || !event.isPrimary) return;
  event.preventDefault();
  demo.focus({preventScroll:true});
  try {demo.setPointerCapture(event.pointerId)} catch (_) {}
  startPress('pointer'+event.pointerId);
});
for (const eventName of ['pointerup','pointercancel','lostpointercapture']) {
  window.addEventListener(eventName,event=>stopPress('pointer'+event.pointerId,eventName!=='pointerup'),true);
}
// Some touch-enabled Firefox contexts send mouse events without a pointer stream.
// A real pointer already owns its press. Never replay its compatibility mouse events.
demo.addEventListener('mousedown',event=>{
  if(event.button!==0 || event.sourceCapabilities?.firesTouchEvents || press?.id.startsWith('pointer')) return;
  event.preventDefault();
  demo.focus({preventScroll:true});
  startPress('mouse');
});
window.addEventListener('mouseup',event=>{
  if(event.button===0) stopPress('mouse');
},true);
demo.addEventListener('click',event=>{
  // A keyboard or assistive technology can synthesize click without pointer events.
  if(event.detail!==0 || event.pointerType || !expanded)return;
  if(press?.id==='accessible'&&!press.complete)stopPress('accessible',true);
  else startPress('accessible');
});
window.addEventListener('keydown',event=>{
  if(guide.open || event.defaultPrevented || event.isComposing || event.target.closest('input,select,textarea,[contenteditable]')) return;
  if ((event.ctrlKey || event.metaKey) && !event.altKey && ['KeyZ','KeyY'].includes(event.code)) {
    event.preventDefault();
    if(event.shiftKey || event.code==='KeyY') step(redo,undo);
    else step(undo,redo);
    return;
  }
  if(event.code==='Escape'&&press){stopPress(press.id,true);return}
  if(!expanded||event.ctrlKey || event.metaKey || event.altKey) return;
  const buttonKey=event.code==='Space'||event.code==='Enter';
  if (buttonKey && event.target!==demo && event.target.closest('button,summary,a')) return;
  const matches=sample.device==='keyboard' && currentKey()[3]===event.code;
  if(!matches && !(buttonKey && event.target===demo)) return;
  event.preventDefault();
  if(!event.repeat) startPress('keyboard'+event.code);
});
window.addEventListener('keyup',event=>stopPress('keyboard'+event.code));
function interruptPreview(){
  const show=expanded||!!later;
  resetDemo();
  settle(show);
}
window.addEventListener('blur',interruptPreview);
document.addEventListener('visibilitychange',()=>{if(document.hidden)interruptPreview()});
window.addEventListener('resize',fit);
new ResizeObserver(fit).observe($('stage'));
document.fonts.addEventListener('loadingdone',typeCheck);

GRUG.favicon();
buildControls();
setupMotion();
deviceControls();
render();
settle(false);
setVisible(true);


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