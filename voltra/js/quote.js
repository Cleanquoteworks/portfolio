/* =====================================================================
   VOLTRA — quote logic (estimate) and the 4-step quote flow (UI)
   ---------------------------------------------------------------------
   Prices live in js/config.js. Words live in js/i18n.js.
   This file only does the maths and moves between steps.
   Nothing is sent anywhere: the "booking" stays in the browser.
   ===================================================================== */
(function () {
  "use strict";
  var CFG = window.VOLTRA_CONFIG;
  var I18N = window.VoltraI18n;

  /* ---------------- The maths ---------------- */

  function roundTo(n, step) { return Math.round(n / step) * step; }

  /**
   * estimate(answers, lang)
   * answers: { product, property, parking, roof, fuse }
   * returns: { low, high, mid, yearly, paybackYears, kwp, notes[] }
   */
  function estimate(a, lang) {
    var m = CFG.markets[lang] || CFG.markets.en;
    var wantsCharger = a.product === "charger" || a.product === "both";
    var wantsSolar = a.product === "solar" || a.product === "both";
    var notes = [];
    var price = 0, yearly = 0, kwp = 0;

    if (wantsCharger) {
      price += m.charger.base
        + (m.charger.cable[a.fuse] || 0)
        + (m.charger.parking[a.parking] || 0)
        + (m.charger.property[a.property] || 0);
      yearly += m.savings.evKwhPerYear * (m.savings.publicPrice - m.savings.homeOffPeakPrice);
      if (a.parking === "street") notes.push("noteStreet");
      if (a.property === "flat") notes.push("noteFlatCharger");
    }

    if (wantsSolar) {
      kwp = m.solar.kwpByProperty[a.property] || 4;
      price += m.solar.fixed
        + kwp * m.solar.pricePerKwp
        + (m.solar.cable[a.fuse] || 0)
        + (m.solar.roof[a.roof] || 0);
      var kwh = kwp * m.savings.yieldPerKwp * (m.savings.roofFactor[a.roof] || 1);
      var selfUse = a.product === "both" ? m.savings.selfUseWithCharger : m.savings.selfUse;
      yearly += kwh * (selfUse * m.savings.importPrice + (1 - selfUse) * m.savings.exportPrice);
      if (a.roof === "north") notes.push("noteNorth");
      if (a.property === "flat") notes.push("noteFlatSolar");
    }

    if (a.product === "both") price = price * (1 - m.bundleDiscount);

    var low = roundTo(price * (1 - m.range.low), m.roundTo);
    var high = roundTo(price * (1 + m.range.high), m.roundTo);
    var mid = (low + high) / 2;
    yearly = roundTo(yearly, lang === "ro" ? 50 : 5);

    return {
      low: low, high: high, mid: mid, kwp: kwp,
      yearly: yearly,
      paybackYears: yearly > 0 ? mid / yearly : null,
      notes: notes
    };
  }

  /* Lowest "from" price for a product (used on the home page cards). */
  function fromPrice(product, lang) {
    var e = estimate({ product: product, property: "terraced", parking: "driveway", roof: "south", fuse: "near" }, lang);
    if (product === "charger") {
      e = estimate({ product: product, property: "detached", parking: "driveway", roof: "south", fuse: "near" }, lang);
    }
    return e.low;
  }

  /* First date that matches a survey slot, at least `leadDays` ahead. */
  function nextSlotDate(slotKey) {
    var slot = CFG.survey.slots[slotKey];
    if (!slot) return null;
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + CFG.survey.leadDays);
    for (var i = 0; i < 14; i++) {
      if (slot.days.indexOf(d.getDay()) !== -1) return d;
      d.setDate(d.getDate() + 1);
    }
    return null;
  }

  window.VoltraQuote = { estimate: estimate, fromPrice: fromPrice, nextSlotDate: nextSlotDate };

  /* ---------------- The flow (home page only) ---------------- */

  var form = document.getElementById("quote");
  if (!form) return;

  var t = I18N.t, money = I18N.money;
  var steps = Array.prototype.slice.call(form.querySelectorAll(".q-step"));
  var bars = form.querySelectorAll(".progress span");
  var countEl = document.getElementById("q-count");
  var resultEl = document.getElementById("q-result");
  var doneEl = document.getElementById("q-done");
  var slotDateEl = document.getElementById("slot-date");
  var miniLabel = document.getElementById("mini-label");
  var miniValue = document.getElementById("mini-value");
  var miniBars = document.querySelectorAll(".mini-savings .bars i");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = 1;
  var lastBooking = null;

  function answers() {
    var fd = new FormData(form);
    return {
      product: fd.get("product"), property: fd.get("property"), parking: fd.get("parking"),
      roof: fd.get("roof"), fuse: fd.get("fuse"), slot: fd.get("slot"),
      name: (fd.get("name") || "").trim(), phone: (fd.get("phone") || "").trim(), email: (fd.get("email") || "").trim()
    };
  }

  function needs(product) {
    return {
      parking: product === "charger" || product === "both",
      roof: product === "solar" || product === "both"
    };
  }

  /* Show only the step-2 questions that fit the chosen product */
  function syncStep2() {
    var p = answers().product;
    form.querySelectorAll("[data-for]").forEach(function (g) {
      g.hidden = !p || g.getAttribute("data-for").split(" ").indexOf(p) === -1;
    });
  }

  function setError(stepEl, msg) {
    var el = stepEl.querySelector("[data-error]");
    if (el) el.textContent = msg || "";
  }

  function validate(step) {
    var a = answers(), stepEl = steps[step - 1], missing = [];
    if (step === 1 && !a.product) { setError(stepEl, t("errProduct")); return false; }
    if (step === 2) {
      var n = needs(a.product);
      if (!a.property) missing.push(t("errProperty"));
      if (n.parking && !a.parking) missing.push(t("errParking"));
      if (n.roof && !a.roof) missing.push(t("errRoof"));
      if (!a.fuse) missing.push(t("errFuse"));
      if (missing.length) { setError(stepEl, t("errStep2") + " " + missing.join(", ") + "."); return false; }
    }
    if (step === 4) {
      var nameEl = form.querySelector("#q-name"), phoneEl = form.querySelector("#q-phone"), emailEl = form.querySelector("#q-email");
      [nameEl, phoneEl, emailEl].forEach(function (el) { el.removeAttribute("aria-invalid"); });
      var phoneOk = a.phone.replace(/\D/g, "").length >= 7;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email);
      if (!a.slot) { setError(stepEl, t("errSlot")); return false; }
      if (!a.name) { nameEl.setAttribute("aria-invalid", "true"); setError(stepEl, t("errName")); nameEl.focus(); return false; }
      if (!a.phone && !a.email) { phoneEl.setAttribute("aria-invalid", "true"); setError(stepEl, t("errContact")); phoneEl.focus(); return false; }
      if (a.phone && !phoneOk) { phoneEl.setAttribute("aria-invalid", "true"); setError(stepEl, t("errPhone")); phoneEl.focus(); return false; }
      if (a.email && !emailOk) { emailEl.setAttribute("aria-invalid", "true"); setError(stepEl, t("errEmail")); emailEl.focus(); return false; }
    }
    setError(stepEl, "");
    return true;
  }

  function fmtYears(y) {
    if (y == null) return "–";
    if (y < 1) return t("paybackMonths", { n: Math.max(1, Math.round(y * 12)) });
    return t("paybackYears", { n: (Math.round(y * 10) / 10).toLocaleString(I18N.lang === "ro" ? "ro-MD" : "en-GB") });
  }

  function summaryLine(a) {
    var parts = [t("product_" + a.product), t("property_" + a.property)];
    var n = needs(a.product);
    if (n.parking && a.parking) parts.push(t("parking_" + a.parking));
    if (n.roof && a.roof) parts.push(t("roof_" + a.roof));
    if (a.fuse) parts.push(t("fuse_" + a.fuse));
    return parts.join(" · ");
  }

  function timelineText(product) {
    var tl = CFG.timeline[product];
    return t("timeline", { survey: tl.surveyDays, weeks: tl.leadWeeks, install: tl.installTime[I18N.lang] || tl.installTime.en });
  }

  function renderResult() {
    var a = answers();
    if (!a.product || !a.property || !a.fuse) return;
    var e = estimate(a, I18N.lang);
    var notes = e.notes.map(function (k) {
      return '<p class="q-note"><span aria-hidden="true">!</span><span>' + t(k) + "</span></p>";
    }).join("");
    var sizeLine = e.kwp ? " · " + t("systemSize", { kwp: e.kwp.toLocaleString(I18N.lang === "ro" ? "ro-MD" : "en-GB") }) : "";
    resultEl.innerHTML =
      '<div class="price-card">' +
        '<p class="price-label">' + t("priceLabel") + "</p>" +
        '<p class="price-range">' + money(e.low) + '<span class="to">–</span>' + money(e.high) + "</p>" +
        '<p class="price-sub">' + summaryLine(a) + sizeLine + "</p>" +
      "</div>" +
      '<dl class="stats">' +
        '<div class="stat"><dt>' + t("yearlySavings") + "</dt><dd>" + money(e.yearly) + "</dd></div>" +
        '<div class="stat"><dt>' + t("payback") + "</dt><dd>" + fmtYears(e.paybackYears) + "</dd></div>" +
        '<div class="stat wide"><dt>' + t("timelineLabel") + "</dt><dd>" + timelineText(a.product) + "</dd></div>" +
      "</dl>" + notes +
      '<p class="assumptions">' + t("assumptions_" + a.product) + "</p>";
    updateMini(e, true);
  }

  function updateMini(e, isYours) {
    if (!miniValue) return;
    miniLabel.textContent = isYours ? t("miniYours") : t("miniExample");
    miniValue.innerHTML = money(e.yearly) + "<small>" + t("perYear") + "</small>";
    var max = e.yearly * miniBars.length;
    miniBars.forEach(function (b, i) { b.style.height = Math.max(12, ((e.yearly * (i + 1)) / max) * 100) + "%"; });
  }

  function exampleMini() {
    updateMini(estimate({ product: "charger", property: "semi", parking: "driveway", roof: "south", fuse: "near" }, I18N.lang), false);
  }

  function renderSlotTexts() {
    form.querySelectorAll("[data-slot-hours]").forEach(function (el) {
      el.textContent = CFG.survey.slots[el.getAttribute("data-slot-hours")].hours;
    });
    var a = answers();
    if (!a.slot) { slotDateEl.textContent = ""; return; }
    var d = nextSlotDate(a.slot);
    slotDateEl.textContent = d ? t("firstSlot", { date: formatDate(d) }) : "";
  }

  function formatDate(d) {
    return d.toLocaleDateString(I18N.lang === "ro" ? "ro-MD" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
  }

  function renderDone() {
    if (!lastBooking) return;
    var a = lastBooking.answers, e = estimate(a, I18N.lang);
    var d = nextSlotDate(a.slot);
    var contact = [a.phone, a.email].filter(Boolean).join(" · ");
    var rows = [
      [t("ref"), lastBooking.ref],
      [t("doneProduct"), t("product_" + a.product)],
      [t("donePrice"), money(e.low) + " – " + money(e.high)],
      [t("doneSlot"), t("slot_" + a.slot) + (d ? ", " + formatDate(d) : "")],
      [t("doneName"), escapeHtml(a.name)],
      [t("doneContact"), escapeHtml(contact)]
    ];
    doneEl.innerHTML =
      '<span class="done-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' +
      '<p class="q-legend" tabindex="-1">' + t("doneTitle") + "</p>" +
      '<p class="q-hint">' + t("doneHint") + "</p>" +
      '<dl class="summary">' + rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>" +
      '<p class="demo-flag"><span aria-hidden="true">ⓘ</span><span>' + t("demoFlag") + "</span></p>" +
      '<div class="q-actions"><button class="btn btn-ghost" type="button" data-restart>' + t("restart") + "</button></div>";
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  function go(to, focus) {
    var from = current;
    if (to === from) return;
    var back = to < from;
    steps[from - 1].hidden = true;
    var el = steps[to - 1];
    el.hidden = false;
    el.classList.remove("enter", "enter-back");
    if (!reduceMotion) { void el.offsetWidth; el.classList.add(back ? "enter-back" : "enter"); }
    current = to;
    bars.forEach(function (b, i) { b.classList.toggle("done", i < Math.min(to, 4)); });
    countEl.textContent = to <= 4 ? t("stepCount", { n: to }) : t("stepDone");
    if (to === 2) syncStep2();
    if (to === 3) renderResult();
    if (to === 4) renderSlotTexts();
    if (to === 5) renderDone();
    if (focus !== false) focusStep();
  }

  function focusStep() {
    var title = steps[current - 1].querySelector(".q-legend");
    if (title) title.focus({ preventScroll: true });
    var r = form.getBoundingClientRect();
    if (r.top < 70 || r.top > window.innerHeight * 0.6) {
      form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }

  form.addEventListener("click", function (ev) {
    if (ev.target.closest("[data-next]")) { if (validate(current)) go(current + 1); }
    else if (ev.target.closest("[data-back]")) { go(current - 1); }
    else if (ev.target.closest("[data-restart]")) {
      form.reset(); lastBooking = null; exampleMini(); go(1);
    }
  });

  form.addEventListener("change", function (ev) {
    if (ev.target.name === "product") syncStep2();
    if (ev.target.name === "slot") renderSlotTexts();
    if (ev.target.type === "radio") setError(steps[current - 1], "");
  });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (current < 4) { if (validate(current)) go(current + 1); return; }
    if (current === 4 && validate(4)) {
      /* DEMO ONLY: in a live site you would POST `lastBooking` to a form backend here. */
      lastBooking = {
        ref: "VLT-" + Math.floor(1000 + Math.random() * 9000),
        answers: answers(),
        quote: estimate(answers(), I18N.lang),
        language: I18N.lang,
        createdAt: new Date().toISOString()
      };
      go(5);
    }
  });

  /* Re-draw anything with words or money when the language changes */
  I18N.onChange(function () {
    countEl.textContent = current <= 4 ? t("stepCount", { n: current }) : t("stepDone");
    if (current === 3) renderResult();
    if (current === 4) renderSlotTexts();
    if (current === 5) renderDone();
    var a = answers();
    if (current >= 3 && a.product && a.property && a.fuse) updateMini(estimate(a, I18N.lang), true);
    else exampleMini();
  });

  countEl.textContent = t("stepCount", { n: 1 });
  renderSlotTexts();
  exampleMini();
})();
