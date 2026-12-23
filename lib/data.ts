// Semua konten website ada di file ini. Komponen cuma baca dari sini,
// jadi ganti isi di sini aja — struktur komponen tidak perlu disentuh.
//
// Yang masih placeholder ditandai "[...]" dan/atau komentar "TODO".
// Cari "TODO" atau "[" di file ini buat nemuin semuanya.

// ─── Profil ──────────────────────────────────────────────────────────────

export const profile = {
  name: "Dhanesworo Muhammad Datiputro",
  // Nama panggilan — di-highlight di hero. Harus awalan dari `name`.
  nickname: "Dhanes",
  wordmark: "Dhanesworo",
  tagline: "Informatics Student at ITB · Web Developer",
  bio: "Informatics student at Institut Teknologi Bandung who loves building apps, websites, and projects that are meaningful, impactful, and fun — with a real hunger for winning competitions. Next, I'm growing toward AI/ML engineering.",
  location: "Bandung, ID",
  timeZone: "Asia/Jakarta",
  timeZoneLabel: "WIB",
  email: "dhanesworo.md@gmail.com",
  cvUrl: "/cv-dhanesworo.pdf",
  // Nama file saat CV diunduh pengunjung
  cvFileName: "CV - Dhanesworo Muhammad Datiputro.pdf",
  // Idealnya PNG/WebP dengan background sudah dihapus (lihat DESIGN.md → Imagery).
  photoUrl: "/profile.jpg",
  availability: "Open to internships",
};

// ─── Sosial & navigasi ───────────────────────────────────────────────────

export type SocialIcon = "github" | "linkedin" | "instagram" | "mail";

export type Social = {
  label: string;
  handle: string;
  href: string;
  icon: SocialIcon;
};

export const socials: Social[] = [
  {
    label: "Email",
    handle: profile.email,
    href: `mailto:${profile.email}`,
    icon: "mail",
  },
  {
    label: "LinkedIn",
    handle: "Dhanesworo Muhammad Datiputro",
    href: "https://www.linkedin.com/in/dhanesworo-muhammad-datiputro",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    handle: "dhanesmd3",
    href: "https://github.com/dhanesmd3",
    icon: "github",
  },
  {
    label: "Instagram",
    handle: "@dhanes.md",
    href: "https://instagram.com/dhanes.md",
    icon: "instagram",
  },
];

export const navLinks = [
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  // inCompact: false = disembunyikan di tampilan Compact
  { label: "Beyond Tech", id: "beyond", inCompact: false },
  { label: "Contact", id: "contact" },
] as const;

// ─── Tools ───────────────────────────────────────────────────────────────

export type ToolIcon =
  // Languages
  | "typescript"
  | "javascript"
  | "python"
  | "java"
  | "kotlin"
  | "c"
  | "cplusplus"
  | "lua"
  | "haskell"
  | "gnu"
  // Frontend
  | "nextjs"
  | "react"
  | "svelte"
  | "tailwind"
  | "vite"
  // Backend & database
  | "nodejs"
  | "express"
  | "fastapi"
  | "supabase"
  | "postgresql"
  | "mysql"
  | "firebase"
  | "redis"
  // AI & data
  | "claude"
  | "gemini"
  | "ollama"
  | "scikitlearn"
  | "pandas"
  | "numpy"
  | "jupyter"
  // Mobile & game
  | "jetpackcompose"
  | "android"
  | "roblox"
  // Workflow
  | "git"
  | "github"
  | "docker"
  | "vercel"
  | "vitest"
  | "jest";

export type ToolGroup = {
  name: string;
  icon: "languages" | "frontend" | "backend" | "ai" | "mobile" | "workflow";
  tools: { name: string; icon: ToolIcon }[];
};

