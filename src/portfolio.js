/* Change this file to get your personal Portfolio.
 *
 * Every text can be a plain string or an object { en: "...", de: "..." }.
 * The language switch in the header picks the matching entry.
 */

// Website related settings
const settings = {
  isSplash: false, // Show the loading animation before the home page
  useCustomCursor: false, // Replace the mouse cursor with a ring
  googleTrackingID: "", // Universal Analytics (UA-) was shut down by Google in 2023
};

// Static UI texts
const ui = {
  nav: {
    home: { en: "Home", de: "Start" },
    experience: { en: "Experience", de: "Erfahrung" },
    projects: { en: "Projects", de: "Projekte" },
    education: { en: "Education", de: "Ausbildung" },
    contact: { en: "Contact", de: "Kontakt" },
    menu: { en: "Open menu", de: "Menü öffnen" },
    themeToLight: { en: "Switch to light mode", de: "Zu hellem Design wechseln" },
    themeToDark: { en: "Switch to dark mode", de: "Zu dunklem Design wechseln" },
    language: { en: "Deutsch anzeigen", de: "Show in English" },
  },
  buttons: {
    contact: { en: "Get in touch", de: "Kontakt aufnehmen" },
    resume: { en: "View resume", de: "Lebenslauf ansehen" },
    github: { en: "More projects on GitHub", de: "Mehr Projekte auf GitHub" },
    website: { en: "Website", de: "Webseite" },
    viewCode: { en: "View on GitHub", de: "Auf GitHub ansehen" },
    sendMail: { en: "Send an email", de: "E-Mail schreiben" },
  },
  sections: {
    about: { en: "About me", de: "Über mich" },
    skills: { en: "Skills & Technologies", de: "Skills & Technologien" },
    skillsSubtitle: {
      en: "The tools I use to build products from idea to deployment.",
      de: "Die Werkzeuge, mit denen ich Produkte von der Idee bis zum Deployment baue.",
    },
    degrees: { en: "Degrees", de: "Studium" },
  },
  footer: {
    builtWith: { en: "Built with React", de: "Gebaut mit React" },
  },
  pageTitle: {
    en: "Salim Alkhodor – Full Stack Developer",
    de: "Salim Alkhodor – Full Stack Developer",
  },
};

//Home Page
const greeting = {
  title: { en: "Hi, I'm Salim", de: "Hallo, ich bin Salim" },
  title2: "Salim",
  logo_name: "Salim Alkhodor",
  nickname: "",
  full_name: "Salim Alkhodor",
  role: { en: "Software Developer · Full Stack", de: "Softwareentwickler · Full Stack" },
  subTitle: {
    en: "I build web applications end to end – from React frontends to Java/Spring Boot and Kotlin backends – and I'm just as comfortable analysing errors in Linux and Docker environments. Based in Berlin, with about 1.5 years of professional experience at adesso SE.",
    de: "Ich entwickle Webanwendungen von Anfang bis Ende – von React-Frontends bis zu Backends mit Java/Spring Boot und Kotlin – und analysiere Fehler genauso gern in Linux- und Docker-Umgebungen. Ich lebe in Berlin und habe rund anderthalb Jahre Berufserfahrung bei adesso SE.",
  },
  availability: {
    en: "Open to new opportunities",
    de: "Offen für neue Herausforderungen",
  },
  location: "Berlin, Germany",
  profile_image_path: "profile_photo_3.jpeg",
  resumeLink:
    "https://drive.google.com/file/d/1HG8j4az40vUwm-FPNgb9OBLyMY7a8hQv/view?usp=sharing",
  mail: "mailto:salimalkhodor@gmail.com",
};

