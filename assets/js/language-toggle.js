(function () {
  var storageKey = "homepage-language";
  var root = document.documentElement;

  function getLanguage() {
    try {
      return localStorage.getItem(storageKey) === "zh" ? "zh" : "en";
    } catch (error) {
      return "en";
    }
  }

  function setLanguage(language) {
    root.setAttribute("data-site-lang", language);

    var toggle = document.getElementById("language-toggle");
    if (toggle) {
      toggle.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换到中文");
      toggle.setAttribute("data-current-language", language);
    }

    try {
      localStorage.setItem(storageKey, language);
    } catch (error) {
      // Ignore storage failures in private browsing modes.
    }
  }

  setLanguage(getLanguage());

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("language-toggle");
    if (!toggle) {
      return;
    }

    setLanguage(root.getAttribute("data-site-lang") === "zh" ? "zh" : "en");

    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      setLanguage(root.getAttribute("data-site-lang") === "zh" ? "en" : "zh");
    });
  });
})();
