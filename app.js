(function () {
  "use strict";

  var menuToggle = document.querySelector("[data-menu-toggle]");
  var mainNav = document.querySelector("[data-main-nav]");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      var open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      mainNav.classList.toggle("is-open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
  }

  document.querySelectorAll("[data-contact-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var requiredFields = Array.prototype.slice.call(form.querySelectorAll("[required]"));
      var firstInvalid = null;

      requiredFields.forEach(function (field) {
        var wrapper = field.closest(".field");
        var error = wrapper && wrapper.querySelector(".error");
        var message = "";
        if (field.type === "checkbox" && !field.checked) {
          message = form.dataset.requiredConsent || "Please confirm this choice.";
        } else if (!field.value.trim()) {
          message = form.dataset.requiredText || "This field is required.";
        } else if (field.type === "email" &&
                   !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          message = form.dataset.invalidEmail || "Enter a valid email address.";
        }
        field.setAttribute("aria-invalid", message ? "true" : "false");
        if (error) error.textContent = message;
        if (message && !firstInvalid) firstInvalid = field;
      });

      var status = form.querySelector("[data-form-status]");
      if (firstInvalid) {
        if (status) status.textContent =
          form.dataset.errorStatus || "Please correct the highlighted fields.";
        firstInvalid.focus();
        return;
      }

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var phone = form.elements.phone ? form.elements.phone.value.trim() : "";
      var inquiry = form.elements.inquiry.value;
      var message = form.elements.message.value.trim();
      var smsConsent = form.elements.sms && form.elements.sms.checked;
      var subject = encodeURIComponent(form.dataset.subjectPrefix + inquiry);
      var bodyLines = [
        form.dataset.nameLabel + ": " + name,
        form.dataset.emailLabel + ": " + email,
        form.dataset.phoneLabel + ": " + (phone || "-"),
        form.dataset.inquiryLabel + ": " + inquiry,
        form.dataset.smsLabel + ": " +
          (smsConsent ? form.dataset.yesLabel : form.dataset.noLabel),
        "",
        form.dataset.messageLabel + ":",
        message
      ];
      var body = encodeURIComponent(bodyLines.join("\n"));
      if (status) status.textContent =
        form.dataset.mailtoStatus || "Opening your email application.";
      window.location.href =
        "mailto:propertymanagement@bmlggroup.com?subject=" +
        subject + "&body=" + body;
    });
  });

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll("video[data-hero-video]").forEach(function (video) {
    function applyPreference() {
      if (reducedMotion.matches) {
        video.pause();
        video.removeAttribute("autoplay");
      } else {
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {});
        }
      }
    }
    applyPreference();
    if (typeof reducedMotion.addEventListener === "function") {
      reducedMotion.addEventListener("change", applyPreference);
    }
  });
})();
