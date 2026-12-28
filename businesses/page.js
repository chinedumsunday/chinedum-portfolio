/* /businesses/: booking links, theme button and the missing-money puzzle.
   The page works without this file: booking links fall back to email, and the
   puzzle shows its tables and findings together. */

/* The one place the booking link is set. Leave it empty ("") and every
   "Book a call" and "Check my records" button opens an email instead. */
const BOOKING_URL = "https://calendly.com/chinedumsunday5/15-minute-missing-money-call";

/* Must match <meta name="contact-email"> in /index.html. */
const EMAIL = "chinedumsunday5@gmail.com";
const BOOKING_EMAIL_SUBJECT = "15-minute call about our records";

(function () {
  "use strict";
  var root = document.documentElement;

  /* Booking links */
  document.querySelectorAll("a[data-booking]").forEach(function (a) {
    if (BOOKING_URL) {
      a.href = BOOKING_URL;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(BOOKING_EMAIL_SUBJECT);
      a.removeAttribute("target");
    }
  });

  /* Theme button: works like the home page's. An explicit choice is stored
     under "theme"; until then the page follows the visitor's OS. */
  function currentTheme() {
    var set = root.getAttribute("data-theme");
    if (set === "light" || set === "dark") return set;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  var themeBtn = document.getElementById("theme-btn");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  /* Follow a change made in another open tab of the site. */
  window.addEventListener("storage", function (e) {
    if (e.key === "theme" && (e.newValue === "light" || e.newValue === "dark")) root.setAttribute("data-theme", e.newValue);
  });
  var year = document.getElementById("year");
  if (year) year.textContent = "\u00A9 " + new Date().getFullYear();

  /* The puzzle */
  var puzzle = document.getElementById("puzzle");
  if (!puzzle) return;
  var rows = Array.prototype.slice.call(puzzle.querySelectorAll("tr.row"));
  var notes = Array.prototype.slice.call(puzzle.querySelectorAll("tr.note"));
  var results = document.getElementById("results");
  var revealBtn = document.getElementById("reveal");
  var resetBtn = document.getElementById("reset");
  var totalEl = document.getElementById("total");
  var spottedEl = document.getElementById("spotted");
  var announce = document.getElementById("announce");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var TOTAL = 2960;
  var STEP_MS = 400;
  var COUNT_MS = 1100;
  /* The three problems. A problem counts as spotted if any of its rows is
     marked, so marking both Paperline payments (or both Mill Lane rows)
     still counts once. */
  var PROBLEMS = ["unpaid", "twice", "short"];
  var timers = [];
  var frame = 0;

  function money(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function markOf(tr) { return tr.querySelector("button.mark"); }

  function hideAnswers() {
    notes.forEach(function (n) { n.hidden = true; n.classList.remove("in"); });
    results.hidden = true;
    results.classList.remove("in");
    spottedEl.textContent = "";
  }

  rows.forEach(function (tr) {
    tr.addEventListener("click", function () {
      if (puzzle.classList.contains("revealed")) return;
      var b = markOf(tr);
      var on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", on ? "true" : "false");
      tr.classList.toggle("marked", on);
    });
  });

  function spottedLine() {
    var n = PROBLEMS.filter(function (g) {
      return rows.some(function (tr) { return tr.dataset.group === g && tr.classList.contains("marked"); });
    }).length;
    return n === 3 ? "You spotted all three." : "You spotted " + n + " of the three.";
  }

  function showStep(step) {
    notes.forEach(function (n) {
      if (n.dataset.step === String(step)) { n.hidden = false; n.classList.add("in"); }
    });
  }

  function finish(line) {
    totalEl.textContent = money(TOTAL);
    spottedEl.textContent = line;
    announce.textContent = line + " " + money(TOTAL) + " to follow up: $2,300 not paid, $560 paid twice and $100 paid short. One $420 transfer needs a person to check.";
  }

  function reveal() {
    var line = spottedLine();
    puzzle.classList.add("revealed");
    rows.forEach(function (tr) { markOf(tr).disabled = true; });
    revealBtn.hidden = true;
    resetBtn.hidden = false;
    results.hidden = false;
    results.classList.add("in");
    resetBtn.focus({ preventScroll: true });

    if (reduceMotion.matches) {
      [1, 2, 3, 4].forEach(showStep);
      finish(line);
      return;
    }
    totalEl.textContent = money(0);
    [1, 2, 3, 4].forEach(function (step, i) {
      timers.push(setTimeout(function () { showStep(step); }, i * STEP_MS));
    });
    timers.push(setTimeout(function () {
      var start = performance.now();
      (function tick(now) {
        var t = Math.min(1, (now - start) / COUNT_MS);
        var eased = 1 - Math.pow(1 - t, 3);
        totalEl.textContent = money(TOTAL * eased);
        if (t < 1) frame = requestAnimationFrame(tick); else finish(line);
      })(start);
    }, 4 * STEP_MS));
  }

  function reset() {
    timers.forEach(clearTimeout);
    timers = [];
    cancelAnimationFrame(frame);
    puzzle.classList.remove("revealed");
    rows.forEach(function (tr) {
      var b = markOf(tr);
      b.disabled = false;
      b.setAttribute("aria-pressed", "false");
      tr.classList.remove("marked");
    });
    hideAnswers();
    announce.textContent = "";
    resetBtn.hidden = true;
    revealBtn.hidden = false;
    revealBtn.focus();
  }

  hideAnswers();
  totalEl.setAttribute("aria-hidden", "true");
  revealBtn.addEventListener("click", reveal);
  resetBtn.addEventListener("click", reset);
})();
