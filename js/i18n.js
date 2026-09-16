// Portfolio d'Eya Adouni — sélecteur de langue (FR / EN / AR)
// Traduit les éléments marqués [data-i18n] ; le reste du site (sections
// techniques détaillées de la page Recherche) reste en français pour
// l'instant, le vocabulaire y étant très spécialisé.
(function () {
  "use strict";

  var DICT = {
    "skip.link": {
      fr: "Aller au contenu",
      en: "Skip to content",
      ar: "الانتقال إلى المحتوى"
    },
    "nav.about": { fr: "À propos", en: "About", ar: "نبذة عني" },
    "nav.research": { fr: "Recherche", en: "Research", ar: "البحث" },
    "nav.projects": { fr: "Projets", en: "Projects", ar: "المشاريع" },
    "nav.certificates": { fr: "Certificats", en: "Certificates", ar: "الشهادات" },
    "nav.experience": { fr: "Expérience", en: "Experience", ar: "الخبرة" },

    "card.role": {
      fr: "Mastère de Recherche STIC<br>ENET'Com, Université de Sfax",
      en: "Research Master's in STIC<br>ENET'Com, University of Sfax",
      ar: "ماجستير بحث في علوم وتقنيات الاتصال<br>ENET'Com، جامعة صفاقس"
    },
    "card.status": {
      fr: "Stage de recherche LaBRI / ENSEIRB-MATMECA, Bordeaux, 2026.<br>Basée à Gabès, Tunisie, mobile en France.",
      en: "Research internship at LaBRI / ENSEIRB-MATMECA, Bordeaux, 2026.<br>Based in Gabès, Tunisia, mobile in France.",
      ar: "تدريب بحثي في LaBRI / ENSEIRB-MATMECA، بوردو، 2026.<br>مقيمة في قابس، تونس، ومتنقلة في فرنسا."
    },
    "card.link.email": { fr: "Email", en: "Email", ar: "البريد الإلكتروني" },
    "card.link.cvFr": { fr: "CV (FR)", en: "CV (FR)", ar: "السيرة الذاتية (فرنسي)" },
    "card.link.cvEn": { fr: "CV (EN)", en: "CV (EN)", ar: "السيرة الذاتية (إنجليزي)" },
    "card.resume.education": { fr: "Parcours académique", en: "Education", ar: "المسار الأكاديمي" },
    "card.resume.master": {
      fr: "Mastère de Recherche STIC — ENET'Com, Sfax",
      en: "Research Master's in STIC — ENET'Com, Sfax",
      ar: "ماجستير بحث في علوم وتقنيات الاتصال — ENET'Com، صفاقس"
    },
    "card.resume.licence": {
      fr: "Licence DSI — ISET Djerba",
      en: "Bachelor's in Information Systems Development — ISET Djerba",
      ar: "إجازة في تطوير نظم المعلومات — المعهد العالي للدراسات التكنولوجية بجربة"
    },
    "card.resume.bac": {
      fr: "Bac Sciences Expérimentales",
      en: "Baccalaureate in Experimental Sciences",
      ar: "باكالوريا شعبة علوم تجريبية"
    },
    "card.resume.skills": { fr: "Compétences techniques", en: "Technical skills", ar: "المهارات التقنية" },
    "card.resume.languages": { fr: "Langues", en: "Languages", ar: "اللغات" },
    "card.resume.lang.ar": { fr: "Arabe", en: "Arabic", ar: "العربية" },
    "card.resume.lang.fr": { fr: "Français", en: "French", ar: "الفرنسية" },
    "card.resume.lang.en": { fr: "Anglais", en: "English", ar: "الإنجليزية" },
    "card.resume.level.native": { fr: "Langue maternelle", en: "Native", ar: "اللغة الأم" },
    "card.resume.level.fluent1": { fr: "Courant", en: "Fluent", ar: "طلاقة" },
    "card.resume.level.fluent2": { fr: "Courant", en: "Fluent", ar: "طلاقة" },

    "about.hook": {
      fr: "Qui suis-je ?",
      en: "Who am I?",
      ar: "من أنا؟"
    },
    "about.p1": {
      fr: "Je suis développeuse Full-Stack et jeune chercheuse, passionnée par l'informatique, les nouvelles technologies et tout ce qui me pousse à apprendre, créer et aller plus loin.",
      en: "I'm a Full-Stack developer and early-career researcher, passionate about computer science, new technologies, and anything that pushes me to learn, create, and go further.",
      ar: "أنا مطوّرة Full-Stack وباحثة في بداية مسيرتها، شغوفة بالإعلامية والتقنيات الجديدة وبكل ما يدفعني إلى التعلّم والابتكار والمضي قدمًا."
    },
    "about.p2": {
      fr: "Ma curiosité pour les sciences a commencé bien avant l'informatique. Depuis mon enfance, je suis fascinée par l'astronomie et l'exploration spatiale. Je passais des heures à lire des livres, des articles scientifiques et à apprendre par moi-même grâce aux ressources disponibles en ligne. Cette curiosité m'a finalement conduite vers l'informatique, un choix que j'ai fait par conviction après mon Baccalauréat en Sciences Expérimentales.",
      en: "My curiosity for science started well before computer science. Since childhood, I've been fascinated by astronomy and space exploration. I spent hours reading books and scientific articles, teaching myself with whatever resources I could find online. That curiosity eventually led me to computer science — a choice I made out of conviction after my Baccalaureate in Experimental Sciences.",
      ar: "بدأ فضولي تجاه العلوم قبل الإعلامية بكثير. فمنذ طفولتي، كنت مفتونة بعلم الفلك واستكشاف الفضاء، وكنت أقضي ساعات في قراءة الكتب والمقالات العلمية والتعلّم الذاتي بالاعتماد على الموارد المتوفرة على الإنترنت. هذا الفضول قادني في النهاية إلى الإعلامية، وهو خيار اتخذته عن قناعة بعد حصولي على الباكالوريا شعبة علوم تجريبية."
    },
    "about.p3": {
      fr: "Au fil de mon parcours, j'ai développé de solides compétences en développement Frontend et Backend, développement Web et Mobile, IA, réseaux et cybersécurité. J'ai également toujours aimé prendre des initiatives et travailler avec les autres. En tant que Secrétaire Générale de l'IEEE Student Branch, j'ai organisé des événements, représenté mon université, pris la parole en public et collaboré avec des partenaires et des entrepreneurs.",
      en: "Over the course of my studies, I built solid skills in Frontend and Backend development, Web and Mobile development, AI, networks, and cybersecurity. I've also always enjoyed taking initiative and working with others. As General Secretary of the IEEE Student Branch, I organized events, represented my university, spoke in public, and collaborated with partners and entrepreneurs.",
      ar: "على مدار مسيرتي، طوّرت كفاءات متينة في تطوير الواجهات الأمامية والخلفية، وتطوير تطبيقات الويب والهاتف المحمول، والذكاء الاصطناعي، والشبكات، والأمن السيبراني. كما أحببت دائمًا أخذ المبادرة والعمل ضمن فريق. فبصفتي الكاتبة العامة لفرع IEEE الطلابي، نظّمت فعاليات، ومثّلت جامعتي، وتحدثت أمام الجمهور، وتعاونت مع شركاء ورواد أعمال."
    },
    "about.p4": {
      fr: "J'ai ensuite choisi la voie de la recherche à travers un Mastère de Recherche en STIC à l'ENET'Com. Mes travaux sur l'optimisation des communications V2X par une orchestration intelligente du trafic de drones m'ont donné l'opportunité de rejoindre le LaBRI à Bordeaux pendant deux mois et demi et de découvrir un nouvel environnement scientifique et international.",
      en: "I then chose the path of research through a Research Master's in STIC at ENET'Com. My work on optimizing V2X communications through intelligent drone traffic orchestration gave me the opportunity to join LaBRI in Bordeaux for two and a half months and discover a new, international scientific environment.",
      ar: "اخترت بعد ذلك مسار البحث العلمي من خلال ماجستير بحث في تكنولوجيا المعلومات والاتصالات بـENET'Com. أتاح لي عملي حول تحسين اتصالات V2X عبر تنسيق ذكي لحركة الدرونز فرصة الالتحاق بمخبر LaBRI في بوردو لمدة شهرين ونصف واكتشاف بيئة علمية ودولية جديدة."
    },
    "about.p5": {
      fr: "Je suis une personne curieuse, ambitieuse et toujours prête à relever de nouveaux défis. J'aime explorer des domaines différents, expérimenter, apprendre et surtout construire des choses nouvelles plutôt que de simplement suivre ce qui existe déjà.",
      en: "I'm curious, ambitious, and always ready to take on new challenges. I love exploring different fields, experimenting, learning, and above all building new things rather than simply following what already exists.",
      ar: "أنا شخصية فضولية وطموحة ومستعدة دائمًا لخوض تحديات جديدة. أحب استكشاف مجالات مختلفة، والتجريب، والتعلّم، وقبل كل شيء بناء أشياء جديدة بدل الاكتفاء باتباع ما هو موجود."
    },
    "about.tagline": {
      fr: "La curiosité a commencé le voyage. La technologie l'a façonné. La recherche lui donne aujourd'hui une nouvelle direction.",
      en: "Curiosity started the journey. Technology shaped it. Research is now giving it a new direction.",
      ar: "الفضول بدأ الرحلة. التكنولوجيا شكّلتها. والبحث العلمي يمنحها اليوم اتجاهًا جديدًا."
    },
    "about.languages": {
      fr: "Arabe 🇹🇳 · Français 🇫🇷 · Anglais 🇬🇧",
      en: "Arabic 🇹🇳 · French 🇫🇷 · English 🇬🇧",
      ar: "العربية 🇹🇳 · الفرنسية 🇫🇷 · الإنجليزية 🇬🇧"
    },

    "research.title": {
      fr: "Optimisation des communications V2X dans les zones blanches par une gestion intelligente du trafic de drones",
      en: "Optimizing V2X Communications in Coverage Gaps through Intelligent Drone Traffic Management",
      ar: "تحسين اتصالات V2X في المناطق العمياء عبر إدارة ذكية لحركة الدرونز"
    },
    "research.intro.p1": {
      fr: "Mémoire de Mastère de Recherche STIC (ENET'Com Sfax), mené en partie à l'ENET'Com et en partie à l'ENSEIRB-MATMECA, à Bordeaux, dans le cadre d'un stage de recherche financé par le LaBRI, du 1er juin au 24 juillet 2026.",
      en: "Research Master's thesis in STIC (ENET'Com Sfax), carried out partly at ENET'Com and partly at ENSEIRB-MATMECA, in Bordeaux, as part of a research internship funded by LaBRI, from June 1 to July 24, 2026.",
      ar: "أطروحة ماجستير بحث في تكنولوجيا المعلومات والاتصالات (ENET'Com صفاقس)، أُنجزت جزئيًا في ENET'Com وجزئيًا في ENSEIRB-MATMECA ببوردو، في إطار تدريب بحثي بتمويل من LaBRI، من 1 جوان إلى 24 جويلية 2026."
    },
    "research.intro.p2": {
      fr: "Quand un tronçon de route perd sa couverture V2X, ce mémoire la recrée depuis le ciel. D'abord la couverture elle-même : où placer un drone-relais au-dessus de la zone blanche, à quelle altitude pour que chaque véhicule le voie sous un angle suffisant, combien d'appareils quand la zone est trop longue, et comment les relever quand la mission dure plus que leur autonomie. Ensuite la question que la littérature laisse ouverte : parmi les appareils disponibles, lequel engager ? J'y réponds par un indice de confiance opérationnelle (OTI), qui note chaque drone sur quatre dimensions avec des poids appris sur les données, et je l'intègre dans une plateforme complète, du calcul de l'altitude jusqu'à la justification de chaque recommandation.",
      en: "When a stretch of road loses its V2X coverage, this thesis recreates it from the sky. First, coverage itself: where to place a relay drone above the coverage gap, at what altitude so every vehicle sees it at a sufficient elevation angle, how many devices are needed when the gap is too long, and how to relieve them when the mission outlasts their battery life. Then the question the literature leaves open: among the available drones, which one should be deployed? I answer this with an Operational Trust Index (OTI), which scores each drone on four dimensions with weights learned from data, and I integrate it into a complete platform, from altitude calculation to the justification of each recommendation.",
      ar: "عندما يفقد مقطع طريق تغطية اتصالات V2X، تعيد هذه الأطروحة إنشاءها من السماء. أولًا التغطية نفسها: أين يوضع الدرون المُرحِّل فوق المنطقة العمياء، وعلى أي ارتفاع حتى تراه كل مركبة بزاوية ارتفاع كافية، وكم عدد الأجهزة اللازمة عندما تكون المنطقة طويلة جدًا، وكيف يتم تعويضها عندما تتجاوز مدة المهمة طاقتها. ثم السؤال الذي تتركه الأدبيات العلمية مفتوحًا: من بين الأجهزة المتاحة، أيّها يجب تشغيله؟ أجيب عن ذلك بمؤشر الثقة التشغيلية (OTI)، الذي يمنح كل درون درجة على أربعة أبعاد بأوزان متعلَّمة من البيانات، وأدمجه في منصة متكاملة، من حساب الارتفاع إلى تبرير كل توصية."
    },
    "research.intro.p3": {
      fr: "Mémoire rendu en septembre 2026. Un article scientifique issu de ce travail est en cours de rédaction, pour publication après la soutenance.",
      en: "Thesis submitted in September 2026. A scientific paper based on this work is being drafted, for publication after the defense.",
      ar: "أُودعت الأطروحة في سبتمبر 2026. ويجري حاليًا إعداد مقال علمي مستخلص من هذا العمل، للنشر بعد المناقشة."
    },

    "projects.title": { fr: "Projets", en: "Projects", ar: "المشاريع" },
    "projects.intro": {
      fr: "Applications web menées de bout en bout, du cahier des charges au déploiement, en freelance ou en entreprise, ainsi que quelques travaux de design.",
      en: "Web applications carried out end to end, from requirements to deployment, freelance or in-house, along with a few design projects.",
      ar: "تطبيقات ويب أنجزتها من الألف إلى الياء، من تحديد المتطلبات إلى النشر، سواء كعمل حر أو داخل الشركة، بالإضافة إلى بعض أعمال التصميم."
    },
    "projects.placeholder": {
      fr: "Cette page arrive dans la prochaine étape.",
      en: "This page is coming in the next step.",
      ar: "هذه الصفحة قادمة في المرحلة التالية."
    },
    "certificates.title": { fr: "Certificats", en: "Certificates", ar: "الشهادات" },
    "certificates.intro": {
      fr: "Certifications, hackathons et engagement associatif, en complément du parcours académique et de la recherche.",
      en: "Certifications, hackathons, and volunteer involvement, alongside my academic and research path.",
      ar: "شهادات ومشاركات في هاكاثونات وأنشطة جمعياتية، إلى جانب مساري الأكاديمي والبحثي."
    },
    "experience.title": { fr: "Expérience", en: "Experience", ar: "الخبرة" },
    "experience.intro": {
      fr: "Stages, activité professionnelle et recherche, du développement web à la gestion informatique en agence.",
      en: "Internships, professional work, and research, from web development to IT management in an agency.",
      ar: "تربصات ونشاط مهني وبحثي، من تطوير الويب إلى إدارة المعلوماتية داخل وكالة."
    },

    "experience.labri.period": { fr: "Juin – Juillet 2026", en: "June – July 2026", ar: "جوان – جويلية 2026" },
    "experience.labri.title": {
      fr: "Stagiaire chercheuse — LaBRI / ENSEIRB-MATMECA",
      en: "Research Intern — LaBRI / ENSEIRB-MATMECA",
      ar: "باحثة متربصة — LaBRI / ENSEIRB-MATMECA"
    },
    "experience.labri.place": { fr: "Bordeaux, France", en: "Bordeaux, France", ar: "بوردو، فرنسا" },
    "experience.labri.text": {
      fr: "Stage de recherche financé par le LaBRI sur l'optimisation des communications V2X dans les zones blanches par une gestion intelligente du trafic de drones-relais. Conception d'un indice de confiance opérationnelle (OTI) appris par machine learning, intégré dans une plateforme complète de décision.",
      en: "Research internship funded by LaBRI on optimizing V2X communications in coverage gaps through intelligent relay-drone traffic management. Designed an Operational Trust Index (OTI) learned via machine learning, integrated into a complete decision-making platform.",
      ar: "تدريب بحثي بتمويل من LaBRI حول تحسين اتصالات V2X في المناطق العمياء عبر إدارة ذكية لحركة الدرونز المُرحِّلة. تصميم مؤشر الثقة التشغيلية (OTI) المتعلَّم بتعلم الآلة، ودمجه في منصة قرار متكاملة."
    },

    "experience.mg.period": { fr: "Juillet 2024", en: "July 2024", ar: "جويلية 2024" },
    "experience.mg.title": {
      fr: "Stagiaire opérations — Société Magasin Général (MG PROXI)",
      en: "Operations Intern — Société Magasin Général (MG PROXI)",
      ar: "متربصة عمليات — الشركة العامة للمخازن (MG PROXI)"
    },
    "experience.mg.place": { fr: "Elhamma, Gabès", en: "Elhamma, Gabès", ar: "الحامة، قابس" },
    "experience.mg.text": {
      fr: "Immersion dans le fonctionnement d'un point de vente : réception de stock, caisse, parcours client et bases RH, pour comprendre le commerce de détail de l'intérieur.",
      en: "Hands-on immersion in a retail store: stock reception, cashiering, customer journey, and HR basics, to understand retail operations from the inside.",
      ar: "انغماس عملي في تسيير نقطة بيع: استلام البضائع، الخزينة، مسار العميل، وأساسيات الموارد البشرية، لفهم قطاع التجارة بالتفصيل من الداخل."
    },

    "experience.amitech.period": { fr: "Janvier – Juin 2024", en: "January – June 2024", ar: "جانفي – جوان 2024" },
    "experience.amitech.title": {
      fr: "Développeuse Full-Stack stagiaire — Amitech Smart Solutions",
      en: "Full-Stack Developer Intern — Amitech Smart Solutions",
      ar: "مطورة Full-Stack متربصة — Amitech Smart Solutions"
    },
    "experience.amitech.place": { fr: "À distance, France", en: "Remote, France", ar: "عن بعد، فرنسا" },
    "experience.amitech.text": {
      fr: "Développement d'Alloprof, un réseau social éducatif qui connecte élèves, enseignants et établissements, avec contrôle parental pour les mineurs, en stack MERN. Meilleur projet de fin d'études 2024, distingué par le ministère.",
      en: "Developed Alloprof, an educational social network connecting students, teachers, and schools, with parental controls for minors, built on the MERN stack. Best Graduation Project 2024, recognized by the ministry.",
      ar: "تطوير Alloprof، شبكة اجتماعية تعليمية تربط التلاميذ والأساتذة والمؤسسات، مع رقابة أبوية للقصّر، باستخدام حزمة MERN. أفضل مشروع تخرج 2024، حاز على تنويه من الوزارة."
    },

    "experience.cyberparc.period": { fr: "Janvier – Février 2023", en: "January – February 2023", ar: "جانفي – فيفري 2023" },
    "experience.cyberparc.title": {
      fr: "Développeuse Backend stagiaire — Cyber Parc Djerba",
      en: "Backend Developer Intern — Cyber Parc Djerba",
      ar: "مطورة Backend متربصة — Cyber Parc Djerba"
    },
    "experience.cyberparc.place": { fr: "Djerba, Tunisie", en: "Djerba, Tunisia", ar: "جربة، تونس" },
    "experience.cyberparc.text": {
      fr: "Développement de Jobini, une plateforme PHP/Laravel dédiée aux recruteurs et aux chercheurs d'emploi ou de stage, avec gestion des offres et des candidatures.",
      en: "Developed Jobini, a PHP/Laravel platform for recruiters and job or internship seekers, with job listing and application management.",
      ar: "تطوير Jobini، منصة PHP/Laravel موجهة للمُشغّلين والباحثين عن عمل أو تربص، مع إدارة العروض والترشحات."
    },

    "experience.gat.period": { fr: "Depuis juillet 2022", en: "Since July 2022", ar: "منذ جويلية 2022" },
    "experience.gat.title": {
      fr: "Agent informatique — GAT Assurances",
      en: "IT Agent — GAT Assurances",
      ar: "عون معلوماتية — GAT Assurances"
    },
    "experience.gat.place": { fr: "Elhamma, Gabès", en: "Elhamma, Gabès", ar: "الحامة، قابس" },
    "experience.gat.text": {
      fr: "Gestion des dossiers clients en ligne sur la plateforme de l'agence, résolution des incidents informatiques au quotidien (postes, réseau, logiciels), sauvegardes cloud et support technique à distance.",
      en: "Managing client files online on the agency's platform, resolving day-to-day IT issues (workstations, network, software), cloud backups, and remote technical support.",
      ar: "إدارة ملفات العملاء عبر الإنترنت على منصة الوكالة، وحل الأعطال المعلوماتية اليومية (الحواسيب، الشبكة، البرمجيات)، والنسخ الاحتياطي السحابي، والدعم التقني عن بعد."
    },

    "experience.tm.period": { fr: "Janvier – Février 2022", en: "January – February 2022", ar: "جانفي – فيفري 2022" },
    "experience.tm.title": {
      fr: "Développeuse Web stagiaire — T&amp;M Consulting",
      en: "Web Developer Intern — T&amp;M Consulting",
      ar: "مطورة ويب متربصة — T&amp;M Consulting"
    },
    "experience.tm.place": { fr: "Paris / Tunisie", en: "Paris / Tunisia", ar: "باريس / تونس" },
    "experience.tm.text": {
      fr: "Développement du site vitrine Franchise Restaurant sous WordPress, présentant des plats emblématiques de différentes cultures à travers le monde.",
      en: "Developed the Franchise Restaurant showcase site on WordPress, featuring iconic dishes from different cultures around the world.",
      ar: "تطوير موقع Franchise Restaurant التعريفي باستخدام WordPress، لعرض أطباق مميزة من ثقافات مختلفة حول العالم."
    }
  };

  var STORAGE_KEY = "eya-portfolio-lang";
  var SUPPORTED = ["fr", "en", "ar"];
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".lang-switch__btn"));
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));

  function loadArabicFont() {
    if (document.getElementById("font-arabic")) { return; }
    var link = document.createElement("link");
    link.id = "font-arabic";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600&display=swap";
    document.head.appendChild(link);
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) { lang = "fr"; }
    if (lang === "ar") { loadArabicFont(); }

    nodes.forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      var entry = DICT[key];
      if (!entry) { return; }
      var text = entry[lang] || entry.fr;
      // Les seuls balisages HTML autorisés dans le dictionnaire sont nos <br>.
      node.innerHTML = text;
    });

    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    buttons.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (err) { /* stockage indisponible, tant pis */ }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(btn.getAttribute("data-lang")); });
  });

  var saved = null;
  try { saved = window.localStorage.getItem(STORAGE_KEY); } catch (err) { /* rien à faire */ }
  applyLang(saved || "fr");
})();