// Disusun dari stack yang benar-benar dipakai di project (lihat `projects`).
// Jumlah grup sebaiknya genap: panelnya grid 2 kolom.
export const toolGroups: ToolGroup[] = [
  {
    name: "Languages",
    icon: "languages",
    tools: [
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "Kotlin", icon: "kotlin" },
      { name: "C", icon: "c" },
      { name: "C++", icon: "cplusplus" },
      { name: "Luau", icon: "lua" },
      { name: "Haskell", icon: "haskell" },
      { name: "GNU Prolog", icon: "gnu" },
    ],
  },
  {
    name: "Frontend",
    icon: "frontend",
    tools: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "SvelteKit", icon: "svelte" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Vite", icon: "vite" },
    ],
  },
  {
    name: "Backend & Database",
    icon: "backend",
    tools: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Supabase", icon: "supabase" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "Firebase", icon: "firebase" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    name: "AI & Data",
    icon: "ai",
    tools: [
      { name: "Claude API", icon: "claude" },
      { name: "Gemini API", icon: "gemini" },
      { name: "Ollama", icon: "ollama" },
      { name: "scikit-learn", icon: "scikitlearn" },
      { name: "pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
      { name: "Jupyter", icon: "jupyter" },
    ],
  },
  {
    name: "Mobile & Game",
    icon: "mobile",
    tools: [
      { name: "Jetpack Compose", icon: "jetpackcompose" },
      { name: "Android", icon: "android" },
      { name: "Roblox Studio", icon: "roblox" },
    ],
  },
  {
    name: "Workflow",
    icon: "workflow",
    tools: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Docker", icon: "docker" },
      { name: "Vercel", icon: "vercel" },
      { name: "Vitest", icon: "vitest" },
      { name: "Jest", icon: "jest" },
    ],
  },
];

// ─── Projects ────────────────────────────────────────────────────────────

export type ProjectStatus =
  "LIVE" | "NEW" | "BETA" | "TOP 30" | "TOP 8" | "SEMIFINALIST" | "IN PROGRESS";

export type ProjectImage = { src: string; width: number; height: number };

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  // Kalimat pertama sebaiknya langsung menyebut hasil/dampak.
  description: string;
  stack: string[];
  // Link live. Kosong kalau tidak ada versi publik (app Android, situs internal).
  url?: string;
  // Hanya isi kalau repo-nya PUBLIC — repo private akan 404 untuk pengunjung.
  repoUrl?: string;
  // Catatan kecil kalau tidak ada link sama sekali, mis. "Private repository".
  note?: string;
  // Screenshot di public/projects/. Kalau gambarnya lebih tinggi dari bingkai
  // 16:10 (screenshot full-page), preview-nya otomatis "nge-scroll" saat
  // kartu di-hover / dibuka. Kosong = tampil placeholder.
  image?: ProjectImage;
  status?: ProjectStatus;
  // true = tampil di carousel, false = masuk Archive. Urutan di array =
  // urutan tampil; Archive menampilkan beberapa teratas dulu, sisanya lewat
  // tombol "Show more" (lihat ARCHIVE_INITIAL di components/Projects.tsx).
  featured: boolean;
};

