(function(){
'use strict';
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


// Verified Lospec swatches are bundled by build.py. Colors and theme names are separate.
const families = [{"id":"apollo","name":"Apollo","author":"AdamCYounis","url":"https://lospec.com/palette-list/apollo","colors":["#172038","#253A5E","#3C5E8B","#4F8FBA","#73BED3","#A4DDDB","#19332D","#25562E","#468232","#75A743","#A8CA58","#D0DA91","#4D2B32","#7A4841","#AD7757","#C09473","#D7B594","#E7D5B3","#341C27","#602C2C","#884B2B","#BE772B","#DE9E41","#E8C170","#241527","#411D31","#752438","#A53030","#CF573C","#DA863E","#1E1D39","#402751","#7A367B","#A23E8C","#C65197","#DF84A5","#090A14","#10141F","#151D28","#202E37","#394A50","#577277","#819796","#A8B5B2","#C7CFCC","#EBEDE9"]},{"id":"sweetie-16","name":"Sweetie 16","author":"GrafxKid","url":"https://lospec.com/palette-list/sweetie-16","colors":["#1A1C2C","#5D275D","#B13E53","#EF7D57","#FFCD75","#A7F070","#38B764","#257179","#29366F","#3B5DC9","#41A6F6","#73EFF7","#F4F4F4","#94B0C2","#566C86","#333C57"]},{"id":"slso8","name":"SLSO8","author":"Luis Miguel Maldonado","url":"https://lospec.com/palette-list/slso8","colors":["#0D2B45","#203C56","#544E68","#8D697A","#D08159","#FFAA5E","#FFD4A3","#FFECD6"]},{"id":"na16","name":"NA16","author":"Nauris","url":"https://lospec.com/palette-list/na16","colors":["#8C8FAE","#584563","#3E2137","#9A6348","#D79B7D","#F5EDBA","#C0C741","#647D34","#E4943A","#9D303B","#D26471","#70377F","#7EC4C1","#34859D","#17434B","#1F0E1C"]},{"id":"endesga-32","name":"ENDESGA 32","author":"ENDESGA","url":"https://lospec.com/palette-list/endesga-32","colors":["#BE4A2F","#D77643","#EAD4AA","#E4A672","#B86F50","#733E39","#3E2731","#A22633","#E43B44","#F77622","#FEAE34","#FEE761","#63C74D","#3E8948","#265C42","#193C3E","#124E89","#0099DB","#2CE8F5","#FFFFFF","#C0CBDC","#8B9BB4","#5A6988","#3A4466","#262B44","#181425","#FF0044","#68386C","#B55088","#F6757A","#E8B796","#C28569"]}];
const presets = {"Peach":{"palette":"slso8","windowBg":"#0D2B45","windowText":"#FFECD6","windowStroke":"#0D2B45","inputBg":"#203C56","inputText":"#FFECD6","hintText":"#FFD4A3","inputStroke":"#203C56","tabsBg":"#0D2B45","tabsText":"#FFD4A3","tabsSelected":"#FFAA5E","tabsHover":"#203C56","bubbleBg":"#FFD4A3","bubbleText":"#0D2B45","frameColor":"#0D2B45","accentColor":"#FFAA5E"},"Frost":{"palette":"apollo","windowBg":"#10141F","windowText":"#EBEDE9","windowStroke":"#10141F","inputBg":"#A4DDDB","inputText":"#10141F","hintText":"#253A5E","inputStroke":"#A4DDDB","tabsBg":"#151D28","tabsText":"#C7CFCC","tabsSelected":"#73BED3","tabsHover":"#202E37","bubbleBg":"#A4DDDB","bubbleText":"#10141F","frameColor":"#253A5E","accentColor":"#4F8FBA"},"Azure":{"palette":"sweetie-16","windowBg":"#F4F4F4","windowText":"#1A1C2C","windowStroke":"#F4F4F4","inputBg":"#29366F","inputText":"#F4F4F4","hintText":"#73EFF7","inputStroke":"#29366F","tabsBg":"#F4F4F4","tabsText":"#333C57","tabsSelected":"#29366F","tabsHover":"#94B0C2","bubbleBg":"#29366F","bubbleText":"#F4F4F4","frameColor":"#29366F","accentColor":"#EF7D57"},"Pine":{"palette":"endesga-32","windowBg":"#193C3E","windowText":"#FFFFFF","windowStroke":"#193C3E","inputBg":"#FFFFFF","inputText":"#193C3E","hintText":"#265C42","inputStroke":"#FFFFFF","tabsBg":"#193C3E","tabsText":"#FFFFFF","tabsSelected":"#FEE761","tabsHover":"#265C42","bubbleBg":"#FFFFFF","bubbleText":"#193C3E","frameColor":"#193C3E","accentColor":"#63C74D"},"Rose":{"palette":"na16","windowBg":"#3E2137","windowText":"#F5EDBA","windowStroke":"#3E2137","inputBg":"#1F0E1C","inputText":"#F5EDBA","hintText":"#7EC4C1","inputStroke":"#1F0E1C","tabsBg":"#1F0E1C","tabsText":"#F5EDBA","tabsSelected":"#7EC4C1","tabsHover":"#3E2137","bubbleBg":"#F5EDBA","bubbleText":"#3E2137","frameColor":"#3E2137","accentColor":"#D26471"}};
const family = s => families.find(p=>p.id===s.palette);
const presetFor = s => Object.keys(presets).find(key=>presets[key].palette===s.palette);
const shadeLabels = Object.freeze({
  windowBg:'Chat', windowText:'Words', windowStroke:'Outline',
  inputBg:'Box', inputText:'Typing', hintText:'Hint', inputStroke:'Outline',
  tabsBg:'Tabs', tabsText:'Words', tabsSelected:'Picked', tabsHover:'Pointed at',
  bubbleBg:'Bubble', bubbleText:'Words',
  frameColor:'Frame', accentColor:'Sparkle'
});
const ranges = Object.freeze({
  windowSize:[12,30], inputSize:[12,30],
  windowFade:[0,100], windowStrokeFade:[0,100], inputFade:[0,100], inputStrokeFade:[0,100],
  width:[50,200], height:[50,200],
  openMs:[100,2000], closeMs:[100,2000], toggleMs:[100,2000], thickness:[2,6]
});
const axes = {x:['Left','Center','Right'], y:['Top','Center','Bottom']};
const effects = Object.freeze({
  open: {trace:'Trace', split:'Expand', corners:'Brackets', fade:'Fade in', off:'Off'},
  close: {trace:'Retract', split:'Collapse', corners:'Brackets', fade:'Fade out', off:'Off'},
  toggle: {sweep:'Sweep', pulse:'Pulse', tips:'Corner glints', off:'Off'}
});
const easing = Object.freeze({linear:'Linear', easeIn:'Ease in', easeOut:'Ease out', smooth:'Ease in & out'});
const phases = Object.keys(effects);
const legacyKeys=Object.keys(presets.Peach).filter(k=>!['frameColor','accentColor'].includes(k));
const legacyDefaults = Object.freeze({
  ...Object.fromEntries(legacyKeys.map(k=>[k,presets.Peach[k]])), windowFont:'BuilderSansMedium', windowSize:16, windowFade:6, windowStrokeFade:100,
  inputFont:'BuilderSansMedium', inputSize:16, inputFade:0, inputStrokeFade:100, linkType:true,
  x:'Left', y:'Top', width:100, height:100, styleTabs:false, styleBubbles:false
});
const defaults = Object.freeze({
  ...legacyDefaults, motion:false, thickness:4,
  frameColor:presets.Peach.frameColor, accentColor:presets.Peach.accentColor,
  openEffect:'trace', openEase:'easeOut', openMs:760,
  closeEffect:'split', closeEase:'smooth', closeMs:580,
  toggleEffect:'sweep', toggleEase:'smooth', toggleMs:680
});
const same = (a,b)=>Object.keys(a).every(k=>a[k]===b[k]);
const hexRE = /^#[0-9A-F]{6}$/;
const clamp = (n,a,b)=>Math.min(b,Math.max(a,n));
function validate(raw) {
  if (!raw || typeof raw!=='object' || Array.isArray(raw) ||
      Object.keys(raw).length!==Object.keys(defaults).length) return false;
  for (const [k,initial] of Object.entries(defaults)) {
    if (!Object.prototype.hasOwnProperty.call(raw,k) || typeof raw[k]!==typeof initial) return false;
    if (k in shadeLabels && !hexRE.test(raw[k])) return false;
    if (k in ranges && !(Number.isInteger(raw[k]) && raw[k]>=ranges[k][0] && raw[k]<=ranges[k][1])) return false;
  }
  for(const phase of phases) {
    if(!Object.hasOwn(effects[phase],raw[phase+'Effect'])||!Object.hasOwn(easing,raw[phase+'Ease'])) return false;
  }
  return !!family(raw) && faces.has(raw.inputFont) && faces.has(raw.windowFont)
    && axes.x.includes(raw.x) && axes.y.includes(raw.y);
}
function normalizeHex(value) {
  let h=value.trim().replace(/^#/,'').toUpperCase();
  if (/^[A-F0-9]{3}$/.test(h)) h=h.replace(/./g,'$&$&');
  return hexRE.test('#'+h)?'#'+h:null;
}
const rgb = h => [1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const rgba = (hex,fade)=>'rgba('+rgb(hex).join(',')+','+(100-fade)/100+')';
const inputFont = s=>s.linkType?s.windowFont:s.inputFont;
const inputSize = s=>s.linkType?s.windowSize:s.inputSize;
const alignment = s=>s.y==='Center'&&s.x==='Center'?'Center':s.y+' '+s.x.toLowerCase();
const scaleLabel = pct=>String(pct/100)+'×';
const canvasRGB = [237,237,237];
const limit = 4.5;
function luminance(color) {
  const linear = color.map(c=>c/255).map(c=>c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4));
  return 0.2126*linear[0]+0.7152*linear[1]+0.0722*linear[2];
}
function composite(bg,fade,scene) {
  const t=fade/100;
  return rgb(bg).map((c,i)=>c*(1-t)+scene[i]*t);
}
const ratio=(x,y)=>(Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);
function worst(text,bg,fade) {
  // Each channel and its luminance are monotonic in the scene color.
  // If the text falls within the range, some background can match it exactly.
  const t=luminance(rgb(text)), lo=luminance(composite(bg,fade,[0,0,0])),
        hi=luminance(composite(bg,fade,[255,255,255]));
  return ratio(t,clamp(t,lo,hi));
}
function checks(s) {
  const rows=[
    ['Messages','windowText','windowBg','windowFade'],
    ['Typed text','inputText','inputBg','inputFade'],
    ['Placeholder','hintText','inputBg','inputFade']
  ];
  if(s.styleTabs) rows.push(['Selected tab','tabsSelected','tabsBg'],['Other tabs','tabsText','tabsBg'],
    ['Selected on hover','tabsSelected','tabsHover'],['Other on hover','tabsText','tabsHover']);
  if(s.styleBubbles) rows.push(['Bubble text','bubbleText','bubbleBg']);
  return rows.map(([label,fg,bg,fade])=>{
    const backdrop=bg==='inputBg' ? composite(s.windowBg,s.windowFade,canvasRGB) : canvasRGB;
    const transparency=s[fade]||0, solid=composite(s[bg],transparency,backdrop);
    return {label,fg,bg,fade,score:worst(s[fg],s[bg],transparency),here:ratio(luminance(rgb(s[fg])),luminance(solid))};
  });
}
function repairContrast(current) {
  const s={...current}, colors=[...family(s).colors,'#000000','#FFFFFF'];
  // First preserve every current color, reducing transparency only as far as needed.
  // Otherwise use readable palette ink, with black and white as last resorts.
  function adjust(fgs,bgs,fade) {
    const start=fade?s[fade]:0;
    const candidates=(key,f)=>{
      const usable=c=>bgs.every(k=>worst(c,s[k],f)>=limit);
      if (usable(s[key])) return s[key];
      const options=colors.filter(usable), original=rgb(s[key]);
      const distance=c=>rgb(c).reduce((sum,n,i)=>sum+(n-original[i])**2,0);
      const themed=options.filter(c=>family(s).colors.includes(c));
      return (themed.length?themed:options).sort((a,b)=>distance(a)-distance(b))[0];
    };
    for (let keep of [true,false]) for (let f=start;f>=0;f--) {
      const chosen=fgs.map(key=>candidates(key,f));
      if (!chosen.every(Boolean) || (keep && chosen.some((c,i)=>c!==s[fgs[i]]))) continue;
      if(fade) s[fade]=f;
      fgs.forEach((k,i)=>s[k]=chosen[i]);
      return true;
    }
    return false;
  }
  adjust(['windowText'],['windowBg'],'windowFade');
  adjust(['inputText','hintText'],['inputBg'],'inputFade');
  if(s.styleTabs && !adjust(['tabsText','tabsSelected'],['tabsBg','tabsHover'])) {
    s.tabsHover=s.tabsBg;
    adjust(['tabsText','tabsSelected'],['tabsBg']);
    // Keep hover different when the palette offers a second usable background.
    s.tabsHover=colors.find(c=>c!==s.tabsBg && worst(s.tabsText,c,0)>=limit &&
      worst(s.tabsSelected,c,0)>=limit) || s.tabsBg;
  }
  if(s.styleBubbles) adjust(['bubbleText'],['bubbleBg']);
  return s;
}

// Deterministic, in pixels and milliseconds. Kept in step with motion.template.luau by qa/motion.luau.
// The two tracks draw non-interactive rectangles strictly OUTSIDE the native chat bounds.
const animates = s=>s.motion&&phases.some(p=>s[p+'Effect']!=='off');
const spanFor = (s,opening)=>s.motion ? Math.max(...[opening?'open':'close','toggle']
  .map(p=>s[p+'Effect']==='off'?0:s[p+'Ms'])):0;
const unit = t=>clamp(t,0,1);
function curve(name,t){
  t=unit(t);
  if(name==='easeIn')return t*t;
  if(name==='easeOut')return t*(2-t);
  if(name==='smooth')return t*t*(3-2*t);
  return t;
}
// Each output row is layer, x, y, width, height, alpha. Layer 1 is above layer 0.
function drawEdges(s,opening,ms,box){
  const out=[];
  if(!animates(s)||ms<=0||ms>=spanFor(s,opening))return out;
  const {x,y,w,h}=box,d=s.thickness,g=7,
    left=Math.floor(x)-g-d, top=Math.floor(y)-g-d,
    right=Math.ceil(x+w)+g, bottom=Math.ceil(y+h)+g;
  // Walk clockwise, leaving the reported rectangle plus bevel clearance untouched.
  function line(layer,i,lo,hi,opacity) {
    if(opacity<=0)return;
    const hor=i%2===0,len=hor?right+d-left:bottom-top-d;
    let a=Math.floor(unit(lo)*len+.5),b=Math.floor(unit(hi)*len+.5);
    if(b<=a)return;
    if(i>1)[a,b]=[len-b,len-a];
    if(hor)out.push([layer,left+a,i===0?top:bottom,b-a,d,opacity]);
    else out.push([layer,i===1?right:left,top+d+a,d,b-a,opacity]);
  }
  const phase=opening?'open':'close',mode=s[phase+'Effect'],t=ms/s[phase+'Ms'];
  if(t<1&&mode!=='off'){
    const p=opening?curve(s.openEase,t/.76):1-curve(s.closeEase,(t-.12)/.88);
    const a=Math.min(1,t*8,(1-t)*(opening?4:8));
    for(let i=0;i<4;i++){
      if(mode==='trace')line(0,i,0,2*p-i%2,a);
      if(mode==='split')line(0,i,.5-.5*p,.5+.5*p,a);
      if(mode==='fade')line(0,i,0,1,a*p);
      if(mode==='corners'){
        line(0,i,0,.5*p,a);line(0,i,1-.5*p,1,a);
      }
    }
  }
  const v=ms/s.toggleMs;
  if(v<1&&s.toggleEffect!=='off'){
    const p=curve(s.toggleEase,v),a=Math.min(1,v*8,(1-v)*8),wave=4*p*(1-p);
    for(let i=0;i<4;i++){
      if(s.toggleEffect==='sweep')line(1,i,p*1.32-.32,p*1.32,a);
      if(s.toggleEffect==='pulse')line(1,i,0,1,a*wave);
      if(s.toggleEffect==='tips'){
        line(1,i,0,wave*.23,a);line(1,i,1-wave*.23,1,a);
      }
    }
  }
  return out;
}

const scriptTemplate = "-- Grug Digital | Roblox Custom Chat UI Maker\n-- Install a single copy in StarterPlayer > StarterPlayerScripts.\n-- Uses the platform chat UI. No channel setup or chat input handling.\n-- To undo, stop the test, remove this script and start a fresh session.\n\nlocal chat = game:GetService(\"TextChatService\")\n\nlocal function nativeFont(name)\n    local ok, face = pcall(function()\n        return Font.fromEnum(Enum.Font[name])\n    end)\n    if ok then\n        return face\n    end\n    warn(\"[GrugChatStyle] Font unavailable. Keeping the current font.\")\n    return nil\nend\n\nlocal themes = {\n@@THEMES@@\n}\n\n-- A missing property must not leave a surface with mismatched text and background.\nlocal function apply(config, values)\n    local old = {}\n    local ok = pcall(function()\n        for key in pairs(values) do\n            old[key] = config[key]\n        end\n        for key, value in pairs(values) do\n            config[key] = value\n        end\n    end)\n    if not ok then\n        for key, value in pairs(old) do\n            pcall(function()\n                config[key] = value\n            end)\n        end\n        warn(\"[GrugChatStyle] Check support for \" .. config.ClassName .. \" in this client.\")\n    end\nend\n\n-- Apply available surfaces immediately. Allow a short startup delay for the rest.\nfor attempt = 1, 51 do\n    local waiting = false\n    for _, theme in ipairs(themes) do\n        if not theme.done then\n            local config = chat:FindFirstChildOfClass(theme.class)\n            if config then\n                apply(config, theme.values)\n                theme.done = true\n            else\n                waiting = true\n                if attempt == 51 then\n                    warn(\"[GrugChatStyle] Skipped missing \" .. theme.class .. \".\")\n                end\n            end\n        end\n    end\n    if not waiting or attempt == 51 then\n        break\n    end\n    task.wait(0.1)\nend\n";
const motionTemplate="-- Optional frame. The topbar is read only. A brief flourish never moves the native UI.\nlocal function installTrim()\n    local style = {\n@@SETTINGS@@\n    }\n    local player = game:GetService(\"Players\").LocalPlayer\n    local starter = game:GetService(\"StarterGui\")\n    local gui = game:GetService(\"GuiService\")\n    local run = game:GetService(\"RunService\")\n    local parent = player and player:WaitForChild(\"PlayerGui\", 5)\n    local window = chat:FindFirstChildOfClass(\"ChatWindowConfiguration\")\n    local input = chat:FindFirstChildOfClass(\"ChatInputBarConfiguration\")\n    if not parent or not window or not input then\n        return\n    end\n\n    -- Remain inside the normal safe area and below other experience UI.\n    local screen = Instance.new(\"ScreenGui\")\n    screen.Name = \"GrugChatTrim\"\n    screen.DisplayOrder = -100\n    screen.ResetOnSpawn = false\n    screen.ScreenInsets = Enum.ScreenInsets.CoreUISafeInsets\n    screen.SafeAreaCompatibility = Enum.SafeAreaCompatibility.None\n    local strips = {}\n    for i = 1, 16 do\n        local strip = Instance.new(\"Frame\")\n        strip.Name = \"Edge\"\n        strip.Visible = false\n        strip.BorderSizePixel = 0\n        strip.Active = false\n        strip.Interactable = false\n        strip.Selectable = false\n        -- Frames already default to InputSink.None. Keep older clients compatible.\n        pcall(function() strip.InputSink = Enum.InputSink.None end)\n        strip.Parent = screen\n        strips[i] = strip\n    end\n    screen.Parent = parent\n\n    local function allowed()\n        return window.Parent == chat and input.Parent == chat and window.Enabled and input.Enabled\n            and starter:GetCoreGuiEnabled(Enum.CoreGuiType.Chat)\n            and gui.ReducedMotionEnabled == false and gui.MenuIsOpen == false\n    end\n\n    -- Combine the actual window, bar and any visible tabs. Never guess a missing layout.\n    local function bounds()\n        local width, height = screen.AbsoluteSize.X, screen.AbsoluteSize.Y\n        if width <= 0 or height <= 0 then return nil end\n        local x, y, r, b = width, height, 0, 0\n        local function include(part)\n            local pos, size = part.AbsolutePosition, part.AbsoluteSize\n            if size.X <= 0 or size.Y <= 0 then return false end\n            x, y = math.min(x, pos.X), math.min(y, pos.Y)\n            r, b = math.max(r, pos.X + size.X), math.max(b, pos.Y + size.Y)\n            return true\n        end\n        if not include(window) or not include(input) then return nil end\n        local tabs = chat:FindFirstChildOfClass(\"ChannelTabsConfiguration\")\n        if tabs and tabs.Enabled and not include(tabs) then return nil end\n        if x < 0 or y < 0 or r > width or b > height or x >= r or y >= b then return nil end\n        return {x = x, y = y, r = r, b = b, width = width, height = height}\n    end\n\n    local function curve(name, t)\n        t = math.clamp(t, 0, 1)\n        if name == \"easeIn\" then return t*t end\n        if name == \"easeOut\" then return t*(2-t) end\n        if name == \"smooth\" then return t*t*(3-2*t) end\n        return t\n    end\n    local function span(track)\n        return if track.effect == \"off\" then 0 else track.ms\n    end\n    local function hideFrom(first)\n        for i = first, #strips do strips[i].Visible = false end\n    end\n\n    local function paint(box, opening, ms)\n        local d, g, used = style.thickness, 7, 0\n        local left, top = math.floor(box.x)-g-d, math.floor(box.y)-g-d\n        local right, bottom = math.ceil(box.r)+g, math.ceil(box.b)+g\n        local function line(layer, i, lo, hi, opacity)\n            if opacity <= 0 then return end\n            local horizontal = i % 2 == 0\n            local length = if horizontal then right+d-left else bottom-top-d\n            local a = math.floor(math.clamp(lo, 0, 1)*length + 0.5)\n            local b = math.floor(math.clamp(hi, 0, 1)*length + 0.5)\n            if b <= a then return end\n            if i > 1 then a, b = length-b, length-a end\n            local x, y, w, h\n            if horizontal then\n                x, y, w, h = left+a, (if i == 0 then top else bottom), b-a, d\n            else\n                x, y, w, h = (if i == 1 then right else left), top+d+a, d, b-a\n            end\n            -- Only clip outside edges. Never push a line in over chat to make it fit.\n            w = math.min(x+w, box.width) - math.max(x, 0)\n            h = math.min(y+h, box.height) - math.max(y, 0)\n            if w <= 0 or h <= 0 then return end\n            used += 1\n            local strip = strips[used]\n            strip.Position = UDim2.fromOffset(math.max(x, 0), math.max(y, 0))\n            strip.Size = UDim2.fromOffset(w, h)\n            strip.BackgroundColor3 = if layer == 0 then style.frameColor else style.accentColor\n            strip.BackgroundTransparency = 1-opacity\n            strip.ZIndex = 1+layer\n            strip.Visible = true\n        end\n        local phase = if opening then style.open else style.close\n        local t = ms/phase.ms\n        if t < 1 and phase.effect ~= \"off\" then\n            local p = if opening then curve(phase.ease, t/0.76) else 1-curve(phase.ease, (t-0.12)/0.88)\n            local a = math.min(1, t*8, (1-t)*(if opening then 4 else 8))\n            for i = 0, 3 do\n                if phase.effect == \"trace\" then line(0, i, 0, 2*p-i%2, a) end\n                if phase.effect == \"split\" then line(0, i, 0.5-0.5*p, 0.5+0.5*p, a) end\n                if phase.effect == \"fade\" then line(0, i, 0, 1, a*p) end\n                if phase.effect == \"corners\" then\n                    line(0, i, 0, 0.5*p, a)\n                    line(0, i, 1-0.5*p, 1, a)\n                end\n            end\n        end\n        local v = ms/style.toggle.ms\n        if v < 1 and style.toggle.effect ~= \"off\" then\n            local p = curve(style.toggle.ease, v)\n            local a, wave = math.min(1, v*8, (1-v)*8), 4*p*(1-p)\n            for i = 0, 3 do\n                if style.toggle.effect == \"sweep\" then line(1, i, p*1.32-0.32, p*1.32, a) end\n                if style.toggle.effect == \"pulse\" then line(1, i, 0, 1, a*wave) end\n                if style.toggle.effect == \"tips\" then\n                    line(1, i, 0, wave*0.23, a)\n                    line(1, i, 1-wave*0.23, 1, a)\n                end\n            end\n        end\n        hideFrom(used+1)\n    end\n\n    -- Exactly one live track pair. A newer change supersedes both older tracks.\n    local heartbeat, cleanup\n    local alive, selected, previousBox, pendingUntil = true, nil, nil, nil\n    local function stop()\n        if heartbeat then\n            heartbeat:Disconnect()\n            heartbeat = nil\n        end\n        hideFrom(1)\n    end\n    local function play(opening, box)\n        stop()\n        local total = math.max(span(if opening then style.open else style.close), span(style.toggle))\n        if total <= 0 or not box then return end\n        local elapsed = 0\n        local function step(dt)\n            elapsed += dt*1000\n            if elapsed >= total or not alive or screen.Parent ~= parent or not allowed() then return false end\n            if opening then\n                box = bounds()\n                previousBox = box\n            end\n            if not box or screen.AbsoluteSize.X ~= box.width or screen.AbsoluteSize.Y ~= box.height then\n                return false\n            end\n            paint(box, opening, elapsed)\n            return true\n        end\n        heartbeat = run.Heartbeat:Connect(function(dt)\n            local ok, keep = pcall(step, dt)\n            if not ok or not keep then stop() end\n        end)\n    end\n    local function forget()\n        selected, previousBox, pendingUntil = nil, nil, nil\n        stop()\n    end\n    local function destroy()\n        if not alive then return end\n        alive = false\n        stop()\n        if cleanup then cleanup:Disconnect() end\n        screen:Destroy()\n    end\n    cleanup = script.Destroying:Connect(destroy)\n    local function sample()\n        if not allowed() then\n            if selected ~= nil or heartbeat then forget() end\n            return\n        end\n        -- GetCore may yield. Keep this one read off the render path, with no overlapping calls.\n        local began = os.clock()\n        local active = starter:GetCore(\"ChatActive\")\n        if not alive then return end\n        if type(active) ~= \"boolean\" or os.clock()-began > 0.5 or not allowed() then\n            forget()\n            return\n        end\n        if selected ~= active then\n            stop()\n            pendingUntil = if selected ~= nil and active then os.clock()+0.75 else nil\n            if selected == true and not active then play(false, previousBox) end\n            selected = active\n            previousBox = nil\n        end\n        if active then\n            previousBox = bounds()\n            if pendingUntil and os.clock() > pendingUntil then pendingUntil = nil end\n            if pendingUntil and previousBox then\n                pendingUntil = nil\n                play(true, previousBox)\n            elseif not previousBox and heartbeat then\n                stop()\n            end\n        end\n    end\n    while alive and screen.Parent == parent and script.Parent do\n        local ok = pcall(sample)\n        if not ok then forget() end\n        if alive then task.wait(if not ok then 1 elseif selected == nil then 0.4 else 0.1) end\n    end\n    destroy()\nend\n\ntask.spawn(function()\n    local ok = pcall(installTrim)\n    if not ok then warn(\"[GrugChatStyle] Optional frame unavailable. Native styling retained.\") end\nend)\n";
const fileName='GrugChatStyleV2.rbxmx';
function motionCode(s){
  const phaseData=phases.map(p=>'        '+p+' = {effect = "'+s[p+'Effect']+
    '", ease = "'+s[p+'Ease']+'", ms = '+s[p+'Ms']+'},');
  const settings=[...phaseData,'        thickness = '+s.thickness+',',
    ...['frameColor','accentColor'].map(k=>'        '+k+' = '+literal('Color3',s[k])+',')];
  return motionTemplate.replace('@@SETTINGS@@',settings.join('\n'));
}
function mapping(s) {
  if(!validate(s)) throw new Error('Review the style values first.');
  const properties = {
    ChatWindowConfiguration:{
      BackgroundColor3:s.windowBg, BackgroundTransparency:s.windowFade/100,
      TextColor3:s.windowText, FontFace:s.windowFont, TextSize:s.windowSize,
      TextStrokeColor3:s.windowStroke, TextStrokeTransparency:s.windowStrokeFade/100,
      HorizontalAlignment:s.x, VerticalAlignment:s.y, WidthScale:s.width/100, HeightScale:s.height/100
    },
    ChatInputBarConfiguration:{
      BackgroundColor3:s.inputBg, BackgroundTransparency:s.inputFade/100,
      TextColor3:s.inputText, PlaceholderColor3:s.hintText, FontFace:inputFont(s), TextSize:inputSize(s),
      TextStrokeColor3:s.inputStroke, TextStrokeTransparency:s.inputStrokeFade/100
    }
  };
  // Tabs and bubbles inherit type from the window but are styled only when requested.
  if(s.styleTabs) properties.ChannelTabsConfiguration={
    BackgroundColor3:s.tabsBg, BackgroundTransparency:0,
    HoverBackgroundColor3:s.tabsHover, TextColor3:s.tabsText, SelectedTabTextColor3:s.tabsSelected,
    FontFace:s.windowFont, TextSize:s.windowSize, TextStrokeTransparency:1
  };
  if(s.styleBubbles) properties.BubbleChatConfiguration={
    BackgroundColor3:s.bubbleBg, BackgroundTransparency:0, TextColor3:s.bubbleText,
    FontFace:s.windowFont, TextSize:s.windowSize
  };
  return properties;
}
function literal(key,value) {
  if (key.endsWith('Color3')) return 'Color3.fromRGB('+rgb(value).join(', ')+')';
  if (key==='FontFace') return 'nativeFont("'+value+'")';
  if (key.endsWith('Alignment')) return 'Enum.'+key+'.'+value;
  if (typeof value==='number' && Number.isFinite(value)) return String(value);
  throw new Error('Unknown property value.');
}
function source(s) {
  const code=Object.entries(mapping(s)).map(([config,values])=>{
    const lines=Object.entries(values).map(([k,v])=>'            '+k+' = '+literal(k,v)+',');
    return ['    {','        class = "'+config+'",','        values = {',...lines,'        },','    },'].join('\n');
  }).join('\n');
  return scriptTemplate.replace('@@THEMES@@',code)+(animates(s)?'\n'+motionCode(s):'');
}
function model(s,version=2) {
  const code=source(s);
  const ordered=Object.fromEntries(Object.keys(version===1?legacyDefaults:defaults).map(key=>[key,s[key]]));
  return [
    '<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" version="4">',
    '<!--GrugChatStyle/'+version+' '+JSON.stringify(ordered)+'-->',
    '<External>null</External><External>nil</External>',
    '<Item class="LocalScript" referent="RBX00000000000000000000000000000001">',
    '<Properties>',
    '<string name="Name">GrugChatStyle</string>',
    '<bool name="Disabled">false</bool>',
    '<ProtectedString name="Source"><![CDATA['+code+']]></ProtectedString>',
    '</Properties>','</Item>','</roblox>',''
  ].join('\n');
}
// Only import original exports. No XML evaluation, script execution or pasted code.
function importStyle(text) {
  if(typeof text!=='string'||text.length>32768) return null;
  const clean=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  const match=clean.match(/^<!--GrugChatStyle\/([12]) (\{[^\n]*\})-->$/m);
  if(!match) return null;
  try {
    const version=Number(match[1]), raw=JSON.parse(match[2]);
    if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
    const s=version===1?{...defaults,...presets[presetFor(raw)],...raw,motion:false}:raw;
    return validate(s) && model(s,version)===clean ? {...defaults,...s} : null;
  } catch { return null; }
}

const $=id=>document.getElementById(id);
const all=selector=>Array.from(document.querySelectorAll(selector));
const pressed=(element,state)=>element.setAttribute('aria-pressed',String(!!state));
let style={...defaults}, panel='colors', textSide='window';
const undoStack=[], redoStack=[];
const announce=t=>{$('liveStatus').textContent=t;};
const create=(tag,attrs={},text='')=>{
  const el=document.createElement(tag);
  for (const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
  el.textContent=text;
  return el;
};
function numberBox(key,unit='%',label='') {
  const [lo,hi]=ranges[key];
  return '<div class="mk-unit"><input id="'+key+'" type="number" inputmode="numeric" min="'+lo+'" max="'+hi+
    '" step="1" aria-label="'+label+'" data-numeric="'+key+'"><span aria-hidden="true">'+unit+'</span></div>';
}
function slider(key,title,context=title,unit='%') {
  const [lo,hi]=ranges[key];
  return '<div class="mk-slide"><label for="'+key+'Range">'+title+
    '</label><input id="'+key+'Range" type="range" step="1" min="'+lo+'" max="'+hi+
    '" aria-label="'+context+'" data-slider="'+key+'">'+numberBox(key,unit,context+(unit==='%'?' percent':unit==='ms'?' milliseconds':' pixels'))+'</div>';
}
function fontField(key,name) {
  const select=$(key);
  select.setAttribute('aria-label',name);
  for(const [familyName,group] of Object.entries(FONTS)){
    const og=create('optgroup',{label:familyName});
    for(const [value,[caption]] of Object.entries(group)) og.append(new Option(caption,value));
    select.append(og);
    for(const [value,[caption]] of Object.entries(group)){
      const b=create('button',{type:'button','data-font':value,title:caption},caption);setFont(b,value);
      b.onclick=()=>update({[key]:value});$(key+'s').append(b);
    }
  }
}
function colorBox(key) {
  const label=shadeLabels[key];
  return '<div><label for="'+key+'">'+label+'</label><input type="color" id="'+key+'" data-hex="'+key+'" aria-label="'+label+' color"></div>';
}
function makeControls() {
  for(const [name,s] of Object.entries(presets)) {
    const p=family(s);
    const button=create('button',{class:'preset','data-theme':name,title:name+' · '+p.name+' by '+p.author,
      'aria-label':name+' · '+p.name});
    const mini=create('span',{class:'mini','aria-hidden':'true'});
    for(const [varName,key] of Object.entries({panel:'windowBg',ink:'windowText',accent:'tabsSelected',bar:'inputBg',hint:'hintText'}))
      mini.style.setProperty('--'+varName,s[key]);
    mini.append(create('i'),create('i'),create('i'),create('b'));
    button.append(mini,create('span',{},name));$('presets').append(button);
    const li=create('li');
    li.append(create('a',{href:p.url,rel:'noreferrer noopener',target:'_blank'},p.name),' by '+p.author+' · '+p.colors.length+' colors');
    $('creditList').append(li);
  }
  for(const k of ['window','input']) {
    const name=k==='window'?'Window':'Input';
    $(k+'Type').innerHTML='<select id="'+k+'Font" hidden></select>'+slider(k+'Size','Size',name+' text size','px');
    fontField(k+'Font',name+' font');
    $(k+'Opacity').innerHTML=slider(k+'Fade',k==='window'?'See through the chat':'See through the box',name+' transparency');
    $(k+'Line').innerHTML='<div class="mk-dots">'+colorBox(k+'Stroke')+'</div>'+slider(k+'StrokeFade','Fade the outline',name+' outline transparency');
  }
  $('windowColors').innerHTML=['windowBg','windowText','inputBg','inputText','hintText'].map(colorBox).join('');
  makeMotionControls();
  $('tabsColors').innerHTML=['tabsBg','tabsSelected','tabsText','tabsHover'].map(colorBox).join('');
  $('bubbleColors').innerHTML=['bubbleBg','bubbleText'].map(colorBox).join('');
  $('scale').innerHTML=slider('width','Width','Width scale')+slider('height','Height','Height scale');
  for(const y of axes.y) for(const x of axes.x){
    const label=alignment({x,y});
    $('align').append(create('button',{'data-x':x,'data-y':y,'aria-label':label,title:label}));
  }
}
const scoreString=n=>(Math.floor(n*100)/100).toFixed(2);
function redrawContrast() {
  const list=checks(style), low=list.filter(row=>row.score<limit);
  const minimum=Math.min(...list.map(row=>row.score));
  $('contrast').hidden=!low.length;
  $('contrastSummary').textContent=low.length?'Some words are hard to read.':'';
  $('scores').replaceChildren();
  for(const item of list) {
    const tr=create('tr');
    tr.append(create('th',{scope:'row'},item.label),create('td',{},scoreString(item.here)+':1'),
      create('td',{class:item.score<limit?'low':''},scoreString(item.score)+':1'));
    $('scores').append(tr);
  }
  $('fix').hidden=!low.length;
  $('guideWarning').hidden=!low.length;
}
function updatePanel(){
  for(const button of all('[data-side]')){
    const on=button.dataset.side===panel;
    pressed(button,on);$(button.dataset.side+'Panel').hidden=!on;
  }
  if(style.linkType)textSide='window';
  $('textPick').hidden=style.linkType;
  $('windowText_').hidden=textSide!=='window';$('inputText_').hidden=textSide!=='input';
  for(const b of all('[data-text]'))pressed(b,b.dataset.text===textSide);
  $('tabsOptions').hidden=!style.styleTabs;
  $('bubbleOptions').hidden=!style.styleBubbles;
  $('colorHelp').hidden=panel==='motion'||false;
  refreshMotion();
}
function redraw(skip) {
  for(const button of all('[data-theme]')) pressed(button,same(presets[button.dataset.theme],style));
  for(const b of all('#align button')) pressed(b,b.dataset.x===style.x&&b.dataset.y===style.y);
  const p=family(style), a=$('paletteSource');
  a.href=p.url;a.children[0].textContent='Palette: '+p.name+' by '+p.author;
  a.title='View '+p.name+' by '+p.author+' on Lospec';
  for(const k of ['windowFont','inputFont']) { $(k).value=style[k]; for(const b of $(k+'s').children)pressed(b,b.dataset.font===style[k]); }
  for(const k of ['styleTabs','styleBubbles','linkType','motion']) $(k).checked=style[k];
  for(const field of all('[data-hex],[data-numeric],[data-slider]')){
    const key=field.dataset.hex||field.dataset.numeric||field.dataset.slider;
    if (field!==skip) field.value=style[key];
    if(field.dataset.slider) field.setAttribute('aria-valuetext',style[key]+(key.endsWith('Ms')?' milliseconds':key==='thickness'?' pixels':' percent'));
  }
  $('undo').disabled=!undoStack.length;
  $('redo').disabled=!redoStack.length;
  $('reset').disabled=same(style,defaults);
  updatePanel();
  drawPreview();
  redrawContrast();
}
function update(values,skip,coalesce=false){
  const next={...style,...values};
  if(!validate(next)) return;
  if(!same(next,style)){
    if(!coalesce) undoStack.push(style);
    if(undoStack.length>120) undoStack.shift();
    redoStack.length=0;
    style=next;
    $('fileError').hidden=true;
  }
  redraw(skip);
}
function travel(from,to) {
  if(!from.length) return;
  const before=style;
  to.push(style);style=from.pop();
  if(view==='close' && ['width','height','x','y'].some(k=>before[k]!==style[k])) view='desktop';
  clearColorError();
  redraw();
}
function clearColorError(){
  $('colorError').hidden=true;
  for(const field of all('.hex[aria-invalid=true]')) field.removeAttribute('aria-invalid');
}
function setPanel(next) {
  panel=next;
  clearColorError();
  updatePanel();
  drawPreview();
}

// These fixed examples live exclusively in the local preview. No user input or send path.
const samples = [
  {lines:[
    ['Mira','Race you to the summit!'],
    ['Finn','Wait, is there a shortcut?'],
    ['Pip','Behind the waterfall'],
    ['Finn','I see it!'],
    ['Mira','Last one up buys pizza']
  ],draft:'Save me a slice!'},
  {lines:[
    ['Pip','What are we building?'],
    ['Mira','A treehouse with a rope bridge'],
    ['Finn','I brought the lanterns'],
    ['Mira','Perfect. Put one by the ladder.'],
    ['Pip','Ready for sunset!']
  ],draft:'I can bring wood.'},
  {lines:[
    ['Finn','The last key is at the lighthouse on the far side of the harbor.'],
    ['Mira','Meet at the docks?'],
    ['Pip','I parked our boat right between the two blue flags.'],
    ['Finn','On my way!']
  ],draft:'I found the boat.'}
];
let view='close', sample=0, lastGeometry='';
const demoText=(node,font,size,ink,stroke,fade)=>{
  setFont(node,font);
  node.style.fontSize=size+'px';
  node.style.color=ink;
  node.style.textShadow=(fade===100?'none':'0 0 1.35px '+rgba(stroke,fade));
};
function drawPreview() {
  const s=style, m=$('messages'), typing=$('typing').checked,
    fg=typing?s.inputText:s.hintText, tab=$('tabsDemo'), bar=$('bar');
  demoText(m,s.windowFont,s.windowSize,s.windowText,s.windowStroke,s.windowStrokeFade);
  $('chat').style.backgroundColor=rgba(s.windowBg,s.windowFade);
  const bg=composite(s.windowBg,s.windowFade,canvasRGB);
  const box=document.createElement('div');
  // Fixed illustrative name colors. They are independent of the exported style.
  const lightNames={Mira:'#FFAA5E',Finn:'#73EFF7',Pip:'#A7F070'};
  const darkNames={Mira:'#70377F',Finn:'#29366F',Pip:'#193C3E'};
  for(const [name,text] of samples[sample].lines) {
    const p=document.createElement('p'), who=document.createElement('strong');
    const pair=[lightNames[name],darkNames[name]];
    const display=pair.find(c=>ratio(luminance(rgb(c)),luminance(bg))>=limit);
    who.style.color=display||(luminance(bg)>.179?'#000000':'#FFFFFF');
    who.textContent=name+':';
    p.append(who,' '+text);
    box.append(p);
  }
  m.replaceChildren(box);
  demoText(bar,inputFont(s),inputSize(s),fg,s.inputStroke,s.inputStrokeFade);
  bar.style.backgroundColor=rgba(s.inputBg,s.inputFade);
  $('draft').textContent=typing?samples[sample].draft:(view==='phone'?'Tap here to chat':'To chat click here or press / key');
  $('typeAct').setAttribute('aria-pressed',String(typing));
  $('caret').hidden=!typing;
  tab.hidden=!s.styleTabs;
  if(s.styleTabs) {
    demoText(tab,s.windowFont,s.windowSize,s.tabsText,s.tabsText,100);
    tab.style.backgroundColor=s.tabsBg;
    tab.style.setProperty('--hover-color',s.tabsHover);
    tab.children[0].style.color=s.tabsSelected;
  }
  $('bubble').hidden=!s.styleBubbles;
  if(s.styleBubbles) {
    demoText($('bubble'),s.windowFont,s.windowSize,s.bubbleText,s.bubbleText,100);
    $('bubble').style.backgroundColor=s.bubbleBg;
  }
  all('[data-view]').forEach(b=>pressed(b,b.dataset.view===view));
  $('placement').textContent=alignment(s)+' · '+scaleLabel(s.width)+' by '+scaleLabel(s.height);
  $('caption').textContent=view==='close'
    ? 'Samples only. Names and fonts are illustrative.'
    : 'Sample only. '+alignment(s)+' at an estimated screen size.';
  fitPreview();
}
function fitPreview(){
  const s=style, stage=$('stage'), scene=$('scene'), chat=$('chat'), close=view==='close', mobile=view==='phone';
  // Nominal browser measurements only. Roblox chooses actual base dimensions, safe insets and wrapping.
  const solo=close&&panel==='extras'&&s.styleBubbles;
  const screenW=mobile?390:940, screenH=mobile?640:530, pad=mobile?13:17;
  const edgeY=mobile?54:29;
  let w=(mobile?333:368)*s.width/100, h=(mobile?151:165)*s.height/100;
  const inputH=Math.max(42,Math.ceil(inputSize(s)*2.8));
  const tabsH=s.styleTabs?Math.ceil(s.windowSize*2.42):0;
  h+=inputH+tabsH+10;
  if(!close){ w=Math.min(screenW-2*pad,w);h=Math.min(screenH-2*edgeY,h); }
  const baseW=solo?380:close?w:screenW, baseH=solo?400:close?h:screenH;
  const gap=close?(motionVisible()?34:Math.min(32,stage.clientHeight*.1)):16;
  const scale=Math.max(.05,Math.min(close?1.75:1.2,(stage.clientWidth-gap)/baseW,(stage.clientHeight-gap)/baseH));
  scene.style.setProperty('--fit',scale);
  scene.classList.toggle('device',!close);scene.classList.toggle('phone',mobile);
  $('player').hidden=close&&!solo;$('chat').hidden=solo;
  $('player').style.left=close||mobile?'':s.x==='Right'?'32%':s.x==='Center'?'84%':'64%';$('player').style.bottom=mobile?(s.y==='Bottom'?'330px':s.y==='Center'?'30px':''):'';
  scene.style.width=baseW+'px';
  scene.style.height=baseH+'px';
  const horizontal={Left:pad,Center:(baseW-w)/2,Right:baseW-w-pad};
  const vertical={Top:edgeY,Center:(baseH-h)/2,Bottom:baseH-h-edgeY};
  Object.assign(chat.style,{width:w+'px',height:h+'px',left:(close?0:horizontal[s.x])+'px',top:(close?0:vertical[s.y])+'px'});
  $('bar').style.height=inputH+'px';
  $('tabsDemo').style.height=tabsH+'px';
  paintMotion();
  const messages=$('messages');
  const bottom=()=>{messages.scrollTop=messages.scrollHeight;messages.tabIndex=messages.scrollHeight>messages.clientHeight+1?0:-1;};
  bottom();
  const key=[s.windowFont,s.windowSize,w,h,sample].join(',');
  if(key!==lastGeometry){lastGeometry=key;document.fonts.ready.then(bottom);}
}

const prefersLess=window.matchMedia('(prefers-reduced-motion: reduce)');
const motionVisible=()=>panel==='motion'&&style.motion;
let phase='open', opening=true, elapsed=0, frame=0, shown=false, previousStyle=null;
const trackTitle=key=>key[0].toUpperCase()+key.slice(1);
function makeMotionControls(){
  $('frameColors').innerHTML=colorBox('frameColor')+colorBox('accentColor');
  $('thickControl').innerHTML=slider('thickness','Line width','Frame line width','px');
  for(const p of phases){
    const section=create('div',{id:p+'Track',class:'mk-stack'});
    const fields=create('div',{class:'mk-stack'});
    for(const [key,text,options] of [['Effect','Effect',effects[p]],['Ease','Feel',easing]]){
      const label=create('div');
      const select=create('select',{class:key==='Ease'?'plain':'',...(key==='Effect'?{'data-seg':'threes'}:{}),id:p+key,'aria-label':trackTitle(p)+' '+text.toLowerCase()});
      for(const [k,title] of Object.entries(options))select.append(new Option(title,k));
      label.append(create('span',{class:'mk-name'},text),select);
      fields.append(label);if(key==='Effect')MK.seg(select);
    }
    section.append(fields);
    const line=create('div');
    line.innerHTML=slider(p+'Ms','Time',trackTitle(p)+' duration','ms');
    section.append(line);$('tracks').append(section);
  }
  for(let i=0;i<16;i++) $('frameLayer').append(create('span'));
}
function playIcon(b,icon,word){const i=b.querySelector('[data-g-icon]');if(b.dataset.icon!==icon){b.dataset.icon=icon;i.innerHTML=GRUG.icon(icon);}b.setAttribute('aria-label',word);}
function pauseMotion(){
  if(frame)cancelAnimationFrame(frame);
  frame=0;
  const button=$('playMotion');
  playIcon(button,'play','Play');
}
function refreshMotion(){
  const on=motionVisible();
  $('motionOff').hidden=style.motion;
  $('motionOptions').hidden=!style.motion;
  $('demoActions').hidden=on;
  $('motionActions').hidden=!on;
  $('frameLayer').hidden=!on;
  for(const b of all('[data-phase]'))pressed(b,b.dataset.phase===phase);
  for(const p of phases){
    $(p+'Track').hidden=p!==phase;
    const off=style[p+'Effect']==='off';
    $(p+'Effect').value=style[p+'Effect'];
    $(p+'Ease').value=style[p+'Ease'];
    for(const suffix of ['Ease','Ms','MsRange'])$(p+suffix).disabled=off;
  }
  $('phaseNote').textContent=style.toggleEffect==='off'
    ? 'The toggle accent is off. Open and Close work independently.'
    : 'Toggle runs alongside Open and Close. The longer effect sets the total time.';
  if(!on){
    pauseMotion();
    opening=true;elapsed=0;
    $('chat').style.visibility='';
    $('closedSample').hidden=true;
  }else if(!shown||style!==previousStyle){
    pauseMotion();
    if(phase!=='toggle')opening=phase==='open';
    elapsed=stillTime();
  }
  shown=on;
  previousStyle=style;
}
function stillTime(){
  const total=spanFor(style,opening);
  return Math.round(.45*(style[phase+'Effect']!=='off'?style[phase+'Ms']:total));
}
function paintMotion(){
  if(!motionVisible())return;
  const chat=$('chat'),t=$('timeline'),total=spanFor(style,opening);
  const duration=Math.max(1,total);
  elapsed=clamp(elapsed,0,total);
  const ms=Math.round(elapsed);
  t.max=duration;t.value=ms;t.disabled=!total;
  t.setAttribute('aria-valuetext',ms+' of '+total+' milliseconds, '+(opening?'opening':'closing'));
  $('timeRead').textContent=ms+' ms';
  $('toggleSample').textContent=opening?'Close sample':'Open sample';
  $('playMotion').disabled=!total||prefersLess.matches;
  $('playMotion').title=prefersLess.matches?'Reduced motion is on':(opening?'Opening':'Closing')+' · '+total+' ms';
  $('caption').textContent=!total
    ? (animates(style)?'No effect in this direction. Toggle to try the other.':'All effects are off. The export includes native styling only.')
    : prefersLess.matches?'Reduced motion is on. Drag the timeline to inspect stills.'
    : (opening?'Opening':'Closing')+' · '+total+' ms total · Local sample only.';
  chat.style.visibility=opening?'':'hidden';
  $('closedSample').hidden=opening||elapsed<total;
  const box={x:parseFloat(chat.style.left),y:parseFloat(chat.style.top),w:parseFloat(chat.style.width),h:parseFloat(chat.style.height)};
  const strips=drawEdges(style,opening,elapsed,box),nodes=$('frameLayer').children;
  for(let i=0;i<nodes.length;i++){
    const node=nodes[i],row=strips[i];node.hidden=!row;
    if(!row)continue;
    const [layer,x,y,w,h,a]=row;
    Object.assign(node.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',
      opacity:a,backgroundColor:layer?style.accentColor:style.frameColor,zIndex:layer});
  }
}
function startMotion(next,resume=false){
  if(!motionVisible())return;
  const previous=opening;
  pauseMotion();
  opening=next;
  const total=spanFor(style,opening);
  if(!total||prefersLess.matches||document.hidden){
    elapsed=stillTime();
    paintMotion();
    return;
  }
  if(!resume||previous!==opening||elapsed>=total)elapsed=0;
  const origin=performance.now()-elapsed;
  const button=$('playMotion');
  playIcon(button,'pause','Pause');
  function tick(now){
    elapsed=clamp(now-origin,0,total);
    paintMotion();
    if(elapsed<total)frame=requestAnimationFrame(tick);
    else pauseMotion();
  }
  paintMotion();
  frame=requestAnimationFrame(tick);
}
function previewTrack(){
  startMotion(phase==='toggle'?opening:phase==='open');
}
function hookMotion(){
  for(const b of all('[data-phase]'))b.onclick=()=>{
    phase=b.dataset.phase;
    clearColorError();refreshMotion();previewTrack();
  };
  for(const p of phases)for(const key of ['Effect','Ease']){
    const id=p+key;
    $(id).onchange=()=>{update({[id]:$(id).value});previewTrack();};
  }
  $('playMotion').onclick=()=>frame?pauseMotion():startMotion(opening,true);
  $('toggleSample').onclick=()=>startMotion(!opening);
  $('timeline').oninput=()=>{
    pauseMotion();elapsed=$('timeline').valueAsNumber;paintMotion();
  };
  const preference=()=>{pauseMotion();paintMotion();};
  if(prefersLess.addEventListener)prefersLess.addEventListener('change',preference);
  else prefersLess.addListener(preference);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseMotion();});
}

// Keep any number of slider events from a single drag in one history step.
function hookControls(){
  for(const b of all('[data-theme]')) b.onclick=()=>{
    update(presets[b.dataset.theme]);
    clearColorError();announce(b.dataset.theme+' colors applied.');
  };
  for(const b of all('[data-view]')) b.onclick=()=>{view=b.dataset.view;drawPreview();};
  for(const b of all('[data-side]')) b.onclick=()=>setPanel(b.dataset.side);
  for(const b of all('#align button')) b.onclick=()=>{
    if(view==='close') view='desktop';
    update({x:b.dataset.x,y:b.dataset.y});
    announce('Chat position updated to '+alignment(style)+'.');
  };
  for(const key of ['windowFont','inputFont']) $(key).onchange=()=>update({[key]:$(key).value});
  for(const key of ['linkType','styleTabs','styleBubbles','motion']) $(key).onchange=()=>{
    const next={[key]:$(key).checked};
    if(key==='linkType' && !next.linkType){
      next.inputFont=style.windowFont;next.inputSize=style.windowSize;
    }
    update(next);
    if(key==='motion' && style.motion) previewTrack();
  };
  for(const field of all('[data-numeric],[data-slider],[data-hex]')){
    const k=field.dataset.numeric||field.dataset.slider||field.dataset.hex;
    let editing=false;
    const edit=(v)=>{
      if(v===style[k]) return;
      if(k==='width'||k==='height'){ if(view==='close') view='desktop'; }
      if(k==='inputText'||k==='inputStroke'||k==='inputStrokeFade') $('typing').checked=true;
      if(k==='hintText') $('typing').checked=false;
      update({[k]:v},field,editing);
      editing=true;
    };
    const finish=()=>{
      if(field.dataset.hex){
        const hex=normalizeHex(field.value);
        if(hex){clearColorError();edit(hex);}
        else{
          $('colorError').textContent='Use a three- or six-digit hex color. The previous color was kept.';
          $('colorError').hidden=false;field.setAttribute('aria-invalid','true');
        }
      }else if(field.value!==''&&Number.isFinite(field.valueAsNumber)){
        edit(clamp(Math.round(field.valueAsNumber),...ranges[k]));
      }
      const changed=editing;
      editing=false;
      field.value=style[k];
      if(changed&&motionVisible()) previewTrack();
    };
    field.addEventListener('input',()=>{
      if(field.dataset.hex) {
        clearColorError();
        const h=field.value.trim();
        if(/^#?[0-9a-f]{6}$/i.test(h)) edit(normalizeHex(h));
      }else{
        const v=field.valueAsNumber;
        if(Number.isInteger(v)&&v>=ranges[k][0]&&v<=ranges[k][1]) edit(v);
      }
    });
    field.addEventListener('change',finish);
    field.addEventListener('blur',()=>{if(editing||field.value!==String(style[k])) finish();});
    field.addEventListener('keydown',e=>{
      if(e.key==='Enter'){e.preventDefault();finish();field.blur();}
      if(e.key==='Escape'){field.value=style[k];clearColorError();field.blur();}
    });
    if(field.dataset.hex) field.addEventListener('focus',()=>{
      field.select();
      if(k==='inputText'||k==='hintText'){
        $('typing').checked=k==='inputText'; drawPreview();
      }
    });
  }
  $('next').onclick=()=>{sample=(sample+1)%samples.length;drawPreview();announce('Showing sample '+(sample+1)+' of '+samples.length+'.');};
  $('typing').onchange=drawPreview;
  $('typeAct').onclick=()=>{$('typing').checked=!$('typing').checked;drawPreview();};
  for(const b of all('[data-text]'))b.onclick=()=>{textSide=b.dataset.text;updatePanel();};
  $('shuffle').onclick=()=>{
    const any=MK.any,roll=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
    const hsl=(h,s,l)=>{const f=n=>{const k=(n+h/30)%12,a=s/100*Math.min(l/100,1-l/100);return Math.round(255*(l/100-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');};return('#'+f(0)+f(8)+f(4)).toUpperCase();};
    const h=roll(0,359),h2=(h+any([0,35,150,180,210,325]))%360,light=Math.random()<.4,font=any(['FredokaOne','LuckiestGuy','BuilderSansBold','BuilderSansMedium','Nunito','Ubuntu','PatrickHand','Cartoon','DenkOne','JosefinSans','TitilliumWeb','Kalam','Merriweather','RobotoMono']);
    const look=light?{windowBg:hsl(h,75,90),windowText:hsl(h,50,14),inputBg:hsl(h2,68,34),inputText:'#FFFFFF',hintText:hsl(h2,80,92),bubbleBg:hsl(h2,68,34),bubbleText:'#FFFFFF',tabsBg:hsl(h,65,82),tabsText:hsl(h,45,24),tabsSelected:hsl(h2,75,24),tabsHover:hsl(h,65,74)}
      :{windowBg:hsl(h,48,15),windowText:'#FFFFFF',inputBg:hsl(h2,85,72),inputText:hsl(h2,60,10),hintText:hsl(h2,60,18),bubbleBg:hsl(h2,85,72),bubbleText:hsl(h2,60,10),tabsBg:hsl(h,48,10),tabsText:hsl(h,35,80),tabsSelected:hsl(h2,85,72),tabsHover:hsl(h,45,24)};
    let next={...style,...look,windowStroke:look.windowBg,inputStroke:look.inputBg,frameColor:look.inputBg,accentColor:hsl((h2+60)%360,88,62),windowFont:font,inputFont:font,windowSize:roll(15,19),inputSize:roll(15,18),windowFade:any([0,6,12]),inputFade:0};
    if(checks(next).some(row=>row.score<limit))next=repairContrast(next);
    update(next);
  };
  $('fix').onclick=()=>{update(repairContrast(style));announce('Updated colors or transparency to improve contrast. Undo is available.');};
  $('undo').onclick=()=>travel(undoStack,redoStack);
  $('redo').onclick=()=>travel(redoStack,undoStack);
  $('reset').onclick=()=>{
    view='close';sample=0;$('typing').checked=false;phase='open';setPanel('colors');update(defaults);announce('Default style restored.');
  };
  document.addEventListener('keydown',e=>{
    if($('guide').open||e.altKey||!(e.metaKey||e.ctrlKey))return;
    if(e.target.matches('input:not([type=range]),textarea,select'))return;
    const k=e.key.toLowerCase();
    if(k==='z'||k==='y'){e.preventDefault();if(k==='y'||e.shiftKey)$('redo').click();else $('undo').click();}
  });
  if('ResizeObserver' in window) new ResizeObserver(fitPreview).observe($('stage'));
  window.addEventListener('resize',fitPreview);
}
function showSetup(exported=false) {
  pauseMotion();
  $('source').value=source(style);
  $('motionGuide').hidden=!animates(style);
  $('frameSummary').textContent=phases.map(p=>p[0].toUpperCase()+p.slice(1)+' · '+effects[p][style[p+'Effect']]+
    (style[p+'Effect']==='off'?'':' ('+style[p+'Ms']+' ms, '+easing[style[p+'Ease']].toLowerCase()+')')).join('   /   ');
  $('copyError').hidden=true;
  $('downloadStatus').hidden=!exported;
  $('downloadStatus').textContent='Download requested. Look for '+fileName+' in Downloads.';
  const extras=[];
  if(style.styleTabs) extras.push('ChannelTabsConfiguration');
  if(style.styleBubbles) extras.push('BubbleChatConfiguration');
  $('optionalGuide').hidden=!extras.length;
  $('optionalGuide').textContent='For the selected extras, check '+extras.join(' and ')+' under TextChatService. They appear only if already enabled.';
  const rows=$('propertyRows');rows.replaceChildren();
  for(const [title,props] of Object.entries(mapping(style))) {
    const table=create('table',{'aria-label':title});
    for(const [key,value] of Object.entries(props)){
      const text=key.endsWith('Color3')?rgb(value).join(', '):String(value);
      const tr=create('tr');tr.append(create('th',{scope:'row'},key),create('td',{},text));table.append(tr);
    }
    rows.append(create('b',{},title),table);
  }
  if(!$('guide').open) $('guide').showModal();
  $('guide').scrollTop=0;
}
function saveModel(){
  GRUG.download(fileName,model(style),'application/octet-stream');
  showSetup(true);
}
function hookFiles(){
  $('setup').onclick=()=>showSetup();
  $('closeGuide').onclick=()=>$('guide').close();
  $('export').onclick=$('exportAgain').onclick=saveModel;
  $('saveCode').onclick=()=>GRUG.download('GrugChatStyleV2.client.luau',source(style),'text/plain');
  $('credits').ontoggle=()=>{if($('credits').open) $('notices').textContent=$('fontLicenses').textContent.trim();};
  $('copy').onclick=async()=>{
    $('copyError').hidden=true;
    let ok=false;
    if(window.isSecureContext&&navigator.clipboard){
      try{await navigator.clipboard.writeText($('source').value);ok=true;}catch{}
    }
    if(!ok){
      $('source').focus();$('source').select();
      try{ok=document.execCommand('copy');}catch{}
    }
    if(ok) textFeedback('Copied',{at:$('copy')});
    else{
      $('copyError').textContent='Copy the selected source with your keyboard or save the .luau file.';
      $('copyError').hidden=false;
    }
  };
  $('open').onclick=()=>{$('openFile').value='';$('openFile').click();};
  $('openFile').onchange=async()=>{
    const file=$('openFile').files[0];
    if(!file)return;
    let loaded=null;
    try{if(file.size<=32768&&/\.rbxmx$/i.test(file.name)) loaded=importStyle(await file.text());}catch{}
    if(!loaded){
      $('fileError').textContent='Open an original .rbxmx from this Chat UI Maker. Your current style is unchanged.';
      $('fileError').hidden=false;return;
    }
    clearColorError();$('fileError').hidden=true;
    view='close';sample=0;$('typing').checked=false;phase='open';setPanel('colors');update(loaded);if(loaded.motion)setPanel('motion');
    textFeedback('Opened',{at:$('open')});announce('Opened chat style.');
  };
}
makeControls();
hookMotion();
hookControls();
hookFiles();
GRUG.hydrate(document);
GRUG.favicon('light');
redraw();
document.documentElement.dataset.ready='true';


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