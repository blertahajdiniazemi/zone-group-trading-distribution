/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE TRADING & DISTRIBUTION — motion engine
   ---------------------------------------------------------------------
   Four jobs, all obeying the same rule: flow moves LEFT to RIGHT, the
   way goods move from supplier to customer.

     1. ARRIVAL  — content comes in from the left as it enters view.
     2. PACE     — scroll velocity feeds the --pace variable, which
                   smears the transit packets into streaks at speed.
     3. RAIL     — the signature. A consignment tracker for the page:
                   stations are sections, the marker is where you are.
     4. WAKE     — a cool smear trailing the cursor on desktop.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ===================================================================
     1. ARRIVAL
     =================================================================== */
  var observer = null;

  function initArrival() {
    if (!("IntersectionObserver" in window)) {
      // No support: show everything rather than leaving it hidden.
      var all = document.querySelectorAll(".surface, .process");
      for (var i = 0; i < all.length; i++) all[i].classList.add("is-in");
      return;
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
    );

    observeAll();
  }

  function observeAll() {
    if (!observer) return;
    // .process is watched too: its rail fills once, when the section lands.
    var items = document.querySelectorAll(".surface:not(.is-in), .process:not(.is-in)");
    for (var i = 0; i < items.length; i++) observer.observe(items[i]);
  }

  /* ===================================================================
     2 & 3. PACE + RAIL
     Driven from one scroll loop so they never disagree.
     =================================================================== */
  var lastY = window.pageYOffset;
  var velocity = 0;   // smoothed scroll speed
  var pace = 0;       // what we write to CSS, eased toward velocity

  var level = 0;      // true scroll progress, 0..1
  var marker = 0;     // where the rail marker actually sits
  var markerVel = 0;

  var fillEl, markerEl, trackEl, stageEl, pctEl;
  var sections = [];
  var stationEls = [];
  var currentStage = -1;

  var TRACK_HEIGHT = 268;   // keep in step with .rail__track in style.css

  function initRail() {
    fillEl   = document.getElementById("railFill");
    markerEl = document.getElementById("railMarker");
    stageEl  = document.getElementById("railStage");
    pctEl    = document.getElementById("railPct");
    trackEl  = document.querySelector(".rail__track");

    var nodes = document.querySelectorAll("[data-station]");
    for (var i = 0; i < nodes.length; i++) {
      sections.push({
        el: nodes[i],
        name: nodes[i].getAttribute("data-station"),
        id: nodes[i].id
      });
    }

    if (trackEl) {
      for (var s = 0; s < sections.length; s++) {
        var dot = document.createElement("span");
        dot.className = "rail__station";
        trackEl.appendChild(dot);
        stationEls.push(dot);
      }
      placeStations();
    }

    window.addEventListener("resize", placeStations, { passive: true });
  }

  function scrollMax() {
    return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  /* Stations sit at the same fraction of the rail as their section sits
     of the scrollable page, so the marker passes each one exactly when
     that section reaches the top of the viewport. */
  function placeStations() {
    var max = scrollMax();
    for (var i = 0; i < sections.length; i++) {
      var ratio = Math.min(1, Math.max(0, sections[i].el.offsetTop / max));
      stationEls[i].style.top = (ratio * TRACK_HEIGHT) + "px";
    }
  }

  function progress() {
    return Math.min(1, Math.max(0, window.pageYOffset / scrollMax()));
  }

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function onScroll() {
    var y = window.pageYOffset;
    velocity = Math.min(1, velocity + Math.abs(y - lastY) / 190);
    lastY = y;
  }

  /* Which section are we standing in? The last one whose top has passed. */
  function updateStage() {
    var y = window.pageYOffset + 120;
    var found = 0;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].el.offsetTop <= y) found = i;
    }
    if (found === currentStage) return;
    currentStage = found;

    if (stageEl) stageEl.textContent = sections[found].name;

    for (var s = 0; s < stationEls.length; s++) {
      stationEls[s].classList.toggle("is-passed", s <= found);
    }

    // Mirror the same position in the top navigation
    var links = document.querySelectorAll(".topnav__link");
    var id = sections[found].id;
    for (var k = 0; k < links.length; k++) {
      links[k].classList.toggle("is-current", links[k].getAttribute("href") === "#" + id);
    }
  }

  function paintRail(value) {
    if (fillEl)   fillEl.style.height = (value * TRACK_HEIGHT) + "px";
    if (markerEl) markerEl.style.top = (value * TRACK_HEIGHT) + "px";
  }

  function initScrollMotion() {
    if (reduced) {
      window.addEventListener("scroll", function () {
        var p = progress();
        paintRail(p);
        if (pctEl) pctEl.textContent = pad2(Math.round(p * 100));
        updateStage();
      }, { passive: true });
      updateStage();
      return;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    requestAnimationFrame(tick);
  }

  function tick() {
    // --- pace: rises quickly while scrolling, drains slowly when you stop
    velocity *= 0.90;
    pace += (velocity - pace) * 0.16;
    root.style.setProperty("--pace", pace.toFixed(3));

    // --- marker: a lightly damped spring, so it settles rather than snaps
    level = progress();
    markerVel = (markerVel + (level - marker) * 0.16) * 0.80;
    marker += markerVel;

    paintRail(Math.max(0, Math.min(1, marker)));
    if (pctEl) pctEl.textContent = pad2(Math.round(level * 100));

    updateStage();
    requestAnimationFrame(tick);
  }

  /* ===================================================================
     4. Pointer wake — desktop only, and heavily lagged
     =================================================================== */
  function initWake() {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var wakeEl = document.getElementById("wake");
    if (!wakeEl) return;

    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var cx = tx, cy = ty;

    window.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      wakeEl.classList.add("is-live");
    }, { passive: true });

    (function follow() {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      wakeEl.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      requestAnimationFrame(follow);
    })();
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initArrival();
    initRail();
    initScrollMotion();
    initWake();

    // Cards are built after this file's first pass; give the observer a
    // second look once the page has settled and images have sized.
    window.addEventListener("load", function () {
      observeAll();
      placeStations();
    });
  });

  // Lets script.js re-register cards after a filter change.
  window.ZoneMotion = { observe: observeAll };
})();