export const projects: Project[] = [
  // ── Selected work (carousel) ──────────────────────────────────────────
  {
    id: "recomp-ai",
    title: "Recomp AI",
    category: "Hackathon · AI Platform",
    year: "2026",
    description:
      "One platform for competition teams, from finding teammates to mentoring. An AI agent reads the official guidebook and proposes the roles a team needs, then every open role gets a ranked list of candidates with a transparent, algorithmic score and the reasons behind it. Semifinalist at STACK 2026 by GDGoC ITB (Team Cumlaude).",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Gemini API",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    url: "https://recomp-ai-b6d1.vercel.app",
    repoUrl: "https://github.com/adnankurniawann/Recomp-AI",
    image: { src: "/projects/full/recomp-ai.jpg", width: 1440, height: 2557 },
    status: "SEMIFINALIST",
    featured: true,
  },
  {
    id: "panenpasti",
    title: "PanenPasti",
    category: "Hackathon · Web App",
    year: "2026",
    description:
      "Fair harvest pre-orders: connects farmers with food businesses before the harvest through a harvest calendar, automatic supplier matching, price prediction, and an AI assistant. Top 8 finalist at the LOGICODIX 2026 Hackathon by UNESA. I owned the AI, data, and matching side.",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "OpenRouter",
      "Vitest",
    ],
    url: "https://panenpasti.vercel.app",
    repoUrl: "https://github.com/dhanesmd3/PanenPasti",
    // Slide pilihan dari pitch deck (cover → tech stack), disusun vertikal
    image: {
      src: "/projects/full/panenpasti-deck.jpg",
      width: 1440,
      height: 4860,
    },
    status: "TOP 8",
    featured: true,
  },
  {
    id: "ronda",
    title: "RONDA",
    category: "Hackathon · Android",
    year: "2026",
    description:
      "Android guardian app that scores every newly installed app on-device, blocks risky sideloaded APKs, and sends the decision to a trusted family member instead of the person being scammed. Top 30 at HackNusa 2026 (Human-Centric Security track), built with Axeleon and Malik.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase"],
    repoUrl: "https://github.com/angseleong/RONDA",
    // Slide pilihan dari pitch deck (cover → arsitektur), disusun vertikal
    image: { src: "/projects/full/ronda.jpg", width: 1440, height: 4860 },
    status: "TOP 30",
    featured: true,
  },
  {
    id: "itbeli",
    title: "ITBELI",
    category: "Course Project · Backend",
    year: "2026",
    description:
      "A preloved marketplace for the ITB community. As a backend developer I built the account module (sign-up with email verification, login sessions, bcrypt password hashing, role-based access middleware), legal documents, and profile APIs, plus their tests and the Vercel deployment (IF2150 Software Engineering).",
    stack: ["Node.js", "Express", "PostgreSQL", "Jest", "Vercel"],
    url: "https://itbeli.vercel.app",
    repoUrl: "https://github.com/ghaniyul/IF2150-RPL-K01-G02",
    // Halaman masuk (live) + katalog, detail barang, dan Listing Saya dari
    // screenshot pengujian M10 di repo, disusun vertikal
    image: { src: "/projects/full/itbeli.jpg", width: 1440, height: 3086 },
    featured: true,
  },
  {
    id: "rangkaiasabermakna",
    title: "RangkaiAsaBermakna",
    category: "Client Website · Market Research",
    year: "2026",
    description:
      "One-page market research site for Cakadep Sosmas BEM UI. Visitors answer a short survey, every response flows into the client's Google Sheets, and approved answers come back to the page as a word cloud.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Google Apps Script"],
    url: "https://rangkaiasabermakna.vercel.app",
    image: {
      src: "/projects/full/rangkaiasabermakna.jpg",
      width: 1440,
      height: 3777,
    },
    featured: true,
  },
  {
    id: "oskm",
    title: "OSKM ITB 2026",
    category: "Event Website",
    year: "2026",
    description:
      "Public website for ITB's 2026 student orientation — countdown, event timeline, merchandise, sponsors, and a weather overlay. I built the public shell and the home page sections inside a 28-person monorepo team (KAT ITB 2026, Information Division).",
    stack: ["React", "TanStack Router", "Tailwind CSS", "Vite"],
    note: "Private repository · site no longer online",
    image: { src: "/projects/full/oskm.jpg", width: 1440, height: 5400 },
    featured: true,
  },
  {
    id: "oggitb",
    title: "OGG FITB ITB 2026",
    category: "Competition Website",
    year: "2026",
    description:
      "Official website for the national Geography & Geoscience Olympiad by FITB ITB — competition info, timeline, gallery, and finalist announcements in one place.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://www.oggitb.com/",
    image: { src: "/projects/full/oggitb.jpg", width: 1440, height: 5400 },
    status: "LIVE",
    featured: true,
  },
  {
    id: "takooni",
    title: "Takooni",
    category: "SaaS Landing Page",
    year: "2026",
    description:
      "Landing page for an AI-powered SaaS that helps SEO teams find intent gaps, audit content quality, and track campaign performance over time.",
    stack: ["Next.js", "Tailwind CSS", "Motion"],
    url: "https://takooni.com/",
    image: { src: "/projects/full/takooni.jpg", width: 1440, height: 3839 },
    featured: true,
  },
  {
    id: "quacompute",
    title: "QuaCompute ID",
    category: "Community Website",
    year: "2025",
    description:
      "Home for an Indonesian community learning quantum computing from a software-engineering angle — roadmap, discussions, and collaboration for practitioners and researchers.",
    stack: ["Next.js", "Tailwind CSS"],
    url: "https://quacompute.id/",
    image: { src: "/projects/full/quacompute.jpg", width: 1440, height: 2184 },
    featured: true,
  },

  // ── Archive (list di bawah carousel) ──────────────────────────────────
  {
    id: "dailytective",
    title: "Dailytective",
    category: "Web Game",
    year: "2026",
    description:
      "A daily detective game — one new case every morning from Grandma's house. Players search the room for evidence and deduce who, with what, and where. Every case is verified by a built-in solver before release, with streaks, ID/EN languages, and CI checks.",
    stack: ["SvelteKit", "TypeScript", "Upstash Redis", "Vitest", "Vercel"],
    url: "https://dailytective.dhanesworo.site",
    repoUrl: "https://github.com/dhanesmd3/dailytective",
    // Beranda + 4 langkah "How to play", disusun vertikal
    image: {
      src: "/projects/full/dailytective.jpg",
      width: 1440,
      height: 4500,
    },
    status: "IN PROGRESS",
    featured: false,
  },
  {
    id: "titikatm",
    title: "titikATM",
    category: "Hackathon",
    year: "2026",
    description:
      "Finds the nearest ATM so people can avoid cross-bank withdrawal fees. Built for PIDI – DIGDAYA x Hackathon 2026, initiated by Bank Indonesia and OJK.",
    stack: ["Next.js", "Tailwind CSS", "Maps API"],
    url: "https://titikatm.dubius.id/",
    image: { src: "/projects/titikatm.jpg", width: 1280, height: 590 },
    featured: false,
  },
  {
    id: "chatbot",
    title: "Chatbot CLI",
    category: "AI · Command Line",
    year: "2026",
    description:
      "A terminal chatbot powered by the Claude API: remembers the conversation, has a custom persona, streams replies, handles errors, counts tokens, and saves chat history. Includes an offline twin that runs a local model through Ollama.",
    stack: ["Python", "Claude API", "Ollama"],
    repoUrl: "https://github.com/dhanesmd3/chatbot",
    // Kode asli chatbot.py (aplikasi terminal, tidak punya tampilan web)
    image: { src: "/projects/full/chatbot.jpg", width: 1440, height: 4834 },
    featured: false,
  },
  {
    id: "malikboskami",
    title: "MalikBOSKami — x86 Operating System",
    category: "Course Project",
    year: "2026",
    description:
      "A 32-bit protected-mode x86 operating system that runs in QEMU, with its own EXT2 file system, paging and swap, user mode, and a shell with pipelines (IF2130 Operating Systems).",
    stack: ["C", "x86 Assembly", "QEMU", "Make"],
    note: "Private repository",
    featured: false,
  },
  {
    id: "eigentsar",
    title: "EigenTsar — Face Recognition",
    category: "Course Project",
    year: "2026",
    description:
      "Face recognition with eigenfaces. Jacobi rotation, SVD via the Gram matrix, and PCA are written from scratch, served through a FastAPI backend (IF2123 Linear & Geometric Algebra).",
    stack: ["Python", "FastAPI", "NumPy", "pytest", "Docker"],
    note: "Private repository",
    status: "IN PROGRESS",
    featured: false,
  },
  {
    id: "qr-rapm",
    title:
      "Application of QR Decomposition in Regularized Adjusted Plus-Minus for Measuring NBA Player Impact",
    category: "Paper",
    year: "2026",
    description:
      "Linear Algebra paper that rebuilds every on-court lineup of the 2024–25 NBA regular season from play-by-play data and solves ridge-regularized APM with a Householder QR decomposition written from scratch.",
    stack: ["Python", "NumPy", "pandas", "Matplotlib"],
    repoUrl: "https://github.com/dhanesmd3/IF2123-QR-RAPM",
    featured: false,
  },
  {
    id: "fake-news-detection",
    title: "Fake News Detection",
    category: "Machine Learning",
    year: "2026",
    description:
      "Classifies Indonesian news as hoax or valid with TF-IDF and Logistic Regression (Naive Bayes as a baseline), trained on 27k articles.",
    stack: ["Python", "scikit-learn", "pandas", "Jupyter"],
    repoUrl: "https://github.com/dhanesmd3/Fake-News-Detection",
    status: "IN PROGRESS",
    featured: false,
  },
  {
    id: "ngebedahkuy",
    title: "ngeBEDAHkuy",
    category: "Roblox Game",
    year: "2026",
    description:
      "A chaotic co-op surgery game for 1–4 players on Roblox: keep Mr. Bob asleep, handle surprise complications, and finish the operation together.",
    stack: ["Luau", "Roblox Studio", "Rojo"],
    note: "Private repository",
    status: "IN PROGRESS",
    featured: false,
  },
  {
    id: "algeo-calculator",
    title: "Linear Algebra Calculator",
    category: "Course Project",
    year: "2026",
    description:
      "Java library and CLI/GUI app for linear systems, determinants, inverses, polynomial interpolation, and cubic splines — all matrix math written from scratch (IF2123, team of 3).",
    stack: ["Java", "Swing"],
    note: "Private repository",
    featured: false,
  },
  {
    id: "eye-of-cipher",
    title: "Eye of Cipher — Browser Simulation",
    category: "Course Project",
    year: "2026",
    description:
      "Command-line web browser simulation in C, built for Algorithms & Programming 1 (IF1210, team of 5).",
    stack: ["C", "Make"],
    note: "Private repository",
    featured: false,
  },
  {
    id: "makalah-matdis",
    title:
      "Graph and Combinatorial Analysis of Basketball Passing Networks: The Steph Curry Effect on the Golden State Warriors' Motion Offense",
    category: "Paper",
    year: "2026",
    description:
      "Discrete Mathematics paper using weighted directed graphs and combinatorics on NBA passing data (2021/22).",
    stack: ["Python", "Graph Theory"],
    url: "https://github.com/dhanesmd3/makalah-matdis-13525034",
    featured: false,
  },
  {
    id: "uno-prolog",
    title: "UNO Card Game in Prolog",
    category: "Course Project",
    year: "2026",
    description:
      "Command-line UNO-style card game for 2–4 players, written in GNU Prolog for the Computational Logic course.",
    stack: ["GNU Prolog"],
    url: "https://github.com/dhanesmd3/IF1221_G29_MacMiniHaji",
    featured: false,
  },
  {
    id: "kualitas-air",
    title: "Water Quality Calculator",
    category: "Course Project",
    year: "2026",
    description:
      "Real-time converter for drinking-water parameters (TDS, salinity, EC, resistivity, ionic strength) checked against WHO and SNI standards.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://web-kualitas-air.vercel.app/",
    image: { src: "/projects/kualitas-air.jpg", width: 1280, height: 591 },
    featured: false,
  },
  {
    id: "city-weather",
    title: "City Weather",
    category: "Practice Project",
    year: "2025", // TODO: cek tahun
    description:
      "Search a city and get live temperature, humidity, and sky conditions from a weather API.",
    stack: ["JavaScript", "Weather API"],
    url: "https://city-weather-website2.vercel.app/",
    image: { src: "/projects/city-weather.jpg", width: 1280, height: 591 },
    featured: false,
  },
  {
    id: "kalkulator",
    title: "Simple Calculator",
    category: "Practice Project",
    year: "2025", // TODO: cek tahun
    description:
      "My first interactive UI — a calculator for practicing HTML, CSS, and JavaScript fundamentals.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://kalkulator-sederhana-two.vercel.app/",
    image: { src: "/projects/kalkulator.jpg", width: 1280, height: 586 },
    featured: false,
  },
];

