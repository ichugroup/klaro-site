/* Klaro — vanilla JS: scroll reveal, nav state, lead form, WhatsApp prefill.
   No dependencies. Shared by index.html (EN) and es.html (ES) via data-lang. */
(function () {
  "use strict";

  var LANG = document.documentElement.getAttribute("lang") || "en";
  var WA_NUMBER = "51999999999"; // TODO: replace placeholder +51 999 999 999 with the real WhatsApp business number
  var CONTACT_EMAIL = "hello@getklaro.com"; // TODO: replace with real inbox

  /* ---------- sticky nav background on scroll ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 12) nav.classList.add("nav-solid");
    else nav.classList.remove("nav-solid");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu toggle ---------- */
  var burger = document.getElementById("burger");
  var mobileMenu = document.getElementById("mobile-menu");
  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("hidden") === false;
      burger.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { mobileMenu.classList.add("hidden"); });
    });
  }

  /* ---------- scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- lead form ---------- */
  var form = document.getElementById("lead-form");
  if (!form) return;

  var t = {
    en: {
      reqName: "Please tell us your name.",
      reqBiz: "What's your business?",
      reqContact: "Add a WhatsApp number or email so we can reply.",
      badContact: "That doesn't look like a valid phone or email.",
      reqNeed: "Tell us briefly what you need.",
      success: "Thanks — opening WhatsApp now. If it doesn't open, email us at " + CONTACT_EMAIL + ".",
      waIntro: "Hi Klaro! I'd like a quote.",
    },
    es: {
      reqName: "Por favor, dinos tu nombre.",
      reqBiz: "¿Cuál es tu negocio?",
      reqContact: "Agrega un número de WhatsApp o correo para responderte.",
      badContact: "Eso no parece un teléfono o correo válido.",
      reqNeed: "Cuéntanos brevemente qué necesitas.",
      success: "¡Gracias! Abriendo WhatsApp. Si no abre, escríbenos a " + CONTACT_EMAIL + ".",
      waIntro: "¡Hola Klaro! Quisiera una cotización.",
    },
  };
  var L = t[LANG] || t.en;

  function showError(field, msg) {
    var input = form.querySelector('[name="' + field + '"]');
    var err = form.querySelector('[data-error-for="' + field + '"]');
    if (input) input.classList.add("form-error");
    if (err) { err.textContent = msg; err.classList.remove("hidden"); }
  }
  function clearErrors() {
    form.querySelectorAll(".form-error").forEach(function (i) { i.classList.remove("form-error"); });
    form.querySelectorAll("[data-error-for]").forEach(function (e) { e.classList.add("hidden"); e.textContent = ""; });
  }
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function isPhone(v) { return /^[+()\-\s\d]{6,}$/.test(v); }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    clearErrors();

    var data = {
      name: (form.name.value || "").trim(),
      business: (form.business.value || "").trim(),
      contact: (form.contact.value || "").trim(),
      need: (form.need.value || "").trim(),
    };

    var ok = true;
    if (!data.name) { showError("name", L.reqName); ok = false; }
    if (!data.business) { showError("business", L.reqBiz); ok = false; }
    if (!data.contact) { showError("contact", L.reqContact); ok = false; }
    else if (!isEmail(data.contact) && !isPhone(data.contact)) { showError("contact", L.badContact); ok = false; }
    if (!data.need) { showError("need", L.reqNeed); ok = false; }
    if (!ok) {
      var first = form.querySelector(".form-error");
      if (first) first.focus();
      return;
    }

    /* ----- TODO: wire a real CRM / webhook here -----
       Send `data` to your backend before opening WhatsApp, e.g.:
       fetch("https://your-endpoint.example/webhook/klaro-lead", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(Object.assign({ source: "getklaro.com", lang: LANG }, data))
       }).catch(function(){}); // fail-open so the lead never loses WhatsApp handoff
    -------------------------------------------------- */

    var msg =
      L.waIntro + "\n\n" +
      "Name / Nombre: " + data.name + "\n" +
      "Business / Negocio: " + data.business + "\n" +
      "Contact: " + data.contact + "\n" +
      "Need / Necesidad: " + data.need;

    var waUrl = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    var mailUrl = "mailto:" + CONTACT_EMAIL + "?subject=" +
      encodeURIComponent("New lead — " + data.business) +
      "&body=" + encodeURIComponent(msg);

    var ok2 = document.getElementById("form-success");
    if (ok2) {
      ok2.textContent = L.success;
      ok2.classList.remove("hidden");
    }
    // mailto fallback link for users without WhatsApp
    var fb = document.getElementById("mail-fallback");
    if (fb) { fb.href = mailUrl; fb.classList.remove("hidden"); }

    form.reset();
    window.open(waUrl, "_blank", "noopener");
  });
})();

/* ===== Recent-work category filter ===== */
(function () {
  var pills = document.querySelectorAll(".work-pill");
  var items = document.querySelectorAll(".work-item");
  if (!pills.length) return;
  pills.forEach(function (p) {
    p.addEventListener("click", function () {
      var f = p.getAttribute("data-filter");
      pills.forEach(function (x) { x.classList.toggle("is-active", x === p); });
      items.forEach(function (it) {
        var show = f === "all" || it.getAttribute("data-cat") === f;
        it.classList.toggle("is-hidden", !show);
      });
    });
  });
})();
