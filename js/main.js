// Portfolio d'Eya Adouni — scripts
// 1. Photo de profil : essai photo.jpg puis photo.png, sinon les initiales.
// 2. Navigation : une page à la fois, menu fixe, adresse avec #page.
// 3. Images absentes : un cadre « Capture à venir » à la place.
// 4. Vidéo : pas de lecture automatique si l'utilisateur limite les animations.
// 5. Simulateur OTI (poids du mémoire).
// 6. Galerie de la plateforme et visionneuse.

(function () {
  "use strict";

  // --- 1. Photo de profil -------------------------------------------------
  var photo = document.querySelector(".card__photo img");
  if (photo) {
    var triedFallback = false;
    function photoFailed() {
      var fallback = photo.getAttribute("data-fallback");
      if (fallback && !triedFallback) {
        triedFallback = true;
        photo.src = fallback;
      } else {
        photo.remove();
      }
    }
    photo.addEventListener("error", photoFailed);
    if (photo.complete && photo.naturalWidth === 0) { photoFailed(); }
  }

  // --- 2. Navigation par pages --------------------------------------------
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a[data-page]"));
  var pages = Array.prototype.slice.call(document.querySelectorAll(".page-section"));
  var pageIds = pages.map(function (p) { return p.id; });

  function showPage(id, scrollTop) {
    if (pageIds.indexOf(id) === -1) { id = pageIds[0]; }
    pages.forEach(function (page) {
      page.classList.toggle("is-active", page.id === id);
    });
    navLinks.forEach(function (link) {
      if (link.getAttribute("data-page") === id) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    if (scrollTop) { window.scrollTo({ top: 0, left: 0, behavior: "auto" }); }
    var video = document.querySelector("#" + id + " video[autoplay]");
    if (video && typeof video.play === "function") { video.play().catch(function () {}); }
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      var id = link.getAttribute("data-page");
      if (window.location.hash !== "#" + id) {
        window.history.pushState(null, "", "#" + id);
      }
      showPage(id, true);
    });
  });

  window.addEventListener("popstate", function () {
    showPage(window.location.hash.replace("#", ""), true);
  });

  showPage(window.location.hash.replace("#", ""), false);

  // --- 3. Images absentes -------------------------------------------------
  function placeholderFor(img, label) {
    var box = document.createElement("div");
    box.className = "figure__placeholder";
    box.textContent = label || "Capture à venir";
    img.replaceWith(box);
  }

  function watchImage(img, label) {
    img.addEventListener("error", function () { placeholderFor(img, label); });
    if (img.complete && img.naturalWidth === 0) { placeholderFor(img, label); }
  }

  document.querySelectorAll(".fig img").forEach(function (img) { watchImage(img); });

  // --- 4. Vidéo d'introduction -------------------------------------------
  var introVideo = document.querySelector(".intro__video video");
  if (introVideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    introVideo.removeAttribute("autoplay");
    introVideo.setAttribute("controls", "");
    introVideo.pause();
  }

  // --- 5. Simulateur OTI --------------------------------------------------
  // Poids appris par la forêt aléatoire (mémoire, équations 3.10 à 3.13).
  var WEIGHTS = {
    critique:  { e: 0.115, p: 0.127, h: 0.643, c: 0.114 },
    longue:    { e: 0.508, p: 0.165, h: 0.165, c: 0.163 },
    essaim:    { e: 0.129, p: 0.145, h: 0.153, c: 0.573 },
    difficile: { e: 0.146, p: 0.543, h: 0.160, c: 0.151 }
  };
  var LABELS = { e: "énergie", p: "état physique", h: "historique", c: "comportement" };
  var KEYS = ["e", "p", "h", "c"];

  var mission = document.getElementById("sim-mission");
  var score = document.getElementById("sim-score");
  var verdict = document.getElementById("sim-verdict");
  var factor = document.getElementById("sim-factor");
  var dominant = document.getElementById("sim-dominant");

  function toFr(n) { return n.toFixed(2).replace(".", ","); }

  function updateSimulator() {
    var values = {};
    KEYS.forEach(function (key) {
      var input = document.getElementById("sim-" + key);
      values[key] = Number(input.value) / 100;
      document.getElementById("sim-" + key + "-out").textContent = input.value;
    });

    var w = WEIGHTS[mission.value];
    var base = w.e * values.e + w.p * values.p + w.h * values.h + w.c * values.c;
    var safety = 1 / (1 + Math.exp(-25 * (values.e * values.p - 0.15)));
    var oti = base * safety;

    score.textContent = toFr(oti);
    factor.textContent = "Facteur de sécurité : " + toFr(safety);

    var best = KEYS.reduce(function (a, b) { return w[a] >= w[b] ? a : b; });
    dominant.textContent = "Dimension dominante : " + LABELS[best] + " (" + toFr(w[best]) + ")";

    verdict.className = "sim__verdict";
    if (values.e * values.p < 0.15) {
      verdict.textContent = "Écarté par le filtrage";
      verdict.classList.add("sim__verdict--no");
    } else if (oti < 0.40) {
      verdict.textContent = "Non recommandé";
      verdict.classList.add("sim__verdict--mid");
    } else {
      verdict.textContent = "Éligible";
      verdict.classList.add("sim__verdict--ok");
    }
  }

  if (mission && score) {
    KEYS.forEach(function (key) {
      document.getElementById("sim-" + key).addEventListener("input", updateSimulator);
    });
    mission.addEventListener("change", updateSimulator);
    updateSimulator();
  }

  // --- 6. Galerie de la plateforme ---------------------------------------
  // Les neuf modules du chapitre 4 du mémoire. Pour activer une capture :
  // déposer l'image dans assets/img/ avec le nom indiqué.
  var GALLERY = [
    {
      src: "assets/img/plateforme-01-vue-ensemble.jpg",
      title: "Vue d'ensemble du poste de commandement",
      text: "Carte, journal, état de la flotte, liste des zones et panneau de décision sur un écran unique. La bande supérieure donne l'état instantané de la flotte (disponibles, en mission, en charge, en maintenance) et le nombre de zones couvertes et en attente. Tous les modules sont synchronisés."
    },
    {
      src: "assets/img/plateforme-02-carte.jpg",
      title: "Carte opérationnelle",
      text: "Cartographie réelle de l'agglomération bordelaise, alimentée par des données géographiques ouvertes. Les zones blanches sont tracées sur de véritables axes : une rocade, des quais urbains, un corridor autoroutier et une route départementale rurale. Chaque zone est interactive : sa sélection déclenche la chaîne d'analyse complète."
    },
    {
      src: "assets/img/plateforme-03-flotte.jpg",
      title: "Fiches de la flotte",
      text: "Chaque appareil dispose d'une fiche : les quatre dimensions de l'indice sous forme de barres, son carnet de missions et une courbe d'évolution qui retrace son historique au fil des missions."
    },
    {
      src: "assets/img/plateforme-04-zones.jpg",
      title: "Liste des zones blanches",
      text: "Chaque zone est décrite par sa localisation, sa longueur, la densité de trafic qui la traverse et son niveau de criticité. D'un clic, la chaîne complète se déclenche : détection du type de mission, filtrage, scoring, affectation."
    },
    {
      src: "assets/img/plateforme-05-decision.jpg",
      title: "Panneau de décision et explicabilité",
      text: "Le module où se matérialise la contribution du mémoire. Le type de mission détecté détermine les poids appliqués ; pour chaque appareil, la contribution exacte de chaque dimension au score est affichée, et l'opérateur peut corriger le type de mission avant le lancement."
    },
    {
      src: "assets/img/plateforme-06-jumeau.jpg",
      title: "Jumeau numérique et projection avant engagement",
      text: "La mission est simulée avant d'être engagée : à partir du bilan énergétique, l'évolution de la charge et de l'indice est projetée jusqu'au terme de la mission. Trois verdicts en découlent, dont l'alerte « batterie insuffisante en fin de mission, prévoir un relais »."
    },
    {
      src: "assets/img/plateforme-07-journal.jpg",
      title: "Journal d'événements",
      text: "L'intégralité du raisonnement, étape par étape et horodatée : détection de la zone, hauteur calculée, couverture par appareil, nombre d'appareils, sélection OTI, affectation, coût minimisé. C'est ce journal qui a permis de repérer et corriger une anomalie d'affectation pendant le développement."
    },
    {
      src: "assets/img/plateforme-08-essaim.jpg",
      title: "Coordination en essaim",
      text: "Lorsqu'une zone excède la couverture d'un appareil : découpage en sous-zones, position cible de chacune, affectation par l'algorithme hongrois, et recouvrement visible entre sous-zones adjacentes. La sélection des appareils (fiabilité) et leur affectation (coût) apparaissent comme deux décisions séparées."
    },
    {
      src: "assets/img/plateforme-09-rotation.jpg",
      title: "Rotation longue durée",
      text: "Le second cas du chapitre 2 : la zone est courte mais la mission excède l'autonomie. Trois seuils ordonnés, alerte, transfert, retour ; le remplaçant est en position avant que l'appareil en poste ne parte, et la charge de chaque appareil est suivie en continu."
    }
  ];

  var gallery = document.getElementById("gallery");
  var lightbox = document.getElementById("lightbox");
  var current = 0;

  function showInLightbox(src, title, text, single) {
    var img = document.getElementById("lightbox-img");
    var empty = document.getElementById("lightbox-empty");
    img.hidden = false;
    empty.hidden = true;
    img.src = src;
    img.alt = title;
    document.getElementById("lightbox-title").textContent = title;
    document.getElementById("lightbox-desc").textContent = text;
    lightbox.classList.toggle("lightbox--single", !!single);
    if (!lightbox.open) { lightbox.showModal(); }
  }

  function openItem(index) {
    current = (index + GALLERY.length) % GALLERY.length;
    var item = GALLERY[current];
    showInLightbox(item.src, item.title, item.text, false);
    document.getElementById("lightbox-count").textContent = (current + 1) + " / " + GALLERY.length;
  }

  if (gallery && lightbox && typeof lightbox.showModal === "function") {
    GALLERY.forEach(function (item, index) {
      var tile = document.createElement("button");
      tile.type = "button";
      tile.className = "tile";
      tile.setAttribute("aria-label", "Agrandir : " + item.title);

      var img = document.createElement("img");
      img.src = item.src;
      img.alt = "";
      img.loading = "lazy";
      tile.appendChild(img);
      watchImage(img, item.title);

      var caption = document.createElement("span");
      caption.className = "tile__caption";
      caption.textContent = item.title;
      tile.appendChild(caption);

      tile.addEventListener("click", function () { openItem(index); });
      gallery.appendChild(tile);
    });

    document.getElementById("lightbox-close").addEventListener("click", function () { lightbox.close(); });
    document.getElementById("lightbox-prev").addEventListener("click", function () { openItem(current - 1); });
    document.getElementById("lightbox-next").addEventListener("click", function () { openItem(current + 1); });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) { lightbox.close(); }
    });

    document.addEventListener("keydown", function (event) {
      if (!lightbox.open || lightbox.classList.contains("lightbox--single")) { return; }
      if (event.key === "ArrowLeft") { openItem(current - 1); }
      if (event.key === "ArrowRight") { openItem(current + 1); }
    });

    var lightboxImg = document.getElementById("lightbox-img");
    lightboxImg.addEventListener("error", function () {
      lightboxImg.hidden = true;
      document.getElementById("lightbox-empty").hidden = false;
    });

    // Les figures du texte s'agrandissent aussi au clic.
    document.querySelectorAll(".fig img").forEach(function (img) {
      img.addEventListener("click", function () {
        var caption = img.closest("figure").querySelector("figcaption");
        showInLightbox(img.src, caption ? caption.textContent : "", "", true);
      });
    });
  }
})();