/* ILIK · Programa. Único dato a editar: cuántos hospitales han firmado en cada etapa. */
var ILIK_PROGRAMA={fundadores:0,pioneros:0,cierreFundadores:"2027-03-31"};
(function(){var P=ILIK_PROGRAMA,h=new Date(Date.now()-216e5).toISOString().slice(0,10),e=(P.fundadores<5&&h<=P.cierreFundadores)?"fundadores":P.pioneros<10?"pioneros":"lista";
if(/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)){var v=/[?&]ver=(\w+)/.exec(location.search);if(v)e=v[1]}
P.etapa=e;var x={fundadores:["Programa Hospitales Fundadores",5-P.fundadores,5],pioneros:["Programa Hospitales Pioneros",10-P.pioneros,10]}[e];
document.querySelectorAll("[data-etapa]").forEach(function(d){d.hidden=d.getAttribute("data-etapa")!==e;if(d.hidden||!x)return;var t=x[2]-x[1];d.querySelectorAll(".pt i").forEach(function(i,k){if(k<t)i.className="oc"});if(t>0){d.querySelector("[data-lug]").textContent=x[1]===1?"Queda 1 lugar de "+x[2]:"Quedan "+x[1]+" lugares de "+x[2]}});
var l=document.querySelector("[data-linea-programa]");if(l){if(!x){l.hidden=true}else{var q=function(k){return l.querySelector(k)},t=x[2]-x[1];if(e==="pioneros"){q("[data-pt]").textContent="Buscamos diez";q("[data-pc]").textContent="hospitales pioneros";q("[data-pd]").textContent="Conservan sus condiciones por 24 meses. El programa cierra al completar los diez lugares.";q(".prg-p").innerHTML=Array(11).join("<i></i>")}
l.querySelectorAll(".prg-p i").forEach(function(i,k){if(k<t)i.className="oc"});q("[data-pl]").textContent=t?(x[1]===1?"Queda 1 lugar de "+x[2]:"Quedan "+x[1]+" lugares de "+x[2]):x[2]+" lugares";
if("IntersectionObserver" in window){new IntersectionObserver(function(z,o){if(z[0].isIntersecting){l.classList.add("in");o.disconnect()}},{threshold:.35}).observe(l)}else{l.classList.add("in")}}}
if(document.body.classList.contains("prog")&&!matchMedia("(prefers-reduced-motion:reduce)").matches)document.body.classList.add("an")})();
