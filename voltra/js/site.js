/* =====================================================================
   VOLTRA — small site behaviours (menu, sticky button, reveals,
   "from" prices, demo contact form). No libraries.
   ===================================================================== */
(function () {
  "use strict";
  var I18N = window.VoltraI18n;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var page = document.body.getAttribute("data-page");

  /* Current page in the nav */
  document.querySelectorAll(".nav a[data-page]").forEach(function (a) {
    if (a.getAttribute("data-page") === page) a.setAttribute("aria-current", "page");
  });

  /* Mobile menu */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") !== "true";
      menuBtn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
      if (open) nav.querySelector("a").focus();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  /* Header border once scrolled */
  var header = document.querySelector(".site-header");
  var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* "Get my price" links: on the home page, jump to the quote and focus it */
  var quote = document.getElementById("quote");
  function focusQuote() {
    if (!quote) return;
    quote.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    var visible = quote.querySelector(".q-step:not([hidden]) .q-legend");
    if (visible) setTimeout(function () { visible.focus({ preventScroll: true }); }, reduceMotion ? 0 : 450);
  }
  document.querySelectorAll("[data-quote-link]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (!quote) return;
      e.preventDefault();
      if (nav) { nav.classList.remove("open"); menuBtn && menuBtn.setAttribute("aria-expanded", "false"); }
      history.replaceState(null, "", "#quote");
      focusQuote();
    });
  });
  if (quote && location.hash === "#quote") setTimeout(focusQuote, 100);

  /* Sticky mobile button: hidden while another "Get my price" button or the quote card is on screen */
  var sticky = document.getElementById("sticky-cta");
  if (sticky && "IntersectionObserver" in window) {
    var targets = [quote, document.querySelector(".hero-ctas"), document.querySelector(".cta-band"), document.querySelector(".site-footer")].filter(Boolean);
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.isIntersecting ? visible.add(en.target) : visible.delete(en.target); });
      sticky.classList.toggle("is-hidden", visible.size > 0);
    }, { threshold: 0.15 });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* Reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Money shown in the page: "from" prices and case-study figures */
  function renderMoney() {
    document.querySelectorAll("[data-from]").forEach(function (el) {
      el.textContent = I18N.money(window.VoltraQuote.fromPrice(el.getAttribute("data-from"), I18N.lang));
    });
    document.querySelectorAll("[data-gbp]").forEach(function (el) {
      var v = Number(el.getAttribute(I18N.lang === "ro" ? "data-mdl" : "data-gbp"));
      el.innerHTML = I18N.money(v) + (el.hasAttribute("data-per") ? I18N.t("per_" + el.getAttribute("data-per")) : "");
    });
  }
  renderMoney();
  I18N.onChange(renderMoney);

  /* Demo contact form: checks the fields, sends nothing */
  var cform = document.getElementById("contact-form");
  if (cform) {
    var status = document.getElementById("contact-status");
    cform.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = cform.querySelector("#c-name"), reach = cform.querySelector("#c-reach"), msg = cform.querySelector("#c-msg");
      [name, reach, msg].forEach(function (el) { el.removeAttribute("aria-invalid"); });
      var bad = [name, reach, msg].filter(function (el) { return !el.value.trim(); });
      if (bad.length) {
        bad.forEach(function (el) { el.setAttribute("aria-invalid", "true"); });
        status.className = "form-status q-error";
        status.textContent = I18N.t("contactMissing");
        bad[0].focus();
        return;
      }
      status.className = "form-status demo-flag";
      status.textContent = I18N.t("contactDone");
      cform.reset();
    });
  }
})();
