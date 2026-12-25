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
      fr: "Mastère obtenu en 2026 (mention Bien).<br>Stage de recherche LaBRI / ENSEIRB-MATMECA, Bordeaux.<br>Basée à Gabès, Tunisie, mobile en France.",
      en: "Research Master's completed in 2026, with honours (mention Bien).<br>Research internship at LaBRI / ENSEIRB-MATMECA, Bordeaux.<br>Based in Gabès, Tunisia, mobile in France.",
      ar: "ماجستير بحث متحصَّل عليه سنة 2026 بملاحظة حسن.<br>تدريب بحثي في LaBRI / ENSEIRB-MATMECA، بوردو.<br>مقيمة في قابس، تونس، ومتنقلة في فرنسا."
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
      fr: "Je suis développeuse Full-Stack et jeune chercheuse. Ce qui me fait avancer, ce sont les problèmes qui n'ont pas encore de réponse toute faite, et les outils qu'on construit pour y répondre.",
      en: "I'm a Full-Stack developer and early-career researcher. What drives me are problems that don't have a ready-made answer yet, and the tools we build to solve them.",
      ar: "أنا مطوّرة Full-Stack وباحثة في بداية مسيرتها. ما يدفعني إلى الأمام هي المشكلات التي لا تملك بعدُ حلًّا جاهزًا، والأدوات التي نبنيها لحلّها."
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
      fr: "J'ai ensuite choisi la recherche, avec un Mastère de Recherche STIC à l'ENET'Com. Mon sujet : rétablir les communications V2X là où le réseau disparaît, grâce à des drones-relais choisis par un indice de confiance appris sur les données. Ce travail m'a menée au LaBRI, à Bordeaux, pour un stage de recherche. Je l'ai soutenu en 2026 avec mention Bien, et nous en avons tiré un article, soumis à la conférence VEHITS 2027.",
      en: "I then chose research, with a Research Master's in STIC at ENET'Com. My topic: restoring V2X communications where the network disappears, using relay drones selected by a trust index learned from data. This work took me to LaBRI, in Bordeaux, for a research internship. I defended it in 2026 with honours (mention Bien), and we turned it into a paper submitted to the VEHITS 2027 conference.",
      ar: "اخترت بعد ذلك مسار البحث العلمي من خلال ماجستير بحث في علوم وتقنيات الاتصال بـENET'Com. موضوعي: إعادة اتصالات V2X حيث تختفي الشبكة، بفضل درونز مُرحِّلة يتم اختيارها عبر مؤشر ثقة متعلَّم من البيانات. قادني هذا العمل إلى مخبر LaBRI في بوردو في إطار تدريب بحثي. ناقشته سنة 2026 بملاحظة حسن، واستخلصنا منه مقالًا علميًا قُدِّم إلى مؤتمر VEHITS 2027."
    },
    "about.p5": {
      fr: "En parallèle, je continue à construire : des sites pour des entreprises en France, en freelance, une expérience d'économie comportementale en oTree, et mes premières contributions open source à skrub et scikit-learn, dont une correction d'accessibilité déjà intégrée à skrub. Curieuse et ambitieuse, je préfère toujours construire quelque chose de nouveau plutôt que suivre ce qui existe déjà.",
      en: "Alongside this, I keep building: websites for companies in France as a freelancer, a behavioural economics experiment in oTree, and my first open-source contributions to skrub and scikit-learn, including an accessibility fix already merged into skrub. Curious and ambitious, I'd always rather build something new than simply follow what already exists.",
      ar: "وبالتوازي مع ذلك، أواصل البناء: مواقع لشركات في فرنسا كعمل حر، وتجربة في الاقتصاد السلوكي باستخدام oTree، وأولى مساهماتي مفتوحة المصدر في skrub وscikit-learn، منها تصحيح يخص إمكانية الوصول تم دمجه فعلًا في skrub. فضولية وطموحة، أفضّل دائمًا بناء شيء جديد بدل الاكتفاء باتباع ما هو موجود."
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
      fr: "Mémoire soutenu en 2026 avec mention Bien. Un article scientifique issu de ce travail a été soumis à la conférence VEHITS 2027.",
      en: "Thesis defended in 2026 with honours (mention Bien). A scientific paper based on this work has been submitted to the VEHITS 2027 conference.",
      ar: "نوقشت الأطروحة سنة 2026 بملاحظة حسن، وقُدِّم مقال علمي مستخلص من هذا العمل إلى مؤتمر VEHITS 2027."
    },

    "projects.title": { fr: "Projets", en: "Projects", ar: "المشاريع" },
    "projects.intro": {
      fr: "Contributions open source, outils pour la recherche et applications web menées de bout en bout, du cahier des charges au déploiement, en freelance ou en entreprise, ainsi que quelques travaux de design.",
      en: "Open-source contributions, research tools and web applications carried out end to end, from requirements to deployment, freelance or in-house, along with a few design projects.",
      ar: "مساهمات مفتوحة المصدر، وأدوات للبحث العلمي، وتطبيقات ويب أنجزتها من الألف إلى الياء، من تحديد المتطلبات إلى النشر، كعمل حر أو داخل الشركة، بالإضافة إلى بعض أعمال التصميم."
    },
    "projects.skrub.meta": {
      fr: "Open source · Inria · 2026",
      en: "Open source · Inria · 2026",
      ar: "مفتوح المصدر · Inria · 2026"
    },
    "projects.skrub.title": {
      fr: "Accessibilité du TableReport de skrub",
      en: "Accessibility of skrub's TableReport",
      ar: "إمكانية الوصول في TableReport الخاص بـskrub"
    },
    "projects.skrub.text": {
      fr: "skrub est une bibliothèque Python d'Inria pour préparer les données tabulaires avant l'apprentissage automatique. J'ai repéré que plusieurs boutons de son rapport interactif (copier, fermer, filtrer les colonnes) n'avaient pas de nom accessible pour les lecteurs d'écran (WCAG 4.1.2). J'ai ouvert l'issue, proposé la correction, et ma pull request a été acceptée et intégrée à la version 0.12. J'ai aussi signalé un problème de focus clavier sur scikit-learn.",
      en: "skrub is an Inria Python library for preparing tabular data before machine learning. I noticed that several buttons in its interactive report (copy, close, column filter) had no accessible name for screen readers (WCAG 4.1.2). I opened the issue, proposed the fix, and my pull request was accepted and merged for release 0.12. I also reported a keyboard-focus issue in scikit-learn.",
      ar: "skrub مكتبة Python من Inria لتحضير البيانات الجدولية قبل التعلّم الآلي. لاحظت أن عدة أزرار في تقريرها التفاعلي (النسخ، الإغلاق، تصفية الأعمدة) لا تملك اسمًا مقروءًا لقارئات الشاشة (WCAG 4.1.2). فتحت المشكلة، واقترحت التصحيح، وتم قبول طلب الدمج ودمجه في الإصدار 0.12. كما أبلغت عن مشكلة في تركيز لوحة المفاتيح في scikit-learn."
    },
    "projects.skrub.btn1": {
      fr: "PR #2389",
      en: "PR #2389",
      ar: "طلب الدمج ‎#2389"
    },
    "projects.skrub.btn2": {
      fr: "Issue scikit-learn",
      en: "scikit-learn issue",
      ar: "مشكلة scikit-learn"
    },
    "projects.easydoor.meta": {
      fr: "Freelance · Next.js · 2026",
      en: "Freelance · Next.js · 2026",
      ar: "عمل حر · Next.js · 2026"
    },
    "projects.easydoor.title": {
      fr: "EasyDoor Formation — site d'un centre de formation",
      en: "EasyDoor Formation — website for a training centre",
      ar: "EasyDoor Formation — موقع مركز تكوين"
    },
    "projects.easydoor.text": {
      fr: "Nouveau site, créé de zéro, pour un centre de formation certifié Qualiopi spécialisé dans les portes et portails automatiques, en France. Pages formations et sessions, pré-inscription en ligne enregistrée en base de données, e-mails automatiques de confirmation et d'alerte, nom de domaine, référencement, et un site qui a passé l'audit Qualiopi.",
      en: "A brand-new website, built from scratch, for a Qualiopi-certified training centre specialising in automatic doors and gates in France. Course and session pages, online pre-registration stored in a database, automatic confirmation and alert e-mails, domain name, search indexing, and a site that passed the Qualiopi audit.",
      ar: "موقع جديد أُنجز من الصفر لمركز تكوين حاصل على شهادة Qualiopi ومتخصص في الأبواب والبوابات الأوتوماتيكية في فرنسا: صفحات التكوينات والدورات، تسجيل مسبق عبر الإنترنت محفوظ في قاعدة بيانات، رسائل تأكيد وتنبيه آلية، اسم النطاق، الفهرسة في محركات البحث، وموقع اجتاز تدقيق Qualiopi."
    },
    "projects.easydoor.btn": {
      fr: "Voir le site",
      en: "Visit the site",
      ar: "زيارة الموقع"
    },
    "projects.otree.meta": {
      fr: "Recherche expérimentale · oTree · 2026",
      en: "Experimental research · oTree · 2026",
      ar: "بحث تجريبي · oTree · 2026"
    },
    "projects.otree.title": {
      fr: "L'eau partagée — jeu de bien commun en oTree",
      en: "Shared water — a public-goods game in oTree",
      ar: "الماء المشترك — لعبة المنفعة العامة في oTree"
    },
    "projects.otree.text": {
      fr: "Expérience d'économie comportementale prête pour le laboratoire, le web ou le terrain sur tablettes : trois viticulteurs partagent une réserve d'eau pendant cinq tours. Deux conditions (avec ou sans norme sociale), test de compréhension, questionnaire final, tests automatiques par des bots à chaque push, déploiement Docker avec PostgreSQL et sauvegardes quotidiennes.",
      en: "A behavioural economics experiment ready for the lab, online or in the field on tablets: three winegrowers share a water reserve over five rounds. Two conditions (with or without a social norm), comprehension test, final survey, automated bot tests on every push, and Docker deployment with PostgreSQL and daily backups.",
      ar: "تجربة في الاقتصاد السلوكي جاهزة للمخبر أو للإنترنت أو للميدان على اللوحات الرقمية: ثلاثة مزارعي كروم يتقاسمون خزان ماء على مدى خمس جولات. شرطان تجريبيان (مع معيار اجتماعي أو بدونه)، اختبار فهم، استبيان نهائي، اختبارات آلية بواسطة بوتات عند كل push، ونشر عبر Docker مع PostgreSQL ونسخ احتياطية يومية."
    },
    "projects.otree.btn": {
      fr: "Code sur GitHub",
      en: "Code on GitHub",
      ar: "الكود على GitHub"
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
      fr: "Développement d'Alloprof, un réseau social éducatif qui connecte élèves, enseignants et établissements, avec contrôle parental pour les mineurs, en stack MERN. Meilleur projet de fin d'études 2024 du département informatique de l'ISET Djerba.",
      en: "Developed Alloprof, an educational social network connecting students, teachers, and schools, with parental controls for minors, built on the MERN stack. Best graduation project 2024 of the computer science department at ISET Djerba.",
      ar: "تطوير Alloprof، شبكة اجتماعية تعليمية تربط التلاميذ والأساتذة والمؤسسات، مع رقابة أبوية للقصّر، باستخدام حزمة MERN. أفضل مشروع تخرج لسنة 2024 بقسم الإعلامية في ISET جربة."
    },
    "experience.freelance.period": {
      fr: "Depuis 2022",
      en: "Since 2022",
      ar: "منذ 2022"
    },
    "experience.freelance.title": {
      fr: "Développeuse web freelance",
      en: "Freelance web developer",
      ar: "مطوّرة ويب مستقلة"
    },
    "experience.freelance.place": {
      fr: "À distance, France",
      en: "Remote, France",
      ar: "عن بُعد، فرنسا"
    },
    "experience.freelance.text": {
      fr: "Création et maintenance de sites pour des entreprises en France, dont le site du centre de formation EasyDoor Formation (Next.js, Supabase, Vercel) et le site d'EasyLift, ascensoriste à Paris et Dakar : pages, formulaires, bases de données, e-mails automatiques, corrections et mises à jour.",
      en: "Building and maintaining websites for companies in France, including the EasyDoor Formation training centre (Next.js, Supabase, Vercel) and EasyLift, a lift company in Paris and Dakar: pages, forms, databases, automatic e-mails, fixes and updates.",
      ar: "إنشاء مواقع لشركات في فرنسا وصيانتها، منها موقع مركز التكوين EasyDoor Formation (Next.js وSupabase وVercel) وموقع EasyLift للمصاعد في باريس وداكار: صفحات، استمارات، قواعد بيانات، رسائل آلية، تصحيحات وتحديثات."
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