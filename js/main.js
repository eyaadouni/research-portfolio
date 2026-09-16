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
    document.querySelectorAll(".page-section video").forEach(function (v) {
      if (v.closest(".page-section").id === id) {
        if (typeof v.play === "function") { v.play().catch(function () {}); }
      } else if (typeof v.pause === "function") {
        v.pause();
      }
    });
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

// =============================================================================
// Scènes générées : couverture interactive, coordination de plusieurs appareils,
// figures de l'OTI
// =============================================================================
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var COLOR = {
    text: "#e9ecf5", muted: "#a3abc4", accent: "#f5b646", green: "#5dcaa5",
    red: "#e24b4a", teal: "#5dcaa5", line: "rgba(233,236,245,0.18)", road: "#2b3452",
    bar: "#5f6785", blue: "#85b7eb"
  };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, parent) {
    var node = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (parent) { parent.appendChild(node); }
    return node;
  }

  function label(parent, x, y, str, attrs) {
    var base = { x: x, y: y, "font-family": "IBM Plex Sans, system-ui, sans-serif", "font-size": 12, fill: COLOR.muted };
    Object.keys(attrs || {}).forEach(function (k) { base[k] = attrs[k]; });
    var t = el("text", base, parent);
    t.textContent = str;
    return t;
  }

  function fr(n, d) { return n.toFixed(d).replace(".", ","); }
  function clear(node) { while (node.firstChild) { node.removeChild(node.firstChild); } }

  // Un élément est visible s'il a un offsetParent (donc pas dans un onglet
  // fermé en display:none) et si l'onglet du navigateur lui-même est actif.
  function isVisible(node) {
    return !document.hidden && !!node.offsetParent;
  }

  function drone(parent, x, y, color, extraClass) {
    var g = el("g", { class: "drone" + (extraClass ? " " + extraClass : ""), transform: "translate(" + x + " " + y + ")" }, parent);
    el("line", { x1: -17, y1: -6, x2: 17, y2: -6, stroke: COLOR.text, "stroke-width": 2 }, g);
    el("ellipse", { cx: -17, cy: -7, rx: 7, ry: 2.2, fill: "none", stroke: COLOR.text, "stroke-width": 1.5 }, g);
    el("ellipse", { cx: 17, cy: -7, rx: 7, ry: 2.2, fill: "none", stroke: COLOR.text, "stroke-width": 1.5 }, g);
    el("rect", { x: -8, y: -5, width: 16, height: 10, rx: 3, fill: COLOR.text }, g);
    el("circle", { cx: 0, cy: 7, r: 2.4, fill: color }, g);
    return g;
  }

  function car(parent, x, y, fill) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, parent);
    el("rect", { x: -8, y: -7, width: 16, height: 7, rx: 2, fill: fill }, g);
    el("rect", { x: -4, y: -10, width: 8, height: 4, rx: 1.5, fill: fill, opacity: 0.8 }, g);
    return g;
  }

  // --- 1. Couverture interactive : scène vivante --------------------------
  var ENV = {
    suburbain: { name: "suburbain", theta: 20.34, tan: 0.371 },
    urbain: { name: "urbain", theta: 42.44, tan: 0.914 },
    dense: { name: "urbain dense", theta: 54.62, tan: 1.409 }
  };
  var HMAX = 120;

  var covScene = document.getElementById("cov-scene");
  if (covScene) {
    var envSelect = document.getElementById("cov-env");
    var lengthSlider = document.getElementById("cov-l");
    var lengthOut = document.getElementById("cov-l-out");
    var hOut = document.getElementById("cov-h");
    var couvOut = document.getElementById("cov-c");
    var nOut = document.getElementById("cov-n");
    var formulaOut = document.getElementById("cov-formula");

    var envKey = envSelect ? envSelect.value : "suburbain";
    var L = lengthSlider ? Number(lengthSlider.value) : 800;
    var cars = [];
    var t = 0;

    var W = 720, H = 300, X0 = 40, X1 = 680, groundY = 232, vs = 150 / HMAX;
    var covSvg = el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", preserveAspectRatio: "xMidYMid meet" }, covScene);

    function compute() {
      var e = ENV[envKey];
      var h = Math.min(HMAX, (L / 2) * e.tan);
      var couv = 2 * h / e.tan;
      var N = Math.max(1, Math.ceil(L / couv - 1e-9));
      return { e: e, h: h, couv: couv, N: N };
    }

    function positions(n) {
      var list = [];
      for (var i = 0; i < n; i++) { list.push(L * (i + 0.5) / n); }
      return list;
    }

    // véhicules répartis sur la zone, chacun avec sa propre vitesse
    function buildCars() {
      cars = [];
      var n = 14;
      for (var k = 0; k < n; k++) {
        cars.push({ x: (L * (k + 0.5) / n) + (Math.random() * 40 - 20), spd: 38 + Math.random() * 22 });
      }
    }

    function frame() {
      // Onglet Recherche pas affiché, ou navigateur en arrière-plan :
      // on ne reconstruit rien, on se contente de revérifier un peu plus
      // tard au lieu de tourner à 60 images/seconde pour rien.
      if (!isVisible(covScene)) {
        window.setTimeout(function () { if (!reduceMotion) { window.requestAnimationFrame(frame); } }, 400);
        return;
      }

      var r = compute();
      var pos = positions(r.N);
      var half = r.couv / 2;
      var sx = (X1 - X0) / L;

      if (!reduceMotion) {
        cars.forEach(function (c) {
          c.x += c.spd * 0.016 * 3;
          if (c.x > L + 15) { c.x = -15; }
        });
      }

      clear(covSvg);

      // plafond réglementaire
      var ceilY = groundY - HMAX * vs;
      el("line", { x1: X0, y1: ceilY, x2: X1, y2: ceilY, stroke: COLOR.red, "stroke-width": 1, "stroke-dasharray": "6 5", opacity: 0.6 }, covSvg);
      label(covSvg, X1, ceilY - 6, "plafond réglementaire 120 m", { "text-anchor": "end", fill: COLOR.red, opacity: 0.85 });

      // bandes de couverture au sol
      pos.forEach(function (p) {
        var a = Math.max(0, p - half), b = Math.min(L, p + half);
        el("rect", { x: X0 + a * sx, y: groundY - 3, width: Math.max(0, (b - a) * sx), height: 6, fill: COLOR.green, opacity: 0.85, rx: 2 }, covSvg);
      });

      // route
      el("rect", { x: X0, y: groundY - 3, width: X1 - X0, height: 12, rx: 3, fill: COLOR.road }, covSvg);

      // cônes de couverture
      pos.forEach(function (p) {
        var x = X0 + p * sx, y = groundY - r.h * vs, hp = half * sx;
        el("polygon", { points: x + "," + y + " " + (x - hp) + "," + groundY + " " + (x + hp) + "," + groundY, fill: COLOR.accent, "fill-opacity": 0.12, stroke: COLOR.accent, "stroke-opacity": 0.5, "stroke-width": 1 }, covSvg);
      });

      // véhicules : vert si couvert, rouge sinon
      cars.forEach(function (c) {
        if (c.x < 0 || c.x > L) { return; }
        var covered = pos.some(function (p) { return Math.abs(c.x - p) <= half; });
        var cx = X0 + c.x * sx;
        el("rect", { x: cx - 5, y: groundY - 4, width: 10, height: 5, rx: 1.5, fill: covered ? COLOR.green : COLOR.red }, covSvg);
      });

      // drones : halo + noyau, léger flottement, cote d'altitude sur le premier
      pos.forEach(function (p, i) {
        var x = X0 + p * sx, y = groundY - r.h * vs + (reduceMotion ? 0 : Math.sin((t + i * 20) * 0.05) * 3);
        el("circle", { cx: x, cy: y, r: 7, fill: COLOR.accent, opacity: 0.18 }, covSvg);
        el("circle", { cx: x, cy: y, r: 3.5, fill: COLOR.accent }, covSvg);
        if (i === 0) {
          el("line", { x1: x, y1: y + 6, x2: x, y2: groundY - 4, stroke: COLOR.blue, "stroke-width": 1, "stroke-dasharray": "3 4", opacity: 0.7 }, covSvg);
          label(covSvg, x + 8, (y + groundY) / 2, "h* = " + fr(r.h, 0) + " m", { fill: COLOR.blue, "font-weight": 500 });
        }
      });

      // environnement et angle de site
      label(covSvg, X0, 20, "Environnement " + r.e.name + "  ·  θ* = " + fr(r.e.theta, 2) + "°", { fill: COLOR.text, "font-weight": 500, "font-size": 12.5 });

      // longueur de la zone
      el("line", { x1: X0, y1: 262, x2: X1, y2: 262, stroke: COLOR.muted, "stroke-width": 1, opacity: 0.5 }, covSvg);
      label(covSvg, (X0 + X1) / 2, 280, "zone blanche · L = " + L + " m · " + r.N + (r.N > 1 ? " appareils" : " appareil"), { "text-anchor": "middle", fill: COLOR.text });

      // lectures chiffrées à côté de la scène
      if (hOut) { hOut.textContent = fr(r.h, 0) + " m"; }
      if (couvOut) { couvOut.textContent = fr(r.couv, 0) + " m"; }
      if (nOut) { nOut.textContent = String(r.N); }
      if (lengthOut) { lengthOut.textContent = L + " m"; }
      if (formulaOut) {
        var plafonne = r.h >= HMAX;
        formulaOut.textContent = "h* = min(120 ; " + (L / 2) + " × " + fr(r.e.tan, 3) + ") = " + fr(r.h, 0) + " m" + (plafonne ? "  (plafonné)" : "") + "   ·   N = ⌈" + L + " / " + fr(r.couv, 0) + "⌉ = " + r.N;
      }

      t++;
      if (!reduceMotion) { window.requestAnimationFrame(frame); }
    }

    if (envSelect) {
      envSelect.addEventListener("change", function () { envKey = envSelect.value; if (reduceMotion) { frame(); } });
    }
    if (lengthSlider) {
      lengthSlider.addEventListener("input", function () { L = Number(lengthSlider.value); buildCars(); if (reduceMotion) { frame(); } });
    }

    buildCars();
    if (reduceMotion) { frame(); } else { window.requestAnimationFrame(frame); }
  }

  // --- 2. Coordination de plusieurs appareils -----------------------------
  var relayScene = document.getElementById("relay-scene");
  if (relayScene) {
    var RX0 = 60, RX1 = 660, RGROUND = 580, RHOVER = 140;
    var relaySvg = el("svg", { viewBox: "0 0 720 640", width: "100%", preserveAspectRatio: "xMidYMid meet" }, relayScene);

    var N_DRONES = 3;
    var dronePos = [];
    for (var di = 0; di < N_DRONES; di++) { dronePos.push(RX0 + (RX1 - RX0) * (di + 0.5) / N_DRONES); }
    var segmentW = (RX1 - RX0) / N_DRONES;

    var carX = RX0 - 10;
    var carSpeed = 2.1;

    function relayFrame() {
      // Même principe : rien à faire si l'onglet Recherche n'est pas ouvert.
      if (!isVisible(relayScene)) {
        window.setTimeout(function () { if (!reduceMotion) { window.requestAnimationFrame(relayFrame); } }, 400);
        return;
      }

      if (!reduceMotion) {
        carX += carSpeed;
        if (carX > RX1 + 10) { carX = RX0 - 10; }
      }

      clear(relaySvg);

      // route
      el("rect", { x: RX0, y: RGROUND - 3, width: RX1 - RX0, height: 12, rx: 3, fill: COLOR.road }, relaySvg);

      // cônes, segments de couverture et appareils
      dronePos.forEach(function (x, i) {
        var half = segmentW / 2;
        el("polygon", { points: x + "," + RHOVER + " " + (x - half) + "," + RGROUND + " " + (x + half) + "," + RGROUND, fill: COLOR.accent, "fill-opacity": 0.1, stroke: COLOR.accent, "stroke-opacity": 0.4, "stroke-width": 1 }, relaySvg);
        el("rect", { x: x - half, y: RGROUND - 3, width: segmentW, height: 6, fill: COLOR.green, opacity: 0.7, rx: 2 }, relaySvg);
        el("circle", { cx: x, cy: RHOVER, r: 7, fill: COLOR.accent, opacity: 0.18 }, relaySvg);
        el("circle", { cx: x, cy: RHOVER, r: 3.5, fill: COLOR.accent }, relaySvg);
        label(relaySvg, x, RHOVER - 14, "appareil " + (i + 1), { "text-anchor": "middle", fill: COLOR.text, "font-size": 11 });
      });

      // véhicule
      var activeIdx = Math.min(N_DRONES - 1, Math.max(0, Math.floor((carX - RX0) / segmentW)));
      el("rect", { x: carX - 5, y: RGROUND - 4, width: 10, height: 5, rx: 1.5, fill: COLOR.green }, relaySvg);

      // ligne de liaison véhicule → appareil actif
      el("line", { x1: carX, y1: RGROUND - 4, x2: dronePos[activeIdx], y2: RHOVER, stroke: COLOR.blue, "stroke-width": 1, "stroke-dasharray": "3 4", opacity: 0.6 }, relaySvg);
      label(relaySvg, RX0, 20, "Sous la couverture de l'appareil " + (activeIdx + 1), { fill: COLOR.text, "font-weight": 500 });

      if (!reduceMotion) { window.requestAnimationFrame(relayFrame); }
    }

    if (reduceMotion) { relayFrame(); } else { window.requestAnimationFrame(relayFrame); }
  }

  // --- 3. Facteur de sécurité ---------------------------------------------
  var sigSvg = document.getElementById("sig-svg");
  if (sigSvg) {
    var PX0 = 44, PX1 = 344, PY0 = 18, PY1 = 168;
    function sx(x) { return PX0 + x * (PX1 - PX0); }
    function sy(y) { return PY1 - y * (PY1 - PY0); }
    el("rect", { x: sx(0), y: PY0, width: sx(0.15) - sx(0), height: PY1 - PY0, fill: COLOR.red, "fill-opacity": 0.12 }, sigSvg);
    [0, 0.5, 1].forEach(function (v) {
      el("line", { x1: PX0, y1: sy(v), x2: PX1, y2: sy(v), stroke: COLOR.line, "stroke-width": 1 }, sigSvg);
      label(sigSvg, PX0 - 6, sy(v) + 4, fr(v, 1), { "text-anchor": "end", "font-size": 11 });
    });
    [0, 0.15, 0.3, 0.5, 0.75, 1].forEach(function (v) {
      label(sigSvg, sx(v), PY1 + 16, fr(v, 2).replace(",00", "").replace(/,(\d)0$/, ",$1"), { "text-anchor": "middle", "font-size": 11 });
    });
    el("line", { x1: PX0, y1: PY1, x2: PX1, y2: PY1, stroke: COLOR.muted, "stroke-width": 1 }, sigSvg);
    el("line", { x1: PX0, y1: PY0, x2: PX0, y2: PY1, stroke: COLOR.muted, "stroke-width": 1 }, sigSvg);
    var d = "";
    for (var i = 0; i <= 200; i++) {
      var x = i / 200, y = 1 / (1 + Math.exp(-25 * (x - 0.15)));
      d += (i === 0 ? "M" : "L") + sx(x).toFixed(1) + " " + sy(y).toFixed(1) + " ";
    }
    el("path", { d: d, fill: "none", stroke: COLOR.accent, "stroke-width": 2.5 }, sigSvg);
    el("line", { x1: sx(0.15), y1: PY0, x2: sx(0.15), y2: PY1, stroke: COLOR.red, "stroke-width": 1, "stroke-dasharray": "4 4" }, sigSvg);
    el("circle", { cx: sx(0.15), cy: sy(0.5), r: 4, fill: COLOR.red }, sigSvg);
    label(sigSvg, sx(0.15) + 8, sy(0.5) - 8, "c = 0,15 → f = 0,5", { fill: COLOR.red, "font-weight": 500 });
    label(sigSvg, sx(0.07), sy(0.9), "effondrement", { "text-anchor": "middle", fill: COLOR.red, "font-size": 11 });
    label(sigSvg, sx(0.65), sy(0.93) + 4, "f ≈ 1 : score inchangé", { "text-anchor": "middle", fill: COLOR.green, "font-size": 11 });
    label(sigSvg, PX1, PY1 + 34, "E × P", { "text-anchor": "end", fill: COLOR.text });
    label(sigSvg, PX0 + 4, PY0 + 4, "f", { fill: COLOR.text, "font-style": "italic" });
  }

  // --- 4. Hystérésis à double seuil --------------------------------------
  var hysSvg = document.getElementById("hys-svg");
  if (hysSvg) {
    var HX0 = 44, HX1 = 344, HY0 = 14, HY1 = 112, VMIN = 0.11, VMAX = 0.22;
    function hx(i, n) { return HX0 + i / (n - 1) * (HX1 - HX0); }
    function hy(v) { return HY1 - (v - VMIN) / (VMAX - VMIN) * (HY1 - HY0); }
    var seed = 7;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    var n = 120, values = [];
    for (var j = 0; j < n; j++) {
      values.push(0.165 + 0.02 * Math.sin(j / 6.5) + 0.012 * (rnd() - 0.5) * 2 + 0.008 * Math.sin(j / 2.1));
    }
    var single = [], hyst = [], alert = false, flipsSingle = 0, flipsHyst = 0, prevSingle = null;
    values.forEach(function (v) {
      var s = v < 0.15;
      if (prevSingle !== null && s !== prevSingle) { flipsSingle++; }
      prevSingle = s; single.push(s);
      var before = alert;
      if (!alert && v < 0.15) { alert = true; }
      else if (alert && v > 0.18) { alert = false; }
      if (before !== alert) { flipsHyst++; }
      hyst.push(alert);
    });
    el("line", { x1: HX0, y1: hy(0.15), x2: HX1, y2: hy(0.15), stroke: COLOR.red, "stroke-width": 1, "stroke-dasharray": "4 4" }, hysSvg);
    el("line", { x1: HX0, y1: hy(0.18), x2: HX1, y2: hy(0.18), stroke: COLOR.green, "stroke-width": 1, "stroke-dasharray": "4 4" }, hysSvg);
    label(hysSvg, HX1, hy(0.15) + 12, "alerte à 0,15", { "text-anchor": "end", fill: COLOR.red, "font-size": 11 });
    label(hysSvg, HX1, hy(0.18) - 5, "levée à 0,18", { "text-anchor": "end", fill: COLOR.green, "font-size": 11 });
    var path = "";
    values.forEach(function (v, i) { path += (i === 0 ? "M" : "L") + hx(i, n).toFixed(1) + " " + hy(v).toFixed(1) + " "; });
    el("path", { d: path, fill: "none", stroke: COLOR.text, "stroke-width": 1.4, opacity: 0.9 }, hysSvg);
    label(hysSvg, HX0, HY0 - 2, "E × P mesuré, bruité", { fill: COLOR.muted, "font-size": 11 });
    function strip(y, states, title, flips) {
      label(hysSvg, HX0, y - 4, title + " : " + flips + " basculements", { "font-size": 11, fill: COLOR.text });
      el("rect", { x: HX0, y: y, width: HX1 - HX0, height: 10, rx: 2, fill: COLOR.green, "fill-opacity": 0.35 }, hysSvg);
      var startI = null;
      for (var i = 0; i <= states.length; i++) {
        var on = i < states.length && states[i];
        if (on && startI === null) { startI = i; }
        if (!on && startI !== null) {
          el("rect", { x: hx(startI, n), y: y, width: Math.max(1.5, hx(i - 1, n) - hx(startI, n) + 1.5), height: 10, rx: 1, fill: COLOR.red, "fill-opacity": 0.9 }, hysSvg);
          startI = null;
        }
      }
    }
    strip(140, single, "Seuil unique", flipsSingle);
    strip(178, hyst, "Hystérésis à double seuil", flipsHyst);
    label(hysSvg, HX1, 200, "temps →", { "text-anchor": "end", "font-size": 11 });
  }

  // --- 5. Poids appris ----------------------------------------------------
  var wSvg = document.getElementById("w-svg");
  if (wSvg) {
    var PANELS = [
      { title: "Mission critique", w: [0.115, 0.127, 0.643, 0.114], dom: 2, note: "→ historique" },
      { title: "Mission longue", w: [0.508, 0.165, 0.165, 0.163], dom: 0, note: "→ énergie" },
      { title: "Mission essaim", w: [0.129, 0.145, 0.153, 0.573], dom: 3, note: "→ comportement" },
      { title: "Conditions difficiles", w: [0.146, 0.543, 0.160, 0.151], dom: 1, note: "→ état physique" }
    ];
    var DIMS = ["E", "P", "H", "C"];
    var panelW = 165, gap = 12, left = 24, top = 40, plotH = 130, baseY = top + plotH;
    PANELS.forEach(function (p, pi) {
      var x0 = left + pi * (panelW + gap);
      label(wSvg, x0 + panelW / 2, 22, p.title, { "text-anchor": "middle", fill: COLOR.text, "font-weight": 500, "font-size": 12.5 });
      el("line", { x1: x0, y1: baseY, x2: x0 + panelW, y2: baseY, stroke: COLOR.line }, wSvg);
      p.w.forEach(function (v, di) {
        var bw = 28, bx = x0 + 14 + di * 38, bh = v / 0.7 * plotH;
        el("rect", { x: bx, y: baseY - bh, width: bw, height: bh, rx: 3, fill: di === p.dom ? COLOR.accent : COLOR.bar }, wSvg);
        label(wSvg, bx + bw / 2, baseY - bh - 5, fr(v, 3), { "text-anchor": "middle", "font-size": 10.5, fill: di === p.dom ? COLOR.accent : COLOR.muted });
        label(wSvg, bx + bw / 2, baseY + 15, DIMS[di], { "text-anchor": "middle", fill: COLOR.text, "font-size": 12 });
      });
      label(wSvg, x0 + panelW / 2, baseY + 36, p.note, { "text-anchor": "middle", fill: COLOR.accent, "font-size": 12, "font-weight": 500 });
    });
  }
})();