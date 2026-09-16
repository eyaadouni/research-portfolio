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
// Scènes générées de la page Recherche : couverture interactive, coordination
// de plusieurs appareils, facteur de sécurité, hystérésis.
// Principe : chaque scène est construite une seule fois ; seuls les éléments
// qui bougent sont mis à jour, et rien ne tourne quand la scène est invisible.
// =============================================================================
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var COLOR = {
    text: "#e9ecf5", muted: "#a3abc4", accent: "#f5b646", green: "#5dcaa5",
    red: "#e24b4a", line: "rgba(233,236,245,0.18)", road: "#2b3452", blue: "#85b7eb"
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

  // Animations légères en CSS (flottement des drones, défilement des véhicules) :
  // aucune image par seconde à calculer en JavaScript.
  if (!document.getElementById("scenes-style")) {
    var style = document.createElement("style");
    style.id = "scenes-style";
    style.textContent =
      "@keyframes scene-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}" +
      "@keyframes scene-drive{from{transform:translateX(-30px)}to{transform:translateX(670px)}}" +
      ".scene-bob{animation:scene-bob 2.6s ease-in-out infinite}" +
      ".scene-car{animation:scene-drive 9s linear infinite}" +
      "@media (prefers-reduced-motion:reduce){.scene-bob,.scene-car{animation:none}}";
    document.head.appendChild(style);
  }

  // Boucle d'animation qui ne tourne que si la scène est à l'écran et l'onglet actif.
  function animate(node, step) {
    if (reduceMotion) { step(0); return; }
    var visible = false, running = false, last = null;
    function loop(now) {
      if (!visible || document.hidden) { running = false; last = null; return; }
      if (last === null) { last = now; }
      step((now - last) / 1000);
      last = now;
      window.requestAnimationFrame(loop);
    }
    function start() { if (!running) { running = true; window.requestAnimationFrame(loop); } }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) { start(); }
      }).observe(node);
    } else { visible = true; start(); }
    document.addEventListener("visibilitychange", function () { if (!document.hidden && visible) { start(); } });
    step(0);
  }

  function droneIcon(parent, x, y, color) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, parent);
    var inner = el("g", { "class": "scene-bob" }, g);
    el("line", { x1: -17, y1: -6, x2: 17, y2: -6, stroke: COLOR.text, "stroke-width": 2 }, inner);
    el("ellipse", { cx: -17, cy: -7, rx: 7, ry: 2.2, fill: "none", stroke: COLOR.text, "stroke-width": 1.5 }, inner);
    el("ellipse", { cx: 17, cy: -7, rx: 7, ry: 2.2, fill: "none", stroke: COLOR.text, "stroke-width": 1.5 }, inner);
    el("rect", { x: -8, y: -5, width: 16, height: 10, rx: 3, fill: COLOR.text }, inner);
    el("circle", { cx: 0, cy: 7, r: 2.4, fill: color || COLOR.accent }, inner);
    return g;
  }

  // --- 1. Couverture interactive -----------------------------------------
  var ENV = {
    suburbain: { name: "suburbain", theta: 20.34, tan: 0.371 },
    urbain: { name: "urbain", theta: 42.44, tan: 0.9125 },
    dense: { name: "urbain dense", theta: 54.62, tan: 1.409 }
  };
  var HMAX = 120;

  var covScene = document.getElementById("cov-scene");
  if (covScene) {
    var envSelect = document.getElementById("cov-env");
    var lengthSlider = document.getElementById("cov-l");
    var outs = {
      L: document.getElementById("cov-l-out"), h: document.getElementById("cov-h"),
      c: document.getElementById("cov-c"), n: document.getElementById("cov-n"),
      f: document.getElementById("cov-formula")
    };
    var W = 720, H = 300, X0 = 40, X1 = 680, GROUND = 232, VS = 150 / HMAX;
    var covSvg = el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", preserveAspectRatio: "xMidYMid meet", role: "img" }, covScene);

    function compute(L, e) {
      var h = Math.min(HMAX, (L / 2) * e.tan);
      var couv = 2 * h / e.tan;
      var N = Math.max(1, Math.ceil(L / couv - 1e-9));
      if (N === 1) { couv = L; }
      var pos = [];
      for (var i = 0; i < N; i++) { pos.push(N === 1 ? L / 2 : Math.min(couv / 2 + i * couv, L - couv / 2)); }
      return { h: h, couv: couv, N: N, pos: pos };
    }

    function renderCoverage() {
      var e = ENV[envSelect ? envSelect.value : "suburbain"];
      var L = lengthSlider ? Number(lengthSlider.value) : 800;
      var r = compute(L, e);
      var sx = (X1 - X0) / L, half = r.couv / 2;

      clear(covSvg);

      var ceilY = GROUND - HMAX * VS;
      el("line", { x1: X0, y1: ceilY, x2: X1, y2: ceilY, stroke: COLOR.red, "stroke-width": 1, "stroke-dasharray": "6 5", opacity: 0.6 }, covSvg);
      label(covSvg, X1, ceilY - 6, "plafond réglementaire 120 m", { "text-anchor": "end", fill: COLOR.red, opacity: 0.85 });

      r.pos.forEach(function (p) {
        var a = Math.max(0, p - half), b = Math.min(L, p + half);
        el("rect", { x: X0 + a * sx, y: GROUND - 3, width: Math.max(0, (b - a) * sx), height: 6, fill: COLOR.green, opacity: 0.85, rx: 2 }, covSvg);
      });
      el("rect", { x: X0, y: GROUND - 3, width: X1 - X0, height: 12, rx: 3, fill: COLOR.road }, covSvg);

      r.pos.forEach(function (p) {
        var x = X0 + p * sx, y = GROUND - r.h * VS, hp = half * sx;
        el("polygon", { points: x + "," + y + " " + (x - hp) + "," + GROUND + " " + (x + hp) + "," + GROUND, fill: COLOR.accent, "fill-opacity": 0.12, stroke: COLOR.accent, "stroke-opacity": 0.5, "stroke-width": 1 }, covSvg);
      });

      // Véhicules : la zone est entièrement couverte par construction (N choisi
      // pour cela), donc tous connectés ; le défilement est une animation CSS.
      var clip = el("clipPath", { id: "cov-lane-clip" }, covSvg);
      el("rect", { x: 0, y: -10, width: X1 - X0, height: 20 }, clip);
      var lane = el("g", { transform: "translate(" + X0 + " " + (GROUND - 4) + ")", "clip-path": "url(#cov-lane-clip)" }, covSvg);
      [0, 2.2, 4.6, 6.9].forEach(function (delay) {
        var car = el("g", { "class": "scene-car", style: "animation-delay:-" + delay + "s" }, lane);
        el("rect", { x: -5, y: 0, width: 10, height: 5, rx: 1.5, fill: COLOR.green }, car);
      });

      r.pos.forEach(function (p, i) {
        var x = X0 + p * sx, y = GROUND - r.h * VS;
        droneIcon(covSvg, x, y - 6);
        if (i === 0) {
          el("line", { x1: x, y1: y + 6, x2: x, y2: GROUND - 4, stroke: COLOR.blue, "stroke-width": 1, "stroke-dasharray": "3 4", opacity: 0.7 }, covSvg);
          label(covSvg, x + 8, (y + GROUND) / 2, "h* = " + fr(r.h, 0) + " m", { fill: COLOR.blue, "font-weight": 500 });
        }
      });

      label(covSvg, X0, 20, "Environnement " + e.name + "  ·  θ* = " + fr(e.theta, 2) + "°", { fill: COLOR.text, "font-weight": 500, "font-size": 12.5 });
      el("line", { x1: X0, y1: 262, x2: X1, y2: 262, stroke: COLOR.muted, "stroke-width": 1, opacity: 0.5 }, covSvg);
      label(covSvg, (X0 + X1) / 2, 280, "zone blanche · L = " + L + " m · " + r.N + (r.N > 1 ? " appareils" : " appareil"), { "text-anchor": "middle", fill: COLOR.text });

      if (outs.h) { outs.h.textContent = fr(r.h, 0) + " m"; }
      if (outs.c) { outs.c.textContent = fr(r.couv, 0) + " m"; }
      if (outs.n) { outs.n.textContent = String(r.N); }
      if (outs.L) { outs.L.textContent = L + " m"; }
      if (outs.f) {
        outs.f.textContent = "h* = min(120 ; " + (L / 2) + " × " + fr(e.tan, 3) + ") = " + fr(r.h, 0) + " m" +
          (r.h >= HMAX ? " (plafonné)" : "") + "   ·   N = ⌈" + L + " / " + fr(r.couv, 0) + "⌉ = " + r.N;
      }
    }

    if (envSelect) { envSelect.addEventListener("change", renderCoverage); }
    if (lengthSlider) { lengthSlider.addEventListener("input", renderCoverage); }
    renderCoverage();
  }

  // --- 2. Coordination de plusieurs appareils : un véhicule traverse trois
  //        segments couverts, la liaison passe d'un appareil au suivant ------
  var relayScene = document.getElementById("relay-scene");
  if (relayScene) {
    var RX0 = 60, RX1 = 660, RGROUND = 236, RHOVER = 96, N_DRONES = 3;
    var relaySvg = el("svg", { viewBox: "0 0 720 290", width: "100%", preserveAspectRatio: "xMidYMid meet", role: "img" }, relayScene);
    var segW = (RX1 - RX0) / N_DRONES;
    var dronesX = [];
    for (var di = 0; di < N_DRONES; di++) { dronesX.push(RX0 + segW * (di + 0.5)); }

    el("rect", { x: RX0, y: RGROUND - 3, width: RX1 - RX0, height: 12, rx: 3, fill: COLOR.road }, relaySvg);
    dronesX.forEach(function (x, i) {
      el("polygon", { points: x + "," + RHOVER + " " + (x - segW / 2) + "," + RGROUND + " " + (x + segW / 2) + "," + RGROUND, fill: COLOR.accent, "fill-opacity": 0.1, stroke: COLOR.accent, "stroke-opacity": 0.4, "stroke-width": 1 }, relaySvg);
      el("rect", { x: x - segW / 2, y: RGROUND - 3, width: segW, height: 6, fill: COLOR.green, opacity: 0.7, rx: 2 }, relaySvg);
      droneIcon(relaySvg, x, RHOVER - 6);
      label(relaySvg, x, RHOVER - 26, "appareil " + (i + 1), { "text-anchor": "middle", fill: COLOR.text, "font-size": 11 });
    });
    label(relaySvg, RX0, 262, "zone trop longue pour un seul appareil : trois segments, trois positions cibles, affectation par l'algorithme hongrois", { fill: COLOR.muted, "font-size": 10.5 });
    var link = el("line", { x1: 0, y1: RGROUND - 4, x2: 0, y2: RHOVER, stroke: COLOR.blue, "stroke-width": 1, "stroke-dasharray": "3 4", opacity: 0.7 }, relaySvg);
    var carRect = el("rect", { x: -5, y: RGROUND - 4, width: 10, height: 5, rx: 1.5, fill: COLOR.green }, relaySvg);
    var status = label(relaySvg, RX0, 22, "", { fill: COLOR.text, "font-weight": 500 });

    var carX = RX0, active = -1;
    animate(relayScene, function (dt) {
      carX += 55 * dt;
      if (carX > RX1 + 10) { carX = RX0 - 10; }
      var idx = Math.min(N_DRONES - 1, Math.max(0, Math.floor((carX - RX0) / segW)));
      carRect.setAttribute("x", carX - 5);
      link.setAttribute("x1", carX);
      link.setAttribute("x2", dronesX[idx]);
      if (idx !== active) {
        active = idx;
        status.textContent = "Véhicule relié à l'appareil " + (idx + 1) + " · la couverture est continue d'un segment à l'autre";
      }
    });
  }

  // --- 3. Facteur de sécurité (avec curseur) ------------------------------
  var sigHost = document.getElementById("sigmoid-fig");
  if (sigHost) {
    var sigSvg = el("svg", { viewBox: "0 0 360 210", width: "100%", role: "img" }, sigHost);
    var PX0 = 44, PX1 = 344, PY0 = 18, PY1 = 168;
    var sx2 = function (x) { return PX0 + x * (PX1 - PX0); };
    var sy2 = function (y) { return PY1 - y * (PY1 - PY0); };
    var f = function (x) { return 1 / (1 + Math.exp(-25 * (x - 0.15))); };
    el("rect", { x: sx2(0), y: PY0, width: sx2(0.15) - sx2(0), height: PY1 - PY0, fill: COLOR.red, "fill-opacity": 0.12 }, sigSvg);
    el("rect", { x: sx2(0.3), y: PY0, width: sx2(1) - sx2(0.3), height: PY1 - PY0, fill: COLOR.green, "fill-opacity": 0.07 }, sigSvg);
    [0, 0.5, 1].forEach(function (v) {
      el("line", { x1: PX0, y1: sy2(v), x2: PX1, y2: sy2(v), stroke: COLOR.line, "stroke-width": 1 }, sigSvg);
      label(sigSvg, PX0 - 6, sy2(v) + 4, fr(v, 1), { "text-anchor": "end", "font-size": 11 });
    });
    [0, 0.15, 0.3, 0.5, 0.75, 1].forEach(function (v) {
      label(sigSvg, sx2(v), PY1 + 16, fr(v, 2).replace(",00", "").replace(/,(\d)0$/, ",$1"), { "text-anchor": "middle", "font-size": 11 });
    });
    el("line", { x1: PX0, y1: PY1, x2: PX1, y2: PY1, stroke: COLOR.muted, "stroke-width": 1 }, sigSvg);
    el("line", { x1: PX0, y1: PY0, x2: PX0, y2: PY1, stroke: COLOR.muted, "stroke-width": 1 }, sigSvg);
    var d = "";
    for (var i = 0; i <= 200; i++) {
      var xx = i / 200;
      d += (i === 0 ? "M" : "L") + sx2(xx).toFixed(1) + " " + sy2(f(xx)).toFixed(1) + " ";
    }
    el("path", { d: d, fill: "none", stroke: COLOR.accent, "stroke-width": 2.5 }, sigSvg);
    el("line", { x1: sx2(0.15), y1: PY0, x2: sx2(0.15), y2: PY1, stroke: COLOR.red, "stroke-width": 1, "stroke-dasharray": "4 4" }, sigSvg);
    label(sigSvg, sx2(0.07), sy2(0.62), "effon-", { "text-anchor": "middle", fill: COLOR.red, "font-size": 11 });
    label(sigSvg, sx2(0.07), sy2(0.54), "drement", { "text-anchor": "middle", fill: COLOR.red, "font-size": 11 });
    label(sigSvg, sx2(0.65), sy2(0.93) + 4, "f ≈ 1 : score inchangé", { "text-anchor": "middle", fill: COLOR.green, "font-size": 11 });
    label(sigSvg, PX1, PY1 + 34, "E × P", { "text-anchor": "end", fill: COLOR.text });
    label(sigSvg, PX0 + 4, PY0 + 4, "f", { fill: COLOR.text, "font-style": "italic" });

    var guide = el("line", { x1: PX0, x2: PX0, y1: 0, y2: 0, stroke: COLOR.line, "stroke-width": 1 }, sigSvg);
    var dot = el("circle", { r: 4.5, fill: COLOR.accent }, sigSvg);
    var dotLabel = label(sigSvg, 0, 0, "", { fill: COLOR.text, "font-weight": 500, "font-size": 11 });
    var slider = document.getElementById("sig-x"), out = document.getElementById("sig-out");
    function updateDot() {
      var x = slider ? Number(slider.value) / 100 : 0.15, y = f(x);
      dot.setAttribute("cx", sx2(x)); dot.setAttribute("cy", sy2(y));
      guide.setAttribute("x2", sx2(x)); guide.setAttribute("y1", sy2(y)); guide.setAttribute("y2", sy2(y));
      dotLabel.setAttribute("x", sx2(x) + (x > 0.7 ? -8 : 8)); dotLabel.setAttribute("y", sy2(y) - 9);
      dotLabel.setAttribute("text-anchor", x > 0.7 ? "end" : "start");
      dotLabel.textContent = "f(" + fr(x, 2) + ") = " + fr(y, 2);
      if (out) { out.textContent = "f(" + fr(x, 2) + ") = " + fr(y, 2); }
    }
    if (slider) { slider.addEventListener("input", updateDot); }
    updateDot();
  }

  // --- 4. Hystérésis à double seuil ---------------------------------------
  var hysHost = document.getElementById("hyst-fig");
  if (hysHost) {
    var hysSvg = el("svg", { viewBox: "0 0 360 210", width: "100%", role: "img" }, hysHost);
    var HX0 = 44, HX1 = 344, HY0 = 14, HY1 = 112, VMIN = 0.11, VMAX = 0.22, n = 120;
    var hx = function (i) { return HX0 + i / (n - 1) * (HX1 - HX0); };
    var hy = function (v) { return HY1 - (v - VMIN) / (VMAX - VMIN) * (HY1 - HY0); };
    var seed = 7;
    var rnd = function () { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    var values = [];
    for (var j = 0; j < n; j++) {
      values.push(0.165 + 0.02 * Math.sin(j / 6.5) + 0.012 * (rnd() - 0.5) * 2 + 0.008 * Math.sin(j / 2.1));
    }
    var single = [], hyst = [], alert = false, flipsSingle = 0, flipsHyst = 0, prev = null;
    values.forEach(function (v) {
      var s = v < 0.15;
      if (prev !== null && s !== prev) { flipsSingle++; }
      prev = s; single.push(s);
      var before = alert;
      if (!alert && v < 0.15) { alert = true; } else if (alert && v > 0.18) { alert = false; }
      if (before !== alert) { flipsHyst++; }
      hyst.push(alert);
    });
    el("line", { x1: HX0, y1: hy(0.15), x2: HX1, y2: hy(0.15), stroke: COLOR.red, "stroke-width": 1, "stroke-dasharray": "4 4" }, hysSvg);
    el("line", { x1: HX0, y1: hy(0.18), x2: HX1, y2: hy(0.18), stroke: COLOR.green, "stroke-width": 1, "stroke-dasharray": "4 4" }, hysSvg);
    label(hysSvg, HX1, hy(0.15) + 12, "alerte à 0,15", { "text-anchor": "end", fill: COLOR.red, "font-size": 11 });
    label(hysSvg, HX1, hy(0.18) - 5, "levée à 0,18", { "text-anchor": "end", fill: COLOR.green, "font-size": 11 });
    var path = "";
    values.forEach(function (v, i) { path += (i === 0 ? "M" : "L") + hx(i).toFixed(1) + " " + hy(v).toFixed(1) + " "; });
    el("path", { d: path, fill: "none", stroke: COLOR.text, "stroke-width": 1.4, opacity: 0.9 }, hysSvg);
    label(hysSvg, HX0, HY0 - 2, "E × P mesuré, bruité", { fill: COLOR.muted, "font-size": 11 });
    var strip = function (y, states, title, flips) {
      label(hysSvg, HX0, y - 4, title + " : " + flips + " basculements", { "font-size": 11, fill: COLOR.text });
      el("rect", { x: HX0, y: y, width: HX1 - HX0, height: 10, rx: 2, fill: COLOR.green, "fill-opacity": 0.35 }, hysSvg);
      var startI = null;
      for (var i = 0; i <= states.length; i++) {
        var on = i < states.length && states[i];
        if (on && startI === null) { startI = i; }
        if (!on && startI !== null) {
          el("rect", { x: hx(startI), y: y, width: Math.max(1.5, hx(i - 1) - hx(startI) + 1.5), height: 10, rx: 1, fill: COLOR.red, "fill-opacity": 0.9 }, hysSvg);
          startI = null;
        }
      }
    };
    strip(140, single, "Seuil unique", flipsSingle);
    strip(178, hyst, "Hystérésis à double seuil", flipsHyst);
    label(hysSvg, HX1, 200, "temps →", { "text-anchor": "end", "font-size": 11 });
    var cap = document.getElementById("hyst-caption");
    if (cap) { cap.textContent = "Même signal bruité autour du seuil : " + flipsSingle + " basculements avec un seuil unique, " + flipsHyst + " avec l'hystérésis à double seuil (dans le mémoire : 40 → 11)."; }
  }
})();