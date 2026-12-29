/* ILIK · Menú y encabezado de las páginas interiores */
(function(){var c=document.querySelector('.cab');if(!c)return;var b=c.querySelector('.menu'),n=c.querySelector('nav'),u=window.scrollY,m=window.matchMedia('(max-width:1000px)');
function x(){n.classList.remove('ab');b.setAttribute('aria-expanded','false')}
b.addEventListener('click',function(){b.setAttribute('aria-expanded',String(n.classList.toggle('ab')))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('ab')){x();b.focus()}});document.addEventListener('click',function(e){if(!e.target.closest('.cab')){x()}});
function s(){var y=window.scrollY;c.classList.toggle('comp',y>80);if(m.matches&&y>160&&y-u>6&&!n.classList.contains('ab')){c.classList.add('oc')}else if(u-y>6||y<=160||!m.matches){c.classList.remove('oc')}u=y}
window.addEventListener('scroll',function(){requestAnimationFrame(s)},{passive:true});c.addEventListener('focusin',function(){c.classList.remove('oc')});
document.querySelectorAll('.tabla,.tabla-wrap,.prose table').forEach(function(t){if(t.scrollWidth>t.clientWidth+2&&!t.hasAttribute('tabindex')){t.tabIndex=0}});
var y=document.getElementById('anio');if(y){y.textContent=new Date().getFullYear()}})();
