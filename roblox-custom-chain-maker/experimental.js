// Head pieces for the site build. The menu loads this file.
import '/static/grug/roblox-ui/site.js';

document.body.dataset.maker = 'chain';
const policy = document.createElement('meta');
policy.httpEquiv = 'Content-Security-Policy';
policy.content = "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' blob: https://tr.rbxcdn.com; base-uri 'none'; object-src 'none'; form-action 'none'; frame-src 'none'";
document.head.append(policy);
