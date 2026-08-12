/* Adapt-a-thon — small, dependency-free enhancers.
   1. Light/dark theme toggle (respects OS default until the user chooses).
   2. "Readable mode" toggle for wider spacing + larger text.
   Both choices persist in localStorage so returning visitors keep them. */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORE_THEME = "atp-theme";
  var STORE_READ = "atp-readable";

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) { /* private mode */ }
  }

  /* ---- Theme ---- */
  var storedTheme = safeGet(STORE_THEME);
  if (storedTheme === "light" || storedTheme === "dark") {
    root.setAttribute("data-theme", storedTheme);
  }

  function currentTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr) return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light" : "dark";
  }

  function setTheme(next) {
    root.setAttribute("data-theme", next);
    safeSet(STORE_THEME, next);
    updateThemeButton();
  }

  function updateThemeButton() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var isLight = currentTheme() === "light";
    btn.setAttribute("aria-pressed", String(isLight));
    btn.querySelector("[data-icon]").textContent = isLight ? "🌙" : "☀️";
    btn.querySelector("[data-label]").textContent = isLight ? "Dark" : "Light";
  }

  /* ---- Readable mode ---- */
  if (safeGet(STORE_READ) === "on") {
    root.setAttribute("data-readable", "on");
  }

  function toggleReadable() {
    var on = root.getAttribute("data-readable") === "on";
    if (on) {
      root.removeAttribute("data-readable");
      safeSet(STORE_READ, "off");
    } else {
      root.setAttribute("data-readable", "on");
      safeSet(STORE_READ, "on");
    }
    updateReadableButton();
  }

  function updateReadableButton() {
    var btn = document.getElementById("readable-toggle");
    if (!btn) return;
    var on = root.getAttribute("data-readable") === "on";
    btn.setAttribute("aria-pressed", String(on));
    btn.querySelector("[data-label]").textContent = on ? "Standard text" : "Readable text";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        setTheme(currentTheme() === "light" ? "dark" : "light");
      });
    }
    var readBtn = document.getElementById("readable-toggle");
    if (readBtn) readBtn.addEventListener("click", toggleReadable);

    updateThemeButton();
    updateReadableButton();

    // Update year in footer
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
