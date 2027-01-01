// node src/skin-renderer/build.js : puts the Minecraft skin renderer together from src/ and data/ into /minecraft-skin-renderer/ (index.html, page.css, app.js).
// With PRIVATE=file it also writes the whole tool as one page that loads nothing from elsewhere.
const fs=require('fs'),b=(f,t)=>`data:${t};base64,`+fs.readFileSync(f).toString('base64');
const HERE=__dirname+'/data/',ROOT=process.env.GRUG_ROOT||__dirname+'/../..',SK=HERE+'skins/',grug=ROOT+'/static/grug/';
const css=fs.readFileSync(grug+'grug.css','utf8'),font=css.match(/@font-face\{font-family:'Schibsted Grotesk'[^}]*\}/)[0];
global.window={};global.document=undefined;try{require(grug+'grug.js')}catch(e){}const I=window.GRUG_DATA.icons,ic={};
const own={arrow_up:'<path fill="currentColor" d="M8 1.500l5.500 5.600-1.700 1.700L9.200 6.200V14.500H6.800V6.200L4.200 8.800 2.500 7.100z"/>', // the brand kit has no sun and no camera: plain one-colour shapes
 sun:'<path fill="currentColor" d="M8 4.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7M7.25.8h1.5v2.1h-1.5zM7.25 13.1h1.5v2.1h-1.5zM.8 7.25h2.1v1.5H.8zM13.1 7.25h2.1v1.5h-2.1zM2.37 3.43l1.06-1.06 1.49 1.49-1.06 1.06zM11.08 12.14l1.06-1.06 1.49 1.49-1.06 1.06zM2.37 12.57l1.49-1.49 1.06 1.06-1.49 1.49zM11.08 3.86l1.49-1.49 1.06 1.06-1.49 1.49z"/>',
 sunset:'<path fill="currentColor" d="M3.5 10.5a4.5 4.5 0 0 1 9 0zM.8 12h14.4v1.6H.8zM7.25 2.2h1.5v2.3h-1.5zM1.6 5.6l1.06-1.06 1.5 1.5L3.1 7.1zM11.84 6.04l1.5-1.5L14.4 5.6l-1.5 1.5z"/>',
 camera:'<path fill="currentColor" fill-rule="evenodd" d="M5.6 2.5h4.8l1.1 1.8H14a1.2 1.2 0 0 1 1.2 1.2v6.8a1.2 1.2 0 0 1-1.2 1.2H2a1.2 1.2 0 0 1-1.2-1.2V5.5A1.2 1.2 0 0 1 2 4.3h2.500zM8 5.700a3.200 3.200 0 1 0 0 6.400 3.200 3.200 0 0 0 0-6.400"/>'};
const src=['world','scenes','skin','pose','live','studio','still','ui'].map(f=>fs.readFileSync(__dirname+'/src/'+f+'.js','utf8'));
let html=fs.readFileSync(__dirname+'/src/page.html','utf8');
for(const m of [...html.matchAll(/data-i="(\w+)"/g),...src[7].matchAll(/ICON\('(\w+)'\)/g)]){const n=m[1];if(own[n])ic[n]=own[n];else if(I[n])ic[n]=I[n][0];else console.log('NO ICON',n)}
const skins=[['denim','Denim jacket'],['hoodie','Blue hoodie'],['sweater','Green sweater'],['bomber','Bomber jacket'],['puffer','Pink puffer'],['king-slim','King'],['wizard-slim','Wizard'],['knight-slim','Knight']].map(([f,name])=>({name,slim:f.endsWith('slim'),src:b(SK+f+'.png','image/png'),pic:b(`${HERE}tiles/skin-${f}.webp`,'image/webp')}));
const scenes={};for(const k of ['cherry','cliff','cave','market','snow','throne','temple','nether','green'])scenes[k]=b(`${HERE}tiles/${k}.webp`,'image/webp');
const D={atlas:b(HERE+'atlas.png','image/png'),blocks:JSON.parse(fs.readFileSync(HERE+'blocks.json')),skies:{day:b(HERE+'sky-day.webp','image/webp'),sunset:b(HERE+'sky-sunset.webp','image/webp'),night:b(HERE+'sky-night.webp','image/webp')},skins,scenes};
const put=(k,v)=>{if(!html.includes(k))console.log('NO PLACE',k);html=html.replace(k,()=>v)};
put('/*LINK1*/',b(HERE+'roblox-minecraft.webp','image/webp'));put('/*LINK2*/',b(HERE+'tiles/link-skins.webp','image/webp'));
const own1=fs.readFileSync(__dirname+'/src/style.css','utf8'),maker=fs.readFileSync(grug+'maker.css','utf8'),data='const SR = {}; SR.ICONS = '+JSON.stringify(ic).replace(/<\//g,'<\\/')+'; SR.DATA = '+JSON.stringify(D)+';';
// the private page: everything in one file, no bar
let a=html;const set=(k,v)=>{if(!a.includes(k))console.log('NO PLACE',k);a=a.replace(k,()=>v)};
set('<!--HEAD-->','<title>Minecraft skin renderer</title>\n<meta name="claude:search" content="A Minecraft skin renderer and pose editor. Upload a skin, pull the hands, feet, elbows and knees into a pose, turn any part with rings, bend it, lift the whole character off the floor, choose a block scene or a solid color, and render a picture to save as a PNG.">');
set('<!--STYLE-->','<style>'+css+'</style><style>'+maker+'</style><style>'+own1+'\n.mk-main{padding-top:var(--gap)}@media(max-width:760px){.mk-main{padding:0 0 env(safe-area-inset-bottom);gap:0}.mk-stage{border-radius:0 0 22px 22px}.mk-panel{border-radius:0;background:none}}</style>');set('<!--BAR-->\n','');set('/*SKINS*/','https://grugdigital.com/minecraft-skins/');
set('<!--CODE-->','<script>'+data+'</script>\n<script>\n'+src.join('\n</script>\n<script>\n')+'\n</script>');
if(process.env.PRIVATE){fs.writeFileSync(process.env.PRIVATE,a);console.log('private page',(a.length/1e6).toFixed(2)+' MB')}
// the site's page: page, look and code apart, with the site's own bar (src/site.html holds its head and its bar)
if(fs.existsSync(__dirname+'/src/site.html')){const t=fs.readFileSync(__dirname+'/src/site.html','utf8').split('<!--BAR-->\n');a=html;set('<!--HEAD-->',t[0].trim());set('<!--STYLE-->\n','');set('<!--BAR-->\n',t[1]);set('/*SKINS*/','/minecraft-skins/');set('<!--CODE-->\n','');const OUT=process.env.OUT||ROOT+'/minecraft-skin-renderer';fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(OUT+'/index.html',a);fs.writeFileSync(OUT+'/page.css',own1);fs.writeFileSync(OUT+'/app.js','/* Written by src/skin-renderer/build.js from the files beside it. Change those, not this one. */\n'+data+'\n'+src.join('\n'));console.log('site',(fs.statSync(OUT+'/app.js').size/1e6).toFixed(2)+' MB')}
