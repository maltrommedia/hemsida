// =====================================================================
// galleri.js – rutorna "Bild", "Video" och "Bild och video" (bara på produktion.html)
//
// Så fungerar det:
//   • En ruta med flera bilder/filmer (.slide) byter automatiskt var några sekunder.
//     Tiden per bild ändrar du i produktion.html: data-time="4" (sekunder).
//   • Pilar (dator, när musen är över rutan), prickar och svep (mobil) bläddrar för hand.
//   • Bildbytet pausar medan musen är över rutan.
//   • En ruta med klassen "single" (rutan "Video") är bara en film på loop som alltid spelas.
//   • Allt pausas när rutan inte syns på skärmen (sparar batteri och data).
//   • Filmerna är ljudlösa (webbläsare tillåter bara automatisk uppspelning utan ljud).
// =====================================================================
(function () {
  var DEFAULT_SECONDS = 4;   // hur länge en bild visas om data-time saknas
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;  // besökare som vill ha mindre rörelse: inget automatiskt byte

  document.querySelectorAll(".media").forEach(setup);

  function setup(box) {
    var slides = [].slice.call(box.querySelectorAll(".slide"));
    if (!slides.length) return;
    var index = 0, timer = null, hovering = false, visible = false;

    // ---------- Hjälpfunktioner för film ----------
    function videoOf(slide) { return slide.querySelector("video"); }
    function playVideo(slide, fromStart) {
      var v = videoOf(slide); if (!v) return;
      if (fromStart) { try { v.currentTime = parseFloat(slide.getAttribute("data-start")) || 0; } catch (e) {} }
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    }
    function pauseVideo(slide) { var v = videoOf(slide); if (v) v.pause(); }

    // ---------- En enda film på loop (rutan "Video") ----------
    if (box.classList.contains("single") || slides.length === 1) {
      watchVisible(box, function (on) { if (on) playVideo(slides[0], false); else pauseVideo(slides[0]); });
      return;
    }

    // ---------- Flera bilder/filmer: pilar och prickar byggs här ----------
    var dots = document.createElement("div");
    dots.className = "media-dots";
    slides.forEach(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Visa " + (i + 1) + " av " + slides.length);
      b.addEventListener("click", function () { show(i); });
      dots.appendChild(b);
    });
    box.appendChild(dots);
    box.appendChild(arrow("prev", "‹", "Föregående", function () { show(index - 1); }));
    box.appendChild(arrow("next", "›", "Nästa", function () { show(index + 1); }));

    function arrow(cls, txt, label, fn) {
      var a = document.createElement("button");
      a.type = "button"; a.className = "media-arrow " + cls; a.textContent = txt;
      a.setAttribute("aria-label", label); a.addEventListener("click", fn);
      return a;
    }

    // ---------- Visa en bild/film ----------
    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) {
        s.classList.toggle("is-active", n === index);
        if (n !== index) pauseVideo(s);
      });
      [].forEach.call(dots.children, function (d, n) { d.classList.toggle("is-active", n === index); });
      if (visible) playVideo(slides[index], true);
      schedule();
    }

    // ---------- Automatiskt byte ----------
    function schedule() {
      clearTimeout(timer);
      if (reduceMotion || hovering || !visible) return;
      var sec = parseFloat(slides[index].getAttribute("data-time")) || DEFAULT_SECONDS;
      timer = setTimeout(function () { show(index + 1); }, sec * 1000);
    }

    box.addEventListener("mouseenter", function () { hovering = true; clearTimeout(timer); });
    box.addEventListener("mouseleave", function () { hovering = false; schedule(); });

    // ---------- Svep på mobil ----------
    var x0 = null;
    box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));   // 40 = hur långt man måste svepa (pixlar)
    }, { passive: true });

    // ---------- Starta/pausa när rutan kommer in i / ut ur bild ----------
    watchVisible(box, function (on) {
      visible = on;
      if (on) { playVideo(slides[index], false); schedule(); }
      else { clearTimeout(timer); pauseVideo(slides[index]); }
    });
    show(0);
  }

  // Anropar cb(true) när rutan syns (minst 25 %) och cb(false) när den inte gör det
  function watchVisible(box, cb) {
    if (!("IntersectionObserver" in window)) { cb(true); return; }
    new IntersectionObserver(function (entries) {
      cb(entries[entries.length - 1].isIntersecting);
    }, { threshold: 0.25 }).observe(box);
  }
})();
