// Head pieces for the site build. The menu loads this file.
import '/static/grug/roblox-ui/site.js';

document.body.dataset.maker = 'chain';
document.title = 'Roblox Chain Maker · Grug Digital';
document.querySelector('meta[name="description"]').content = 'Design a chain with a name, image or gem pendant. Try it on a 3D character and export a mesh for Roblox Studio.';
const robots = document.createElement('meta');
robots.name = 'robots';
robots.content = 'noindex';
document.head.append(robots);
const policy = document.createElement('meta');
policy.httpEquiv = 'Content-Security-Policy';
policy.content = "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' blob: https://tr.rbxcdn.com; base-uri 'none'; object-src 'none'; form-action 'none'; frame-src 'none'";
document.head.append(policy);
