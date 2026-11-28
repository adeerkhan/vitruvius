/* Vitruvius site — small, dependency-free interactions.
   Content is readable without JavaScript. The menu becomes a disclosure on
   mobile and copy buttons enhance the command rows. No framework, no build. */
(function () {
  "use strict";

  /* --- mobile navigation -------------------------------------------------- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var links = document.querySelector("[data-nav-links]");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* --- copy-to-clipboard -------------------------------------------------- */
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var block = button.closest("[data-command]");
      var code = block ? block.querySelector("code") : null;
      if (!code) return;
      var text = code.textContent.trim();
      var settle = function () {
        var previous = button.textContent;
        button.textContent = "copied";
        window.setTimeout(function () { button.textContent = previous; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(settle, settle);
        return;
      }
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy"); } catch (error) { /* clipboard unavailable */ }
      document.body.removeChild(area);
      settle();
    });
  });
})();
