// Portfolio d'Eya Adouni — scripts
// 1. Photo absente : on retire l'image et les initiales restent visibles.
// 2. Navigation : le lien actif suit la section visible à l'écran.

(function () {
  "use strict";

  // --- 1. Photo de profil : repli sur les initiales -----------------------
  var photo = document.querySelector(".card__photo img");
  if (photo) {
    photo.addEventListener("error", function () {
      photo.remove();
    });
    if (photo.complete && photo.naturalWidth === 0) {
      photo.remove();
    }
  }

  // --- 2. Lien de navigation actif ----------------------------------------
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + id;
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();   