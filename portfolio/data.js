/* =========================================================================
   ALL YOUR CONTENT LIVES HERE.
   Edit this file only — the game and the CV are generated from it.
   Anything in [square brackets] is a placeholder: replace it with your facts.
   Languages: en, de, fr, ar  (Arabic is rendered right-to-left automatically)
   ========================================================================= */

window.PROFILE = {
  name: "Amine",                         // full name shown in header + CV
  photo: "",                             // optional: "me.jpg" (put file in this folder)
  location: { en: "Neu-Ulm, Germany", de: "Neu-Ulm, Deutschland", fr: "Neu-Ulm, Allemagne", ar: "نوي أولم، ألمانيا" },
  role: {
    en: "Software Developer · App Builder",
    de: "Softwareentwickler · App-Entwickler",
    fr: "Développeur logiciel · Créateur d'applications",
    ar: "مطوّر برمجيات · صانع تطبيقات"
  },
  links: [
    { label: "GitHub", url: "https://github.com/aminost" },
    { label: "Ko-fi", url: "https://ko-fi.com/aminoste" },
    { label: "LinkedIn", url: "#" },          // [your LinkedIn URL]
    { label: "E-Mail", url: "mailto:[you@example.com]" }
  ]
};

/* ---------- The road trip: each stop is a chapter of your life ----------
   pos  = where the stop sits on the road (0 … 1, Tunisia → Germany)
   zone = "tn" (Tunisia), "sea" (crossing), "de" (Germany)            */
