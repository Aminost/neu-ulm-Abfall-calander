/* All site text. Shared facts (dates, names, tech) live once; translated text per language. */

export type Lang = 'en' | 'de' | 'fr' | 'ar';
export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' }, { code: 'de', label: 'DE' }, { code: 'fr', label: 'FR' }, { code: 'ar', label: 'عربي' }
];

/* ---------- shared, language-independent facts ---------- */
export const NAME = 'Mohamed Amine Guedria';
export const SHORT_NAME = 'Amine Guedria';
export const STATS = ['3', '1', '2', '−80%'];

export const PROJECTS = [
  { art: 'ar', tags: ['YOLO-OBB', 'Computer vision', 'AR'] },
  { art: 'rag', tags: ['LLMs / RAG', 'Neo4j', 'Azure'] },
  { art: 'fluid', tags: ['FastAPI', 'React', 'ctrlX CORE'] },
  { art: 'chat', tags: ['LLMs', 'Azure', 'E-learning'] },
  { art: 'pose', tags: ['6DoF', 'Calibration', 'Invention'] },
  { art: 'eye', tags: ['TensorFlow', 'OpenCV', 'Android Automotive'] }
] as const;

export const JOBS = [
  { period: "10/2025 –", org: "Bosch Rexroth AG, Ulm" },
  { period: "01/2024 – 10/2025", org: "Bosch Rexroth AG, Ulm" },
  { period: "06/2023 – 12/2023", org: "Bosch Rexroth AG, Ulm" },
  { period: "07/2023 – 11/2023", org: "Universitätsklinikum Ulm" },
  { period: "02/2023 – 04/2023", org: "Liebherr-Digital Development Center GmbH, Ulm" },
  { period: "03/2022 – 08/2022", org: "Liebherr-Digital Development Center GmbH, Ulm" },
  { period: "09/2019 – 03/2022", org: "Elektrobit Automotive GmbH, Ulm" },
  { period: "04/2020 – 09/2020", org: "Elektrobit Automotive GmbH, Ulm" },
  { period: "03/2019 – 08/2019", org: "Daimler TSS GmbH, Ulm" },
  { period: "11/2017 – 02/2019", org: "Continental ADC Automotive Distance Control Systems GmbH, Lindau / Ulm" }
];

export const EDU_PERIODS = ['10/2025 –', '04/2021 – 12/2023', '03/2016 – 01/2021', '09/2010 – 06/2014'];

export const PUBS = [
  { venue: 'ECKM 2026, Rome', status: 'submitted', title: 'A Taxonomy and Reference Architecture for AI-Enabled Industrial Knowledge Management', authors: 'Guedria, M. A., Dommermuth, M.' },
  { venue: 'Conference on Learning Factories (CLF) 2026, Bolzano', status: '', title: 'Developing Next Gen Learning Factories for Industrial Requirements and Environment', authors: 'Guedria, M. A., Dommermuth, M.' },
  { venue: '71. Frühjahrskongress GfA e.V. 2025, Aachen', status: '', title: 'Menschenzentrierter KI-Chatbot für Lerninhalte', authors: 'Dommermuth, M., Riesch, L., Guedria, M. A.' }
];

/** Skill groups 0,2,3,4 are tech names (same in every language); 1 (programming) and 5 (languages) are translated. */
export const SKILL_ITEMS = [
  'PyTorch · TensorFlow · OpenCV · YOLO · LLMs / RAG · Multi-agent systems · Neo4j',
  '',
  'Microsoft Azure · Docker · Git · GitHub · Bitbucket · Linux · CI/CD',
  'ctrlX CORE · OPC UA · PLC integration · Raspberry Pi · Arduino',
  'FastAPI · React · n8n · Power BI · Jira · Matlab/Simulink · PTC Creo',
  ''
];

export const VOLUNTEER_PERIODS = ['2021 – 2023', '2019 – 2023', '2010 – 2014'];

/* ---------- translated text ---------- */
export interface Text {
  meta: { title: string; description: string };
  nav: { work: string; experience: string; research: string; skills: string; contact: string; cv: string; menu: string; lang: string };
  hero: { role: string; title: string; intro: string; ctaWork: string; ctaContact: string; based: string; basedSub: string };
  stats: string[];
  focus: { title: string; sub: string; items: { t: string; d: string }[] };
  work: { title: string; sub: string; items: { meta: string; t: string; d: string }[] };
  exp: { title: string; sub: string; current: string; items: { role: string; points: string[] }[] };
  edu: { title: string; items: { degree: string; detail: string; grade: string }[] };
  research: { title: string; submitted: string; awards: string[] };
  skills: { title: string; groups: string[]; programming: string; languages: string };
  contact: { title: string; sub: string; email: string };
  footer: { city: string; cv: string };
  cv: { title: string; headline: string; degrees: string; profile: string; profileText: string; experience: string; education: string; publications: string; skills: string; awards: string; volunteering: string; volunteerItems: string[]; print: string; back: string; contact: string };
}

