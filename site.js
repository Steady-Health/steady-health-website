// Steady: one orchestrated hero moment, everything else static.
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero: once the pulse has drawn across the horizon, the beat settles
  // into the calm shape of the app icon.
  var settle = document.getElementById("settle");
  if (settle) {
    var pulse = settle.parentNode;
    var calm = settle.getAttribute("values").split(";")[1];
    if (reduce || typeof settle.beginElement !== "function") {
      pulse.setAttribute("d", calm);
      settle.remove();
    } else {
      setTimeout(function () { settle.beginElement(); }, 1750);
    }
  }

  // Nav hairline once the page has scrolled.
  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
