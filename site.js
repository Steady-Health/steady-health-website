// Steady marketing site — calm, purposeful motion. Respects reduced-motion.
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Reveal on scroll ----
  var reveals = [].slice.call(document.querySelectorAll(".reveal"));
  function checkReveals() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach(function (el) {
      if (el.classList.contains("in")) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > 0) el.classList.add("in");
    });
  }
  if (reduce) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    checkReveals();
    window.addEventListener("scroll", checkReveals, { passive: true });
    window.addEventListener("resize", checkReveals);
    window.addEventListener("load", checkReveals);
    setTimeout(checkReveals, 300);
    // safety: never leave content hidden
    setTimeout(function () { reveals.forEach(function (el) { el.classList.add("in"); }); }, 2600);
  }

  // ---- Count-up for metric numbers (numeric prefix only) ----
  function countUp(el) {
    var n = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(n)) return;
    var suffix = el.textContent.replace(/^[0-9]+/, "");
    var dur = 1100, t0 = null;
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(n * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = n + suffix;
    }
    requestAnimationFrame(tick);
  }
  var counted = false;
  function maybeCount() {
    if (counted || reduce) return;
    var strip = document.querySelector(".metrics");
    if (!strip) return;
    var r = strip.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    if (r.top < vh * 0.85 && r.bottom > 0) {
      counted = true;
      document.querySelectorAll(".metric strong[data-count]").forEach(function (el) {
        var v = el.getAttribute("data-count");
        if (/^\d+$/.test(v) && v !== "0") countUp(el);
      });
    }
  }
  maybeCount();
  window.addEventListener("scroll", maybeCount, { passive: true });

  // ---- Subtle parallax tilt on the hero phone (desktop, fine pointer) ----
  if (!reduce && window.matchMedia("(pointer:fine)").matches) {
    var phone = document.querySelector(".hero-phone");
    var hero = document.querySelector(".hero");
    if (phone && hero) {
      hero.addEventListener("mousemove", function (e) {
        var rr = hero.getBoundingClientRect();
        var dx = (e.clientX - rr.left) / rr.width - 0.5;
        var dy = (e.clientY - rr.top) / rr.height - 0.5;
        phone.style.transform =
          "rotateY(" + (-17 + dx * 6) + "deg) rotateZ(" + (5 - dy * 2) + "deg) translateX(34px)";
      });
      hero.addEventListener("mouseleave", function () {
        phone.style.transform = "rotateY(-17deg) rotateZ(5deg) translateX(34px)";
      });
    }
  }
})();