const en: Text = {
  meta: { title: 'Amine Guedria · Human-centred AI for industry', description: 'Doctoral researcher at KIT and Technical Platform Owner AI at Bosch Rexroth. Computer vision, AR assistance and LLM knowledge systems for industry.' },
  nav: { work: 'Work', experience: 'Experience', research: 'Research', skills: 'Skills', contact: 'Contact', cv: 'Download CV', menu: 'Menu', lang: 'Language' },
  hero: {
    role: 'Technical Platform Owner AI · Bosch Rexroth',
    title: 'I build human-centred AI for industry.',
    intro: 'Doctoral researcher (Dr.-Ing.) at KIT and Technical Platform Owner at Bosch Rexroth in Ulm. I take computer vision, AR assistance and LLM-based knowledge systems from idea to production, and lead the software teams that build them.',
    ctaWork: 'See selected work', ctaContact: 'Get in touch', based: 'Based in Ulm, Germany', basedSub: 'KIT · Bosch Rexroth AG'
  },
  stats: ['publications', 'invention disclosure', 'master theses supervised', 'manual effort, automated away'],
  focus: {
    title: 'What I work on', sub: 'Three areas where research and production meet on the shop floor.',
    items: [
      { t: 'Computer vision & AR assistance', d: 'Real-time detection for assembly and quality control with YOLO-OBB, PyTorch and OpenCV, guided by augmented-reality instructions.' },
      { t: 'LLM & knowledge systems', d: 'Multi-agent RAG assistants on Neo4j knowledge graphs with hybrid BM25 and dense retrieval, deployed on Azure.' },
      { t: 'Industrial AI platforms', d: 'Platforms that connect AI with machines: Python SDK, FastAPI gateway, WebSocket telemetry and React on ctrlX CORE, linked to PLCs via OPC UA.' }
    ]
  },
  work: {
    title: 'Selected work', sub: 'Projects from Bosch Rexroth, from research and from my theses.',
    items: [
      { meta: 'Bosch Rexroth · since 2025', t: 'AI-supported AR assembly assistance', d: 'Computer vision with YOLO-OBB to reduce errors and assure quality in hydraulic pump assembly. Proof-of-concept milestone reached; international rollout in preparation.' },
      { meta: 'Bosch Rexroth · since 2025', t: 'Multi-agent RAG knowledge assistant', d: 'A Neo4j knowledge graph with hybrid BM25 and dense search on Azure Container Apps that gives employees much faster access to knowledge.' },
      { meta: 'Bosch Rexroth · since 2025', t: 'Fluid+ hydraulic training system', d: 'Built and lead the software team: Python SDK, FastAPI gateway, real-time WebSocket telemetry and a React frontend on ctrlX CORE, the base for scalable, AI-ready training platforms.' },
      { meta: 'Bosch Rexroth · 2024–2025', t: 'LLM chatbot for digital learning', d: 'Led development from prototype to deployment in the Azure cloud. Presented as a human-centred AI chatbot at the GfA Spring Congress 2025.' },
      { meta: 'Master thesis · Bosch Rexroth · 2023', t: 'Camera-based 6DoF position measurement', d: 'Camera calibration and a new computer-vision method for 6DoF position measurement. Grade 1.3; invention disclosure filed in December 2023.' },
      { meta: 'Bachelor thesis · Elektrobit · 2020', t: 'Driver distraction & drowsiness detection', d: 'An Android Automotive app that detects driver distraction and drowsiness in real time with TensorFlow and OpenCV. Grade 1.1.' }
    ]
  },
  exp: {
    title: "Experience", sub: "From automotive to industrial automation, always where software meets hardware.", current: "today",
    items: [
      { role: "Technical Platform Owner, AI & Digital Platform", points: [
        "Own the strategy and roadmap of the “Digital Platform”; end-to-end lead of AI and Industry 4.0 solutions from concept to production.",
        "Built and lead the software team for the hydraulic training system Fluid+: Python SDK, FastAPI gateway, real-time WebSocket telemetry and a React frontend on ctrlX CORE, the base for scalable, AI-ready training platforms.",
        "Central technical interface between frontend, PLC, hardware and management: faster alignment, clear requirements, quicker decisions.",
        "AI-supported AR assembly assistance (YOLO-OBB, computer vision) to reduce errors in hydraulic pump assembly: proof-of-concept milestone reached, international rollout in preparation.",
        "Multi-agent RAG knowledge assistant (Neo4j knowledge graph, hybrid BM25/dense search, Azure Container Apps) that greatly shortens employees’ access to knowledge.",
        "Supervising two master theses, interns and working students in applied AI research."] },
      { role: "Software Engineer & Trainer, AI & Digitalization", points: [
        "Designed and led trainings in factory automation, AI and machine connectivity for specialists and customers.",
        "Led development of an LLM-based chatbot for digital learning, from prototype to deployment in the Azure cloud.",
        "Software process automation: 80% less manual effort in recurring workflows.",
        "Managed and optimised the Azure cloud infrastructure (resources, security, cost).",
        "Technical lead of a deep-learning system for assembly and quality monitoring (PyTorch, OpenCV, YOLO) with real-time defect detection.",
        "Built data-analytics solutions as a basis for data-driven decisions.",
        "Mentored a working-student project on predictive maintenance (sensors, data acquisition, prototyping)."] },
      { role: "Master thesis student", points: [
        "“Camera-based 6DoF position measurement: a computer vision approach” · grade 1.3",
        "Camera calibration; researched and implemented a new method for 6DoF position measurement.",
        "Invention disclosure filed on 1 December 2023."] },
      { role: "Research assistant", points: [
        "Automated preprocessing of medical image datasets (NiBabel, LIFEx), greatly reducing manual steps.",
        "Implemented DenseNet and U-Net models for tumour segmentation; evaluated and interpreted the results."] },
      { role: "Intern", points: [
        "Trained a DNN framework for contour detection of refrigerator products.",
        "Integrated the framework into an annotation tool for more efficient data preparation."] },
      { role: "Working student", points: [
        "Developed deep-learning models (PyTorch) and improved model performance on Databricks.",
        "Visualised layers and feature vectors to make model decisions explainable."] },
      { role: "Working student", points: [
        "Developed and tested infotainment apps for Android Automotive.",
        "Took the bachelor thesis further towards product maturity."] },
      { role: "Bachelor thesis student", points: [
        "“Driver Distraction and Drowsiness Detection in Android Automotive Head Unit” · grade 1.1",
        "Android app using deep learning (TensorFlow) and computer vision (OpenCV / Vision API) to detect driver distraction and drowsiness in real time."] },
      { role: "Intern", points: [
        "Lab automation in professional agile software development.",
        "Automated test scenarios with CI integration (Jenkins): higher test coverage, fewer manual tests."] },
      { role: "Working student", points: [
        "Data generation and pixel labelling of large datasets to train neural networks for attention detection."] }
    ]
  },
  edu: {
    title: "Education",
    items: [
      { degree: "PhD (Dr.-Ing.)", detail: "Karlsruhe Institute of Technology (KIT), ifab · industrial PhD with Bosch Rexroth AG, Ulm · Research: human-centred AI architecture for industrial knowledge management (computer vision, LLMs, knowledge graphs, multi-agent systems)", grade: "in progress" },
      { degree: "M.Sc. Information Systems Engineering", detail: "Ulm University · specialisation in learning methods and pattern recognition · 09–12/2022 Erasmus+ at the University of Oulu, Finland", grade: "Grade 1.8" },
      { degree: "B.Eng. Mechatronics", detail: "Technische Hochschule Ulm · specialisation in mechatronic systems in vehicles · bachelor thesis graded 1.1", grade: "Grade 2.5" },
      { degree: "University entrance qualification (Abitur)", detail: "Lycée Ksibet El Mediouni, Tunisia · technical specialisation", grade: "Grade 2.5" }
    ]
  },
  research: { title: 'Research & publications', submitted: 'submitted', awards: ['Ernst-Wilken-Stiftung scholarship, 2021–2023', 'Invention disclosure in computer vision, 2023'] },
  skills: {
    title: 'Skills', groups: ['AI / ML', 'Programming', 'Cloud & DevOps', 'Industrial', 'Tools', 'Languages'],
    programming: 'Python, Java (very good) · TypeScript, JavaScript, SQL (good) · C/C++, HTML/CSS (basic)',
    languages: 'Arabic (native) · French (native) · German (C1) · English (C1)'
  },
  contact: { title: 'Let’s build industrial AI that people trust.', sub: 'Open to collaboration on research, industrial AI platforms and talks.', email: 'Email me' },
  footer: { city: 'Ulm, Germany', cv: 'CV (PDF)' },
  cv: {
    title: 'Curriculum vitae', headline: 'Doctoral candidate (Dr.-Ing.) · Technical Platform Owner AI', degrees: 'M.Sc. Information Systems Engineering · B.Eng. Mechatronics',
    profile: 'Profile',
    profileText: 'Doctoral researcher and Technical Platform Owner at the intersection of AI research and industrial practice. I develop human-centred AI solutions, from computer vision and AR assistance to LLM-based knowledge systems, and lead interdisciplinary software teams from idea to production. As an innovator and problem solver, I translate complex requirements between frontend, PLC/hardware and management into solutions that work.',
    experience: 'Experience', education: 'Education', publications: 'Publications', skills: 'Skills', awards: 'Awards', volunteering: 'Volunteering & sport',
    volunteerItems: ['Volunteer, Jugendmigrationsdienste (JMD) Ulm', 'Kickboxing, Zam-Zam e.V. Ulm', 'Athletics, Tunisian national championships 2010 / 2013'],
    print: 'Print / save as PDF', back: 'Back to website', contact: 'Contact'
  }
};

