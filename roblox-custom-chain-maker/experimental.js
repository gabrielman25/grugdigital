// Add the same Experimental status on narrow screens without editing the approved maker bundle.
import '/static/grug/roblox-ui/site.js';

const main = document.querySelector('.book > main');
const style = document.createElement('link');
style.rel = 'stylesheet';
style.href = new URL('./experimental.css', import.meta.url);
document.head.append(style);

document.body.dataset.maker = 'chain';
document.title = 'Roblox Custom Chain Maker · Experimental · Grug Digital';
document.querySelector('meta[name="description"]').content = 'Design a chain with a name, image or gem pendant. Try it on a 3D character and export a mesh for Roblox Studio.';
const robots = document.createElement('meta');
robots.name = 'robots';
robots.content = 'noindex';
document.head.append(robots);
const policy = document.createElement('meta');
policy.httpEquiv = 'Content-Security-Policy';
policy.content = "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' blob: https://tr.rbxcdn.com; base-uri 'none'; object-src 'none'; form-action 'none'; frame-src 'none'";
document.head.append(policy);

const home = document.querySelector('.book .home');
home.setAttribute('href', '/');
home.removeAttribute('target');
main.insertAdjacentHTML('beforebegin', '<p class="lab-status"><b><i data-g-icon="beaker"></i>Experimental</b><span>Not yet tested in Roblox Studio.</span></p>');
window.GRUG.hydrate(main.previousElementSibling);
const notice = document.createElement('p');
notice.className = 'lab-note';
notice.textContent = 'File checks run in this browser. Import and Play still need testing in Roblox Studio.';
document.getElementById('spec').after(notice);
