/* ILIK · Programa. Único dato a editar: cuántos hospitales han firmado en cada etapa. */
var ILIK_PROGRAMA={fundadores:0,pioneros:0,cierreFundadores:"2027-03-31"};
(function(){var P=ILIK_PROGRAMA,h=new Date(Date.now()-216e5).toISOString().slice(0,10),e=(P.fundadores<5&&h<=P.cierreFundadores)?"fundadores":P.pioneros<10?"pioneros":"lista";
if(/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)){var v=/[?&]ver=(\w+)/.exec(location.search);if(v)e=v[1]}
P.etapa=e;var x={fundadores:["Programa Hospitales Fundadores",5-P.fundadores,5],pioneros:["Programa Hospitales Pioneros",10-P.pioneros,10]}[e];
document.querySelectorAll("[data-etapa]").forEach(function(d){d.hidden=d.getAttribute("data-etapa")!==e;if(d.hidden||!x)return;var t=x[2]-x[1];d.querySelectorAll(".pt i").forEach(function(i,k){if(k<t)i.className="oc"});if(t>0){d.querySelector("[data-lug]").textContent=x[1]===1?"Queda 1 lugar de "+x[2]:"Quedan "+x[1]+" lugares de "+x[2]}});
document.querySelectorAll("[data-linea-programa]").forEach(function(l){if(!x){l.hidden=true;return}l.querySelector("b").textContent=x[0];l.querySelector("span").textContent=e==="fundadores"?(P.fundadores?"Quedan "+x[1]+" de 5 lugares":"Cinco lugares")+", hasta el 31 de marzo de 2027.":(P.pioneros?"Quedan "+x[1]+" de 10 lugares.":"Diez lugares.");l.hidden=false});
if(document.body.classList.contains("prog")&&!matchMedia("(prefers-reduced-motion:reduce)").matches)document.body.classList.add("an")})();
