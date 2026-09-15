// Portfolio d'Eya Adouni — scripts
// 1. Photo absente : les initiales restent visibles.
// 2. Navigation : le lien actif suit la section visible.
// 3. Images absentes : un cadre « Capture à venir » à la place.
// 4. Vidéo : pas de lecture automatique si l'utilisateur limite les animations.
// 5. Simulateur OTI.
// 6. Galerie de la plateforme et visionneuse.

(function () {
  "use strict";

  // --- 1. Photo de profil -------------------------------------------------
  var photo = document.querySelector(".card__photo img");
  if (photo) {
    photo.addEventListener("error", function () { photo.remove(); });
    if (photo.complete && photo.naturalWidth === 0) { photo.remove(); }
  }

  // --- 2. Lien de navigation actif ----------------------------------------
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { setActive(entry.target.id); }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (section) { observer.observe(section); });
  }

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
  var video = document.querySelector(".intro__video video");
  if (video && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.removeAttribute("autoplay");
    video.setAttribute("controls", "");
    video.pause();
  }

  // --- 5. Simulateur OTI --------------------------------------------------
  // Poids appris par le modèle Random Forest, par type de mission.
  var WEIGHTS = {
    critique:  { e: 0.118, p: 0.114, h: 0.666, c: 0.101 },
    longue:    { e: 0.548, p: 0.152, h: 0.151, c: 0.149 },
    essaim:    { e: 0.136, p: 0.149, h: 0.141, c: 0.574 },
    difficile: { e: 0.148, p: 0.526, h: 0.168, c: 0.158 }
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
    if (oti >= 0.7) {
      verdict.textContent = "Recommandé";
      verdict.classList.add("sim__verdict--ok");
    } else if (oti >= 0.45) {
      verdict.textContent = "Acceptable";
      verdict.classList.add("sim__verdict--mid");
    } else {
      verdict.textContent = "Écarté";
      verdict.classList.add("sim__verdict--no");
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
  // Pour activer une capture : déposer l'image dans assets/img/ avec le nom indiqué.
  var GALLERY = [
    {
      src: "assets/img/dashboard-carte.jpg",
      title: "Carte réelle de Bordeaux",
      text: "Carte Leaflet sur fond OpenStreetMap. Les zones blanches sont dessinées en rouge sur la rocade A630, les quais et le corridor A63 ; les positions calculées des drones et leurs zones couvertes s'affichent par-dessus."
    },
    {
      src: "assets/img/dashboard-mission.jpg",
      title: "Détection du type de mission",
      text: "La plateforme reconnaît le type de mission (critique, longue, essaim, difficile) à partir de la zone à couvrir, charge les poids appris correspondants, et laisse l'opérateur corriger le choix à la main."
    },
    {
      src: "assets/img/dashboard-selection.jpg",
      title: "Sélection OTI expliquée",
      text: "Classement des drones par score. Pour chaque drone, la contribution de chaque dimension est visible : on sait pourquoi il est retenu ou écarté, et le facteur de sécurité apparaît en clair."
    },
    {
      src: "assets/img/dashboard-affectation.jpg",
      title: "Affectation optimale",
      text: "Les drones retenus sont affectés aux positions calculées par l'algorithme hongrois. Exemple : trois drones pour un corridor de 2 500 m, chacun déployé et crédité individuellement."
    },
    {
      src: "assets/img/dashboard-journal.jpg",
      title: "Journal d'événements en temps réel",
      text: "Sélection, affectation, déploiement, arrivée en position, mise à jour de l'historique : chaque étape est horodatée, drone par drone, avec les alertes batterie et les minuteries de mission."
    },
    {
      src: "assets/img/dashboard-deviation.jpg",
      title: "Déviation et correction",
      text: "Simulation d'une déviation de trajectoire, puis retour sur la route prévue par waypoints. La communication bidirectionnelle entre drones permet de réagir sans intervention humaine."
    },
    {
      src: "assets/img/dashboard-jumeau.jpg",
      title: "Jumeau numérique",
      text: "Projection de l'OTI futur de chaque drone à partir de sa consommation et de son usure : on anticipe quel drone deviendra inéligible avant qu'il ne le soit."
    },
    {
      src: "assets/img/dashboard-apprentissage.jpg",
      title: "Apprentissage en ligne",
      text: "Après chaque mission, l'historique du drone est mis à jour et la courbe d'apprentissage évolue : l'indice s'améliore avec l'usage."
    },
    {
      src: "assets/img/dashboard-statistiques.jpg",
      title: "Statistiques et comparaison des modèles",
      text: "Résultats de Random Forest, XGBoost et LightGBM (R², dimensions dominantes par mission) et poids appris affichés dans la plateforme."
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
      if (!lightbox.open) { return; }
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