window.MILESTONES = [
  {
    pos: 0.06, zone: "tn", year: "[19XX]", icon: "🏠",
    place: { en: "[Hometown], Tunisia", de: "[Heimatstadt], Tunesien", fr: "[Ville natale], Tunisie", ar: "[المدينة]، تونس" },
    title: { en: "Where it all started", de: "Wo alles begann", fr: "Là où tout a commencé", ar: "حيث بدأ كل شيء" },
    text: {
      en: "Born and raised in Tunisia. Curious from day one — taking things apart to see how they work. [Add a personal detail here.]",
      de: "Geboren und aufgewachsen in Tunesien. Von Anfang an neugierig – ich habe Dinge auseinandergenommen, um zu verstehen, wie sie funktionieren. [Persönliches Detail ergänzen.]",
      fr: "Né et grandi en Tunisie. Curieux depuis toujours – je démontais les objets pour comprendre leur fonctionnement. [Ajoute un détail personnel.]",
      ar: "وُلدت ونشأت في تونس. فضولي منذ اليوم الأول – كنت أفكّك الأشياء لأفهم كيف تعمل. [أضف تفصيلاً شخصياً هنا.]"
    },
    tags: ["Arabic", "French", "Curiosity"]
  },
  {
    pos: 0.18, zone: "tn", year: "[20XX]", icon: "🎓",
    place: { en: "[School], Tunisia", de: "[Schule], Tunesien", fr: "[Lycée], Tunisie", ar: "[المعهد]، تونس" },
    title: { en: "Baccalauréat", de: "Abitur (Baccalauréat)", fr: "Baccalauréat", ar: "البكالوريا" },
    text: {
      en: "Graduated with the Baccalauréat in [section, e.g. Mathematics / Computer Science]. First lines of code.",
      de: "Baccalauréat (Abitur) im Zweig [z. B. Mathematik / Informatik]. Die ersten Zeilen Code.",
      fr: "Baccalauréat section [ex. Mathématiques / Informatique]. Premières lignes de code.",
      ar: "تحصّلت على البكالوريا شعبة [رياضيات / علوم الإعلامية]. أولى أسطر البرمجة."
    },
    tags: ["Math", "Logic"]
  },
  {
    pos: 0.30, zone: "tn", year: "[20XX – 20XX]", icon: "🏛️",
    place: { en: "[University], Tunisia", de: "[Universität], Tunesien", fr: "[Université], Tunisie", ar: "[الجامعة]، تونس" },
    title: { en: "University in Tunisia", de: "Studium in Tunesien", fr: "Études en Tunisie", ar: "الدراسة الجامعية في تونس" },
    text: {
      en: "Studied [degree] at [university]. Built my foundation in programming, algorithms and teamwork.",
      de: "Studium [Abschluss] an der [Universität]. Grundlagen in Programmierung, Algorithmen und Teamarbeit.",
      fr: "Études en [diplôme] à [université]. Bases solides en programmation, algorithmique et travail d'équipe.",
      ar: "درست [الشهادة] في [الجامعة]. بنيت أساساً في البرمجة والخوارزميات والعمل الجماعي."
    },
    tags: ["Java", "C", "SQL"]
  },
  {
    pos: 0.40, zone: "tn", year: "[20XX]", icon: "🇩🇪",
    place: { en: "Goethe-Institut [City]", de: "Goethe-Institut [Stadt]", fr: "Goethe-Institut [Ville]", ar: "معهد غوته [المدينة]" },
    title: { en: "Learning German", de: "Deutsch lernen", fr: "Apprendre l'allemand", ar: "تعلّم الألمانية" },
    text: {
      en: "Decided to go to Germany. Months of Der/Die/Das — and passed [B1/B2] German.",
      de: "Die Entscheidung für Deutschland. Monatelang Der/Die/Das – und dann [B1/B2] bestanden.",
      fr: "Décision : l'Allemagne. Des mois de Der/Die/Das – et le niveau [B1/B2] validé.",
      ar: "قرّرت السفر إلى ألمانيا. أشهر من Der/Die/Das – ثم نجحت في مستوى [B1/B2]."
    },
    tags: ["German [B2]", "Discipline"]
  },
  {
    pos: 0.53, zone: "sea", year: "[20XX]", icon: "⛴️",
    place: { en: "The Mediterranean", de: "Das Mittelmeer", fr: "La Méditerranée", ar: "البحر الأبيض المتوسط" },
    title: { en: "The big crossing", de: "Die große Überfahrt", fr: "La grande traversée", ar: "العبور الكبير" },
    text: {
      en: "One suitcase, a lot of hope. Leaving family and sunshine behind for a new chapter.",
      de: "Ein Koffer, viel Hoffnung. Familie und Sonne hinter mir gelassen für ein neues Kapitel.",
      fr: "Une valise, beaucoup d'espoir. Laisser la famille et le soleil pour un nouveau chapitre.",
      ar: "حقيبة واحدة وأمل كبير. تركت العائلة والشمس من أجل فصل جديد."
    },
    tags: ["Courage"]
  },
  {
    pos: 0.66, zone: "de", year: "[20XX]", icon: "🛬",
    place: { en: "[First city], Germany", de: "[Erste Stadt], Deutschland", fr: "[Première ville], Allemagne", ar: "[أول مدينة]، ألمانيا" },
    title: { en: "Arriving in Germany", de: "Ankunft in Deutschland", fr: "Arrivée en Allemagne", ar: "الوصول إلى ألمانيا" },
    text: {
      en: "Anmeldung, bank account, Ausländerbehörde — the real boss level. Then: first winter, first snow.",
      de: "Anmeldung, Bankkonto, Ausländerbehörde – das echte Endgegner-Level. Dann: erster Winter, erster Schnee.",
      fr: "Anmeldung, compte bancaire, Ausländerbehörde – le vrai boss final. Puis : premier hiver, première neige.",
      ar: "التسجيل، الحساب البنكي، مكتب الأجانب – المستوى الأصعب. ثم أول شتاء وأول ثلج."
    },
    tags: ["Bureaucracy", "Adaptability"]
  },
  {
    pos: 0.77, zone: "de", year: "[20XX – 20XX]", icon: "📚",
    place: { en: "[University / Company], [City]", de: "[Hochschule / Firma], [Stadt]", fr: "[Université / Entreprise], [Ville]", ar: "[الجامعة / الشركة]، [المدينة]" },
    title: { en: "Studying & working", de: "Studieren & Arbeiten", fr: "Études & travail", ar: "الدراسة والعمل" },
    text: {
      en: "Studied [program] while working as [Werkstudent / job]. Learned how German teams build software.",
      de: "Studium [Studiengang], parallel als [Werkstudent / Tätigkeit]. Gelernt, wie deutsche Teams Software bauen.",
      fr: "Études en [programme] tout en travaillant comme [Werkstudent / poste]. Découverte du développement en équipe à l'allemande.",
      ar: "درست [البرنامج] مع العمل كـ[طالب عامل / الوظيفة]. تعلّمت كيف تبني الفرق الألمانية البرمجيات."
    },
    tags: ["TypeScript", "Agile", "Git"]
  },
  {
    pos: 0.88, zone: "de", year: "2025 – 2026", icon: "🗑️",
    place: { en: "Neu-Ulm, Bavaria", de: "Neu-Ulm, Bayern", fr: "Neu-Ulm, Bavière", ar: "نوي أولم، بافاريا" },
    title: { en: "Neu-Ulm Abfallkalender app", de: "App „Neu-Ulm Abfallkalender“", fr: "Application « Neu-Ulm Abfallkalender »", ar: "تطبيق تقويم النفايات لنوي أولم" },
    text: {
      en: "Built and published a multilingual waste-collection app for my city: iOS, Android & Web from one Expo / React Native codebase, offline-first, with GPS district detection and an OpenStreetMap recycling map.",
      de: "Eine mehrsprachige Müllkalender-App für meine Stadt gebaut und veröffentlicht: iOS, Android & Web aus einer Expo/React-Native-Codebasis, offline-fähig, mit GPS-Bezirkserkennung und OpenStreetMap-Wertstoffkarte.",
      fr: "Conception et publication d'une appli multilingue de collecte des déchets pour ma ville : iOS, Android et Web avec une seule base Expo / React Native, hors-ligne, détection du quartier par GPS et carte OpenStreetMap.",
      ar: "صمّمت ونشرت تطبيقاً متعدد اللغات لمواعيد جمع النفايات في مدينتي: iOS وAndroid والويب من قاعدة كود واحدة Expo / React Native، يعمل دون إنترنت، مع تحديد الحي عبر GPS وخريطة OpenStreetMap."
    },
    tags: ["React Native", "Expo", "TypeScript", "i18n", "OpenStreetMap"],
    link: "https://github.com/aminost/neu-ulm-abfall-calander"
  },
  {
    pos: 0.97, zone: "de", year: { en: "Today", de: "Heute", fr: "Aujourd'hui", ar: "اليوم" }, icon: "🚀",
    place: { en: "Neu-Ulm / Ulm", de: "Neu-Ulm / Ulm", fr: "Neu-Ulm / Ulm", ar: "نوي أولم / أولم" },
    title: { en: "What I'm doing now", de: "Was ich gerade mache", fr: "Ce que je fais aujourd'hui", ar: "ما أفعله الآن" },
    text: {
      en: "[Current role / studies]. Building apps that make everyday life easier — and open to new opportunities.",
      de: "[Aktuelle Position / Studium]. Ich baue Apps, die den Alltag leichter machen – und bin offen für neue Herausforderungen.",
      fr: "[Poste / études actuels]. Je crée des applis qui simplifient le quotidien – et je suis ouvert à de nouvelles opportunités.",
      ar: "[المنصب / الدراسة الحالية]. أبني تطبيقات تسهّل الحياة اليومية – ومنفتح على فرص جديدة."
    },
    tags: ["Open to work"]
  }
];