const de: Text = {
  meta: { title: 'Amine Guedria · Menschenzentrierte KI für die Industrie', description: 'Doktorand am KIT und Technical Platform Owner AI bei Bosch Rexroth. Computer Vision, AR-Assistenz und LLM-Wissenssysteme für die Industrie.' },
  nav: { work: 'Projekte', experience: 'Erfahrung', research: 'Forschung', skills: 'Kenntnisse', contact: 'Kontakt', cv: 'Lebenslauf', menu: 'Menü', lang: 'Sprache' },
  hero: {
    role: 'Technical Platform Owner AI · Bosch Rexroth',
    title: 'Ich entwickle menschenzentrierte KI für die Industrie.',
    intro: 'Doktorand (Dr.-Ing.) am KIT und Technical Platform Owner bei Bosch Rexroth in Ulm. Ich bringe Computer Vision, AR-Assistenz und LLM-basierte Wissenssysteme von der Idee in den produktiven Einsatz und führe die Software-Teams, die sie bauen.',
    ctaWork: 'Ausgewählte Projekte', ctaContact: 'Kontakt aufnehmen', based: 'Ulm, Deutschland', basedSub: 'KIT · Bosch Rexroth AG'
  },
  stats: ['Publikationen', 'Erfindungsmeldung', 'betreute Masterarbeiten', 'weniger manueller Aufwand'],
  focus: {
    title: 'Woran ich arbeite', sub: 'Drei Bereiche, in denen Forschung und Produktion in der Fabrik zusammenkommen.',
    items: [
      { t: 'Computer Vision & AR-Assistenz', d: 'Echtzeit-Erkennung für Montage und Qualitätssicherung mit YOLO-OBB, PyTorch und OpenCV, kombiniert mit Augmented-Reality-Anleitungen.' },
      { t: 'LLMs & Wissenssysteme', d: 'Multi-Agenten-RAG-Assistenten auf Neo4j-Knowledge-Graphs mit hybrider BM25- und Dense-Suche, betrieben in Azure.' },
      { t: 'Industrielle KI-Plattformen', d: 'Plattformen, die KI mit Maschinen verbinden: Python-SDK, FastAPI-Gateway, WebSocket-Telemetrie und React auf ctrlX CORE, angebunden an SPS über OPC UA.' }
    ]
  },
  work: {
    title: 'Ausgewählte Projekte', sub: 'Projekte bei Bosch Rexroth, aus der Forschung und aus meinen Abschlussarbeiten.',
    items: [
      { meta: 'Bosch Rexroth · seit 2025', t: 'KI-gestützte AR-Montageassistenz', d: 'Computer Vision mit YOLO-OBB zur Fehlerreduktion und Qualitätssicherung in der Hydraulikpumpen-Montage. Proof-of-Concept-Meilenstein erreicht, internationaler Rollout in Vorbereitung.' },
      { meta: 'Bosch Rexroth · seit 2025', t: 'Multi-Agenten-RAG-Wissensassistent', d: 'Neo4j-Knowledge-Graph mit hybrider BM25/Dense-Suche auf Azure Container Apps, der den Wissenszugriff für Mitarbeitende erheblich verkürzt.' },
      { meta: 'Bosch Rexroth · seit 2025', t: 'Hydraulisches Trainingssystem Fluid+', d: 'Aufbau und fachliche Führung des Software-Teams: Python-SDK, FastAPI-Gateway, WebSocket-Echtzeit-Telemetrie und React-Frontend auf ctrlX CORE, Grundlage für skalierbare, KI-fähige Trainingsplattformen.' },
      { meta: 'Bosch Rexroth · 2024–2025', t: 'LLM-Chatbot für digitales Lernen', d: 'Entwicklungsleitung vom Prototyp bis zum Deployment in der Azure-Cloud. Vorgestellt als menschenzentrierter KI-Chatbot auf dem GfA-Frühjahrskongress 2025.' },
      { meta: 'Masterarbeit · Bosch Rexroth · 2023', t: 'Kamerabasierte 6DoF-Positionsbestimmung', d: 'Kamerakalibrierung und eine neue Computer-Vision-Methode zur 6DoF-Positionsbestimmung. Note 1,3; Erfindungsmeldung im Dezember 2023.' },
      { meta: 'Bachelorarbeit · Elektrobit · 2020', t: 'Erkennung von Fahrerablenkung und Müdigkeit', d: 'Eine Android-Automotive-App, die Ablenkung und Müdigkeit in Echtzeit mit TensorFlow und OpenCV erkennt. Note 1,1.' }
    ]
  },
  exp: {
    title: "Berufserfahrung", sub: "Von Automotive bis Industrieautomation, immer dort, wo Software auf Hardware trifft.", current: "heute",
    items: [
      { role: "Technical Platform Owner – AI & Digital Platform", points: [
        "Verantwortung für Strategie & Roadmap der „Digital Platform“; End-to-End-Leitung von KI- und Industrie-4.0-Lösungen von der Konzeption bis zum produktiven Einsatz.",
        "Aufbau & fachliche Führung des Software-Teams für das hydraulische Trainingssystem „Fluid+“: Python-SDK, FastAPI-Gateway, WebSocket-Echtzeit-Telemetrie, React-Frontend auf ctrlX CORE – Grundlage für skalierbare, KI-fähige Trainingsplattformen.",
        "Zentrale technische Schnittstelle zwischen Frontend, SPS/PLC, Hardware und Management – beschleunigte Abstimmung, klare Anforderungen, schnellere Entscheidungen.",
        "KI-gestützte AR-Montageassistenz (YOLO-OBB, Computer Vision) zur Fehlerreduktion und Qualitätssicherung in der Hydraulikpumpen-Montage – Proof-of-Concept-Meilenstein erreicht, internationaler Rollout in Vorbereitung.",
        "Multi-Agenten-RAG-Wissensassistent (Neo4j Knowledge Graph, hybride BM25/Dense-Suche, Azure Container Apps) – verkürzt den Wissenszugriff für Mitarbeitende erheblich.",
        "Fachliche Betreuung von zwei Masterarbeiten sowie Praktikanten und Werkstudierenden in angewandter KI-Forschung."] },
      { role: "Software-Engineer & Trainer – AI & Digitalization", points: [
        "Konzeption & Leitung von Trainings in Fabrikautomation, KI und Maschinenvernetzung für Fachkräfte und Kunden.",
        "Entwicklungsleitung eines LLM-basierten Chatbots für digitales Lernen – vom Prototyp bis zum Deployment in der Azure-Cloud.",
        "Prozessautomatisierung per Software: 80 % weniger manueller Aufwand in wiederkehrenden Abläufen.",
        "Verwaltung & Optimierung der Azure-Cloud-Infrastruktur (Ressourcen, Sicherheit, Kosten).",
        "Technische Leitung eines Deep-Learning-Systems zur Montage- & Qualitätsüberwachung (PyTorch, OpenCV, YOLO) – automatisierte Fehlererkennung in Echtzeit.",
        "Entwicklung von Data-Analytics-Lösungen als Grundlage datenbasierter Entscheidungen.",
        "Mentoring eines Werkstudentenprojekts „Predictive Maintenance“ (Sensorik, Datenerfassung, Prototyping)."] },
      { role: "Masterand", points: [
        "„Camera-based 6DoF position measurement: a computer vision approach“ · Note 1,3",
        "Kamerakalibrierung; Erforschung & Implementierung einer neuen Methode zur 6DoF-Positionsbestimmung.",
        "Erfindungsmeldung eingereicht am 01.12.2023."] },
      { role: "Wissenschaftliche Hilfskraft", points: [
        "Automatisierung der Vorverarbeitung medizinischer Bilddatensätze (NiBabel, LIFEx) – deutliche Reduktion manueller Arbeitsschritte.",
        "Implementierung von DenseNet- und U-Net-Modellen zur Tumorsegmentierung; Auswertung und Interpretation der Ergebnisse."] },
      { role: "Praktikant", points: [
        "Training eines DNN-Frameworks zur Konturenerkennung von Kühlschrankprodukten.",
        "Integration des Frameworks in ein Annotationstool – effizientere Datenaufbereitung."] },
      { role: "Werkstudent", points: [
        "Entwicklung von Deep-Learning-Modellen (PyTorch) und Steigerung der Modell-Performance auf Databricks.",
        "Visualisierung von Layern und Feature-Vektoren für erklärbare Modellentscheidungen."] },
      { role: "Werkstudent", points: [
        "Entwicklung & Testing von Infotainment-Apps (Android Automotive).",
        "Weiterentwicklung der Bachelor-Thesis in Richtung Produktreife."] },
      { role: "Bachelorand", points: [
        "„Driver Distraction and Drowsiness Detection in Android Automotive Head Unit“ · Note 1,1",
        "Entwicklung einer Android-App mit Deep Learning (TensorFlow) und Computer Vision (OpenCV / Vision API) zur Echtzeit-Erkennung von Fahrer-Ablenkung und Müdigkeit."] },
      { role: "Praktikant", points: [
        "Laborautomatisierung in professioneller agiler Software-Entwicklung.",
        "Erstellung automatisierter Testszenarien mit CI-Anbindung (Jenkins) – höhere Testabdeckung, weniger manuelle Tests."] },
      { role: "Werkstudent", points: [
        "Datengenerierung & Pixel-Labelling großer Datensätze als Trainingsgrundlage neuronaler Netze zur Aufmerksamkeitserkennung."] }
    ]
  },
  edu: {
    title: "Ausbildung",
    items: [
      { degree: "Promotion (Dr.-Ing.)", detail: "Karlsruher Institut für Technologie (KIT), ifab · Industriepromotion in Kooperation mit Bosch Rexroth AG, Ulm · Forschung: Menschenzentrierte KI-Architektur für industrielles Wissensmanagement (Computer Vision, LLMs, Knowledge Graphs, Multi-Agenten-Systeme)", grade: "laufend" },
      { degree: "M.Sc. Informationssystemtechnik", detail: "Universität Ulm · Vertiefung „Lernverfahren und Mustererkennung“ · 09–12/2022 Erasmus+, University of Oulu, Finnland", grade: "Note 1,8" },
      { degree: "B.Eng. Mechatronik", detail: "Technische Hochschule Ulm · Vertiefung „Mechatronische Systeme im Fahrzeug“ · Bachelorarbeit mit Note 1,1", grade: "Note 2,5" },
      { degree: "Allgemeine Hochschulreife", detail: "Lycée Ksibet El Mediouni, Tunesien · Abitur mit technischer Vertiefung", grade: "Note 2,5" }
    ]
  },
  research: { title: 'Forschung & Publikationen', submitted: 'eingereicht', awards: ['Stipendium der Ernst-Wilken-Stiftung, 2021–2023', 'Erfindungsmeldung Computer Vision, 2023'] },
  skills: {
    title: 'Kenntnisse', groups: ['KI / ML', 'Programmierung', 'Cloud & DevOps', 'Industrie', 'Tools', 'Sprachen'],
    programming: 'Python, Java (sehr gut) · TypeScript, JavaScript, SQL (gut) · C/C++, HTML/CSS (Basis)',
    languages: 'Arabisch (Muttersprache) · Französisch (Muttersprache) · Deutsch (C1) · Englisch (C1)'
  },
  contact: { title: 'Lassen Sie uns industrielle KI bauen, der Menschen vertrauen.', sub: 'Offen für Zusammenarbeit in der Forschung, bei industriellen KI-Plattformen und für Vorträge.', email: 'E-Mail schreiben' },
  footer: { city: 'Ulm, Deutschland', cv: 'Lebenslauf (PDF)' },
  cv: {
    title: 'Lebenslauf', headline: 'Doktorand (Dr.-Ing.) · Technical Platform Owner AI', degrees: 'M.Sc. Informationssystemtechnik · B.Eng. Mechatronik',
    profile: 'Profil',
    profileText: 'Doktorand und Technical Platform Owner an der Schnittstelle von KI-Forschung und industrieller Praxis. Ich entwickle menschenzentrierte KI-Lösungen – von Computer Vision und AR-Assistenz bis zu LLM-basierten Wissenssystemen – und führe interdisziplinäre Software-Teams von der Idee bis zum produktiven Einsatz. Als Innovator und Problemlöser übersetze ich komplexe Anforderungen zwischen Frontend, SPS/Hardware und Management in tragfähige Lösungen.',
    experience: 'Berufserfahrung', education: 'Ausbildung', publications: 'Publikationen', skills: 'Kenntnisse', awards: 'Auszeichnungen', volunteering: 'Engagement & Sport',
    volunteerItems: ['Ehrenamt, Jugendmigrationsdienste (JMD) Ulm', 'Kickboxen, Zam-Zam e.V. Ulm', 'Leichtathletik, Nationalmeisterschaften Tunesien 2010 / 2013'],
    print: 'Drucken / als PDF speichern', back: 'Zur Website', contact: 'Kontakt'
  }
};

