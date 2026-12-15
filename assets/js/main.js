/* Navegación — interacciones del sitio (sin dependencias) */
(function () {
  "use strict";

  /* ---------- Menú principal en móvil ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("menu-principal");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- Selector "Mover a..." ---------- */
  var movers = document.querySelectorAll("select[data-mover]");
  movers.forEach(function (sel) {
    sel.addEventListener("change", function () {
      if (sel.value) window.location.href = sel.value;
    });
  });
  /* Al volver con el botón "atrás" el selector vuelve a su estado inicial */
  window.addEventListener("pageshow", function () {
    movers.forEach(function (sel) { sel.selectedIndex = 0; });
  });

  /* ---------- Botón compartir ---------- */
  document.querySelectorAll("[data-share]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var data = { title: document.title, url: window.location.href };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(data.url).then(function () {
          var label = btn.querySelector("span");
          if (!label) return;
          var prev = label.textContent;
          label.textContent = "Enlace copiado";
          setTimeout(function () { label.textContent = prev; }, 1800);
        });
      }
    });
  });

  /* ---------- Pantalla completa para presentaciones ---------- */
  document.querySelectorAll("[data-fullscreen]").forEach(function (btn) {
    var frame = document.getElementById(btn.getAttribute("data-fullscreen"));
    if (!frame || !(frame.requestFullscreen || frame.webkitRequestFullscreen)) {
      btn.hidden = true;
      return;
    }
    btn.addEventListener("click", function () {
      (frame.requestFullscreen || frame.webkitRequestFullscreen).call(frame);
    });
  });

  /* ---------- Menú del curso (Navegación Costera): abierto en pantallas anchas ---------- */
  if (window.matchMedia('(min-width: 901px)').matches) {
    document.querySelectorAll('details[data-desktop-open]').forEach(function (d) { d.open = true; });
  }

  /* ---------- Volver arriba ---------- */
  var top = document.querySelector(".to-top");
  if (top) {
    var onScroll = function () {
      top.classList.toggle("is-visible", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    top.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  }

  /* ---------- Videos de YouTube: el reproductor se carga solo al pulsar ----------
     (sin conexión a YouTube hasta que se pide el video; desde un archivo local
     el enlace abre el video en YouTube, porque el reproductor exige un sitio web) */
  if (location.protocol === "http:" || location.protocol === "https:") {
    document.querySelectorAll("a.video-facade[data-youtube]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var id = a.getAttribute("data-youtube");
        var list = a.getAttribute("data-list");
        var frame = document.createElement("iframe");
        frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0" +
          (list ? "&list=" + encodeURIComponent(list) : "");
        frame.title = a.getAttribute("aria-label") || "Video de YouTube";
        frame.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
        frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        a.replaceWith(frame);
        frame.focus();
      });
    });
    document.querySelectorAll("a.video-facade[data-tiktok]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var frame = document.createElement("iframe");
        frame.src = "https://www.tiktok.com/player/v1/" + encodeURIComponent(a.getAttribute("data-tiktok")) +
          "?autoplay=1&rel=0&music_info=1&description=1";
        frame.title = a.getAttribute("aria-label") || "Video de TikTok";
        frame.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
        frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        a.replaceWith(frame);
        frame.focus();
      });
    });
  }

  /* ---------- Visor de imágenes ---------- */
  var images = Array.prototype.slice.call(
    document.querySelectorAll(".post-body img, .gallery img, .document img, .zoomable img")
  ).filter(function (img) { return !img.closest("[data-no-zoom]"); });
  if (!images.length) return;

  var icons = {
    close: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.6 16.6 10 18l6-6-6-6-1.4 1.4 4.6 4.6z"/></svg>'
  };
  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Visor de imágenes");
  box.innerHTML =
    '<span class="lb-count" aria-live="polite"></span>' +
    '<button type="button" class="lb-close" aria-label="Cerrar">' + icons.close + "</button>" +
    '<button type="button" class="lb-prev" aria-label="Imagen anterior">' + icons.prev + "</button>" +
    '<button type="button" class="lb-next" aria-label="Imagen siguiente">' + icons.next + "</button>" +
    '<img alt="">';
  document.body.appendChild(box);
  var bigImg = box.querySelector("img");
  var count = box.querySelector(".lb-count");
  var btnPrev = box.querySelector(".lb-prev");
  var btnNext = box.querySelector(".lb-next");
  var current = 0;
  var lastFocus = null;

  function show(i) {
    current = (i + images.length) % images.length;
    var src = images[current];
    bigImg.src = src.getAttribute("data-full") || src.currentSrc || src.src;
    bigImg.alt = src.alt || "";
    box.classList.remove("is-zoomed");
    count.textContent = images.length > 1 ? (current + 1) + " / " + images.length : "";
    btnPrev.hidden = btnNext.hidden = images.length < 2;
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.classList.add("is-open");
    document.documentElement.style.overflow = "hidden";
    box.querySelector(".lb-close").focus();
  }
  function close() {
    box.classList.remove("is-open", "is-zoomed");
    document.documentElement.style.overflow = "";
    bigImg.removeAttribute("src");
    if (lastFocus) lastFocus.focus();
  }

  images.forEach(function (img, i) {
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", (img.alt ? img.alt + " — " : "") + "ampliar imagen");
    img.addEventListener("click", function (e) { e.preventDefault(); open(i); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
    });
    var link = img.closest("a.zoomable-link");
    if (link) link.addEventListener("click", function (e) { e.preventDefault(); });
  });

  box.querySelector(".lb-close").addEventListener("click", close);
  btnPrev.addEventListener("click", function () { show(current - 1); });
  btnNext.addEventListener("click", function () { show(current + 1); });
  bigImg.addEventListener("click", function () { box.classList.toggle("is-zoomed"); });
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(current - 1);
    else if (e.key === "ArrowRight") show(current + 1);
  });
})();
