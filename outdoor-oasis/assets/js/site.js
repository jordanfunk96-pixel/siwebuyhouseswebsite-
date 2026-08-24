/* Outdoor Oasis — small progressive-enhancement layer.
   Everything here is optional: the site works with JavaScript disabled. */
(function () {
  "use strict";

  /* ---- Mobile navigation ------------------------------------------------ */
  var toggle = document.querySelector("[data-nav-toggle]");
  var panel = document.getElementById("mobile-nav");
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var open = panel.classList.toggle("hide") === false;
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---- Gallery filter --------------------------------------------------- */
  var filters = document.querySelectorAll("[data-filter]");
  if (filters.length) {
    var shots = document.querySelectorAll("[data-tags]");
    Array.prototype.forEach.call(filters, function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-filter");
        Array.prototype.forEach.call(filters, function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        Array.prototype.forEach.call(shots, function (shot) {
          var tags = shot.getAttribute("data-tags") || "";
          var show = value === "all" || tags.split(" ").indexOf(value) !== -1;
          shot.classList.toggle("hide", !show);
        });
      });
    });
  }

  /* ---- Estimate form ----------------------------------------------------
     The form is intentionally NOT connected to a CRM yet. Submitting shows a
     review-mode message so the layout and validation can be checked without
     creating real lead records. Wire the real endpoint in one place: swap the
     handler below for the HighLevel embed / form action. */
  var forms = document.querySelectorAll("[data-lead-form]");
  Array.prototype.forEach.call(forms, function (form) {
    var status = form.querySelector("[data-form-status]");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (form.querySelector("[name='company']") && form.querySelector("[name='company']").value) return;
      if (status) {
        status.textContent =
          "Preview mode: this form is not connected yet, so nothing was sent. Lead delivery, routing and notifications get set up after the design is approved.";
        status.classList.add("is-visible");
        status.focus();
      }
    });
  });

  /* ---- Pre-select project type from the URL (?project=deck|fence) ------- */
  var params = new URLSearchParams(window.location.search);
  var project = params.get("project");
  if (project) {
    var pill = document.querySelector("[data-lead-form] input[name='project_type'][value='" + project.replace(/[^a-z]/gi, "") + "']");
    if (pill) pill.checked = true;
  }
})();