// About section on the home page
const about = {
  paragraphs: [
    {
      en: "I'm a software developer from Berlin with a Bachelor's degree in International Media and Computing from HTW Berlin. From February 2025 to August 2026 I worked as a full stack developer at adesso SE, building and maintaining web applications with Java, Spring Boot, Kotlin and React.",
      de: "Ich bin Softwareentwickler aus Berlin mit einem Bachelor in Internationaler Medieninformatik von der HTW Berlin. Von Februar 2025 bis August 2026 habe ich bei adesso SE als Full-Stack-Entwickler Webanwendungen mit Java, Spring Boot, Kotlin und React entwickelt und gewartet.",
    },
    {
      en: "My strength is the whole picture: from the user interface and the API down to the database, the server and the network. I work closely with customers to understand their requirements, set up development environments, track down bugs in system logs and document my work in a structured way – so I'm a good fit for development, DevOps and IT support roles alike. I enjoy working in agile teams and pick up new technologies quickly.",
      de: "Meine Stärke ist der Blick aufs Ganze: von der Benutzeroberfläche über die API bis zu Datenbank, Server und Netzwerk. Ich arbeite eng mit Kunden zusammen, um ihre Anforderungen zu verstehen, richte Entwicklungsumgebungen ein, finde Fehler anhand von Systemlogs und dokumentiere strukturiert – deshalb passe ich in die Entwicklung genauso wie in DevOps- und IT-Support-Rollen. Ich arbeite gern in agilen Teams und arbeite mich schnell in neue Technologien ein.",
    },
    {
      en: "Technology with a social and ecological benefit motivates me most. Outside of work I volunteer for BaumEntscheid Berlin (climate protection and urban greenery), was active in sustainability and urban gardening projects with the AStA at HTW Berlin, support a person with learning difficulties through Berlin Buddies, and play football and referee at SV Askania Coepenick.",
      de: "Besonders motiviert mich Technik mit gesellschaftlichem und ökologischem Nutzen. Neben der Arbeit engagiere ich mich beim BaumEntscheid Berlin (Klimaschutz und Stadtgrün), war im AStA der HTW Berlin in Nachhaltigkeits- und Urban-Gardening-Projekten aktiv, begleite über Berlin Buddies eine Person mit Lernschwierigkeiten und bin beim SV Askania Coepenick Spieler und Schiedsrichter.",
    },
  ],
  highlights: [
    {
      value: "1.5",
      label: {
        en: "years of full stack development at adesso SE",
        de: "Jahre Full-Stack-Entwicklung bei adesso SE",
      },
    },
    {
      value: "B.Sc.",
      label: {
        en: "International Media and Computing, HTW Berlin",
        de: "Internationale Medieninformatik, HTW Berlin",
      },
    },
    {
      value: "3",
      label: {
        en: "languages: German C2 · Arabic C2 · English C1",
        de: "Sprachen: Deutsch C2 · Arabisch C2 · Englisch C1",
      },
    },
    {
      value: "🇫🇮",
      label: {
        en: "Exchange semester in Finland with international teams",
        de: "Auslandssemester in Finnland in internationalen Teams",
      },
    },
  ],
};

const socialMediaLinks = {
  github: "https://github.com/salim290",
  linkedin: "https://linkedin.com/in/salim-alkhodor-72a1731aa",
  gmail: "salimalkhodor@gmail.com",
  instagram: "https://www.instagram.com/salim_kh290/",
};