const fr: Text = {
  meta: { title: 'Amine Guedria · Une IA centrée sur l’humain pour l’industrie', description: 'Doctorant au KIT et Technical Platform Owner IA chez Bosch Rexroth. Vision par ordinateur, assistance en réalité augmentée et systèmes de connaissance LLM pour l’industrie.' },
  nav: { work: 'Projets', experience: 'Expérience', research: 'Recherche', skills: 'Compétences', contact: 'Contact', cv: 'Télécharger le CV', menu: 'Menu', lang: 'Langue' },
  hero: {
    role: 'Technical Platform Owner IA · Bosch Rexroth',
    title: 'Je conçois une IA centrée sur l’humain pour l’industrie.',
    intro: 'Doctorant (Dr.-Ing.) au KIT et Technical Platform Owner chez Bosch Rexroth à Ulm. Je mène la vision par ordinateur, l’assistance en réalité augmentée et les systèmes de connaissance basés sur les LLM de l’idée à la production, et je dirige les équipes logicielles qui les développent.',
    ctaWork: 'Voir les projets', ctaContact: 'Me contacter', based: 'Basé à Ulm, Allemagne', basedSub: 'KIT · Bosch Rexroth AG'
  },
  stats: ['publications', 'déclaration d’invention', 'mémoires de master encadrés', 'd’effort manuel en moins'],
  focus: {
    title: 'Mes domaines', sub: 'Trois domaines où la recherche rencontre la production, au cœur de l’usine.',
    items: [
      { t: 'Vision par ordinateur & assistance RA', d: 'Détection en temps réel pour l’assemblage et le contrôle qualité avec YOLO-OBB, PyTorch et OpenCV, associée à des instructions en réalité augmentée.' },
      { t: 'LLM & systèmes de connaissance', d: 'Assistants RAG multi-agents sur des graphes de connaissances Neo4j, avec recherche hybride BM25 et dense, déployés sur Azure.' },
      { t: 'Plateformes d’IA industrielle', d: 'Des plateformes qui relient l’IA aux machines : SDK Python, passerelle FastAPI, télémétrie WebSocket et React sur ctrlX CORE, connectés aux automates via OPC UA.' }
    ]
  },
  work: {
    title: 'Projets choisis', sub: 'Projets chez Bosch Rexroth, en recherche et issus de mes mémoires.',
    items: [
      { meta: 'Bosch Rexroth · depuis 2025', t: 'Assistance au montage en RA par l’IA', d: 'Vision par ordinateur avec YOLO-OBB pour réduire les erreurs et garantir la qualité du montage de pompes hydrauliques. Preuve de concept validée ; déploiement international en préparation.' },
      { meta: 'Bosch Rexroth · depuis 2025', t: 'Assistant de connaissances RAG multi-agents', d: 'Un graphe de connaissances Neo4j avec recherche hybride BM25/dense sur Azure Container Apps, qui accélère nettement l’accès au savoir des collaborateurs.' },
      { meta: 'Bosch Rexroth · depuis 2025', t: 'Système de formation hydraulique Fluid+', d: 'Mise en place et direction de l’équipe logicielle : SDK Python, passerelle FastAPI, télémétrie WebSocket en temps réel et frontend React sur ctrlX CORE, base de plateformes de formation évolutives et prêtes pour l’IA.' },
      { meta: 'Bosch Rexroth · 2024–2025', t: 'Chatbot LLM pour l’apprentissage numérique', d: 'Direction du développement, du prototype au déploiement dans le cloud Azure. Présenté comme chatbot d’IA centré sur l’humain au congrès de printemps de la GfA 2025.' },
      { meta: 'Mémoire de master · Bosch Rexroth · 2023', t: 'Mesure de position 6DoF par caméra', d: 'Calibration de caméra et nouvelle méthode de vision par ordinateur pour la mesure de position 6DoF. Note 1,3 ; déclaration d’invention en décembre 2023.' },
      { meta: 'Mémoire de licence · Elektrobit · 2020', t: 'Détection de la distraction et de la somnolence', d: 'Une application Android Automotive qui détecte en temps réel la distraction et la somnolence du conducteur avec TensorFlow et OpenCV. Note 1,1.' }
    ]
  },
  exp: {
    title: "Expérience", sub: "De l’automobile à l’automatisation industrielle, toujours là où le logiciel rencontre le matériel.", current: "aujourd’hui",
    items: [
      { role: "Technical Platform Owner – IA & Digital Platform", points: [
        "Responsable de la stratégie et de la feuille de route de la « Digital Platform » ; pilotage de bout en bout de solutions d’IA et d’Industrie 4.0, de la conception à la production.",
        "Mise en place et direction de l’équipe logicielle du système de formation hydraulique Fluid+ : SDK Python, passerelle FastAPI, télémétrie WebSocket en temps réel et frontend React sur ctrlX CORE, base de plateformes de formation évolutives et prêtes pour l’IA.",
        "Interface technique centrale entre frontend, automates, matériel et management : coordination plus rapide, exigences claires, décisions accélérées.",
        "Assistance au montage en RA par l’IA (YOLO-OBB, vision par ordinateur) pour réduire les erreurs dans le montage de pompes hydrauliques : preuve de concept validée, déploiement international en préparation.",
        "Assistant de connaissances RAG multi-agents (graphe Neo4j, recherche hybride BM25/dense, Azure Container Apps) qui accélère nettement l’accès au savoir des collaborateurs.",
        "Encadrement de deux mémoires de master, de stagiaires et d’étudiants salariés en recherche appliquée en IA."] },
      { role: "Ingénieur logiciel & formateur – IA & digitalisation", points: [
        "Conception et animation de formations en automatisation industrielle, IA et connectivité des machines pour des spécialistes et des clients.",
        "Direction du développement d’un chatbot LLM pour l’apprentissage numérique, du prototype au déploiement dans le cloud Azure.",
        "Automatisation logicielle des processus : 80 % d’effort manuel en moins sur les tâches récurrentes.",
        "Gestion et optimisation de l’infrastructure cloud Azure (ressources, sécurité, coûts).",
        "Direction technique d’un système de deep learning pour la surveillance du montage et de la qualité (PyTorch, OpenCV, YOLO), avec détection des défauts en temps réel.",
        "Développement de solutions d’analyse de données comme base de décisions fondées sur les données.",
        "Mentorat d’un projet d’étudiant salarié en maintenance prédictive (capteurs, acquisition de données, prototypage)."] },
      { role: "Mémoire de master", points: [
        "« Camera-based 6DoF position measurement: a computer vision approach » · note 1,3",
        "Calibration de caméra ; recherche et mise en œuvre d’une nouvelle méthode de mesure de position 6DoF.",
        "Déclaration d’invention déposée le 1er décembre 2023."] },
      { role: "Assistant de recherche", points: [
        "Automatisation du prétraitement de jeux de données d’imagerie médicale (NiBabel, LIFEx), avec une nette réduction des étapes manuelles.",
        "Implémentation de modèles DenseNet et U-Net pour la segmentation de tumeurs ; évaluation et interprétation des résultats."] },
      { role: "Stagiaire", points: [
        "Entraînement d’un framework DNN de détection de contours de réfrigérateurs.",
        "Intégration du framework dans un outil d’annotation pour une préparation des données plus efficace."] },
      { role: "Étudiant salarié", points: [
        "Développement de modèles de deep learning (PyTorch) et amélioration de leurs performances sur Databricks.",
        "Visualisation des couches et des vecteurs de caractéristiques pour expliquer les décisions du modèle."] },
      { role: "Étudiant salarié", points: [
        "Développement et test d’applications d’infodivertissement pour Android Automotive.",
        "Poursuite du mémoire de licence vers la maturité produit."] },
      { role: "Mémoire de licence", points: [
        "« Driver Distraction and Drowsiness Detection in Android Automotive Head Unit » · note 1,1",
        "Application Android utilisant le deep learning (TensorFlow) et la vision par ordinateur (OpenCV / Vision API) pour détecter en temps réel la distraction et la somnolence du conducteur."] },
      { role: "Stagiaire", points: [
        "Automatisation de laboratoire dans un développement logiciel agile professionnel.",
        "Scénarios de test automatisés avec intégration CI (Jenkins) : meilleure couverture, moins de tests manuels."] },
      { role: "Étudiant salarié", points: [
        "Génération de données et annotation au pixel de grands jeux de données pour entraîner des réseaux de détection de l’attention."] }
    ]
  },
  edu: {
    title: "Formation",
    items: [
      { degree: "Doctorat (Dr.-Ing.)", detail: "Institut de technologie de Karlsruhe (KIT), ifab · doctorat industriel avec Bosch Rexroth AG, Ulm · Recherche : architecture d’IA centrée sur l’humain pour la gestion des connaissances industrielles (vision par ordinateur, LLM, graphes de connaissances, systèmes multi-agents)", grade: "en cours" },
      { degree: "M.Sc. Ingénierie des systèmes d’information", detail: "Université d’Ulm · spécialisation apprentissage automatique et reconnaissance de formes · 09–12/2022 Erasmus+ à l’Université d’Oulu, Finlande", grade: "Note 1,8" },
      { degree: "B.Eng. Mécatronique", detail: "Technische Hochschule Ulm · spécialisation systèmes mécatroniques pour véhicules · mémoire noté 1,1", grade: "Note 2,5" },
      { degree: "Baccalauréat", detail: "Lycée Ksibet El Mediouni, Tunisie · section technique", grade: "Note 2,5" }
    ]
  },
  research: { title: 'Recherche & publications', submitted: 'soumis', awards: ['Bourse de la Ernst-Wilken-Stiftung, 2021–2023', 'Déclaration d’invention en vision par ordinateur, 2023'] },
  skills: {
    title: 'Compétences', groups: ['IA / ML', 'Programmation', 'Cloud & DevOps', 'Industrie', 'Outils', 'Langues'],
    programming: 'Python, Java (très bien) · TypeScript, JavaScript, SQL (bien) · C/C++, HTML/CSS (notions)',
    languages: 'Arabe (langue maternelle) · Français (langue maternelle) · Allemand (C1) · Anglais (C1)'
  },
  contact: { title: 'Construisons une IA industrielle digne de confiance.', sub: 'Ouvert aux collaborations en recherche, sur les plateformes d’IA industrielle et aux conférences.', email: 'M’écrire' },
  footer: { city: 'Ulm, Allemagne', cv: 'CV (PDF)' },
  cv: {
    title: 'Curriculum vitae', headline: 'Doctorant (Dr.-Ing.) · Technical Platform Owner IA', degrees: 'M.Sc. Ingénierie des systèmes d’information · B.Eng. Mécatronique',
    profile: 'Profil',
    profileText: 'Doctorant et Technical Platform Owner à l’interface entre la recherche en IA et la pratique industrielle. Je développe des solutions d’IA centrées sur l’humain – de la vision par ordinateur et l’assistance en RA aux systèmes de connaissance basés sur les LLM – et je dirige des équipes logicielles interdisciplinaires de l’idée à la mise en production. Innovateur et résolveur de problèmes, je traduis des exigences complexes entre frontend, automates/matériel et management en solutions solides.',
    experience: 'Expérience', education: 'Formation', publications: 'Publications', skills: 'Compétences', awards: 'Distinctions', volunteering: 'Engagement & sport',
    volunteerItems: ['Bénévolat, Jugendmigrationsdienste (JMD) Ulm', 'Kickboxing, Zam-Zam e.V. Ulm', 'Athlétisme, championnats nationaux de Tunisie 2010 / 2013'],
    print: 'Imprimer / enregistrer en PDF', back: 'Retour au site', contact: 'Contact'
  }
};

