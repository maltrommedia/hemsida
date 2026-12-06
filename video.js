// =====================================================================
// video.js – filmerna under "Tidigare jobb" (bara på produktion.html)
//
// Så fungerar det:
//   • Alla filmer är suddiga och står still (stillbilden syns).
//   • Håller man musen över en film (eller tabbar till den med tangentbordet)
//     börjar den spelas på loop och blir skarp. Tar man bort musen pausas den och blir suddig igen.
//   • På mobil/surfplatta (ingen mus): tryck på en film för att spela den.
//     Tryck igen för att pausa. Bara en film spelas åt gången.
//   • Filmerna är ljudlösa (webbläsare tillåter bara automatisk uppspelning utan ljud).
//
// Blur-styrkan och ▶-ikonen ändrar du i style.css, under ".vid".
// Vilka filmer som finns ändrar du i produktion.html.
// =====================================================================
(function () {
  var boxes = document.querySelectorAll(".vid");
  if (!boxes.length) return;

  // Pekskärm = ingen mus som kan "hovra"
  var isTouch = window.matchMedia("(hover: none)").matches;

  // Spela en film: pausa alla andra först, gör den skarp
  function play(box) {
    boxes.forEach(function (b) { if (b !== box) stop(b); });
    var v = box.querySelector("video");
    box.classList.add("is-playing");
    var p = v.play();
    if (p && p.catch) p.catch(function () { box.classList.remove("is-playing"); });  // om webbläsaren vägrar: förbli suddig
  }

  // Pausa en film och gör den suddig igen
  function stop(box) {
    box.classList.remove("is-playing");
    box.querySelector("video").pause();
  }

  boxes.forEach(function (box) {
    if (!isTouch) {
      // Dator: mus över = spela, mus bort = pausa
      box.addEventListener("mouseenter", function () { play(box); });
      box.addEventListener("mouseleave", function () { stop(box); });
    }
    // Tangentbord: tabba till filmen = spela, tabba bort = pausa
    // (bara när fokus kommer från tangentbordet – annars krockar det med tryck på mobil)
    box.addEventListener("focus", function () { if (box.matches(":focus-visible")) play(box); });
    box.addEventListener("blur", function () { stop(box); });

    // Tryck/klick (mobil): spela eller pausa
    box.addEventListener("click", function () {
      if (!isTouch) return;
      if (box.classList.contains("is-playing")) stop(box); else play(box);
    });
    // Enter/mellanslag fungerar också (tillgänglighet)
    box.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (box.classList.contains("is-playing")) stop(box); else play(box);
      }
    });
  });

  // Scrollar man bort från filmerna: pausa allt (sparar batteri)
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (!en.isIntersecting) stop(en.target); });
    }, { threshold: 0.1 });
    boxes.forEach(function (b) { io.observe(b); });
  }
})();