// Skills grouped by category. "icon" is an Iconify id (https://icon-sets.iconify.design/)
const skills = {
  categories: [
    {
      title: "Frontend",
      description: {
        en: "Responsive, accessible interfaces with modern JavaScript.",
        de: "Responsive, barrierearme Oberflächen mit modernem JavaScript.",
      },
      items: [
        { name: "React", icon: "logos:react" },
        { name: "JavaScript", icon: "logos:javascript" },
        { name: "HTML5", icon: "logos:html-5" },
        { name: "CSS3", icon: "logos:css-3" },
        { name: "Bootstrap", icon: "logos:bootstrap" },
        { name: "WordPress", icon: "simple-icons:wordpress", color: "#3a8fc7" },
      ],
    },
    {
      title: "Backend",
      description: {
        en: "APIs and business logic that are maintainable and tested.",
        de: "Wartbare, getestete APIs und Geschäftslogik.",
      },
      items: [
        { name: "Java", icon: "logos:java" },
        { name: "Spring Boot", icon: "logos:spring-icon" },
        { name: "Kotlin", icon: "logos:kotlin-icon" },
        { name: "Node.js", icon: "logos:nodejs-icon" },
        { name: "Python", icon: "logos:python" },
        { name: "Ruby", icon: "logos:ruby" },
        { name: "REST", icon: "mdi:api", color: "#6366F1" },
        { name: "GraphQL", icon: "logos:graphql" },
      ],
    },
    {
      title: { en: "Databases", de: "Datenbanken" },
      description: {
        en: "Relational and document-based data modeling.",
        de: "Relationale und dokumentbasierte Datenmodellierung.",
      },
      items: [
        { name: "SQL", icon: "mdi:database", color: "#4479A1" },
        { name: "MySQL", icon: "simple-icons:mysql", color: "#4479A1" },
        { name: "PostgreSQL", icon: "logos:postgresql" },
        { name: "MongoDB", icon: "logos:mongodb-icon" },
        { name: "Firebase", icon: "simple-icons:firebase", color: "#FFCA28" },
      ],
    },
    {
      title: "Cloud & DevOps",
      description: {
        en: "Containers, CI/CD pipelines, hosting and debugging via system logs.",
        de: "Container, CI/CD-Pipelines, Hosting und Fehleranalyse über Systemlogs.",
      },
      items: [
        { name: "Docker", icon: "logos:docker-icon" },
        { name: "Git", icon: "logos:git-icon" },
        { name: "GitLab CI/CD", icon: "logos:gitlab" },
        { name: "GitHub Actions", icon: "simple-icons:githubactions", color: "#2088FF" },
        { name: "AWS", icon: "simple-icons:amazonaws", color: "#FF9900" },
        { name: "Heroku", icon: "simple-icons:heroku", color: "#9E7CE0" },
      ],
    },
    {
      title: { en: "Systems & Network", de: "Systeme & Netzwerk" },
      description: {
        en: "Administration, user and permission management and troubleshooting across platforms.",
        de: "Administration, Benutzer- und Rechteverwaltung und Troubleshooting auf allen gängigen Plattformen.",
      },
      items: [
        { name: "Linux", icon: "logos:linux-tux" },
        { name: "Bash", icon: "logos:bash-icon" },
        { name: "macOS", icon: "simple-icons:apple", color: "#8E8E93" },
        { name: "Windows", icon: "logos:microsoft-windows-icon" },
        { name: "iOS / iPadOS", icon: "simple-icons:ios", color: "#8E8E93" },
        { name: "TCP/IP · DNS · DHCP", icon: "mdi:lan", color: "#10B981" },
        { name: "Troubleshooting", icon: "mdi:wrench", color: "#F59E0B" },
      ],
    },
    {
      title: { en: "More", de: "Weiteres" },
      description: {
        en: "Mobile, 3D and tooling.",
        de: "Mobile, 3D und Tools.",
      },
      items: [
        { name: "SwiftUI", icon: "logos:swift" },
        { name: "Unreal Engine", icon: "simple-icons:unrealengine" },
        { name: "Postman", icon: "logos:postman-icon" },
      ],
    },
  ],
};

const degrees = {
  title: { en: "Education", de: "Ausbildung" },
  subtitle: {
    en: "Studies",
    de: "Studium",
  },
  description: {
    en: "My Bachelor's degree in media and computer science, including an international exchange semester in Finland.",
    de: "Mein Bachelorstudium in Medieninformatik – inklusive eines Auslandssemesters in Finnland.",
  },
  degrees: [
    {
      title: "HTW Berlin – University of Applied Sciences",
      subtitle: {
        en: "Bachelor's in International Media and Computing",
        de: "Bachelor Internationale Medieninformatik",
      },
      logo_path: "SRM_Logo.png",
      alt_name: "HTW Berlin",
      duration: { en: "Apr 2019 – Nov 2023", de: "Apr. 2019 – Nov. 2023" },
      descriptions: [
        {
          en: "Thesis: Using AI (image recognition) to improve recycling processes.",
          de: "Abschlussarbeit: Einsatz von KI (Bilderkennung) zur Verbesserung von Recyclingprozessen.",
        },
        {
          en: "Focus: web development with Python, JavaScript and React; frontend–backend integration.",
          de: "Schwerpunkte: Webentwicklung mit Python, JavaScript und React; Frontend-Backend-Integration.",
        },
      ],
      website_link: "https://www.htw-berlin.de/",
    },
    {
      title: "South-Eastern Finland University of Applied Sciences (Xamk)",
      subtitle: {
        en: "Exchange semester in Mikkeli, Finland",
        de: "Austauschsemester in Mikkeli, Finnland",
      },
      logo_path: "img_4.png",
      alt_name: "Xamk Mikkeli",
      duration: { en: "Jan 2023 – May 2023", de: "Jan. 2023 – Mai 2023" },
      descriptions: [
        {
          en: "Full stack programming, databases, IoT and software testing in international teams.",
          de: "Full-Stack-Programmierung, Datenbanken, IoT und Softwaretests in internationalen Teams.",
        },
      ],
      website_link: "https://www.xamk.fi/en/frontpage/",
    },
  ],
};

