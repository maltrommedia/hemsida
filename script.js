// =====================================================================
// Maltrom Media – funktioner (script.js)
//
// Du behöver normalt inte ändra något här. Dina uppgifter ändrar du i config.js
// och de engelska texterna i lang.js.
//
// Den här filen gör fyra saker:
//   1. Fyller i uppgifter från config.js (e-post, telefon, org.nr, siffror, sociala medier).
//   2. Språkknappen SV/EN (använder texterna i lang.js).
//   3. Knapparna "Beställ" på priskorten väljer rätt paket i formuläret.
//   4. Beställningsformuläret (kontroll av fälten och skickning).
// =====================================================================

// =====================================================================
// Maltrom Media – funktioner (script.js)
//
// Du behöver normalt inte ändra något här. Dina uppgifter ändrar du i config.js
// och de engelska texterna i lang.js.
//
// Den här filen gör fyra saker:
//   1. Fyller i uppgifter från config.js (e-post, telefon, org.nr, siffror, sociala medier).
//   2. Språkknappen SV/EN (använder texterna i lang.js).
//   3. Knapparna "Beställ" på priskorten väljer rätt paket i formuläret.
//   4. Beställningsformuläret (kontroll av fälten och skickning).
// =====================================================================

(function () {
  "use strict";

  var cfg = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : {};
  var en = typeof EN_TEXT !== "undefined" ? EN_TEXT : {};
  var lang = "sv";

  // ---------- 1. Uppgifter från config.js ----------
  function fillConfig() {
    // Siffror (t.ex. antal personer per dag)
    document.querySelectorAll("[data-stat]").forEach(function (el) {
      var value = cfg.stats && cfg.stats[el.getAttribute("data-stat")];
      if (value) el.textContent = value;
      el.classList.toggle("is-placeholder", /\[.*\]/.test(el.textContent));
    });

    // Org.nummer (tomt i config.js = raden döljs)
    document.querySelectorAll("[data-config='orgNr']").forEach(function (el) {
      if (cfg.orgNr) el.textContent = cfg.orgNr;
      var row = el.closest("[data-org-row]");
      if (row) row.hidden = !cfg.orgNr;
    });

    // Länkar: e-post, telefon, Instagram, TikTok
    document.querySelectorAll("[data-link]").forEach(function (el) {
      var kind = el.getAttribute("data-link");
      if (kind === "email" && cfg.email) {
        var subject = el.getAttribute("data-subject-" + lang);
        var body = el.getAttribute("data-body-" + lang);
        var href = "mailto:" + cfg.email;
        var parts = [];
        if (subject) parts.push("subject=" + encodeURIComponent(subject));
        if (body) parts.push("body=" + encodeURIComponent(decodeURIComponent(body))); // %0A i HTML = radbrytning
        if (parts.length) href += "?" + parts.join("&");
        el.setAttribute("href", href);
        if (el.getAttribute("data-text") === "email") el.textContent = cfg.email;
      }
      if (kind === "phone" && cfg.phone) {
        el.setAttribute("href", "tel:" + cfg.phone);
        if (el.getAttribute("data-text") === "phoneDisplay") el.textContent = cfg.phoneDisplay || cfg.phone;
      }
      if (kind === "instagram" && cfg.instagram) el.setAttribute("href", cfg.instagram);
      if (kind === "tiktok" && cfg.tiktok) el.setAttribute("href", cfg.tiktok);
    });
  }

  // ---------- 2. Språkknapp (SV / EN) ----------
  function applyLanguage(next) {
    lang = next;
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.getAttribute("data-sv") === null) el.setAttribute("data-sv", el.innerHTML);
      var key = el.getAttribute("data-i18n");
      var text = lang === "en" && en[key] !== undefined ? en[key] : el.getAttribute("data-sv");
      if (el.tagName === "TITLE") el.textContent = text;
      else el.innerHTML = text;
    });

    var btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = lang === "en" ? "SV" : "EN";

    fillConfig(); // texterna byttes ut, så fyll i uppgifterna igen
    try { localStorage.setItem("maltrom-lang", lang); } catch (e) { /* ignoreras */ }
  }

  var saved = "sv";
  try { saved = localStorage.getItem("maltrom-lang") || "sv"; } catch (e) { /* ignoreras */ }
  var toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      applyLanguage(lang === "sv" ? "en" : "sv");
    });
  }
  applyLanguage(saved === "en" ? "en" : "sv");

  // ---------- 3 + 4. Beställningsformuläret ----------
  var form = document.getElementById("order-form");
  var status = document.getElementById("form-status");
  var select = document.getElementById("paket");
  if (!form) return;

  // Meddelanden i formuläret. Ändra texten här om du vill.
  var MSG = {
    sv: {
      fill: "Fyll i namn, e-postadress och välj ett paket.",
      email: "E-postadressen ser inte rätt ut.",
      sending: "Skickar…",
      thanks: "Tack! Vi har fått din beställning och återkommer med en faktura.",
      fail: "Det gick inte att skicka. Mejla oss på ",
      failEnd: " i stället.",
      mail: "Ditt e-postprogram öppnas med beställningen. Tryck på skicka där.",
      subject: "Beställning – ",
      name: "Namn eller företagsnamn: ",
      mailAddr: "E-postadress: ",
      pkg: "Paket: ",
    },
    en: {
      fill: "Enter your name, email address and choose a package.",
      email: "The email address does not look right.",
      sending: "Sending…",
      thanks: "Thank you! We have received your order and will get back to you with an invoice.",
      fail: "Could not send. Please email us at ",
      failEnd: " instead.",
      mail: "Your email program opens with the order. Press send there.",
      subject: "Order – ",
      name: "Name or company name: ",
      mailAddr: "Email address: ",
      pkg: "Package: ",
    },
  };

  // Knapparna "Beställ" på priskorten väljer paket i formuläret
  document.querySelectorAll("[data-package]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      select.value = btn.getAttribute("data-package");
    });
  });

  function setStatus(text, kind) {
    status.textContent = text;
    status.className = "form-status" + (kind ? " " + kind : "");
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    var m = MSG[lang];

    var namn = form.namn.value.trim();
    var epost = form.epost.value.trim();
    var paket = form.paket.value;

    if (!namn || !epost || !paket) { setStatus(m.fill, "err"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(epost)) { setStatus(m.email, "err"); return; }

    var endpoint = cfg.formEndpoint;
    var toEmail = cfg.email || "";

    if (endpoint) {
      setStatus(m.sending);
      try {
        var response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          // "email" gör att du kan svara kunden direkt från Formspree-mejlet, "_subject" blir mejlets ämnesrad
          body: JSON.stringify({ namn: namn, epost: epost, email: epost, paket: paket, _subject: m.subject + paket }),
        });
        if (!response.ok) throw new Error("fel");
        form.reset();
        setStatus(m.thanks, "ok");
      } catch (err) {
        setStatus(m.fail + toEmail + m.failEnd, "err");
      }
      return;
    }

    // Reservlösning utan formulärtjänst: öppna e-postprogrammet
    var body = m.name + namn + "\n" + m.mailAddr + epost + "\n" + m.pkg + paket + "\n";
    window.location.href =
      "mailto:" + toEmail +
      "?subject=" + encodeURIComponent(m.subject + paket) +
      "&body=" + encodeURIComponent(body);
    setStatus(m.mail, "ok");
  });
})();