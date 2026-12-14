import{g}from'./g.js';import{cp}from'./cp.js';import{d}from'./d.js';
const $=id=>document.getElementById(id);
['text','chars','fontstyle','fontSize','width','colorMode','color1','color2','angle','bg'].forEach(id=>$(id)?.addEventListener('input',g));
['copyBtn','copy'].forEach(id=>$(id)?.addEventListener('click',cp));
['downloadBtn','download'].forEach(id=>$(id)?.addEventListener('click',d));
window.copyArt=cp;window.downloadArt=d;g();
