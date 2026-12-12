// site.js: the mobile menu, the light/dark toggle, the nav fade, the scroll pop-ups, the logo panic on tap, and the Credentials frame labels and tabs. (The avatar blink is pure CSS, see css/theme.css.)

// An "IIFE" (a function that runs itself right away) keeps these variables private,
// so they cannot clash with any other script on the page.
(function () {
  var nav = document.querySelector("[data-nav]");
  var button = document.querySelector("[data-menu-btn]");
  if (!nav || !button) return;

  var label = button.querySelector(".sr-only");

  // One function opens or closes the menu, so every way of closing it behaves the same.
  // aria-expanded tells screen readers whether the menu is open.
  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    if (open) nav.classList.remove("nav--dim");  // an open menu is always fully visible
    button.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Close menu" : "Menu";
    // Stop the page behind the open menu from scrolling
    document.body.style.overflow = open ? "hidden" : "";
  }

  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  // The Escape key closes the menu and puts keyboard focus back on the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      button.focus();
    }
  });

  // matchMedia runs a CSS media query from JavaScript.
  // If the window grows past the phone/tablet size while the menu is open, reset it.
  var wide = window.matchMedia("(min-width: 1101px)");
  wide.addEventListener("change", function (event) {
    if (event.matches) setOpen(false);
  });
})();


// Light/dark toggle.
// With no saved choice, the site follows the device. Clicking the button saves a choice
// in localStorage (a small store in the browser that survives closing the tab),
// and the tiny script in each page's <head> applies it before the page is drawn.
(function () {
  var button = document.querySelector("[data-theme-btn]");
  if (!button) return;
  var root = document.documentElement;
  var deviceLight = window.matchMedia("(prefers-color-scheme: light)");

  // The mode on screen right now: a saved choice wins, otherwise the device setting
  function currentMode() {
    return root.dataset.theme || (deviceLight.matches ? "light" : "dark");
  }

  // Update the icon and the label screen readers hear
  function showMode() {
    var mode = currentMode();
    var next = mode === "dark" ? "light" : "dark";
    button.dataset.current = mode;
    button.setAttribute("aria-label", "Switch to " + next + " mode");
    button.title = "Switch to " + next + " mode";
  }

  button.addEventListener("click", function () {
    var next = currentMode() === "dark" ? "light" : "dark";
    root.dataset.theme = next;  // sets <html data-theme="...">, which theme.css listens to
    try { localStorage.setItem("theme", next); } catch (e) { /* private mode: still works for this page */ }
    showMode();
  });

  // If the device switches modes and you have not picked one, keep the icon in sync
  deviceLight.addEventListener("change", showMode);

  showMode();
  button.hidden = false;  // the button is hidden in the HTML until this script runs
})();


// Nav fade: scrolling DOWN past the top fades the bar, scrolling UP brings it back.
(function () {
  var nav = document.querySelector("[data-nav]");
  if (!nav) return;
  var lastY = window.scrollY;
  var ticking = false;

  function update() {
    var y = window.scrollY;
    if (nav.classList.contains("is-open") || y < 80) {
      nav.classList.remove("nav--dim");
    } else if (y > lastY + 4) {
      nav.classList.add("nav--dim");      // going down
    } else if (y < lastY - 4) {
      nav.classList.remove("nav--dim");   // going up
    }
    lastY = y;
    ticking = false;
  }

  // requestAnimationFrame runs our code once per screen refresh at most,
  // so a fast scroll does not run it hundreds of times. passive: true tells the
  // browser we will not block scrolling, so it stays smooth.
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
})();

// Scroll pop-ups: every element with data-reveal gets the class "is-in"
// the first time it comes into view (the CSS does the animation).
(function () {
  var root = document.documentElement;
  if (!root.classList.contains("js-reveal")) return;   // reduced motion: nothing is hidden
  window.revealReady = true;                           // tells the <head> safety check we are running

  var items = document.querySelectorAll("[data-reveal]");

  // Old browser without IntersectionObserver: just show everything
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }

  // IntersectionObserver tells us when an element enters the screen,
  // without checking positions on every scroll ourselves.
  var observer = new IntersectionObserver(function (entries) {
    var shown = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      // Things that appear at the same moment pop in one after another (90 ms apart, at most 450 ms)
      entry.target.style.setProperty("--reveal-delay", Math.min(shown * 90, 450) + "ms");
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);   // animate only once
      shown += 1;
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  items.forEach(function (el) { observer.observe(el); });
})();


