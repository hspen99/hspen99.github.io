(function () {
  var root = document.documentElement;

  var media = window.matchMedia("(prefers-color-scheme: dark)");
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}

  function apply(dark) {
    if (dark) root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
  }

  apply(saved ? saved === "dark" : media.matches);

  function isDark() {
    return root.getAttribute("data-theme") === "dark";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var footer = document.querySelector(".site-footer");
    if (!footer) return;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.innerHTML = '<span class="text"></span><span class="track" aria-hidden="true"><span class="thumb"></span></span>';
    var text = button.querySelector(".text");

    function sync() {
      text.textContent = isDark() ? "Light mode" : "Dark mode";
    }

    button.addEventListener("click", function () {
      apply(!isDark());
      saved = isDark() ? "dark" : "light";
      try { localStorage.setItem("theme", saved); } catch (e) {}
      sync();
    });

    // Track browser changes until the visitor picks a theme themselves.
    media.addEventListener("change", function (e) {
      if (saved) return;
      apply(e.matches);
      sync();
    });

    sync();
    footer.appendChild(button);
  });
})();