/* ---------- Classic CV (Lebenslauf) ---------- */
window.CV = {
  summary: {
    en: "Tunisian-born developer based in Neu-Ulm. I turn real everyday problems into clean, multilingual apps — from idea to app store. [Edit this summary.]",
    de: "In Tunesien geborener Entwickler mit Sitz in Neu-Ulm. Ich mache aus echten Alltagsproblemen saubere, mehrsprachige Apps – von der Idee bis in den App Store. [Zusammenfassung anpassen.]",
    fr: "Développeur d'origine tunisienne basé à Neu-Ulm. Je transforme des problèmes du quotidien en applis multilingues soignées – de l'idée jusqu'au store. [Modifie ce résumé.]",
    ar: "مطوّر من أصل تونسي مقيم في نوي أولم. أحوّل مشاكل الحياة اليومية إلى تطبيقات أنيقة متعددة اللغات – من الفكرة إلى متجر التطبيقات. [عدّل هذا الملخص.]"
  },
  experience: [
    {
      period: "2025 – 2026",
      title: { en: "Indie App Developer", de: "Unabhängiger App-Entwickler", fr: "Développeur d'applis indépendant", ar: "مطوّر تطبيقات مستقل" },
      org: "Neu-Ulm Abfallkalender",
      points: {
        en: ["Expo / React Native app for iOS, Android & Web", "Offline-first with automatic ICS sync of official city data", "GPS & address-based district detection, OpenStreetMap recycling map", "Multilingual UI, published on app stores"],
        de: ["Expo/React-Native-App für iOS, Android & Web", "Offline-first mit automatischem ICS-Abgleich der offiziellen Stadtdaten", "Bezirkserkennung per GPS & Adresse, OpenStreetMap-Wertstoffkarte", "Mehrsprachige Oberfläche, in den App Stores veröffentlicht"],
        fr: ["Appli Expo / React Native pour iOS, Android et Web", "Hors-ligne d'abord, synchronisation ICS automatique des données officielles", "Détection du quartier par GPS et adresse, carte OpenStreetMap", "Interface multilingue, publiée sur les stores"],
        ar: ["تطبيق Expo / React Native لـ iOS وAndroid والويب", "يعمل دون إنترنت مع مزامنة ICS تلقائية للبيانات الرسمية", "تحديد الحي عبر GPS والعنوان وخريطة OpenStreetMap", "واجهة متعددة اللغات ومنشور على المتاجر"]
      }
    },
    {
      period: "[20XX – 20XX]",
      title: { en: "[Job title]", de: "[Position]", fr: "[Poste]", ar: "[المسمى الوظيفي]" },
      org: "[Company], [City]",
      points: {
        en: ["[Responsibility / achievement]", "[Responsibility / achievement]"],
        de: ["[Aufgabe / Erfolg]", "[Aufgabe / Erfolg]"],
        fr: ["[Mission / réalisation]", "[Mission / réalisation]"],
        ar: ["[مهمة / إنجاز]", "[مهمة / إنجاز]"]
      }
    }
  ],
  education: [
    {
      period: "[20XX – 20XX]",
      title: { en: "[Degree], Germany", de: "[Abschluss], Deutschland", fr: "[Diplôme], Allemagne", ar: "[الشهادة]، ألمانيا" },
      org: "[University / School]"
    },
    {
      period: "[20XX – 20XX]",
      title: { en: "[Degree], Tunisia", de: "[Abschluss], Tunesien", fr: "[Diplôme], Tunisie", ar: "[الشهادة]، تونس" },
      org: "[University]"
    },
    {
      period: "[20XX]",
      title: { en: "Baccalauréat", de: "Baccalauréat (Abitur)", fr: "Baccalauréat", ar: "البكالوريا" },
      org: "[School], Tunisia"
    }
  ],
  skills: ["TypeScript", "JavaScript", "React Native", "Expo", "React", "Node.js", "Git", "REST APIs", "OpenStreetMap / Leaflet", "i18n", "[More skills]"],
  languages: [
    { name: { en: "Arabic", de: "Arabisch", fr: "Arabe", ar: "العربية" }, level: 5, label: { en: "Native", de: "Muttersprache", fr: "Langue maternelle", ar: "اللغة الأم" } },
    { name: { en: "French", de: "Französisch", fr: "Français", ar: "الفرنسية" }, level: 4, label: { en: "Fluent", de: "Fließend", fr: "Courant", ar: "بطلاقة" } },
    { name: { en: "German", de: "Deutsch", fr: "Allemand", ar: "الألمانية" }, level: 4, label: { en: "[B2/C1]", de: "[B2/C1]", fr: "[B2/C1]", ar: "[B2/C1]" } },
    { name: { en: "English", de: "Englisch", fr: "Anglais", ar: "الإنجليزية" }, level: 4, label: { en: "[Level]", de: "[Niveau]", fr: "[Niveau]", ar: "[المستوى]" } }
  ]
};

