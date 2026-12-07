/* =====================================================================
   PORTFOLIO CONTENT — edit this file to change everything on the site.
   Every value below is a PLACEHOLDER. Replace it with your own details.
   Both the desktop (index.html) and the plain view (plain.html) read
   from this one file.
   ===================================================================== */

window.PORTFOLIO = {
  // Name of your OS. Shown on the boot screen and in the taskbar.
  osName: "Lantern OS",

  // Where the site lives once GitHub Pages is on. Shown on the link-preview image.
  siteUrl: "https://landonkk08.github.io/portfolio/",

  /* Page titles and descriptions, shown in browser tabs, search results and
     link previews. {name} and {role} are replaced with owner.name and
     owner.role below. After changing these (or your name or role), run:
         node tools/update-meta.mjs
     so the text is also written into each page's HTML, where search engines
     and link previews read it. Titles: under about 60 characters.
     Descriptions: under about 155. */
  meta: {
    title: "{name} · {role}",
    // Update "cybersecurity & networking student" here if your role changes.
    description: "{name} is a cybersecurity & networking student. Explore projects, skills and experience in a portfolio built as a desktop OS you can click around.",
    // Browser tab title while a window is in front; {window} is its name.
    windowTitle: "{window} · {name}",
    pages: {
      plain:    { title: "{name} · {role} · Plain view",
                  description: "A simple, scrollable version of {name}'s portfolio: projects, skills, resume and contact details." },
      privacy:  { title: "Privacy policy · {name}",
                  description: "How {name}'s portfolio site handles your data: no cookies of its own, no analytics and no tracking." },
      terms:    { title: "Terms and conditions · {name}",
                  description: "Terms for using {name}'s portfolio site and the work shown on it." },
      notFound: { title: "File not found · {name}" }
    }
  },

  owner: {
    name: "Landon Koch",
    role: "Cybersecurity & Networking Student",
    location: "Greater Chattanooga",
    // Path to a square photo or avatar, e.g. "assets/avatar.png".
    // Leave as null to show your initials instead.
    avatar: null,
    // Each string is one paragraph.
    bio: [
      "I'm a cybersecurity student at the BlueSky Tennessee Institute, a competitive, accelerated computing program from East Tennessee State University and BlueCross BlueShield of Tennessee. I'm earning a B.S. in Computing with a concentration in Cybersecurity and Modern Networks, expected December 2028.",
      "Alongside my studies, I bring two years of front-line problem solving in fast-paced retail. My goal is to help organizations identify risks, protect their systems and respond to security challenges."
    ]
  },

  // Path to your resume PDF, e.g. "assets/resume.pdf". While it's null, the
  // Resume icon, window, menu entry, shortcut and plain-view link are hidden.
  // Put the PDF in assets/, then set the path here to show them.
  resume: "assets/Landon-Koch-Resume.pdf",

  // Email shown in the Contact window. Use null to hide it.
  email: "landon.kenneth.koch@gmail.com",

  socials: [
    { label: "GitHub",   handle: "@landonkk08",    url: "https://github.com/landonkk08" },
    { label: "LinkedIn", handle: "Landon Koch",    url: "https://www.linkedin.com/in/landon-koch-754938437/" }
  ],

  skills: [
    { group: "Security & networking", items: ["Networking fundamentals", "Cybersecurity concepts", "Risk identification"] },
    { group: "Tools",                 items: ["Wireshark"] },
    { group: "Systems",               items: ["Windows", "macOS", "IT systems", "Point-of-sale systems"] },
    { group: "Programming",           items: ["Python", "HTML"] },
    { group: "Professional",          items: ["Customer service", "Clear communication", "Conflict resolution", "Cross-team collaboration", "Problem solving", "Attention to detail", "Adaptability"] }
  ],

  // The Secret.app message (unlocked by clicking your name 5 times) isn't here:
  // it's kept encrypted in js/secret.js. To change it, edit
  // tools/secret.local.json and run: node tools/encrypt-secret.mjs

  projectsIntro: "Pick a filter or open a project for details.",

  // Shown in the Projects window and the plain view while `projects` below is
  // empty, with a "Visit my GitHub" button if you have a GitHub link above.
  projectsEmpty: {
    title: "Projects are on the way",
    text: "I'm working on my first cybersecurity projects. Check back soon, or follow along on GitHub."
  },

  // The project shown in the "Featured" card on the desktop and phone home
  // screen. Use a project's id from the list below. If it doesn't match, the
  // first project is shown. While it's null (or there are no projects), the
  // card is hidden.
  featured: "my-grades-for-d2l",

  /* Projects. If this list is empty, the Projects window shows `projectsEmpty`
     above. To add one, copy this template inside the [ ] and fill it in:

    {
      id: "my-project",              // short, unique, no spaces (used in links)
      title: "My Project",
      category: "software",          // "games" | "software" | "design"
      year: "2026",
      role: "Solo",
      summary: "One-line description.",
      description: ["A paragraph.", "Another paragraph."],
      tags: ["Python", "Wireshark"],
      links: [{ label: "GitHub", url: "https://github.com/landonkk08/my-project" }],
      image: null,                   // e.g. "assets/projects/my-project.png" (16:10), or null for a generated cover
      color: "#FFB020",              // accent for the generated cover
      video: null,                   // optional YouTube link; embedded via youtube-nocookie.com
      gallery: []                    // optional extra screenshot paths
    },
  */
  projects: [
    {
      id: "my-grades-for-d2l",
      title: "My Grades for D2L",
      category: "software",
      year: "2026",
      summary: "A browser extension that shows grades and upcoming work for every D2L class in one place.",
      description: [
        "D2L Brightspace can make students open each class to check a grade or find what's due. My Grades for D2L adds one panel with the final grade for every current class, overdue work and everything due in the next 7 days.",
        "Grades a class has released are marked Official. The rest are estimated from scores and class weights, leaving out ungraded work. New grades and classes appear automatically, with no limit on the number of classes.",
        "It's built for privacy. It asks for access to one D2L address, only reads from it, and never saves grades or sends them anywhere else. A security review before release found that a redirect could lead a request to another site, so the extension now refuses redirects.",
        "It's tested with automated checks in Firefox and Edge against a pretend D2L site with made-up classes. It's available for Firefox. It's an independent project, not made or endorsed by D2L Corporation. The screenshot uses made-up data."
      ],
      tags: ["JavaScript", "WebExtensions (Manifest V3)", "HTML", "CSS", "D2L Brightspace API"],
      links: [
        { label: "Add to Firefox", url: "https://addons.mozilla.org/firefox/addon/my-grades-for-d2l/" },
        { label: "Privacy policy", url: "my-grades-privacy.html" }
      ],
      image: "assets/projects/my-grades-for-d2l.png",
      imageAlt: "The My Grades panel beside an example school page, listing four made-up classes with grades, overdue work and upcoming work.",
      color: "#4C9BE8",
      video: null,
      gallery: []
    }
  ]
};