// ─── Experience, Education & Achievements ────────────────────────────────
// Sumber: profil LinkedIn (Oktober 2026) + CV ATS (Desember 2026).

export type ExperienceKind =
  "Organization" | "Community" | "Committee" | "Work";

export type Experience = {
  kind: ExperienceKind;
  role: string;
  organization: string;
  period: string;
  // Boleh kosong. Isi 1–3 poin hasil kerja kalau ada.
  highlights: string[];
};

// Urutkan dari yang terbaru. Timeline menampilkan beberapa teratas dulu,
// sisanya muncul lewat tombol "Show earlier".
export const experiences: Experience[] = [
  {
    kind: "Committee",
    role: "Frontend Developer, E-commerce Division",
    organization: "Aku Masuk ITB (AMI) 2027",
    period: "Nov 2026 — Now",
    highlights: [], // TODO: tambah poin kalau ada
  },
  {
    kind: "Organization",
    role: "Media Intelligence Associate",
    organization: "Inkubator IT",
    period: "Nov 2026 — Now",
    highlights: [], // TODO: tambah poin kalau ada
  },
  {
    kind: "Organization",
    role: "Club and Hobbies Intern",
    organization: "Himpunan Mahasiswa Informatika (HMIF) ITB",
    period: "Sep 2026 — Now",
    highlights: [], // TODO: tambah poin kalau ada
  },
  {
    kind: "Organization",
    role: "Media Intelligence Intern Associate",
    organization: "Inkubator IT",
    period: "Aug 2026 — Oct 2026",
    highlights: [], // TODO: tambah poin kalau ada
  },
  {
    kind: "Community",
    role: "Website Developer Explorer",
    organization: "Google Developer Groups on Campus ITB",
    period: "Jul 2026 — Now",
    highlights: [], // TODO: tambah poin kalau ada
  },
  {
    kind: "Committee",
    role: "Frontend Developer",
    organization: "OSKM ITB 2026",
    period: "Jun 2026 — Oct 2026",
    highlights: [
      "Built the public site's shell and home page sections (countdown, timeline, content) in a 28-person monorepo team.",
      "Set up testing and made the weather forecast overlay accessible and responsive across screen sizes.",
    ],
  },
  {
    kind: "Work",
    role: "Web Developer",
    organization: "Takooni",
    period: "Jun 2026 — Jul 2026",
    highlights: ["Built the product landing page — takooni.com."],
  },
  {
    kind: "Committee",
    role: "Social Night Division Committee",
    organization: "The Sandbox 3.0 by IEEE ITB",
    period: "Jan 2026 — May 2026",
    highlights: [], // TODO: tambah poin kalau ada
  },
  {
    kind: "Committee",
    role: "IT Division Committee",
    organization: "OGG FITB ITB 2026",
    period: "Jan 2026 — Mar 2026",
    highlights: [
      "Built and shipped the official competition website — oggitb.com.",
    ],
  },
  {
    kind: "Work",
    role: "Website Developer",
    organization: "QuaCompute.id",
    period: "Dec 2025 — Jan 2026",
    highlights: ["Built the community website — quacompute.id."],
  },
  {
    kind: "Work",
    role: "Social Media Manager",
    organization: "Dubius: Knowledge Museum",
    period: "Mar 2022 — May 2022",
    highlights: [
      "Created and managed content across Dubius' social media channels.",
    ],
  },
];

