/* Shared front-end behaviour: flash dismissal and mobile navigation. */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    // Auto-dismiss flash messages.
    document.querySelectorAll(".flash").forEach(function (el) {
      setTimeout(function () {
        el.classList.add("hide");
        setTimeout(function () { el.remove(); }, 320);
      }, 4200);
    });

    // Mobile sidebar toggle.
    var toggle = document.querySelector("[data-menu-toggle]");
    var sidebar = document.querySelector(".sidebar");
    if (toggle && sidebar) {
      toggle.addEventListener("click", function () { sidebar.classList.toggle("open"); });
      document.addEventListener("click", function (event) {
        if (window.innerWidth > 860) return;
        if (!sidebar.contains(event.target) && !toggle.contains(event.target)) {
          sidebar.classList.remove("open");
        }
      });
    }
  });

  window.LinguaFlow = window.LinguaFlow || {};
  window.LinguaFlow.toast = function (message) {
    var stack = document.querySelector(".flash-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "flash-stack";
      document.body.appendChild(stack);
    }
    var el = document.createElement("div");
    el.className = "flash";
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(function () { el.classList.add("hide"); setTimeout(function () { el.remove(); }, 320); }, 4200);
  };
})();