// Logo panic on touch screens.
// A mouse gets the panic from CSS (:hover). A finger has no hover, so on a tap we play the panic
// once (6 frames, 0.66 s), then go to the link as usual. People who ask for less motion,
// and taps with a mouse or keyboard, just follow the link straight away.
(function () {
  var link = document.querySelector(".nav__logo");
  var avatar = link && link.querySelector(".nav__avatar");
  if (!avatar) return;

  var lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var lastPointer = "";

  // pointerdown fires before click and tells us whether it was a finger, a pen or a mouse
  link.addEventListener("pointerdown", function (event) { lastPointer = event.pointerType; });

  link.addEventListener("click", function (event) {
    if (lastPointer !== "touch" || lessMotion.matches) return;  // normal click: nothing special
    lastPointer = "";
    event.preventDefault();                                      // hold the link for one panic loop
    if (avatar.classList.contains("is-panicking")) return;       // a second tap does not restart it
    avatar.classList.add("is-panicking");
    setTimeout(function () { window.location.href = link.href; }, 660);
  });

  // Coming back with the Back button can restore the page exactly as it was left, mid-panic.
  // pageshow fires then too, so the face is calm again.
  window.addEventListener("pageshow", function () { avatar.classList.remove("is-panicking"); });
})();


// Credentials: a "FRAME 01/04" label on each post's photos, counted from the posts on the page.
(function () {
  var frames = document.querySelectorAll(".feed .post .post__frame");
  var total = String(frames.length).padStart(2, "0");
  frames.forEach(function (frame, i) {
    var label = document.createElement("span");
    label.className = "post__frame-label";
    label.setAttribute("aria-hidden", "true");   // decorative: the post already says what it is
    label.textContent = "FRAME " + String(i + 1).padStart(2, "0") + "/" + total;
    frame.appendChild(label);
  });
})();


// Credentials: the profile tabs (Posts, About, Toolkit, Photos).
// The tab for the section you are looking at turns pink. IntersectionObserver watches a thin
// band across the screen (30% to 35% from the top) and tells us which sections are in it.
(function () {
  var tabs = document.querySelectorAll(".fb-tabs [data-tab]");
  var sections = document.querySelectorAll("[data-tab-section]");
  if (!tabs.length || !sections.length || !("IntersectionObserver" in window)) return;

  var inBand = new Set();
  var clicked = "";        // a tab you just clicked wins for a moment, when its section shares the band
  var clickedUntil = 0;

  function setActive(name) {
    tabs.forEach(function (tab) {
      if (tab.dataset.tab === name) tab.setAttribute("aria-current", "true");
      else tab.removeAttribute("aria-current");
    });
  }

  function pick() {
    // Sections in page order. On wide screens several share the band (the three cards in a row,
    // the feed and the sidebar), so the first one in the page wins unless you just clicked another.
    var names = [];
    sections.forEach(function (el) { if (inBand.has(el)) names.push(el.dataset.tabSection); });
    if (!names.length) return;                        // between sections: keep the last one
    if (clicked && Date.now() < clickedUntil && names.indexOf(clicked) !== -1) setActive(clicked);
    else setActive(names[0]);
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) inBand.add(entry.target); else inBand.delete(entry.target);
    });
    pick();
  }, { rootMargin: "-30% 0px -65% 0px" });
  sections.forEach(function (el) { observer.observe(el); });

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      clicked = tab.dataset.tab;
      clickedUntil = Date.now() + 1500;
      setActive(clicked);
    });
  });

  setActive("posts");   // like a social profile: Posts is the first tab you see
})();


// Back-to-top button: a pixel arrow that shows up after you scroll down and takes you back up.
// Made here (not in each HTML file) so every page gets the same button.
(function () {
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = '<svg viewBox="0 0 9 10" aria-hidden="true" focusable="false"><path d="M4 0h1v1H4zM3 1h3v1H3zM2 2h5v1H2zM1 3h7v1H1zM0 4h9v1H0zM3 5h3v5H3z"/></svg>';
  document.body.appendChild(btn);

  var lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var ticking = false;
  function update() {
    btn.classList.toggle("is-shown", window.scrollY > 600);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  update();

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: lessMotion.matches ? "auto" : "smooth" });
    // Send keyboard focus back to the top too (the skip link is the first thing on the page)
    var skip = document.querySelector(".skip-link");
    if (skip) skip.focus({ preventScroll: true });
  });
})();
