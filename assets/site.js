/* ziptie site: landing only. Two small things; the page reads fine without them.
   1. The parts: a spotlight glides over 3 whole panels per part (1.6 s each), then core -> av -> midi; hover / focus /
      click holds a part (its panels keep cycling), leaving carries on from it.
   2. Videos: click (or the button) for full screen; play only while on screen. */
(function () {
  "use strict";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- 1. parts
  var grid = document.querySelector("[data-parts]");
  if (grid) {
    var map = grid.querySelector(".x-map");
    var items = [].slice.call(grid.querySelectorAll(".x-parts .p:not(.soon)"));
    var names = items.map(function (li) { return li.classList.contains("core") ? "core" : li.classList.contains("av") ? "av" : "midi"; });
    var spot = map.querySelector(".x-spot"), tab = spot.querySelector("b");
    var panels = {};   // part -> [{r: [x,y,w,h], c: "below r", t: label}]
    [].forEach.call(map.querySelectorAll(".x-pos"), function (el) {
      var part = names.filter(function (n) { return el.classList.contains(n); })[0];
      (panels[part] = panels[part] || []).push({ r: el.getAttribute("data-r").split(",").map(Number), c: el.getAttribute("data-c"), t: el.textContent });
    });
    var cur = 0, sub = 0, timer = null, held = false, seen = false, STEP = 1600;
    grid.classList.add("js");

    function place() {
      var p = (panels[names[cur]] || [])[sub];
      if (!p) { spot.style.opacity = 0; return; }
      spot.style.left = p.r[0] + "%"; spot.style.top = p.r[1] + "%"; spot.style.width = p.r[2] + "%"; spot.style.height = p.r[3] + "%";
      spot.style.opacity = 1;
      spot.classList.add("swap");               // tab hides while the frame glides, shows the new name once it lands
      clearTimeout(place.t);
      place.t = setTimeout(function () {
        tab.textContent = p.t;
        spot.classList.toggle("below", / ?below/.test(" " + p.c)); spot.classList.toggle("r", /(^| )r( |$)/.test(p.c));
        spot.classList.remove("swap");
      }, 720);
    }
    function show(i) {
      cur = i; sub = 0;
      map.setAttribute("data-part", names[i]);
      items.forEach(function (li, k) { li.classList.toggle("on", k === i); li.setAttribute("aria-current", k === i ? "true" : "false"); });
      place();
    }
    function tick() {
      var n = (panels[names[cur]] || []).length;
      if (sub + 1 < n) { sub++; place(); }
      else if (held) { sub = 0; place(); }       // holding a part: its panels keep cycling
      else show((cur + 1) % items.length);
    }
    function stop() { clearInterval(timer); timer = null; }
    function run() {
      stop();
      if (reduce || !seen) return;
      timer = setInterval(tick, STEP);
    }
    items.forEach(function (li, k) {
      li.tabIndex = 0;
      li.addEventListener("mouseenter", function () { held = true; if (cur !== k) { show(k); run(); } });
      li.addEventListener("focus", function () { held = true; if (cur !== k) { show(k); run(); } });
      li.addEventListener("click", function () { show(k); });
      li.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); items[(k + 1) % items.length].focus(); }
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); items[(k + items.length - 1) % items.length].focus(); }
      });
    });
    grid.querySelector(".x-parts").addEventListener("mouseleave", function () { held = false; run(); });
    grid.addEventListener("focusout", function (e) { if (!grid.contains(e.relatedTarget)) { held = false; run(); } });
    show(0);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { seen = es[0].isIntersecting; seen ? run() : stop(); }, { threshold: 0.35 }).observe(grid);
    } else { seen = true; run(); }
  }

  // ---- 2. videos
  var ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
  function full(v) {
    if (v.requestFullscreen) return v.requestFullscreen();
    if (v.webkitRequestFullscreen) return v.webkitRequestFullscreen();
    if (v.webkitEnterFullscreen) return v.webkitEnterFullscreen();   // iPhone
  }
  document.addEventListener("fullscreenchange", function () {
    var el = document.fullscreenElement;
    [].forEach.call(document.querySelectorAll(".x-bleed video"), function (v) { v.controls = v === el; });
  });
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (document.fullscreenElement === v) return;
      if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    });
  }, { threshold: 0.2 }) : null;
  [].forEach.call(document.querySelectorAll(".x-bleed video"), function (v) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "x-fs"; b.innerHTML = ICON + "full screen";
    b.setAttribute("aria-label", "Play this video full screen");
    b.addEventListener("click", function () { full(v); });
    v.addEventListener("click", function () { if (document.fullscreenElement !== v) full(v); });
    var box = document.createElement("div");    // the button sits on the video, whatever its width
    box.className = "x-v"; v.parentNode.insertBefore(box, v); box.appendChild(v); box.appendChild(b);
    if (io) io.observe(v);
  });
})();
