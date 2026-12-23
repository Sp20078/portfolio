// Public GitHub projects, part 1 of 4. Source: github.com/Sp20078
export const P1 = [
  {
    id: "portfolio",
    name: "byteforge Portfolio",
    repo: "portfolio",
    lang: "CSS", key: "web",
    tagline: "A fast, animated portfolio site that shows all my GitHub projects and loads new repos from GitHub by itself.",
    desc: "The site you are looking at. It is built with plain HTML, CSS and JavaScript with no build step. It reads my public repositories from the GitHub API on each visit, so new projects appear without editing any file. It includes a particle network, 3D tilt cards, search and filters, and a detail window for every project.",
    points: [
      "Loads public GitHub repositories through the GitHub API",
      "New repos get a card and detail window automatically",
      "Search, language filters, sorting and detail windows",
      "Particle network, scroll reveals, tilt cards and keyboard support"
    ],
    tags: ["HTML", "CSS", "JavaScript", "GitHub API", "Vercel"],
    stars: 0, license: "MIT", updated: "Dec 2026",
    live: "https://sp20078-portfolio.vercel.app"
  },
  {
    id: "contrast-checker",
    name: "Contrast Checker",
    repo: "contrast-checker",
    lang: "CSS", key: "web",
    tagline: "A tiny web app that checks if text is easy to read on its background, using WCAG contrast grades.",
    desc: "Pick or type two hex colors. The app previews the pair, shows the exact WCAG 2.x contrast ratio, and gives AA and AAA pass/fail grades for normal and large text. The colors live in the URL, so every result is a shareable link.",
    points: [
      "WCAG 2.x contrast ratio with AA and AAA grades",
      "Shareable color links that update as you pick",
      "Copy link button with a clipboard fallback",
      "19 unit tests, zero dependencies and no build step"
    ],
    tags: ["HTML", "CSS", "JavaScript", "WCAG"],
    stars: 1, license: "MIT", updated: "Dec 2026",
    live: "https://sp20078.github.io/contrast-checker/"
  },
  {
    id: "simple-todo-list",
    name: "Simple To-Do List",
    repo: "simple-todo-list",
    lang: "JavaScript", key: "js",
    tagline: "A clean, dependency-free to-do list with add, edit, done, filters and browser storage.",
    desc: "A small to-do list built with plain HTML, CSS and JavaScript. Add tasks, mark them done, edit or delete them, filter by All, Open or Done, and clear finished work. Tasks stay in your browser with localStorage.",
    points: [
      "Add, edit, complete and delete tasks",
      "Filter All / Open / Done and clear done items",
      "Tasks saved in localStorage",
      "Tests with Node's built-in test runner"
    ],
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    stars: 0, license: "MIT", updated: "Dec 2026",
    live: "https://sp20078.github.io/simple-todo-list/"
  },
  {
    id: "doctrack",
    name: "DocTrack — Office Document Tracking",
    repo: "Document-Tracking-system-for-offices",
    lang: "Python", key: "python",
    tagline: "A Flask + MySQL system that tracks office documents from registration to archive with a full audit trail.",
    desc: "DocTrack follows a document through registration, assignment, forwarding, approval or rejection, closure and archive. It includes a dark dashboard, role-based access, attachments, search and filters, notifications, reports, and a permanent tracking timeline.",
    points: [
      "Register, assign, forward, approve or reject documents",
      "Per-document timeline and permanent audit trail",
      "Role checks, CSRF tokens, hashed passwords and safe uploads",
      "Notifications, reports, archived view and a pytest suite"
    ],
    tags: ["Python", "Flask", "MySQL", "Jinja", "JavaScript"],
    stars: 0, license: "None", updated: "Oct 2026"
  },
  {
    id: "orbit",
    name: "Orbit — Personal Browser",
    repo: "Personal-browser",
    lang: "JavaScript", key: "js",
    tagline: "A compact Brave-style personal browser with tabs, shields, search engine import and Chrome extension loading.",
    desc: "Orbit is a lean personal browser with a compact dark window: a horizontal tab strip, one toolbar, a start page with search and top sites, history, bookmarks and settings. It imports extra search engines from OpenSearch XML, and the Electron desktop runtime blocks trackers, keeps page views isolated and loads unpacked Chrome extensions.",
    points: [
      "Compact Brave-style window with horizontal tabs and one toolbar",
      "Import search engines from OpenSearch XML or a %s template",
      "Orbit Shields block trackers and upgrade links to HTTPS",
      "Electron runtime loads unpacked Chrome extensions and keeps them between restarts"
    ],
    tags: ["JavaScript", "Electron", "HTML", "CSS"],
    stars: 0, license: "None", updated: "Dec 2026"
  },
  {
    id: "shipcast",
    name: "ShipCast — AI SaaS",
    repo: "AI-SaaS-1",
    lang: "TypeScript", key: "ts",
    tagline: "An AI SaaS that turns any GitHub repo into launch-ready assets: README, launch score and shareable content.",
    desc: "ShipCast is a Next.js product that turns a repository into launch material. It generates a README and launch score with Google Gemini, handles accounts with Supabase, and takes payments through Razorpay checkout and webhooks.",
    points: [
      "GitHub repo to README, launch score and share-ready content",
      "Google Gemini generation through the Vercel AI SDK",
      "Supabase authentication and account dashboard",
      "Razorpay checkout with webhook handling"
    ],
    tags: ["TypeScript", "Next.js", "React", "Supabase", "Tailwind CSS", "AI SDK"],
    stars: 0, license: "None", updated: "Oct 2026",
    live: "https://ai-saa-s-1-five.vercel.app"
  }
];
