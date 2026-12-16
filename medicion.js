/*
 * ILIK · MEDICIÓN DEL SITIO CON UMAMI CLOUD (plan gratis Hobby)
 * ------------------------------------------------------------------
 * Un solo archivo para todo el sitio. Cada página lo llama con una línea en el <head>.
 * Sin cookies y sin datos personales: Umami cuenta visitas y eventos de forma anónima.
 *
 * ÚNICO DATO A EDITAR: el Website ID que da Umami (Configuración > Websites > Edit > Tracking code,
 * valor de data-website-id). Mientras diga PEGAR-AQUI, el archivo no carga nada y no rompe nada.
 *
 * Eventos que registra (nombre exacto = meta en Umami):
 *   Contacto Formulario        formulario de diagnóstico enviado con éxito (lo dispara index.html)
 *   Contacto Correo            clic en un correo (mailto:)
 *   Contacto WhatsApp          clic en WhatsApp
 *   Contacto Telefono          clic en el teléfono
 *   Clic Solicitar diagnostico clic en un botón que lleva a #contacto (desde cualquier página)
 *   Clic LinkedIn              clic a LinkedIn: perfil del fundador, página de Ilik o compartir
 *   Lectura completa           un lector llegó al cierre de un artículo del Observatorio y pasó ahí al menos 30 s
 *   Abrir investigacion        clic en una tarjeta del Observatorio (lo dispara observatorio/render.js)
 *   Descarga                   descarga de un archivo propio (CSV del Índice, caso en PDF)
 *   Ver Convenio / Ver Aviso de Privacidad   apertura de los documentos legales
 *   Suscripcion Indice / Revision Carta      formularios del Índice Ilik (los dispara indice-ilik/index.html)
 * Propiedades: "ubicacion" (de qué botón vino, atributo data-cta) y "articulo" (slug del artículo del Observatorio).
 *
 * Para que sus propias visitas no cuenten: abra una vez https://ilikanalytics.com/?no-medir
 * en cada navegador que use (laptop y teléfono). Para volver a contarse: ?si-medir
 */
(function () {
    "use strict";
    var UMAMI_ID = "2b25f235-d88a-4903-a34f-8d544b530c98";
    var DOMINIOS = "ilikanalytics.com,www.ilikanalytics.com";

    try {
        // Excluir las visitas del propio equipo Ilik (se guarda solo en ese navegador)
        if (/[?&]no-medir\b/.test(window.location.search)) { localStorage.setItem("umami.disabled", "1"); }
        if (/[?&]si-medir\b/.test(window.location.search)) { localStorage.removeItem("umami.disabled"); }
    } catch (e) { /* navegador sin almacenamiento: no pasa nada */ }

    // Slug del artículo si la página es una investigación del Observatorio
    var m = /\/observatorio\/([a-z0-9-]+)\/?(?:index\.html)?$/.exec(window.location.pathname);
    var ARTICULO = (m && document.querySelector(".art-body")) ? m[1] : "";

    // 1. Envío con cola: si alguien hace clic antes de que Umami termine de cargar, el evento espera y no se pierde
    var cola = [];
    function enviar(nombre, datos) {
        try {
            if (window.umami && typeof window.umami.track === "function") { window.umami.track(nombre, datos); }
            else if (cola.length < 20) { cola.push([nombre, datos]); }
        } catch (e) {}
    }
    window.ilikMedir = enviar;
    // El código que ya existe en el sitio llama window.plausible(nombre, { props: {...} }); se reenvía a Umami
    if (typeof window.plausible !== "function") {
        window.plausible = function (nombre, opciones) {
            var datos = (opciones && opciones.props) ? opciones.props : {};
            if (ARTICULO && !datos.articulo) { datos.articulo = ARTICULO; }
            enviar(nombre, datos);
        };
    }

    // 2. Carga de Umami Cloud
    if (/^PEGAR/.test(UMAMI_ID)) { return; }
    var s = document.createElement("script");
    s.src = "https://cloud.umami.is/script.js";
    s.defer = true;
    s.setAttribute("data-website-id", UMAMI_ID);
    s.setAttribute("data-domains", DOMINIOS);
    s.onload = function () { var p; while ((p = cola.shift())) { enviar(p[0], p[1]); } };
    document.head.appendChild(s);

    // 3. Clics que importan, en todas las páginas
    function datosDe(a) {
        var d = { ubicacion: a.getAttribute("data-cta") || "sin-etiqueta" };
        if (ARTICULO) { d.articulo = ARTICULO; }
        return d;
    }
    document.addEventListener("click", function (ev) {
        var a = ev.target && ev.target.closest ? ev.target.closest("a") : null;
        if (!a || a.hasAttribute("data-no-track")) { return; }
        var href = a.getAttribute("href") || "";
        var nombre = null, d = datosDe(a);
        if (/wa\.me|whatsapp\.com/i.test(href)) {
            // compartir un artículo por WhatsApp no es un contacto
            nombre = /wa\.me\/\?text=/i.test(href) || a.classList.contains("js-share-whatsapp") ? null : "Contacto WhatsApp";
        }
        else if (/^mailto:/i.test(href)) { nombre = "Contacto Correo"; }
        else if (/^tel:/i.test(href)) { nombre = "Contacto Telefono"; }
        else if (/#contacto$/i.test(href)) { nombre = "Clic Solicitar diagnostico"; }
        else if (/linkedin\.com/i.test(href)) {
            nombre = "Clic LinkedIn";
            d.destino = /sharing|share-offsite/i.test(href) ? "compartir" : (/\/company\//i.test(href) ? "empresa" : "fundador");
        }
        else if (/convenio-de-confidencialidad\.pdf$/i.test(href)) { nombre = "Ver Convenio"; }   // señal de prospecto serio
        else if (/aviso-de-privacidad\.pdf$/i.test(href)) { nombre = "Ver Aviso de Privacidad"; }
        else if (/#pdf$/i.test(href) || (/\.(csv|xlsx?|pdf|zip)(\?|$)/i.test(href) && !/^https?:\/\//i.test(href))) {
            nombre = "Descarga";
            d.archivo = /#pdf$/i.test(href) ? "caso-real-pdf" : href.split("/").pop().split("?")[0];
        }
        if (nombre) { enviar(nombre, d); }
    }, true);

    // 4. Lectura completa de un artículo: llegó al cierre del texto y lleva al menos 30 s en la página
    if (ARTICULO && "IntersectionObserver" in window) {
        var cuerpo = document.querySelector(".art-body");
        var cierre = cuerpo.querySelector(".en-claro, .method-note, .sources, .author-box");
        var inicio = Date.now(), hecho = false, visto = false, espera = null;
        var marcar = function () {
            if (hecho || !visto) { return; }
            var falta = 30000 - (Date.now() - inicio);
            if (falta > 0) { if (!espera) { espera = setTimeout(function () { espera = null; marcar(); }, falta); } return; }
            hecho = true;
            enviar("Lectura completa", { articulo: ARTICULO });
        };
        if (cierre) {
            new IntersectionObserver(function (entradas, obs) {
                entradas.forEach(function (en) { if (en.isIntersecting) { visto = true; obs.disconnect(); marcar(); } });
            }).observe(cierre);
        }
    }
})();