export type Education = {
  school: string;
  degree: string;
  period: string;
};

export const education: Education[] = [
  {
    school: "Institut Teknologi Bandung (ITB)",
    degree: "Informatics Engineering",
    period: "2025 — 2029",
  },
  {
    school: "SMA Negeri 28 Jakarta",
    degree: "Math & Science",
    period: "2022 — 2025",
  },
];

export type Achievement = {
  title: string;
  issuer?: string;
  year: string;
  url?: string;
};

export const achievements: Achievement[] = [
  {
    title: "Top 8 Team — LOGICODIX 2026 Hackathon",
    issuer: "Universitas Negeri Surabaya (UNESA) · Web category",
    year: "2026",
  },
  {
    title: "Top 30 Team — HackNusa 2026",
    issuer: "Telkom University Hackathon · Human-Centric Security track",
    year: "2026",
  },
  {
    title: "Absolute Winner — Indonesian National Mathematics Olympiad (INMO)",
    year: "2024",
  },
  {
    title: "1st Place, Mathematics — Olimpiade Nasional (OLNAS)",
    year: "2024",
  },
  {
    title: "Gold Medal, Mathematics — Olimpiade Sains Siswa Indonesia (OSSI)",
    year: "2024",
  },
  {
    title: "1st Place (Science) & 4th Place (Mathematics) — Pesona Edu",
    issuer: "Provincial level",
    year: "2024",
  },
];

