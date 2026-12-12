// site.js: the mobile menu, the light/dark toggle, the nav fade and the scroll pop-ups. (The avatar blink is pure CSS, see css/theme.css.)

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
