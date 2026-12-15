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
  role: "Full Stack Developer",
  subTitle: {
    en: "I build web applications end to end – from responsive React frontends to robust Java/Spring Boot and Node.js backends. Based in Berlin, with professional experience at adesso.",
    de: "Ich entwickle Webanwendungen von Anfang bis Ende – von responsiven React-Frontends bis zu robusten Backends mit Java/Spring Boot und Node.js. Ich lebe in Berlin und habe Berufserfahrung bei adesso gesammelt.",
  },
  availability: {
    en: "Open to new opportunities",
    de: "Offen für neue Herausforderungen",
  },
  location: "Berlin, Germany",
  profile_image_path: "profile_photo_2.jpeg",
  resumeLink:
    "https://drive.google.com/file/d/1HG8j4az40vUwm-FPNgb9OBLyMY7a8hQv/view?usp=sharing",
  mail: "mailto:salimalkhodor@gmail.com",
};

// About section on the home page
const about = {
  paragraphs: [
    {
      en: "I'm a Full Stack Developer from Berlin and currently pursuing my Master's degree in International Media and Computing at HTW Berlin. From February 2025 to August 2026 I worked at adesso, where I delivered client projects and internal initiatives across the whole stack.",
      de: "Ich bin Full Stack Developer aus Berlin und studiere aktuell im Master International Media and Computing an der HTW Berlin. Von Februar 2025 bis August 2026 war ich bei adesso tätig und habe dort Kundenprojekte sowie interne Initiativen über den gesamten Stack umgesetzt.",
    },
    {
      en: "I enjoy turning ideas into complete, well-crafted products: clean user interfaces, solid APIs and reliable deployments. My background in media and computing helps me bridge technology and user experience. I'm now looking for my next role where I can take ownership and keep growing.",
      de: "Mir macht es Spaß, Ideen in vollständige, durchdachte Produkte zu verwandeln: saubere Benutzeroberflächen, solide APIs und zuverlässige Deployments. Mein Hintergrund in Medien und Informatik hilft mir, Technik und Nutzererlebnis zusammenzubringen. Jetzt suche ich meine nächste Position, in der ich Verantwortung übernehmen und mich weiterentwickeln kann.",
    },
  ],
  highlights: [
    {
      value: "1.5+",
      label: {
        en: "years as Full Stack Developer at adesso",
        de: "Jahre als Full Stack Developer bei adesso",
      },
    },
    {
      value: "Master",
      label: {
        en: "student in International Media and Computing, HTW Berlin",
        de: "Studium International Media and Computing, HTW Berlin",
      },
    },
    {
      value: "🇫🇮",
      label: {
        en: "Exchange semester in Finland",
        de: "Auslandssemester in Finnland",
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
      ],
    },
    {
      title: { en: "Databases", de: "Datenbanken" },
      description: {
        en: "Relational and document-based data modeling.",
        de: "Relationale und dokumentbasierte Datenmodellierung.",
      },
      items: [
        { name: "PostgreSQL", icon: "logos:postgresql" },
        { name: "MySQL", icon: "simple-icons:mysql", color: "#4479A1" },
        { name: "MongoDB", icon: "logos:mongodb-icon" },
        { name: "Firebase", icon: "simple-icons:firebase", color: "#FFCA28" },
      ],
    },
    {
      title: "Cloud & DevOps",
      description: {
        en: "Hosting, containers and automated pipelines.",
        de: "Hosting, Container und automatisierte Pipelines.",
      },
      items: [
        { name: "AWS", icon: "simple-icons:amazonaws", color: "#FF9900" },
        { name: "Docker", icon: "logos:docker-icon" },
        { name: "GitHub Actions", icon: "simple-icons:githubactions", color: "#2088FF" },
        { name: "Git", icon: "logos:git-icon" },
        { name: "Linux", icon: "logos:linux-tux" },
        { name: "Heroku", icon: "simple-icons:heroku", color: "#9E7CE0" },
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
    en: "Studies and certifications",
    de: "Studium und Zertifikate",
  },
  description: {
    en: "My academic background in media and computer science, including an international exchange semester in Finland.",
    de: "Mein akademischer Werdegang in Medien und Informatik – inklusive eines Auslandssemesters in Finnland.",
  },
  degrees: [
    {
      title: "HTW Berlin – University of Applied Sciences",
      subtitle: {
        en: "Master's in International Media and Computing",
        de: "Master International Media and Computing",
      },
      logo_path: "SRM_Logo.png",
      alt_name: "HTW Berlin",
      duration: { en: "Apr 2024 – Present", de: "Apr. 2024 – heute" },
      descriptions: [
        {
          en: "Deepening my knowledge in software engineering and media computing while working on a broad range of projects.",
          de: "Vertiefung in Software Engineering und Medieninformatik sowie Mitarbeit an vielfältigen Projekten.",
        },
      ],
      website_link: "https://www.htw-berlin.de/",
    },
    {
      title: "HTW Berlin – University of Applied Sciences",
      subtitle: {
        en: "Bachelor's in International Media and Computing",
        de: "Bachelor International Media and Computing",
      },
      logo_path: "SRM_Logo.png",
      alt_name: "HTW Berlin",
      duration: { en: "Apr 2019 – Nov 2023", de: "Apr. 2019 – Nov. 2023" },
      descriptions: [
        {
          en: "Focus on web and software development.",
          de: "Schwerpunkt Web- und Softwareentwicklung.",
        },
      ],
      website_link: "https://www.htw-berlin.de/",
    },
    {
      title: "South-Eastern Finland University of Applied Sciences (Xamk)",
      subtitle: {
        en: "Exchange semester in Computer Science",
        de: "Auslandssemester in Informatik",
      },
      logo_path: "img_4.png",
      alt_name: "Xamk Mikkeli",
      duration: { en: "Jan 2023 – Jul 2023", de: "Jan. 2023 – Juli 2023" },
      descriptions: [
        {
          en: "Completed five computer science courses during my exchange in Mikkeli – a valuable international experience.",
          de: "Fünf Informatik-Kurse während des Austauschs in Mikkeli abgeschlossen – eine wertvolle internationale Erfahrung.",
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
    en: "From my first internship to client projects at adesso: I enjoy building complete solutions from frontend to backend and sharing knowledge within the team.",
    de: "Vom ersten Praktikum bis zu Kundenprojekten bei adesso: Ich baue gerne vollständige Lösungen vom Frontend bis zum Backend und teile mein Wissen im Team.",
  },
  sections: [
    {
      title: { en: "Work Experience", de: "Berufserfahrung" },
      experiences: [
        {
          title: "Full Stack Developer",
          company: "adesso SE",
          company_url: "https://www.adesso.de",
          logo_path: "img_5.png",
          duration: { en: "Feb 2025 – Aug 2026", de: "Feb. 2025 – Aug. 2026" },
          location: { en: "On-site", de: "Vor Ort" },
          description: {
            en: "Developed features across frontend and backend for client-facing and internal projects. Worked closely with customers to understand requirements and deliver tailored solutions, and contributed to in-house initiatives driving innovation across the company.",
            de: "Entwicklung von Features im Frontend und Backend für Kunden- und interne Projekte. Enge Zusammenarbeit mit Kunden, um Anforderungen zu verstehen und passgenaue Lösungen zu liefern, sowie Mitarbeit an internen Innovationsinitiativen.",
          },
          color: "#0077cf",
        },
        {
          title: {
            en: "Web Developer (Working Student)",
            de: "Webentwickler (Werkstudent)",
          },
          company: "Home Klick GmbH",
          company_url: "https://home-klick.de/",
          logo_path: "img.png",
          duration: { en: "Aug 2022 – Dec 2022", de: "Aug. 2022 – Dez. 2022" },
          location: { en: "On-site", de: "Vor Ort" },
          description: {
            en: "Developed predictive models and integrated them into a full-stack website built with WordPress and React.",
            de: "Entwicklung von Vorhersagemodellen und deren Integration in eine Full-Stack-Webseite auf Basis von WordPress und React.",
          },
          color: "#FF4D00",
        },
        {
          title: {
            en: "Internationalization & Localization (Student Assistant)",
            de: "Internationalisierung & Lokalisierung (studentische Hilfskraft)",
          },
          company: "HTW Berlin",
          company_url: "https://www.htw-berlin.de/",
          logo_path: "SRM_Logo.png",
          duration: { en: "Nov 2021 – Feb 2022", de: "Nov. 2021 – Feb. 2022" },
          location: "Remote",
          description: {
            en: "Internationalized and localized the entire 'German International University of Applied Sciences' project.",
            de: "Internationalisierung und Lokalisierung des gesamten Projekts 'German International University of Applied Sciences'.",
          },
          color: "#6bc100",
        },
      ],
    },
    {
      title: { en: "Internship", de: "Praktikum" },
      experiences: [
        {
          title: { en: "Web Developer (Intern)", de: "Webentwickler (Praktikant)" },
          company: "Home Klick GmbH",
          company_url: "https://home-klick.de/",
          logo_path: "img.png",
          duration: { en: "Apr 2022 – Aug 2022", de: "Apr. 2022 – Aug. 2022" },
          location: "Berlin",
          description: {
            en: "Built a configurator for exploring and customizing virtual apartments with live base prices and surcharges – connecting React, Unreal Engine and the server.",
            de: "Entwicklung eines Konfigurators, mit dem virtuelle Wohnungen erkundet und angepasst werden können, inklusive Live-Anzeige von Grundpreis und Aufpreisen – Kommunikation zwischen React, Unreal Engine und Server.",
          },
          color: "#4285F4",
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
    profile_image_path: "profile_photo_2.jpeg",
    description: {
      en: "I'm currently open to new positions as a Full Stack or Software Developer. Whether you have a job opportunity, a project or just a question – feel free to reach out. I'll get back to you as soon as possible.",
      de: "Ich bin aktuell offen für neue Positionen als Full Stack oder Software Developer. Ob Jobangebot, Projekt oder einfach eine Frage – schreib mir gerne. Ich melde mich so schnell wie möglich.",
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
