/* Theme picker: Auto (follows the system), Light, Dark, Sepia. The choice is kept in localStorage. */
(function () {
  var KEY = "theme";
  var THEMES = ["light", "dark", "sepia"];
  var root = document.documentElement;

  function apply(theme) {
    if (THEMES.indexOf(theme) >= 0) root.setAttribute("data-theme", theme);
    else root.removeAttribute("data-theme");
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved);

  document.addEventListener("DOMContentLoaded", function () {
    var select = document.getElementById("theme-select");
    if (!select) return;
    select.value = THEMES.indexOf(saved) >= 0 ? saved : "auto";
    select.addEventListener("change", function () {
      var value = select.value;
      try {
        if (value === "auto") localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, value);
      } catch (e) {}
      apply(value);
    });
  });
})();