const ar: Text = {
  meta: { title: 'Amine Guedria · ذكاء اصطناعي يتمحور حول الإنسان من أجل الصناعة', description: 'باحث دكتوراه في معهد كارلسروه للتكنولوجيا ومالك منصة تقنية للذكاء الاصطناعي في Bosch Rexroth. الرؤية الحاسوبية والواقع المعزز وأنظمة المعرفة بالنماذج اللغوية الكبيرة.' },
  nav: { work: 'المشاريع', experience: 'الخبرة', research: 'البحث', skills: 'المهارات', contact: 'التواصل', cv: 'تنزيل السيرة الذاتية', menu: 'القائمة', lang: 'اللغة' },
  hero: {
    role: 'Technical Platform Owner AI · Bosch Rexroth',
    title: 'أطوّر ذكاءً اصطناعياً يتمحور حول الإنسان من أجل الصناعة.',
    intro: 'باحث دكتوراه ⁦(Dr.-Ing.)⁩ في معهد كارلسروه للتكنولوجيا (KIT) ومالك منصة تقنية في Bosch Rexroth بمدينة أولم. أنقل الرؤية الحاسوبية والمساعدة بالواقع المعزز وأنظمة المعرفة القائمة على النماذج اللغوية الكبيرة من الفكرة إلى الإنتاج، وأقود فرق البرمجيات التي تبنيها.',
    ctaWork: 'استعرض المشاريع', ctaContact: 'تواصل معي', based: 'أولم، ألمانيا', basedSub: 'KIT · Bosch Rexroth AG'
  },
  stats: ['منشورات علمية', 'إفصاح عن اختراع', 'رسائل ماجستير تحت إشرافي', 'من الجهد اليدوي تمّت أتمتته'],
  focus: {
    title: 'مجالات عملي', sub: 'ثلاثة مجالات يلتقي فيها البحث العلمي بالإنتاج في المصنع.',
    items: [
      { t: 'الرؤية الحاسوبية والمساعدة بالواقع المعزز', d: 'كشف فوري لعمليات التجميع ومراقبة الجودة باستخدام YOLO-OBB وPyTorch وOpenCV، مدعوم بتعليمات الواقع المعزز.' },
      { t: 'النماذج اللغوية الكبيرة وأنظمة المعرفة', d: 'مساعدون متعددو الوكلاء بتقنية RAG يعتمدون على رسوم معرفية Neo4j وبحث هجين BM25 وكثيف، ومنشورون على Azure.' },
      { t: 'منصات الذكاء الاصطناعي الصناعية', d: 'منصات تربط الذكاء الاصطناعي بالآلات: Python SDK وبوابة FastAPI وقياس عن بُعد عبر WebSocket وواجهة React على ctrlX CORE، متصلة بوحدات التحكم عبر OPC UA.' }
    ]
  },
  work: {
    title: 'مشاريع مختارة', sub: 'مشاريع من Bosch Rexroth ومن البحث العلمي ومن رسائلي الجامعية.',
    items: [
      { meta: 'Bosch Rexroth · منذ 2025', t: 'مساعدة التجميع بالواقع المعزز والذكاء الاصطناعي', d: 'رؤية حاسوبية باستخدام YOLO-OBB لتقليل الأخطاء وضمان الجودة في تجميع المضخات الهيدروليكية. تم بلوغ مرحلة إثبات المفهوم، والتحضير جارٍ للتعميم الدولي.' },
      { meta: 'Bosch Rexroth · منذ 2025', t: 'مساعد معرفي متعدد الوكلاء بتقنية RAG', d: 'رسم معرفي Neo4j مع بحث هجين BM25 وكثيف على Azure Container Apps، يختصر بشكل كبير وصول الموظفين إلى المعرفة.' },
      { meta: 'Bosch Rexroth · منذ 2025', t: 'نظام التدريب الهيدروليكي Fluid+', d: 'بناء فريق البرمجيات وقيادته تقنياً: Python SDK وبوابة FastAPI وقياس فوري عبر WebSocket وواجهة React على ctrlX CORE، أساساً لمنصات تدريب قابلة للتوسع وجاهزة للذكاء الاصطناعي.' },
      { meta: 'Bosch Rexroth · 2024–2025', t: 'روبوت محادثة بالنماذج اللغوية للتعلّم الرقمي', d: 'قيادة التطوير من النموذج الأولي حتى النشر على سحابة Azure. عُرض كروبوت محادثة يتمحور حول الإنسان في مؤتمر الربيع لجمعية GfA عام 2025.' },
      { meta: 'رسالة ماجستير · Bosch Rexroth · 2023', t: 'قياس الموضع بست درجات حرية بالكاميرا', d: 'معايرة الكاميرا وطريقة جديدة في الرؤية الحاسوبية لقياس الموضع بست درجات حرية (6DoF). العلامة 1.3، وإفصاح عن اختراع في ديسمبر 2023.' },
      { meta: 'رسالة بكالوريوس · Elektrobit · 2020', t: 'كشف تشتّت السائق ونعاسه', d: 'تطبيق Android Automotive يكشف تشتّت السائق ونعاسه في الوقت الفعلي باستخدام TensorFlow وOpenCV. العلامة 1.1.' }
    ]
  },
  exp: {
    title: "الخبرة المهنية", sub: "من صناعة السيارات إلى الأتمتة الصناعية، دائماً حيث تلتقي البرمجيات بالعتاد.", current: "حتى الآن",
    items: [
      { role: "مالك المنصة التقنية – الذكاء الاصطناعي والمنصة الرقمية", points: [
        "مسؤول عن استراتيجية «المنصة الرقمية» وخارطة طريقها، وقيادة حلول الذكاء الاصطناعي والصناعة 4.0 من الفكرة حتى التشغيل الفعلي.",
        "بناء فريق البرمجيات لنظام التدريب الهيدروليكي Fluid+ وقيادته تقنياً: Python SDK وبوابة FastAPI وقياس فوري عبر WebSocket وواجهة React على ctrlX CORE، أساساً لمنصات تدريب قابلة للتوسع وجاهزة للذكاء الاصطناعي.",
        "واجهة تقنية مركزية بين الواجهات الأمامية ووحدات التحكم والعتاد والإدارة: تنسيق أسرع ومتطلبات أوضح وقرارات أسرع.",
        "مساعدة التجميع بالواقع المعزز والذكاء الاصطناعي (YOLO-OBB، الرؤية الحاسوبية) لتقليل الأخطاء في تجميع المضخات الهيدروليكية: تم بلوغ مرحلة إثبات المفهوم، والتحضير جارٍ للتعميم الدولي.",
        "مساعد معرفي متعدد الوكلاء بتقنية RAG (رسم معرفي Neo4j، بحث هجين BM25 وكثيف، Azure Container Apps) يختصر بشكل كبير وصول الموظفين إلى المعرفة.",
        "الإشراف على رسالتي ماجستير ومتدرّبين وطلاب عاملين في البحث التطبيقي في الذكاء الاصطناعي."] },
      { role: "مهندس برمجيات ومدرّب – الذكاء الاصطناعي والرقمنة", points: [
        "تصميم وتقديم دورات في أتمتة المصانع والذكاء الاصطناعي وربط الآلات للمختصين والعملاء.",
        "قيادة تطوير روبوت محادثة قائم على النماذج اللغوية الكبيرة للتعلّم الرقمي، من النموذج الأولي حتى النشر على سحابة Azure.",
        "أتمتة العمليات برمجياً: خفض الجهد اليدوي بنسبة 80٪ في المهام المتكررة.",
        "إدارة البنية السحابية على Azure وتحسينها (الموارد، الأمان، التكاليف).",
        "القيادة التقنية لنظام تعلّم عميق لمراقبة التجميع والجودة (PyTorch، OpenCV، YOLO) مع كشف فوري للأخطاء.",
        "تطوير حلول لتحليل البيانات كأساس لاتخاذ قرارات قائمة على البيانات.",
        "توجيه مشروع طالب عامل في الصيانة التنبؤية (المستشعرات، جمع البيانات، النماذج الأولية)."] },
      { role: "طالب رسالة ماجستير", points: [
        "«Camera-based 6DoF position measurement: a computer vision approach» · العلامة 1.3",
        "معايرة الكاميرا، وبحث وتنفيذ طريقة جديدة لقياس الموضع بست درجات حرية (6DoF).",
        "تقديم إفصاح عن اختراع في 1 ديسمبر 2023."] },
      { role: "مساعد بحث", points: [
        "أتمتة المعالجة المسبقة لبيانات الصور الطبية (NiBabel، LIFEx) مع تقليص كبير للخطوات اليدوية.",
        "تنفيذ نماذج DenseNet وU-Net لتجزئة الأورام، وتقييم النتائج وتفسيرها."] },
      { role: "متدرّب", points: [
        "تدريب إطار شبكات عصبية عميقة لكشف حواف منتجات الثلاجات.",
        "دمج الإطار في أداة توسيم لتحضير البيانات بكفاءة أكبر."] },
      { role: "طالب عامل", points: [
        "تطوير نماذج تعلّم عميق (PyTorch) وتحسين أدائها على Databricks.",
        "تصوير الطبقات ومتجهات الخصائص لجعل قرارات النموذج قابلة للتفسير."] },
      { role: "طالب عامل", points: [
        "تطوير واختبار تطبيقات الترفيه والمعلومات لنظام Android Automotive.",
        "تطوير مشروع رسالة البكالوريوس نحو جاهزية المنتج."] },
      { role: "طالب رسالة بكالوريوس", points: [
        "«Driver Distraction and Drowsiness Detection in Android Automotive Head Unit» · العلامة 1.1",
        "تطبيق Android يعتمد التعلّم العميق (TensorFlow) والرؤية الحاسوبية (OpenCV / Vision API) لكشف تشتّت السائق ونعاسه في الوقت الفعلي."] },
      { role: "متدرّب", points: [
        "أتمتة المختبرات في تطوير برمجيات رشيق احترافي.",
        "إنشاء سيناريوهات اختبار مؤتمتة مع ربط CI (Jenkins): تغطية اختبار أعلى واختبارات يدوية أقل."] },
      { role: "طالب عامل", points: [
        "توليد البيانات وتوسيمها على مستوى البكسل لمجموعات بيانات كبيرة لتدريب شبكات عصبية لكشف الانتباه."] }
    ]
  },
  edu: {
    title: "التعليم",
    items: [
      { degree: "دكتوراه ⁦(Dr.-Ing.)⁩", detail: "معهد كارلسروه للتكنولوجيا (KIT)، ifab · دكتوراه صناعية بالتعاون مع Bosch Rexroth AG، أولم · البحث: بنية ذكاء اصطناعي تتمحور حول الإنسان لإدارة المعرفة الصناعية (الرؤية الحاسوبية، النماذج اللغوية الكبيرة، الرسوم المعرفية، الأنظمة متعددة الوكلاء)", grade: "جارية" },
      { degree: "ماجستير هندسة نظم المعلومات", detail: "جامعة أولم · تخصص طرق التعلّم والتعرّف على الأنماط · 09–12/2022 إيراسموس+ في جامعة أولو، فنلندا", grade: "العلامة 1.8" },
      { degree: "بكالوريوس هندسة الميكاترونيك", detail: "الجامعة التقنية في أولم · تخصص الأنظمة الميكاترونية في المركبات · رسالة البكالوريوس بعلامة 1.1", grade: "العلامة 2.5" },
      { degree: "البكالوريا", detail: "معهد قصيبة المديوني، تونس · شعبة تقنية", grade: "العلامة 2.5" }
    ]
  },
  research: { title: 'البحث والمنشورات', submitted: 'قيد المراجعة', awards: ['منحة مؤسسة إرنست فيلكن، 2021–2023', 'إفصاح عن اختراع في الرؤية الحاسوبية، 2023'] },
  skills: {
    title: 'المهارات', groups: ['الذكاء الاصطناعي / تعلّم الآلة', 'البرمجة', 'السحابة وDevOps', 'الصناعة', 'الأدوات', 'اللغات'],
    programming: 'Python وJava (ممتاز) · TypeScript وJavaScript وSQL (جيد) · C/C++ وHTML/CSS (أساسي)',
    languages: 'العربية (اللغة الأم) · الفرنسية (اللغة الأم) · الألمانية (C1) · الإنجليزية (C1)'
  },
  contact: { title: 'لنبنِ معاً ذكاءً اصطناعياً صناعياً يثق به الناس.', sub: 'منفتح على التعاون في البحث ومنصات الذكاء الاصطناعي الصناعية والمحاضرات.', email: 'راسلني' },
  footer: { city: 'أولم، ألمانيا', cv: 'السيرة الذاتية (PDF)' },
  cv: {
    title: 'السيرة الذاتية', headline: 'باحث دكتوراه ⁦(Dr.-Ing.)⁩ · Technical Platform Owner AI', degrees: 'ماجستير هندسة نظم المعلومات · بكالوريوس هندسة الميكاترونيك',
    profile: 'نبذة',
    profileText: 'باحث دكتوراه ومالك منصة تقنية عند تقاطع أبحاث الذكاء الاصطناعي والممارسة الصناعية. أطوّر حلول ذكاء اصطناعي تتمحور حول الإنسان – من الرؤية الحاسوبية والمساعدة بالواقع المعزز إلى أنظمة المعرفة القائمة على النماذج اللغوية الكبيرة – وأقود فرق برمجيات متعددة التخصصات من الفكرة حتى التشغيل الفعلي. وبصفتي مبتكراً وحلّالاً للمشكلات، أترجم المتطلبات المعقدة بين الواجهات الأمامية ووحدات التحكم والعتاد والإدارة إلى حلول متينة.',
    experience: 'الخبرة المهنية', education: 'التعليم', publications: 'المنشورات', skills: 'المهارات', awards: 'الجوائز', volunteering: 'العمل التطوعي والرياضة',
    volunteerItems: ['عمل تطوعي، خدمات هجرة الشباب (JMD) أولم', 'الكيك بوكسينغ، نادي Zam-Zam e.V. أولم', 'ألعاب القوى، البطولات الوطنية التونسية 2010 / 2013'],
    print: 'طباعة / حفظ بصيغة PDF', back: 'العودة إلى الموقع', contact: 'التواصل'
  }
};

export const TEXT: Record<Lang, Text> = { en, de, fr, ar };
