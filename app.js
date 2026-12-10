(function () {
  "use strict";

  var policyVersion = "2026-12-10";
  var storageKey = "bmlg_consent_preferences";
  var banner = document.querySelector("[data-consent-banner]");
  var dialog = document.querySelector("[data-consent-dialog]");

  function readPreferences() {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || null;
    } catch (_error) {
      return null;
    }
  }

  function savePreferences(preferences) {
    var value = {
      essential: true,
      analytics: Boolean(preferences.analytics),
      marketing: Boolean(preferences.marketing),
      sms: Boolean(preferences.sms),
      policyVersion: policyVersion,
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(storageKey, JSON.stringify(value));
    } catch (_error) {}
    return value;
  }

  function preferencesAreCurrent(preferences) {
    return preferences && preferences.policyVersion === policyVersion;
  }

  function syncDialog(preferences) {
    if (!dialog) return;
    ["analytics", "marketing", "sms"].forEach(function (name) {
      var input = dialog.querySelector('[name="' + name + '"]');
      if (input) input.checked = Boolean(preferences && preferences[name]);
    });
  }

  function openPreferences() {
    if (!dialog) return;
    syncDialog(readPreferences());
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      document.body.classList.add("dialog-open");
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closePreferences() {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    dialog.removeAttribute("open");
    document.body.classList.remove("dialog-open");
  }

  var current = readPreferences();
  if (banner && !preferencesAreCurrent(current)) banner.hidden = false;
  syncDialog(current);

  document.querySelectorAll("[data-consent-open]").forEach(function (button) {
    button.addEventListener("click", openPreferences);
  });
  document.querySelectorAll("[data-consent-close]").forEach(function (button) {
    button.addEventListener("click", closePreferences);
  });

  document.querySelectorAll("[data-consent-accept]").forEach(function (button) {
    button.addEventListener("click", function () {
      savePreferences({ analytics: true, marketing: true, sms: false });
      if (banner) banner.hidden = true;
    });
  });

  document.querySelectorAll("[data-consent-reject]").forEach(function (button) {
    button.addEventListener("click", function () {
      savePreferences({ analytics: false, marketing: false, sms: false });
      if (banner) banner.hidden = true;
    });
  });

  if (dialog) {
    dialog.addEventListener("close", function () {
      document.body.classList.remove("dialog-open");
    });
    var saveButton = dialog.querySelector("[data-consent-save]");
    if (saveButton) {
      saveButton.addEventListener("click", function () {
        var preferences = {};
        ["analytics", "marketing", "sms"].forEach(function (name) {
          var input = dialog.querySelector('[name="' + name + '"]');
          preferences[name] = Boolean(input && input.checked);
        });
        savePreferences(preferences);
        if (banner) banner.hidden = true;
        closePreferences();
      });
    }
  }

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