// ─── Beyond Tech ─────────────────────────────────────────────────────────

export type GalleryItem = {
  // Foto di public/beyond/, sudah di-crop landscape 3:2 (1200×800).
  // Foto asli (resolusi penuh) disimpan di luar repo: webporto/afk-originals/
  src?: string;
  alt: string;
  // 1–3 kata, muncul di pojok kartu, mis. "Futsal", "Hiking", "Coffee".
  caption: string;
  // Opsional: 1 kalimat yang muncul saat kartu di-hover.
  description?: string;
};

export const beyondIntro = {
  title: "Away from the keyboard.",
  body: "Family, friends, lover, activity, and anything.",
};

// Ditampilkan sebagai 3 kolom yang bergulir pelan (kiri & kanan ke atas,
// tengah ke bawah). Foto dibagi ke kolom bergiliran sesuai urutan di sini.
// Caption & alt ditulis dari isi foto — silakan sesuaikan.
export const gallery: GalleryItem[] = [
  {
    src: "/beyond/afk-04.jpg",
    alt: "Dhanes looking out at the sea during sunset",
    caption: "Beach Sunset",
  },
  {
    src: "/beyond/afk-14.jpg",
    alt: "Dhanes about to shoot a basketball in an indoor court",
    caption: "Basketball",
  },
  {
    src: "/beyond/afk-23.jpg",
    alt: "Dhanes by a lakeside temple in Bali",
    caption: "Bali",
  },
  {
    src: "/beyond/afk-01.jpg",
    alt: "Friends sharing lunch at a gazebo by the rice fields",
    caption: "Ricefield Lunch",
  },
  {
    src: "/beyond/afk-12.jpg",
    alt: "A tall waterfall falling down a green cliff",
    caption: "Waterfall",
  },
  {
    src: "/beyond/afk-17.jpg",
    alt: "A seafood spread with crab, mussels, and corn",
    caption: "Seafood Feast",
  },
  {
    src: "/beyond/afk-20.jpg",
    alt: "Dhanes overlooking a misty valley at golden hour",
    caption: "Golden Hour",
  },
  {
    src: "/beyond/afk-27.jpg",
    alt: "Basketball team huddle with the coach during a game",
    caption: "Basketball Team",
  },
  {
    src: "/beyond/afk-07.jpg",
    alt: "Fried eggs with spicy noodles on a white plate",
    caption: "Late-Night Noodles",
  },
  {
    src: "/beyond/afk-03.jpg",
    alt: "Informatics students posing with a giant banner on a hill",
    caption: "Informatics Batch",
  },
  {
    src: "/beyond/afk-24.jpg",
    alt: "Parasailing high above the sea",
    caption: "Parasailing",
  },
  {
    src: "/beyond/afk-10.jpg",
    alt: "Misty sunrise over the forest from a viewpoint",
    caption: "Sunrise Hike",
  },
  {
    src: "/beyond/afk-28.jpg",
    alt: "Friends posing together on a football pitch",
    caption: "Football Crew",
  },
  {
    src: "/beyond/afk-09.jpg",
    alt: "Dhanes playing on an outdoor padel court",
    caption: "Padel",
  },
  {
    src: "/beyond/afk-05.jpg",
    alt: "The stage of the Little Women musical before the show",
    caption: "Little Women",
  },
  {
    src: "/beyond/afk-16.jpg",
    alt: "Dhanes standing in front of a volcano",
    caption: "Volcano Trip",
  },
  {
    src: "/beyond/afk-26.jpg",
    alt: "Group selfie with cousins",
    caption: "Cousins",
  },
  {
    src: "/beyond/afk-13.jpg",
    alt: "Rice fields and green hills under a clear sky",
    caption: "Green Hills",
  },
  {
    src: "/beyond/afk-02.jpg",
    alt: "A plate of steak and noodles on a restaurant table",
    caption: "Dinner Out",
  },
  {
    src: "/beyond/afk-25.jpg",
    alt: "Friends riding an inflatable boat on the waves",
    caption: "Water Sports",
  },
  {
    src: "/beyond/afk-11.jpg",
    alt: "Dhanes and a friend at an outdoor festival",
    caption: "Festival Night",
  },
  {
    src: "/beyond/afk-18.jpg",
    alt: "Watching Stephen Curry play for the Warriors on a laptop",
    caption: "Warriors Night",
  },
  {
    src: "/beyond/afk-21.jpg",
    alt: "The sun setting over a calm sea",
    caption: "Sea Sunset",
  },
  {
    src: "/beyond/afk-29.jpg",
    alt: "Friends in suits at a formal event",
    caption: "Formal Night",
  },
  {
    src: "/beyond/afk-15.jpg",
    alt: "A gelato display case with many flavors",
    caption: "Gelato Run",
  },
  {
    src: "/beyond/afk-06.jpg",
    alt: "Dhanes with a friend inside a building at night",
    caption: "Evening Out",
  },
  {
    src: "/beyond/afk-19.jpg",
    alt: "A wide beach with ATVs and green cliffs",
    caption: "Beach Day",
  },
  {
    src: "/beyond/afk-08.jpg",
    alt: "Photobooth strip with a group of friends",
    caption: "Photobooth",
  },
  {
    src: "/beyond/afk-22.jpg",
    alt: "A crowded outdoor dinner by the sea at night",
    caption: "Night Dinner",
  },
];