/* ---------- Interface text ---------- */
window.UI = {
  en: { linksT: "Links", play: "Start the journey", cv: "CV", game: "Journey", hint: "Hold → or D to drive · ← to brake · Space = autopilot", cont: "Keep driving", km: "km", skills: "skills", stops: "stops", from: "Tunisia", to: "Germany", finishT: "You've arrived!", finishP: "Thanks for riding along. Want the full story in one page?", openCv: "Open my CV", replay: "Drive again", summary: "Profile", experience: "Experience", education: "Education", skillsT: "Skills", languages: "Languages", print: "Print / PDF", auto: "Autopilot", journeyLog: "Journey log", project: "View project", intro: "A road trip from Tunisia to Germany — every stop is a chapter of my life." },
  de: { linksT: "Links", play: "Reise starten", cv: "Lebenslauf", game: "Reise", hint: "→ oder D halten zum Fahren · ← bremsen · Leertaste = Autopilot", cont: "Weiterfahren", km: "km", skills: "Skills", stops: "Stopps", from: "Tunesien", to: "Deutschland", finishT: "Angekommen!", finishP: "Danke fürs Mitfahren. Die ganze Geschichte auf einer Seite?", openCv: "Lebenslauf öffnen", replay: "Nochmal fahren", summary: "Profil", experience: "Berufserfahrung", education: "Ausbildung", skillsT: "Kenntnisse", languages: "Sprachen", print: "Drucken / PDF", auto: "Autopilot", journeyLog: "Reisetagebuch", project: "Projekt ansehen", intro: "Ein Roadtrip von Tunesien nach Deutschland – jeder Halt ist ein Kapitel meines Lebens." },
  fr: { linksT: "Liens", play: "Commencer le voyage", cv: "CV", game: "Voyage", hint: "Maintiens → ou D pour rouler · ← pour freiner · Espace = pilote auto", cont: "Continuer la route", km: "km", skills: "compétences", stops: "étapes", from: "Tunisie", to: "Allemagne", finishT: "Arrivé !", finishP: "Merci d'avoir fait la route avec moi. Toute l'histoire sur une page ?", openCv: "Ouvrir mon CV", replay: "Rejouer", summary: "Profil", experience: "Expérience", education: "Formation", skillsT: "Compétences", languages: "Langues", print: "Imprimer / PDF", auto: "Pilote auto", journeyLog: "Carnet de route", project: "Voir le projet", intro: "Un road trip de la Tunisie à l'Allemagne – chaque étape est un chapitre de ma vie." },
  ar: { linksT: "روابط", play: "ابدأ الرحلة", cv: "السيرة الذاتية", game: "الرحلة", hint: "اضغط → أو D للقيادة · ← للفرملة · المسافة = قيادة آلية", cont: "واصل القيادة", km: "كم", skills: "مهارات", stops: "محطات", from: "تونس", to: "ألمانيا", finishT: "وصلت!", finishP: "شكراً لمرافقتي. هل تريد القصة كاملة في صفحة واحدة؟", openCv: "افتح سيرتي الذاتية", replay: "أعد الرحلة", summary: "نبذة", experience: "الخبرة المهنية", education: "التعليم", skillsT: "المهارات", languages: "اللغات", print: "طباعة / PDF", auto: "قيادة آلية", journeyLog: "دفتر الرحلة", project: "عرض المشروع", intro: "رحلة برية من تونس إلى ألمانيا – كل محطة فصل من حياتي." }
};
