/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE TRADING & DISTRIBUTION — page builder
   ---------------------------------------------------------------------
   Builds the category cards, the detail panel, the process rails and
   the quote form from your data.

   You should not need to edit this file.
   To change contact details, categories or wording, edit content.js.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var CFG = window.ZONE_CONFIG || {};
  var DISPLAY_PHONE = CFG.DISPLAY_PHONE || "";
  var CALL_PHONE    = CFG.CALL_PHONE || "";
  var EMAIL         = CFG.EMAIL || "";
  var categories    = CFG.categories || [];
  var T             = CFG.TEXT || {};

  var activeFilter = "all";
  var lastFocused = null;

  /* A category maps onto one of the choices in the quote form. Where the
     wording differs, it is bridged here rather than in your content file. */
  /* ZONE GROUP i18n: keys and values follow the visitor's language, so the
     bridge works the same way on the English version of the page. */
  var QUOTE_MAP = {};
  QUOTE_MAP[zgT("Aksesorë & komponentë")] = zgT("Furnizim me shumicë");
  QUOTE_MAP[zgT("Furnizim projektesh")]   = zgT("Furnizim projekti");

  /* Segment names drive the badge colour. Kept as a lookup so adding a
     segment is a one-line change, not a hunt through the CSS. */
  var SEGMENT_CLASS = {
    "Teknologji": "",
    "Industri":   "--industri",
    "Furnizim":   "--furnizim"
  };

  var PLACEHOLDER =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
        '<defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#151B24"/>' +
          '<stop offset="100%" stop-color="#0C1118"/>' +
        '</linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#p)"/>' +
        '<rect x="150" y="112" width="100" height="76" rx="6" fill="none" ' +
          'stroke="#5E80BC" stroke-width="2.2" opacity="0.8"/>' +
        '<path d="M150 138 H250 M200 112 V188" fill="none" stroke="#5E80BC" ' +
          'stroke-width="1.4" opacity="0.45"/>' +
        '<path d="M96 226 H304" fill="none" stroke="#D5A65B" stroke-width="1.4" ' +
          'stroke-dasharray="8 9" opacity="0.5"/>' +
        '<text x="200" y="262" font-family="monospace" font-size="12" fill="#D5A65B" ' +
          'text-anchor="middle" opacity="0.6">' + (T.shtoFoto || "SHTO FOTO") + '</text>' +
      '</svg>'
    );

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function attachImage(img, src) {
    img.src = src || PLACEHOLDER;
    img.onerror = function () {
      this.onerror = null;
      this.src = PLACEHOLDER;
    };
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* -----------------------------------------------------------------
     Site-wide details: phone, email, counts
     ----------------------------------------------------------------- */
  function fillSiteDetails() {
    var telLinks = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < telLinks.length; i++) {
      telLinks[i].setAttribute("href", "tel:" + CALL_PHONE);
    }
    var mailLinks = document.querySelectorAll('a[href="mailto:EMAIL_ADDRESS"]');
    for (var m = 0; m < mailLinks.length; m++) {
      mailLinks[m].setAttribute("href", "mailto:" + EMAIL);
    }

    setText("topbarPhone", DISPLAY_PHONE);
    setText("footerPhone", DISPLAY_PHONE);
    setText("quotePhone", DISPLAY_PHONE);
    setText("footerEmail", EMAIL);
    setText("quoteEmail", EMAIL);
    setText("heroCount", pad2(categories.length));
    setText("heroCity", (CFG.CITY || "") + ", " + (CFG.COUNTRY || ""));
    setText("footerCity", (CFG.CITY || "") + ", " + (CFG.COUNTRY || ""));
    setText("footerUpdated", zgT("Përditësuar: ") + (CFG.LAST_UPDATED || "—"));
  }

  /* -----------------------------------------------------------------
     Category cards
     ----------------------------------------------------------------- */
  function buildCard(item, index, position) {
    var card = document.createElement("article");
    card.className = "card surface";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", (T.shikoDetajet || "Shiko detajet për") + " " + item.title);
    // Cards in a row arrive one after another, not all at once
    card.setAttribute("data-delay", String(position % 3));

    var segClass = "card__segment" + (SEGMENT_CLASS[item.segment] !== undefined
      ? (SEGMENT_CLASS[item.segment] ? " card__segment" + SEGMENT_CLASS[item.segment] : "")
      : "");

    var modes = "";
    for (var k = 0; k < (item.modes || []).length; k++) {
      var gold = item.modes[k] === "Projekt" ? " tag--gold" : "";
      modes += '<span class="tag' + gold + '">' + esc(item.modes[k]) + "</span>";
    }

    var count = (item.items || []).length;

    card.innerHTML =
      '<figure class="card__figure">' +
        '<img class="card__photo" alt="' + esc(item.title) + '" loading="lazy">' +
        '<span class="card__sweep" aria-hidden="true"></span>' +
        '<span class="card__code">' + esc(item.code) + "</span>" +
        '<span class="' + segClass + '">' + esc(item.segment) + "</span>" +
      "</figure>" +
      '<div class="card__body">' +
        '<h3 class="card__title">' + esc(item.title) + "</h3>" +
        '<p class="card__tagline">' + esc(item.tagline || "") + "</p>" +
        '<div class="card__meta">' +
          '<span class="card__modes">' + modes + "</span>" +
          '<span class="card__count">' + count + " " + esc(T.njesiaGrupe || "grupe produktesh") + "</span>" +
        "</div>" +
        '<p class="card__summary">' + esc(item.summary || "") + "</p>" +
        '<div class="card__actions">' +
          '<button class="card__quote" type="button">' + esc(T.butoniOferte || "Kërko ofertë") + "</button>" +
          '<button class="card__more" type="button">' + esc(T.butoniDetajet || "Detajet") + "</button>" +
        "</div>" +
      "</div>";

    attachImage(card.querySelector(".card__photo"), item.image);

    card.querySelector(".card__quote").addEventListener("click", function (event) {
      event.stopPropagation();
      goToQuote(item.title);
    });

    card.addEventListener("click", function (event) {
      if (event.target.closest(".card__quote")) return;
      lastFocused = card;
      openDetail(index);
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        lastFocused = card;
        openDetail(index);
      }
    });

    return card;
  }

  function renderGrid(animate) {
    var grid = document.getElementById("cardGrid");
    var count = document.getElementById("filterCount");
    if (!grid) return;
    grid.innerHTML = "";

    var visible = [];
    for (var i = 0; i < categories.length; i++) {
      if (activeFilter === "all" || categories[i].segment === activeFilter) visible.push(i);
    }

    if (count) {
      count.textContent = visible.length + " " +
        (visible.length === 1 ? (T.kategoriNjejes || "kategori") : (T.kategori || "kategori"));
    }

    if (!visible.length) {
      grid.innerHTML =
        '<p class="cards__empty">' + esc(T.bosh || "") + " " +
        esc(DISPLAY_PHONE) + " " + esc(T.boshFund || "") + "</p>";
      return;
    }

    for (var j = 0; j < visible.length; j++) {
      var card = buildCard(categories[visible[j]], visible[j], j);
      grid.appendChild(card);
      // On a filter change the new set loads straight in; on first paint
      // the scroll observer handles it.
      if (animate) {
        (function (el, delay) {
          setTimeout(function () { el.classList.add("is-in"); }, 40 + delay * 65);
        })(card, j);
      }
    }

    if (!animate && window.ZoneMotion && window.ZoneMotion.observe) {
      window.ZoneMotion.observe();
    }
  }

  function initFilters() {
    var buttons = document.querySelectorAll(".filter");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        if (this.classList.contains("is-active")) return;
        for (var k = 0; k < buttons.length; k++) buttons[k].classList.remove("is-active");
        this.classList.add("is-active");
        activeFilter = this.getAttribute("data-filter");

        var grid = document.getElementById("cardGrid");
        var cards = grid.querySelectorAll(".card");
        for (var c = 0; c < cards.length; c++) cards[c].classList.remove("is-in");

        setTimeout(function () { renderGrid(true); }, cards.length ? 220 : 0);
      });
    }
  }

  /* -----------------------------------------------------------------
     Detail panel
     ----------------------------------------------------------------- */
  function spec(label, value, accent) {
    return (
      '<div class="detail__spec">' +
        '<span class="detail__spec-label">' + esc(label) + "</span>" +
        '<span class="detail__spec-value' + (accent ? " detail__spec-value--accent" : "") + '">' +
          esc(value == null || value === "" ? "—" : value) +
        "</span>" +
      "</div>"
    );
  }

  function openDetail(index) {
    var item = categories[index];
    if (!item) return;

    var panel = document.getElementById("detail");
    var body = document.getElementById("detailBody");

    var list = "";
    if (item.items && item.items.length) {
      list = '<p class="detail__subhead">' + esc(T.grupetProduktesh || "Përfshin") +
        '</p><ul class="marks detail__list">';
      for (var i = 0; i < item.items.length; i++) {
        list += "<li>" + esc(item.items[i]) + "</li>";
      }
      list += "</ul>";
    }

    var clients = "";
    if (item.clients && item.clients.length) {
      clients = '<p class="detail__subhead">' + esc(T.perdoretNga || "Përdoret nga") +
        '</p><div class="detail__clients">';
      for (var c = 0; c < item.clients.length; c++) {
        clients += '<span class="chip">' + esc(item.clients[c]) + "</span>";
      }
      clients += "</div>";
    }

    var stampMod = SEGMENT_CLASS[item.segment];
    var stampClass = "detail__stamp" + (stampMod ? " detail__stamp" + stampMod : "");

    body.innerHTML =
      '<img class="detail__photo" alt="' + esc(item.title) + '">' +
      '<div class="detail__body">' +
        '<span class="' + stampClass + '">' + esc(item.segment) + "</span>" +
        '<h2 class="detail__title" id="detailTitle">' + esc(item.title) + "</h2>" +
        '<p class="detail__tagline">' + esc(item.tagline || "") + "</p>" +
        '<div class="detail__specs">' +
          spec(T.specKodi || "Kodi", item.code) +
          spec(T.specSegmenti || "Segmenti", item.segment) +
          spec(T.specModeli || "Modeli", (item.modes || []).join(" · "), true) +
          spec(T.specGrupet || "Grupe", (item.items || []).length) +
        "</div>" +
        '<p class="detail__text">' + esc(item.details || item.summary || "") + "</p>" +
        list +
        clients +
        '<div class="detail__actions">' +
          '<button class="btn btn--primary" type="button" id="detailQuote">' +
            '<span class="btn__sweep" aria-hidden="true"></span>' +
            esc(T.butoniOfertaKateg || "Kërko ofertë") +
          "</button>" +
          '<a class="btn btn--secondary" href="tel:' + esc(CALL_PHONE) + '">' +
            '<span class="btn__sweep" aria-hidden="true"></span>' +
            esc(T.butoniTelefono || "Telefono") + " " + esc(DISPLAY_PHONE) +
          "</a>" +
        "</div>" +
        '<p class="detail__callnote">' + esc(T.shenimiThirrjes || "") + " " + esc(item.title) + "</p>" +
      "</div>";

    attachImage(body.querySelector(".detail__photo"), item.image);

    var quoteBtn = document.getElementById("detailQuote");
    if (quoteBtn) {
      quoteBtn.addEventListener("click", function () {
        closeDetail();
        goToQuote(item.title);
      });
    }

    panel.hidden = false;
    document.body.classList.add("is-locked");
    body.scrollTop = 0;

    var closeBtn = panel.querySelector(".detail__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    var panel = document.getElementById("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  function initDetail() {
    var panel = document.getElementById("detail");
    if (!panel) return;
    panel.addEventListener("click", function (event) {
      if (event.target.hasAttribute("data-close")) closeDetail();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDetail();
    });
  }

  /* -----------------------------------------------------------------
     Process, flows, reasons, how-it-works, footer links
     ----------------------------------------------------------------- */
  function buildProcess() {
    var host = document.getElementById("processSteps");
    if (!host) return;
    var steps = CFG.processSteps || [];
    var html = "";
    for (var i = 0; i < steps.length; i++) {
      html +=
        '<li class="step">' +
          '<span class="step__dot">' + pad2(i + 1) + "</span>" +
          '<h3 class="step__title">' + esc(steps[i].title) + "</h3>" +
          '<p class="step__note">' + esc(steps[i].note) + "</p>" +
        "</li>";
    }
    host.innerHTML = html;
  }

  function buildFlow(id, list) {
    var host = document.getElementById(id);
    if (!host) return;
    var html = "";
    for (var i = 0; i < list.length; i++) {
      html +=
        '<div class="flowstrip__cell">' +
          '<span class="flowstrip__num">' + pad2(i + 1) + "</span>" +
          '<span class="flowstrip__label">' + esc(list[i]) + "</span>" +
        "</div>";
    }
    host.innerHTML = html;
  }

  function buildReasons() {
    var host = document.getElementById("reasons");
    if (!host) return;
    var list = CFG.reasons || [];
    var html = "";
    for (var i = 0; i < list.length; i++) {
      html +=
        '<div class="reason">' +
          '<h3 class="reason__title">' + esc(list[i].title) + "</h3>" +
          '<p class="reason__note">' + esc(list[i].note) + "</p>" +
        "</div>";
    }
    host.innerHTML = html;
  }

  function buildHowList() {
    var host = document.getElementById("howList");
    if (!host) return;
    var list = CFG.howItWorks || [];
    var html = "";
    for (var i = 0; i < list.length; i++) html += "<li>" + esc(list[i]) + "</li>";
    host.innerHTML = html;
  }

  function buildFooterLinks() {
    var host = document.getElementById("footerCategories");
    if (!host) return;
    var html = "";
    for (var i = 0; i < categories.length; i++) {
      html += '<li><a href="#kategorite" data-open="' + i + '">' + esc(categories[i].title) + "</a></li>";
    }
    host.innerHTML = html;
    host.addEventListener("click", function (event) {
      var link = event.target.closest("a[data-open]");
      if (!link) return;
      event.preventDefault();
      lastFocused = null;
      openDetail(parseInt(link.getAttribute("data-open"), 10));
    });
  }

  /* -----------------------------------------------------------------
     Quote form
     ----------------------------------------------------------------- */
  var chosen = [];

  function buildSelects() {
    var host = document.getElementById("quoteSelects");
    if (!host) return;
    var opts = CFG.quoteOptions || [];
    var html = "";
    for (var i = 0; i < opts.length; i++) {
      html += '<button class="select" type="button" aria-pressed="false" data-value="' +
        esc(opts[i]) + '">' + esc(opts[i]) + "</button>";
    }
    host.innerHTML = html;

    host.addEventListener("click", function (event) {
      var btn = event.target.closest(".select");
      if (!btn) return;
      toggleSelect(btn);
    });
  }

  function toggleSelect(btn) {
    var value = btn.getAttribute("data-value");
    var at = chosen.indexOf(value);
    if (at === -1) {
      chosen.push(value);
      btn.classList.add("is-on");
      btn.setAttribute("aria-pressed", "true");
    } else {
      chosen.splice(at, 1);
      btn.classList.remove("is-on");
      btn.setAttribute("aria-pressed", "false");
    }
    clearError("errKategori");
  }

  function selectByValue(value) {
    var host = document.getElementById("quoteSelects");
    if (!host) return;
    var btn = host.querySelector('.select[data-value="' + value.replace(/"/g, '\\"') + '"]');
    if (btn && chosen.indexOf(value) === -1) toggleSelect(btn);
  }

  function buildDropdowns() {
    var client = document.getElementById("qClient");
    var volume = document.getElementById("qVolume");
    var types = CFG.clientTypes || [];
    var vols = CFG.volumeOptions || [];
    var i;
    if (client) {
      for (i = 0; i < types.length; i++) {
        client.appendChild(new Option(types[i], types[i]));
      }
    }
    if (volume) {
      for (i = 0; i < vols.length; i++) {
        volume.appendChild(new Option(vols[i], vols[i]));
      }
    }
  }

  /* Jump to the form with the right category already selected, so the
     visitor never has to re-state what they just clicked. */
  function goToQuote(categoryTitle) {
    var target = QUOTE_MAP[categoryTitle] || categoryTitle;
    selectByValue(target);
    var section = document.getElementById("oferta");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(function () {
      var name = document.getElementById("qName");
      if (name && !name.value) name.focus({ preventScroll: true });
    }, 700);
  }

  function initPreselectLinks() {
    var links = document.querySelectorAll("[data-preselect]");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () {
        selectByValue(zgT(this.getAttribute("data-preselect")));
      });
    }
  }

  function showError(id, message, fieldId) {
    var el = document.getElementById(id);
    if (el) el.textContent = message;
    if (fieldId) {
      var field = document.getElementById(fieldId);
      if (field) field.classList.add("is-bad");
    }
  }

  function clearError(id, fieldId) {
    var el = document.getElementById(id);
    if (el) el.textContent = "";
    if (fieldId) {
      var field = document.getElementById(fieldId);
      if (field) field.classList.remove("is-bad");
    }
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  /* needMessage is false for the "send the equipment list" route, where
     the list itself is the message and arrives as an attachment. */
  function validate(needMessage) {
    var ok = true;

    clearError("errName", "qName");
    clearError("errEmail", "qEmail");
    clearError("errPhone", "qPhone");
    clearError("errMessage", "qMessage");
    clearError("errKategori");

    if (!val("qName")) {
      showError("errName", T.formGabimEmri, "qName");
      ok = false;
    }

    var email = val("qEmail");
    var phone = val("qPhone");

    if (!email && !phone) {
      showError("errEmail", T.formGabimKontakt, "qEmail");
      showError("errPhone", T.formGabimKontakt, "qPhone");
      ok = false;
    } else if (email && !validEmail(email)) {
      showError("errEmail", T.formGabimEmail, "qEmail");
      ok = false;
    }

    if (!chosen.length) {
      showError("errKategori", T.formGabimKategori);
      ok = false;
    }

    if (needMessage && !val("qMessage")) {
      showError("errMessage", T.formGabimMesazhi, "qMessage");
      ok = false;
    }

    return ok;
  }

  function compose(withList) {
    var lines = [];
    lines.push(zgT("KËRKESË PËR OFERTË"));
    lines.push("");
    lines.push(zgT("Kategoritë: ") + chosen.join(", "));
    lines.push("");
    lines.push(zgT("Emri: ") + val("qName"));
    if (val("qCompany")) lines.push(zgT("Kompania: ") + val("qCompany"));
    if (val("qEmail"))   lines.push(zgT("Email: ") + val("qEmail"));
    if (val("qPhone"))   lines.push(zgT("Telefoni: ") + val("qPhone"));
    lines.push(zgT("Lloji i klientit: ") + val("qClient"));
    lines.push(zgT("Vëllimi: ") + val("qVolume"));
    lines.push("");
    if (val("qMessage")) {
      lines.push(zgT("Kërkesa:"));
      lines.push(val("qMessage"));
      lines.push("");
    }
    if (withList) {
      lines.push(zgT("Lista e pajisjeve është bashkëngjitur këtij mesazhi."));
      lines.push("");
    }
    lines.push(zgT("— Dërguar nga faqja e Zone Trading & Distribution"));

    var subject = (withList ? zgT("Listë pajisjesh — ") : zgT("Kërkesë për ofertë — ")) + chosen.join(", ");
    return "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
  }

  function finish(withList) {
    var done = document.getElementById("quoteDone");
    if (done) {
      done.innerHTML = esc(T.formSukses) + " " + esc(T.formSukses2) + " " +
        '<a href="mailto:' + esc(EMAIL) + '">' + esc(EMAIL) + "</a>.";
      done.hidden = false;
    }
    window.location.href = compose(withList);
  }

  function initQuoteForm() {
    var form = document.getElementById("quoteForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (validate(true)) finish(false);
    });

    var listBtn = document.getElementById("sendList");
    if (listBtn) {
      listBtn.addEventListener("click", function () {
        if (validate(false)) finish(true);
      });
    }

    // Clear a field's error the moment the visitor starts fixing it
    var watched = ["qName", "qEmail", "qPhone", "qMessage"];
    for (var i = 0; i < watched.length; i++) {
      (function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.addEventListener("input", function () {
          var map = { qName: "errName", qEmail: "errEmail", qPhone: "errPhone", qMessage: "errMessage" };
          clearError(map[id], id);
        });
      })(watched[i]);
    }
  }

  /* ----------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    fillSiteDetails();
    buildProcess();
    buildFlow("projectFlow", CFG.projectFlow || []);
    buildFlow("sourcingFlow", CFG.sourcingFlow || []);
    buildReasons();
    buildHowList();
    buildFooterLinks();
    buildSelects();
    buildDropdowns();
    initPreselectLinks();
    initQuoteForm();
    initFilters();
    initDetail();
    renderGrid(false);
  });
})();