// Add certificates here to show them on the education page, e.g.
// { title: "...", subtitle: "...", logo_path: "google_logo.png",
//   certificate_link: "https://...", alt_name: "...", color_code: "#2AAFED" }
const certifications = {
  certifications: [],
};

// Experience Page
const experience = {
  title: { en: "Experience", de: "Erfahrung" },
  subtitle: {
    en: "Work, student jobs and internships",
    de: "Beruf, Werkstudium und Praktikum",
  },
  description: {
    en: "From my first student job to full stack development at adesso SE: I build complete solutions from frontend to backend, track down errors across system boundaries and document my work in a way the whole team can use.",
    de: "Von der ersten studentischen Stelle bis zur Full-Stack-Entwicklung bei adesso SE: Ich baue vollständige Lösungen vom Frontend bis zum Backend, finde Fehler über Systemgrenzen hinweg und dokumentiere so, dass das ganze Team damit arbeiten kann.",
  },
  sections: [
    {
      title: { en: "Work Experience", de: "Berufserfahrung" },
      experiences: [
        {
          title: { en: "Full Stack Developer", de: "Full-Stack-Entwicklung" },
          company: "adesso SE",
          company_url: "https://www.adesso.de",
          logo_path: "img_5.png",
          duration: { en: "Feb 2025 – Aug 2026", de: "Feb. 2025 – Aug. 2026" },
          location: "Berlin",
          description: {
            en: "Developed and maintained web applications with Java, Spring Boot, Kotlin and React. Worked closely with customers to understand their requirements and deliver tailored solutions. Analysed errors using system logs in Linux and Docker environments, set up development environments and worked with MySQL and backend systems. Collaborated in an agile team with structured documentation of tasks.",
            de: "Entwicklung und Wartung von Webanwendungen mit Java, Spring Boot, Kotlin und React. Enge Zusammenarbeit mit Kunden, um Anforderungen zu verstehen und passgenaue Lösungen zu liefern. Fehleranalyse anhand von Systemlogs in Linux- und Docker-Umgebungen, Einrichtung von Entwicklungsumgebungen sowie Arbeit mit MySQL und Backend-Systemen. Agile Zusammenarbeit im Team mit strukturierter Dokumentation von Aufgaben.",
          },
          color: "#0077cf",
        },
        {
          title: {
            en: "Web Developer (Internship, Working Student)",
            de: "Webentwickler (Praktikum, Werkstudent)",
          },
          company: "Home Klick GmbH",
          company_url: "https://home-klick.de/",
          logo_path: "img.png",
          duration: { en: "Apr 2022 – Dec 2022", de: "Apr. 2022 – Dez. 2022" },
          location: "Berlin",
          description: {
            en: "Connected web applications to an Unreal Engine environment – e.g. a configurator for exploring and customizing virtual apartments with live prices. Developed and adapted features and server-side processes, and analysed errors at the interfaces between system components.",
            de: "Anbindung von Webanwendungen an eine Unreal-Engine-Umgebung – z. B. ein Konfigurator, mit dem virtuelle Wohnungen erkundet und mit Live-Preisen angepasst werden können. Entwicklung und Anpassung von Funktionen und serverseitigen Prozessen sowie Fehleranalyse an Schnittstellen zwischen Systemkomponenten.",
          },
          color: "#FF4D00",
        },
        {
          title: {
            en: "Student Assistant",
            de: "Studentische Hilfskraft",
          },
          company: "HTW Berlin",
          company_url: "https://www.htw-berlin.de/",
          logo_path: "SRM_Logo.png",
          duration: { en: "Nov 2021 – Feb 2022", de: "Nov. 2021 – Feb. 2022" },
          location: "Berlin",
          description: {
            en: "Extended the module handbook web project (Prof. Dr. Kleinen) with internationalization and localization using Ruby.",
            de: "Erweiterung des Modulhandbuch-Webprojekts (Prof. Dr. Kleinen) um Internationalisierung und Lokalisierung mit Ruby.",
          },
          color: "#6bc100",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: { en: "Projects", de: "Projekte" },
  description: {
    en: "A selection of projects I've built – from React frontends and Node.js backends to Python tools.",
    de: "Eine Auswahl meiner Projekte – von React-Frontends und Node.js-Backends bis zu Python-Tools.",
  },
  avatar_image_path: "projects_image.svg",
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: { en: "Let's work together", de: "Lass uns zusammenarbeiten" },
    profile_image_path: "profile_photo_3.jpeg",
    description: {
      en: "I'm currently open to new positions in software development – full stack, backend (Java/Spring Boot, Kotlin) or frontend (React) – as well as DevOps and IT support roles. Whether you have a job opportunity, a project or just a question – feel free to reach out. I'll get back to you as soon as possible.",
      de: "Ich bin aktuell offen für neue Positionen in der Softwareentwicklung – Full Stack, Backend (Java/Spring Boot, Kotlin) oder Frontend (React) – sowie für DevOps- und IT-Support-Rollen. Ob Jobangebot, Projekt oder einfach eine Frage – schreib mir gerne. Ich melde mich so schnell wie möglich.",
    },
  },
  blogSection: {
    title: "",
    subtitle: "",
    link: "",
    avatar_image_path: "",
  },
};

const projects = {
  data: [
    {
      id: "allmende",
      name: "Allmende",
      url: "https://github.com/allmende-app",
      description: {
        en: "A social network for nature lovers: share your observations with like-minded people and learn more about the nature around you.",
        de: "Ein soziales Netzwerk für Naturbegeisterte: Beobachtungen mit Gleichgesinnten teilen und mehr über die Natur in der Umgebung lernen.",
      },
      languages: [
        { name: "JavaScript", iconifyClass: "logos:javascript" },
        { name: "Java", iconifyClass: "logos:java" },
        { name: "HTML5", iconifyClass: "logos:html-5" },
        { name: "CSS3", iconifyClass: "logos:css-3" },
        { name: "Heroku", iconifyClass: "simple-icons:heroku", color: "#9E7CE0" },
      ],
    },
    {
      id: "htw-share",
      name: "HTW Share",
      url: "https://github.com/CarolineLuz/htw-share",
      description: {
        en: "A platform for HTW Berlin where students can borrow and lend tools – reducing unnecessary purchases and waste.",
        de: "Eine Plattform für die HTW Berlin, auf der Studierende Werkzeuge verleihen und ausleihen können – weniger Neukäufe, weniger Verschwendung.",
      },
      languages: [
        { name: "React", iconifyClass: "logos:react" },
        { name: "Node.js", iconifyClass: "logos:nodejs-icon" },
        { name: "JavaScript", iconifyClass: "logos:javascript" },
        { name: "HTML5", iconifyClass: "logos:html-5" },
        { name: "CSS3", iconifyClass: "logos:css-3" },
      ],
    },
    {
      id: "youtube-downloader",
      name: "YouTube Downloader",
      url: "https://github.com/salim290/Youtube-Downloader",
      description: {
        en: "A desktop app with a graphical interface for downloading YouTube videos and playlists in the desired quality and format.",
        de: "Eine Desktop-App mit grafischer Oberfläche zum Herunterladen von YouTube-Videos und Playlists in gewünschter Qualität und Format.",
      },
      languages: [{ name: "Python", iconifyClass: "logos:python" }],
    },
    {
      id: "portfolio",
      name: "Portfolio Website",
      url: "https://github.com/salim290/Portfolio-main",
      description: {
        en: "The website you're looking at right now – bilingual, with light and dark mode, built with React.",
        de: "Die Webseite, die du gerade ansiehst – zweisprachig, mit hellem und dunklem Design, gebaut mit React.",
      },
      languages: [
        { name: "React", iconifyClass: "logos:react" },
        { name: "JavaScript", iconifyClass: "logos:javascript" },
        { name: "CSS3", iconifyClass: "logos:css-3" },
      ],
    },
  ],
};

export {
  settings,
  ui,
  greeting,
  about,
  socialMediaLinks,
  skills,
  degrees,
  certifications,
  experience,
  projectsHeader,
  contactPageData,
  projects,
};
