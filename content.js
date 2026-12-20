/*
  ALL WEBSITE TEXT LIVES HERE.
  To change something, edit the text between the quotes and save.
  English is in SITE.en, German in SITE.de. Change both when you edit.
  Links and file paths that are the same in both languages are in SITE.links.
*/
window.SITE = {
  links: {
    email: "nazmus.n.sakib@fau.de",
    linkedin: "https://www.linkedin.com/in/sakib2411",
    linkedinLabel: "in/sakib2411",
    github: "https://github.com/sazmusnakib",
    githubLabel: "github.com/sazmusnakib",
    paper: "https://doi.org/10.1145/3863945",
    arxiv: "https://arxiv.org/abs/2408.17184",
    thesis: "https://library.bracu.ac.bd/vufind/Record/10361-22039",
    fau: "https://www.fau.de",
    brac: "https://www.bracu.ac.bd",
    aub: "https://www.aub.ac.bd",
    // Cal.com booking link: your Cal.com username + event, e.g. "nazmus-sakib/30min".
    // Leave empty ("") to show an email button instead of the calendar.
    cal: "",
    cv: { en: "/assets/cv/Nazmus_Sakib_CV.pdf", de: "/assets/cv/Nazmus_Sakib_Lebenslauf.pdf" },
    cvPages: { en: ["/assets/cv/en-1.jpg", "/assets/cv/en-2.jpg"], de: ["/assets/cv/de-1.jpg", "/assets/cv/de-2.jpg"] },
    report: "/assets/report/report.pdf",
    reportPages: 12
  },

  bibtex: `@article{sakib2026ssi_iot,
  title   = {Secure Ownership Management and Transfer of Consumer Internet of Things Devices using Self-sovereign Identity},
  author  = {Sakib, Nazmus and Ali, Md Yeasin and Momo, Nuran Mubashshira and Mumu, Marzia Islam and Nahid, Masum Al and Chowdhury, Fairuz Rahaman and Ferdous, Md Sadek},
  journal = {Distributed Ledger Technologies: Research and Practice},
  publisher = {ACM},
  year    = {2026},
  doi     = {10.1145/3863945}
}`,

  /* ------------------------------------------------------------------ */
  en: {
    lang: "en",
    title: "Nazmus Sakib · LLM and AI agent security",
    nav: ["Home", "About", "Education", "Experience", "Research", "Projects", "Recommendations", "Contact"],
    ui: {
      viewCv: "View CV", contactMe: "Contact me", download: "Download PDF", openTab: "Open in new tab",
      copy: "Copy", copied: "Copied ✓", open: "Open", close: "Close", prev: "Prev", next: "Next",
      contactTitle: "Get in touch", email: "Email", location: "Location", locationValue: "Nürnberg, Germany (CET)",
      bookTitle: "Book a 30-min meeting", bookSub: "Pick a time. You get a Google Meet link by email.", book: "Book a meeting",
      bookFallback: "Online booking opens soon. Until then, email me and suggest a time.",
      bookNote: "I confirm each request by email. The Google Meet link is sent to both of us.",
      onRequest: "available on request.", contactLink: "Contact me →",
      cite: "Cite", readPaper: "Read paper", menu: "Menu", privacy: "Privacy", contact: "Contact",
      loading: "Loading", letterNote: "Shortened, word for word from the signed letter. Signed original available on request.",
      cvTitle: "CV · Nazmus Sakib", reportTitle: "Report · How Much Data Is Enough?",
      privacyTitle: "Privacy", privacyText: "This website uses no cookies, no tracking and no analytics. It does not collect any personal data. If you book a meeting, the booking is handled by Cal.com under its own privacy policy. If you email me, I use your message only to reply.",
      footer: "© 2027 Nazmus Sakib · Nürnberg, Germany",
      langAsk: "Auf Deutsch lesen?"
    },
    home: {
      kicker: "Hi, I'm", name: "Nazmus Sakib",
      line: "I work on making LLMs and AI agents secure.",
      sub: "M.Sc. Artificial Intelligence student at FAU · Nürnberg, Germany"
    },
    about: {
      kicker: "01 — About",
      title: "From teaching computer science<br>to securing AI.",
      text: "I'm an M.Sc. Artificial Intelligence student at FAU Erlangen-Nürnberg. Before Germany, I was a lecturer in Dhaka, teaching six courses including cyber security. My research began with digital identity and formally verified protocols. Now I bring that security mindset to LLMs and AI agents.",
      facts: [["BASED IN", "Nürnberg, Germany"], ["LANGUAGES", "Bengali · English · German (A1)"], ["OPEN TO", "Werkstudent roles · Research & PhD positions"]],
      photoAlt: "Photo of Nazmus Sakib"
    },
    education: {
      kicker: "02 — Education",
      degrees: [
        { years: "2025 – now", title: "M.Sc. Artificial Intelligence", uni: "Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)", uniLink: "fau", place: ", Germany",
          facts: [["FOCUS", "Deep Learning · Ethics of AI"], ["MINOR", "Business Economics"], ["EXPECTED", "March 2028"]] },
        { years: "2019 – 2023", title: "B.Sc. Computer Science", tag: "Distinction", uni: "BRAC University", uniLink: "brac", place: ", Dhaka, Bangladesh",
          facts: [["CGPA", "3.59 / 4.0 <b class='gr'>· German 1.6</b>"], ["DEAN'S LIST", "<span class='tip' tabindex='0'>3 semesters in a row<em>Fall 2020 · Spring 2021 · Fall 2021</em></span>"], ["SCHOLARSHIP", "Merit-based, 3 semesters"]],
          thesis: { label: "THESIS", title: "Securing ownership management and transfer of consumer IoT devices with blockchain-based SSI", note: "Grew into the ACM journal paper" } }
      ],
      note: "Transcripts and certificates available on request."
    },
    experience: {
      kicker: "03 — Experience",
      roles: [
        { label: "WORK", years: "2023 – 2024", title: "Lecturer in CSE", org: "Asian University of Bangladesh, Dhaka",
          lines: [["TEACHING", "6 courses incl. Cyber Security"], ["SUPERVISION", "4 final-year student projects"], ["COMMITTEES", "Research, Branding, Activities"]],
          popup: { over: "Experience · Work", title: "Lecturer, Department of CSE", sub: "Asian University of Bangladesh, Dhaka · Jul 2023 – Aug 2024 · Full-time · Taught in English",
            cols: [
              ["COURSES TAUGHT", "Cyber Security (Blockchain)<br>Data Science<br>Distributed Database Systems<br>Mobile Application Development<br>Internet Programming<br>Basic Programming"],
              ["FINAL-YEAR PROJECTS SUPERVISED", "Railway accident prevention system<br>Vistago, travel agency platform<br>Multi-vendor bus ticket system<br>Regional news aggregation platform"],
              ["COMMITTEES", "<b>Research:</b> blockchain and identity management<br><b>Branding & Admission</b><br><b>Extra-Curricular Activities:</b> Convener"]
            ],
            foot: "Currently on higher-education leave for my M.Sc. in Germany. Experience and research certificates" } },
        { label: "LEADERSHIP & VOLUNTEERING", years: "2021 – 2022", title: "Vice President", org: "BUEDF, BRAC University",
          lines: [["LEADERSHIP", "Led all 5 departments"], ["EVENTS", "National summits and workshops"], ["PARTNERS", "Brand sponsors and media partners"]],
          popup: { over: "Experience · Leadership & volunteering", title: "Vice President, BUEDF", sub: "BRAC University Entrepreneurship Development Forum, Dhaka · Summer 2021 – Summer 2022 · Voluntary",
            cols: [
              ["MY PATH", "General Member<br>Junior Executive → Executive → Senior Executive<br>Director of Event Management<br><b>Vice President</b>"],
              ["AS VICE PRESIDENT", "Oversaw all 5 departments and their directors<br>Negotiated with brands, universities and partners<br>Resolved internal conflicts<br>Represented the club at the highest level"],
              ["NATIONAL EVENTS", "SOFTBRAIN, National Soft Skill Summit 2020<br>Leadership Aspects of the Corporate World, Season 2<br>Hands-On Workshop on Strategy & Case Competition 2.0"]
            ],
            foot: "Experience certificate" } }
      ]
    },
    research: {
      kicker: "04 — Research",
      venue: "ACM Distributed Ledger Technologies: Research and Practice · 2026 · First author",
      title: "Secure Ownership Management and Transfer of Consumer Internet of Things Devices using Self-sovereign Identity",
      authors: "<b>N. Sakib</b>, M. Y. Ali, N. M. Momo, M. I. Mumu, M. A. Nahid, F. R. Chowdhury, M. S. Ferdous",
      interests: "Interests: LLM security · AI agents · Self-sovereign identity · Formal verification",
      looking: "Looking for PhD positions in LLM and AI agent security."
    },
    projects: {
      kicker: "05 — Projects",
      items: [
        { label: "AI AGENT", years: "2026", title: "Inbox Triage Agent",
          lines: [["WHAT", "Triages support emails: category, urgency, draft reply"], ["TECH", "Python · Claude API · structured JSON"], ["STATUS", "Open source on GitHub"]],
          links: [["GitHub ↗", "https://github.com/sazmusnakib/inbox-triage"]],
          popup: { over: "Projects · AI agent · 2026", sub: "A Python tool that reads a folder of support emails and turns each one into a structured triage decision with Claude",
            cols: [
              ["THE PROBLEM", "Support inboxes fill up with mixed emails. Someone has to read each one, judge what it is about and how urgent it is, and write a first reply."],
              ["WHAT I BUILT", "A pipeline that sends each email to Claude with one carefully designed prompt and gets back strict JSON: category, urgency, sentiment, one-line summary, a 2–4 sentence draft reply and a “needs human review” flag."],
              ["RESULTS", "One JSON file per email plus a markdown report with a category breakdown. Many rounds of prompt and output testing to fix cases where the model misclassified or ignored instructions."]
            ],
            buttons: [["GitHub ↗", "https://github.com/sazmusnakib/inbox-triage", true]] } },
        { label: "RESEARCH", years: "2023 – 2026", title: "SSI for IoT Ownership",
          lines: [["WHAT", "Secure hand-over of smart devices with digital identity"], ["METHOD", "STRIDE threat model · ProVerif proofs"], ["OUTPUT", "ACM journal paper, first author"]],
          links: [["Paper ↗", "paper"], ["GitHub ↗", "https://github.com/sazmusnakib/ssi-iot-ownership-transfer"], ["Thesis ↗", "thesis"]],
          popup: { over: "Projects · Research · 2023 – 2026", sub: "Secure ownership management and transfer of consumer IoT devices using self-sovereign identity",
            cols: [
              ["THE PROBLEM", "When a smart device is sold or handed over, ownership is hard to prove and transfer securely."],
              ["WHAT I BUILT", "An SSI architecture with blockchain, DIDs and Verifiable Credentials. A working proof of concept for 4 use cases: Hyperledger Aries / ACA-Py, Indy, a React Native wallet and Node.js services."],
              ["RESULTS", "STRIDE threat model. All ProVerif secrecy and authenticity checks passed. Mobile wallet performance tested. Published in ACM DLT, 2026."]
            ],
            buttons: [["Read paper ↗", "paper", true], ["arXiv ↗", "arxiv"], ["GitHub (ProVerif) ↗", "https://github.com/sazmusnakib/ssi-iot-ownership-transfer"], ["B.Sc. thesis ↗", "thesis"]] } },
        { label: "MACHINE LEARNING", years: "2025 – 2026", title: "How Much Data Is Enough?",
          lines: [["WHAT", "Sampling strategies for small-data ML"], ["RESULT", "Smart sampling beats random for n ≤ 200"], ["TECH", "Python · scikit-learn · QM9"]],
          links: [["GitHub ↗", "https://github.com/sazmusnakib/low-data-sampling-qm9"], ["Report ↗", "#report"]],
          popup: { over: "Projects · Machine learning · FAU, Winter 2025/26", sub: "Impact of sampling strategies on molecular property prediction in low-data regimes",
            cols: [
              ["THE PROBLEM", "Labelling molecules is expensive. With only a few hundred training examples, does it matter which ones you pick?"],
              ["WHAT I BUILT", "A controlled experiment on 10,000 QM9 molecules: random, size-stratified and target-stratified sampling, Kernel Ridge Regression, training sizes 50 to 5,000, 5 seeds each."],
              ["RESULTS", "Target-stratified sampling gives the lowest error for n ≤ 200, statistically significant (p < 0.05). The gap disappears by n ≥ 2,000."]
            ],
            buttons: [["Read report", "#report", true], ["GitHub ↗", "https://github.com/sazmusnakib/low-data-sampling-qm9"]] } }
      ]
    },
    recommendations: {
      kicker: "06 — Recommendations",
      title: "What others say.",
      items: [
        { label: "THESIS SUPERVISOR", quote: "He has the academic attitude and the intellectual acumen to be successful in any graduate program.",
          name: "Dr. Md Sadek Ferdous", role: "Associate Professor, CSE · BRAC University",
          letter: { over: "Recommendation · Thesis supervisor", sub: "Associate Professor, Department of CSE, BRAC University · Letter of 7 October 2023",
            paras: [
              "During Sakib's undergraduate thesis at the Department of Computer Science and Engineering of BRAC University, I supervised his thesis group. From my year-long interactions with him, I can confidently say that he has the academic attitude and the intellectual acumen to be successful in any graduate program.",
              "His thesis work was of good quality, showcasing his ability to integrate theoretical concepts with practical applications. He approached the subject matter with great enthusiasm, delivering insightful contributions and making substantial progress in addressing the challenges associated with securing consumer IoT devices through blockchain and SSI.",
              "I have supervised Sakib for an extended period of two years, during which he consistently demonstrated excellent dedication, punctuality, and reliability. His communication skills in leading the thesis group and taking the whole group together were evident in his regular progress reports and engaging presentations, which effectively conveyed complex concepts to both technical and non-technical audiences.",
              "Based on my close collaboration with Sakib, I am certain that he possesses the essential intellectual acumen, motivation, and work ethic to flourish in any master's program he chooses to pursue."
            ] } },
        { label: "EMPLOYER", quote: "He stands out because of his creativity and original ideas. Mr Sakib has an analytical mind that helps analyze complex issues and come up with appropriate answers.",
          name: "Prof. Dr. Shahjahan Khan", role: "Vice-Chancellor · Asian University of Bangladesh",
          letter: { over: "Recommendation · Employer", sub: "Vice-Chancellor, Asian University of Bangladesh · Emeritus Professor, University of Southern Queensland · Letter of 10 October 2023",
            paras: [
              "Mr Sakib has completed his bachelor's (Hons) degree in Computer Science with distinction from a prestigious university in Bangladesh, boasting an impressive CGPA of 3.59 out of 4.00. He ranks in the top 5% of his peers. His interview performance reflected not only a deep understanding of his subject but also remarkable confidence and excellent academic knowledge.",
              "In his teaching capacity, Mr Sakib has been instrumental in the academic growth of our students. His teaching style is not only informative but also engaging. He has a unique ability to connect with his students, making complex concepts understandable and fostering a positive learning environment. Besides, Sakib plays a pivotal role in supervising students' final projects, providing valuable guidance, and feedback to ensure their success.",
              "Mr Sakib is also a member of the research committee at our university. He has a natural aptitude to pick up new concepts quickly and has a strong desire to learn, frequently exploring unfamiliar territory. He stands out because of his creativity and original ideas. Mr Sakib has an analytical mind that helps analyze complex issues and come up with appropriate answers.",
              "I trust that Mr. Nazmus Sakib's passion for higher education, research acumen, leadership abilities, and dedication to academic excellence make him an outstanding candidate for further studies."
            ] } },
        { label: "COURSE INSTRUCTOR", quote: "He has … a remarkable ability to transform theoretical knowledge into practical solutions.",
          name: "Dr. M. Iqbal Hossain", role: "Associate Professor, CSE · BRAC University",
          letter: { over: "Recommendation · Course instructor", sub: "Associate Professor, Department of CSE, BRAC University · Instructor for Cryptography and Cryptanalysis, and System Analysis and Design",
            paras: [
              "Sakib was an exceptional student in my classes, particularly in the courses System Analysis and Design and Cryptography and Cryptanalysis. He displayed a genuine passion for these subjects and exhibited a deep understanding of the underlying concepts. His inquisitive nature and commitment to learning were evident through his active participation in class discussions and consistent attendance.",
              "As part of a software development project, Sakib showcased his remarkable skills in developing innovative solutions. He effectively led his team, communicated with his peers and me, and demonstrated outstanding organizational and leadership abilities. His contributions were invaluable, and the project achieved noteworthy success under his guidance.",
              "He has consistently shown exceptional aptitude and dedication, both in and outside the classroom, and has a remarkable ability to transform theoretical knowledge into practical solutions."
            ] } }
      ]
    },
    contact: { kicker: "07 — Contact", title: "Let's talk." }
  },

  /* ------------------------------------------------------------------ */
  de: {
    lang: "de",
    title: "Nazmus Sakib · Sicherheit von LLMs und KI-Agenten",
    nav: ["Start", "Über mich", "Ausbildung", "Erfahrung", "Forschung", "Projekte", "Empfehlungen", "Kontakt"],
    ui: {
      viewCv: "Lebenslauf ansehen", contactMe: "Kontakt", download: "PDF herunterladen", openTab: "In neuem Tab öffnen",
      copy: "Kopieren", copied: "Kopiert ✓", open: "Öffnen", close: "Schließen", prev: "Zurück", next: "Weiter",
      contactTitle: "Kontakt aufnehmen", email: "E-Mail", location: "Ort", locationValue: "Nürnberg (MEZ)",
      bookTitle: "30-Minuten-Termin buchen", bookSub: "Wählen Sie eine Uhrzeit. Den Google-Meet-Link erhalten Sie per E-Mail.", book: "Termin buchen",
      bookFallback: "Die Online-Buchung ist bald verfügbar. Bis dahin schreiben Sie mir gern eine E-Mail mit einem Terminvorschlag.",
      bookNote: "Ich bestätige jede Anfrage per E-Mail. Der Google-Meet-Link geht an uns beide.",
      onRequest: "auf Anfrage.", contactLink: "Kontakt →",
      cite: "Zitieren", readPaper: "Artikel lesen", menu: "Menü", privacy: "Datenschutz", contact: "Kontakt",
      loading: "Lädt", letterNote: "Gekürzt, wörtlich aus dem unterschriebenen Brief (Original auf Englisch). Original auf Anfrage.",
      cvTitle: "Lebenslauf · Nazmus Sakib", reportTitle: "Bericht · How Much Data Is Enough?",
      privacyTitle: "Datenschutz", privacyText: "Diese Website verwendet keine Cookies, kein Tracking und keine Analyse-Tools. Sie erhebt keine personenbezogenen Daten. Wenn Sie einen Termin buchen, wird die Buchung von Cal.com nach dessen eigener Datenschutzerklärung abgewickelt. Wenn Sie mir eine E-Mail schreiben, nutze ich Ihre Nachricht nur, um zu antworten.",
      footer: "© 2027 Nazmus Sakib · Nürnberg",
      langAsk: "Read in English?"
    },
    home: {
      kicker: "Hallo, ich bin", name: "Nazmus Sakib",
      line: "Ich arbeite daran, LLMs und KI-Agenten sicher zu machen.",
      sub: "M.Sc.-Student Künstliche Intelligenz an der FAU · Nürnberg"
    },
    about: {
      kicker: "01 — Über mich",
      title: "Vom Informatik-Unterricht<br>zur Sicherheit von KI.",
      text: "Ich studiere Künstliche Intelligenz (M.Sc.) an der FAU Erlangen-Nürnberg. Vor Deutschland war ich Dozent in Dhaka und habe sechs Kurse unterrichtet, darunter Cyber Security. Meine Forschung begann mit digitaler Identität und formal verifizierten Protokollen. Heute übertrage ich diesen Sicherheitsblick auf LLMs und KI-Agenten.",
      facts: [["WOHNORT", "Nürnberg"], ["SPRACHEN", "Bengalisch · Englisch · Deutsch (A1)"], ["OFFEN FÜR", "Werkstudentenstellen · Forschung & Promotion"]],
      photoAlt: "Foto von Nazmus Sakib"
    },
    education: {
      kicker: "02 — Ausbildung",
      degrees: [
        { years: "2025 – heute", title: "M.Sc. Künstliche Intelligenz", uni: "Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)", uniLink: "fau", place: "",
          facts: [["SCHWERPUNKT", "Deep Learning · Ethics of AI"], ["NEBENFACH", "Wirtschaftswissenschaften"], ["ABSCHLUSS", "März 2028 (voraussichtlich)"]] },
        { years: "2019 – 2023", title: "B.Sc. Informatik", tag: "Mit Auszeichnung", uni: "BRAC University", uniLink: "brac", place: ", Dhaka, Bangladesch",
          facts: [["CGPA", "3,59 / 4,0 <b class='gr'>· deutsche Note 1,6</b>"], ["DEAN'S LIST", "<span class='tip' tabindex='0'>3 Semester in Folge<em>Herbst 2020 · Frühjahr 2021 · Herbst 2021</em></span>"], ["STIPENDIUM", "Leistungsstipendium, 3 Semester"]],
          thesis: { label: "BACHELORARBEIT", title: "Securing ownership management and transfer of consumer IoT devices with blockchain-based SSI", note: "Daraus entstand der ACM-Zeitschriftenartikel" } }
      ],
      note: "Zeugnisse und Urkunden auf Anfrage."
    },
    experience: {
      kicker: "03 — Erfahrung",
      roles: [
        { label: "BERUF", years: "2023 – 2024", title: "Dozent für Informatik", org: "Asian University of Bangladesh, Dhaka",
          lines: [["LEHRE", "6 Kurse, u. a. Cyber Security"], ["BETREUUNG", "4 studentische Abschlussprojekte"], ["GREMIEN", "Forschung, Marketing, Aktivitäten"]],
          popup: { over: "Erfahrung · Beruf", title: "Dozent (Lecturer), Fachbereich Informatik", sub: "Asian University of Bangladesh, Dhaka · Juli 2023 – Aug. 2024 · Vollzeit · Lehre auf Englisch",
            cols: [
              ["UNTERRICHTETE KURSE", "Cyber Security (Blockchain)<br>Data Science<br>Distributed Database Systems<br>Mobile Application Development<br>Internet Programming<br>Basic Programming"],
              ["BETREUTE ABSCHLUSSPROJEKTE", "System zur Vermeidung von Zugunfällen<br>Vistago, Plattform für Reisebüros<br>Busticket-System für mehrere Anbieter<br>Regionale Nachrichtenplattform"],
              ["GREMIEN", "<b>Forschung:</b> Blockchain und Identitätsmanagement<br><b>Marketing & Zulassung</b><br><b>Außercurriculare Aktivitäten:</b> Leitung"]
            ],
            foot: "Derzeit für das M.Sc.-Studium in Deutschland freigestellt. Arbeits- und Forschungszeugnisse" } },
        { label: "FÜHRUNG & EHRENAMT", years: "2021 – 2022", title: "Vizepräsident", org: "BUEDF, BRAC University",
          lines: [["FÜHRUNG", "Leitung aller 5 Abteilungen"], ["EVENTS", "Landesweite Gipfel und Workshops"], ["PARTNER", "Sponsoren und Medienpartner"]],
          popup: { over: "Erfahrung · Führung & Ehrenamt", title: "Vizepräsident, BUEDF", sub: "BRAC University Entrepreneurship Development Forum, Dhaka · Sommer 2021 – Sommer 2022 · Ehrenamtlich",
            cols: [
              ["MEIN WEG", "Mitglied<br>Junior Executive → Executive → Senior Executive<br>Leiter Eventmanagement<br><b>Vizepräsident</b>"],
              ["ALS VIZEPRÄSIDENT", "Leitung aller 5 Abteilungen und ihrer Leiter<br>Verhandlungen mit Marken, Universitäten und Partnern<br>Lösung interner Konflikte<br>Vertretung des Clubs nach außen"],
              ["LANDESWEITE EVENTS", "SOFTBRAIN, National Soft Skill Summit 2020<br>Leadership Aspects of the Corporate World, Staffel 2<br>Hands-On Workshop on Strategy & Case Competition 2.0"]
            ],
            foot: "Tätigkeitsnachweis" } }
      ]
    },
    research: {
      kicker: "04 — Forschung",
      venue: "ACM Distributed Ledger Technologies: Research and Practice · 2026 · Erstautor",
      title: "Secure Ownership Management and Transfer of Consumer Internet of Things Devices using Self-sovereign Identity",
      authors: "<b>N. Sakib</b>, M. Y. Ali, N. M. Momo, M. I. Mumu, M. A. Nahid, F. R. Chowdhury, M. S. Ferdous",
      interests: "Interessen: LLM-Sicherheit · KI-Agenten · Self-Sovereign Identity · Formale Verifikation",
      looking: "Ich suche eine Promotionsstelle im Bereich Sicherheit von LLMs und KI-Agenten."
    },
    projects: {
      kicker: "05 — Projekte",
      items: [
        { label: "KI-AGENT", years: "2026", title: "Inbox Triage Agent",
          lines: [["WAS", "Sortiert Support-E-Mails: Kategorie, Dringlichkeit, Antwortentwurf"], ["TECHNIK", "Python · Claude API · strukturiertes JSON"], ["STATUS", "Open Source auf GitHub"]],
          links: [["GitHub ↗", "https://github.com/sazmusnakib/inbox-triage"]],
          popup: { over: "Projekte · KI-Agent · 2026", sub: "Ein Python-Tool, das Support-E-Mails liest und jede mit Claude in eine strukturierte Einordnung übersetzt",
            cols: [
              ["DAS PROBLEM", "Support-Postfächer füllen sich mit gemischten E-Mails. Jemand muss jede lesen, Thema und Dringlichkeit einschätzen und eine erste Antwort schreiben."],
              ["WAS ICH GEBAUT HABE", "Eine Pipeline, die jede E-Mail mit einem sorgfältig entworfenen Prompt an Claude schickt und striktes JSON zurückbekommt: Kategorie, Dringlichkeit, Stimmung, Kurzfassung, einen Antwortentwurf und ein Flag „menschliche Prüfung nötig“."],
              ["ERGEBNIS", "Eine JSON-Datei pro E-Mail und ein Markdown-Bericht mit Übersicht. Viele Runden Prompt- und Ausgabetests, um Fälle zu beheben, in denen das Modell falsch einordnete oder Anweisungen ignorierte."]
            ],
            buttons: [["GitHub ↗", "https://github.com/sazmusnakib/inbox-triage", true]] } },
        { label: "FORSCHUNG", years: "2023 – 2026", title: "SSI for IoT Ownership",
          lines: [["WAS", "Sichere Übergabe smarter Geräte mit digitaler Identität"], ["METHODE", "STRIDE-Bedrohungsmodell · ProVerif-Beweise"], ["ERGEBNIS", "ACM-Zeitschriftenartikel, Erstautor"]],
          links: [["Artikel ↗", "paper"], ["GitHub ↗", "https://github.com/sazmusnakib/ssi-iot-ownership-transfer"], ["Arbeit ↗", "thesis"]],
          popup: { over: "Projekte · Forschung · 2023 – 2026", sub: "Sichere Verwaltung und Übertragung von Eigentum an IoT-Geräten mit Self-Sovereign Identity",
            cols: [
              ["DAS PROBLEM", "Wenn ein smartes Gerät verkauft oder weitergegeben wird, ist das Eigentum schwer nachzuweisen und sicher zu übertragen."],
              ["WAS ICH GEBAUT HABE", "Eine SSI-Architektur mit Blockchain, DIDs und Verifiable Credentials. Ein funktionierender Proof of Concept für 4 Anwendungsfälle: Hyperledger Aries / ACA-Py, Indy, eine React-Native-Wallet und Node.js-Dienste."],
              ["ERGEBNIS", "STRIDE-Bedrohungsmodell. Alle ProVerif-Prüfungen zu Vertraulichkeit und Authentizität bestanden. Leistung der mobilen Wallet getestet. Veröffentlicht in ACM DLT, 2026."]
            ],
            buttons: [["Artikel lesen ↗", "paper", true], ["arXiv ↗", "arxiv"], ["GitHub (ProVerif) ↗", "https://github.com/sazmusnakib/ssi-iot-ownership-transfer"], ["Bachelorarbeit ↗", "thesis"]] } },
        { label: "MACHINE LEARNING", years: "2025 – 2026", title: "How Much Data Is Enough?",
          lines: [["WAS", "Sampling-Strategien für ML mit wenig Daten"], ["ERGEBNIS", "Gezieltes Sampling schlägt Zufall bei n ≤ 200"], ["TECHNIK", "Python · scikit-learn · QM9"]],
          links: [["GitHub ↗", "https://github.com/sazmusnakib/low-data-sampling-qm9"], ["Bericht ↗", "#report"]],
          popup: { over: "Projekte · Machine Learning · FAU, Wintersemester 2025/26", sub: "Einfluss von Sampling-Strategien auf die Vorhersage von Moleküleigenschaften bei wenig Daten",
            cols: [
              ["DAS PROBLEM", "Moleküle zu labeln ist teuer. Wenn nur ein paar hundert Trainingsbeispiele möglich sind: Spielt es eine Rolle, welche man auswählt?"],
              ["WAS ICH GEBAUT HABE", "Ein kontrolliertes Experiment mit 10.000 QM9-Molekülen: zufälliges, größen- und zielstratifiziertes Sampling, Kernel Ridge Regression, Trainingsgrößen 50 bis 5.000, je 5 Seeds."],
              ["ERGEBNIS", "Zielstratifiziertes Sampling hat bei n ≤ 200 den kleinsten Fehler, statistisch signifikant (p < 0,05). Ab n ≥ 2.000 verschwindet der Unterschied."]
            ],
            buttons: [["Bericht lesen", "#report", true], ["GitHub ↗", "https://github.com/sazmusnakib/low-data-sampling-qm9"]] } }
      ]
    },
    recommendations: {
      kicker: "06 — Empfehlungen",
      title: "Was andere sagen.",
      // Quotes stay in English on purpose: they are word for word from the signed letters.
      items: [
        { label: "BETREUER DER BACHELORARBEIT", quote: "He has the academic attitude and the intellectual acumen to be successful in any graduate program.",
          name: "Dr. Md Sadek Ferdous", role: "Associate Professor, Informatik · BRAC University", letterFrom: 0 },
        { label: "ARBEITGEBER", quote: "He stands out because of his creativity and original ideas. Mr Sakib has an analytical mind that helps analyze complex issues and come up with appropriate answers.",
          name: "Prof. Dr. Shahjahan Khan", role: "Präsident (Vice-Chancellor) · Asian University of Bangladesh", letterFrom: 1 },
        { label: "DOZENT", quote: "He has … a remarkable ability to transform theoretical knowledge into practical solutions.",
          name: "Dr. M. Iqbal Hossain", role: "Associate Professor, Informatik · BRAC University", letterFrom: 2 }
      ]
    },
    contact: { kicker: "07 — Kontakt", title: "Schreiben Sie mir." }
  }
};
