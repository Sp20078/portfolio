// Public GitHub projects, part 2 of 4. Source: github.com/Sp20078
export const P2 = [
  {
    id: "profile-readme",
    name: "GitHub Profile README",
    repo: "Sp20078",
    lang: "Markdown", key: "other",
    tagline: "My GitHub profile page — a quick look at my work, skills and momentum.",
    desc: "The special repository that renders the README on my GitHub profile. It gives a quick view of my role fit, public proof, contributions and the tools I work with.",
    points: [
      "Profile overview and current focus",
      "Public proof, stars and contribution snapshot",
      "Role-fit and toolkit summary"
    ],
    tags: ["Markdown", "GitHub Profile"],
    stars: 0, license: "None", updated: "Oct 2026"
  },
  {
    id: "doctrack-v2",
    name: "Document Tracking System (Modular)",
    repo: "Document-tracking-system",
    lang: "Python", key: "python",
    tagline: "A modular Flask + MySQL document workflow app with auth, forwarding, approvals, reports and admin.",
    desc: "The modular version of my office document tracking app. Documents move through registration, forwarding and approvals, with departments, notifications, reports, an admin area and a MySQL schema behind it.",
    points: [
      "Separate modules for auth, dashboard, documents and admin",
      "Forwarding, approvals and notifications",
      "Reports with export and a notification center",
      "MySQL schema, seed scripts and tests"
    ],
    tags: ["Python", "Flask", "MySQL", "Jinja"],
    stars: 0, license: "None", updated: "Oct 2026"
  },
  {
    id: "api-sentinel",
    name: "API Sentinel",
    repo: "API-SENTINEL",
    lang: "Python", key: "python",
    tagline: "Evidence-based API security: a BOLA/IDOR scanner and a policy-aware Trust Router in one local-first suite.",
    desc: "API Sentinel has two modules. Authorization Sentinel finds broken object-level authorization, captures request evidence and writes pytest regression tests. The Trust Router checks API responses for availability, latency, schema and policy, then fails over to an approved backup provider and normalizes the result.",
    points: [
      "BOLA and IDOR scans with captured evidence",
      "Auto-generated pytest regression tests",
      "Trust Router failover for weather and FX APIs",
      "Keyless, local-first and fully auditable decisions"
    ],
    tags: ["Python", "FastAPI", "React", "Vite", "TypeScript", "pytest"],
    stars: 0, license: "None", updated: "Sep 2026"
  },
  {
    id: "offgrid",
    name: "OFFGRID — Offline Mesh Network",
    repo: "OFFGRID",
    lang: "Python", key: "python",
    tagline: "Peer-to-peer mesh messaging that keeps working when the Internet and cell towers go down.",
    desc: "OFFGRID turns nearby devices into a self-organizing communication network with no server and no Internet. It runs real LAN UDP sockets for multi-hop messaging, with store-and-forward delivery, ACK and retry, duplicate detection, TTL, chunked file transfer and route discovery.",
    points: [
      "P2P mesh over real LAN UDP sockets",
      "Store-and-forward with ACK, retry and TTL",
      "Chunked file transfer and reassembly",
      "Route discovery, heartbeats and failure recovery",
      "80 automated tests including 34 real-LAN checks"
    ],
    tags: ["Python", "UDP", "Networking", "FastAPI", "pytest"],
    stars: 0, license: "None", updated: "Sep 2026"
  },
  {
    id: "oceanguard",
    name: "OceanGuard",
    repo: "OceanGuard-Satellite-Powered-Marine-Waste-Mapping-Cleanup-Optimization",
    lang: "Concept", key: "other",
    tagline: "A concept platform that maps marine waste from satellites and plans smarter cleanup missions.",
    desc: "OceanGuard is a concept README for a satellite-powered marine waste platform. It combines satellite imagery, ocean currents, wind, weather and historical observations to find pollution hotspots, predict where waste will drift, and prioritize cleanup routes and resources.",
    points: [
      "Satellite, current, wind and weather data fusion",
      "Hotspot detection and drift prediction",
      "Cleanup route and resource optimization",
      "Status: concept and documentation only"
    ],
    tags: ["Concept", "Satellite Data", "AI", "README"],
    stars: 0, license: "None", updated: "Sep 2026",
    status: "Concept · README only"
  }
];
