// All the text on the site lives here. Edit this file to update the page.

export const profile = {
  name: "Suswin Palaniswamy",
  role: "AI application developer",
  email: "suswinpalaniswamy@gmail.com",
  github: "https://github.com/SIWNUS",
  linkedin: "https://www.linkedin.com/in/suswin-palaniswamy/",
  resume: "/docs/Suswin's_Resume.pdf?v=2026-12-21d",
  resumeFileName: "Suswin_Palaniswamy_Resume.pdf",
};

export const navItems = [
  { id: "konvo", label: "Konvo" },
  { id: "migration", label: "ERP migration" },
  { id: "workflow", label: "AI workflow" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  headline: ["I build software with AI,", "and I check what it builds."],
  intro:
    "I'm Suswin, an Associate Software Developer in Coimbatore. At Zigma Global I lead the team moving our live ERP from PHP to Django and React. I also directed AI tools to build Konvo, a team chat app whose AI answers cite their sources.",
};

// The example under the headline. It shows a real Konvo rule with sample messages.
export const citationCheck = {
  question: "What did we decide about the release?",
  reply: [
    { text: "The release is on Thursday, and the notes go out at 5pm.", cites: 412 },
    { text: "Arjun is moving presence to Redis first.", cites: 409 },
    { text: "The budget is already approved.", cites: 977 },
  ],
  messagesTitle: "Messages the AI was given",
  messages: [
    {
      id: 409,
      author: "Arjun Mehta",
      text: "Plan for Thursday's release: migrate presence to Redis, then ship threads v2.",
    },
    { id: 412, author: "Arjun Mehta", text: "Locked in. Release notes going out Thursday 5pm." },
    { id: 415, author: "Kofi Mensah", text: "PR #482 is ready for review." },
  ],
  before: "A sample AI reply, citing messages by number. One of those messages was never given to it.",
  after:
    "Message 977 wasn't given to the AI, so Konvo removes that citation. The underline is added here to show which claim lost its source.",
};

// Each answer is written by hand. The numbers link to the section that backs it up.
export const sources = {
  1: { label: "Konvo", href: "#konvo" },
  2: { label: "ERP migration", href: "#migration" },
  3: { label: "AI workflow", href: "#workflow" },
  4: { label: "Experience", href: "#experience" },
};

export const quickAnswers = {
  title: "Ask about my work",
  note: "Answers are written by me. Each number jumps to the part of this page that backs it up.",
};

export const questions = [
  {
    question: "What are you working on now?",
    answer: [
      {
        text: "I'm leading the move of our live ERP from PHP and MySQL to Django, React and PostgreSQL.",
        source: 2,
      },
      {
        text: "It's in user acceptance testing now, with the full switch planned for early 2027.",
        source: 2,
      },
    ],
  },
  {
    question: "What have you built with AI?",
    answer: [
      { text: "Konvo, a team chat app. AI wrote most of the code.", source: 1 },
      { text: "I defined what it should do, then reviewed, tested and ran it.", source: 3 },
    ],
  },
  {
    question: "Do you know what's under the hood?",
    answer: [
      {
        text: "My day job since 2025 has been ERP work in PHP, Python and MySQL.",
        source: 4,
      },
      {
        text: "I built the engine that cut a month's salary generation for 50 records from 200 seconds to 15.",
        source: 2,
      },
      {
        text: "I've also set up Linux servers and monitoring, and brought Git into our workflow.",
        source: 4,
      },
    ],
  },
  {
    question: "What would you bring to an AI team?",
    answer: [
      { text: "A working product with AI features, built by directing AI tools.", source: 1 },
      { text: "Experience with ERP modules that people use for daily operations.", source: 4 },
    ],
  },
];

export const migration = {
  title: "Moving a live ERP off PHP",
  intro:
    "I started pushing for this move as a junior developer. Now I lead the team doing it, and we're improving the features as we bring them across.",
  before: { label: "Legacy system", items: ["PHP", "MySQL", "Web"] },
  after: {
    label: "New platform",
    items: ["Django", "React", "PostgreSQL", "Web", "Mobile app", "Desktop app"],
  },
  // state is "done", "now" or "next". Update these after go-live.
  stages: [
    { name: "Rebuild", note: "New platform on Django and React", state: "done" },
    { name: "User acceptance testing", note: "Users are trying it now", state: "now" },
    { name: "Full switch", note: "Legacy system off, early 2027", state: "next" },
  ],
  work: [
    "Lead the migration and guide the team through it",
    "Set it up from day one with Podman containers and a CI/CD pipeline to our UAT server, so building and releasing stay simple and scale as more modules move over",
    "Built the Windows and Linux desktop apps with Electron and the Android app with Capacitor",
    "Secured sign-in: direct sign-in calls to the backend are rejected, so people must sign in through the app, behind a slider CAPTCHA that makes a new puzzle and token every time",
    "Testing OCR with the Gemini API",
    "Improve existing features while moving them to the new stack",
    "Introduced a Digital Adoption Platform to help users learn the system",
    "Added several new add-ons to the product",
  ],
  results: {
    title: "Attendance and salary, from minutes to seconds",
    text: [
      "I built the computation engine behind attendance and salary, first in PHP, then brought it to the new platform. It replaced a set of database procedures, functions and events, and fixed attendance for cross-shift work.",
      "A backdated leave or a changed shift now updates everything that depends on it within seconds.",
    ],
    // seconds sets the bar length, label is what people read
    measures: [
      {
        name: "Loading a month of attendance",
        times: [
          { when: "Before", records: "16 staff records", seconds: 300, label: "Not loaded after 300 s", isOpen: true },
          { when: "Now", records: "72 staff records", seconds: 10, label: "Under 10 s" },
        ],
      },
      {
        name: "Generating salary for the month",
        times: [
          { when: "Before", records: "50 records", seconds: 200, label: "200 s" },
          { when: "Now", records: "50 records", seconds: 15, label: "15 s" },
        ],
      },
    ],
  },
};

export const konvo = {
  title: "Konvo, a team chat app with AI built in",
  intro:
    "Slack-style chat for companies that want to keep conversations on their own servers. It can run as a hosted service or a private install, and each workspace can switch AI off.",
  mine: "Defined what it should do, reviewed the output, tested it and ran it.",
  ai: "Wrote most of the code.",
  screens: [
    {
      id: "ask",
      label: "Ask",
      src: "/konvo/ask-semantic.webp",
      width: 1366,
      height: 800,
      alt: "Konvo's Ask screen answering a question about a launch schedule with two numbered sources",
      caption: "Ask a question about your chats, then open the messages behind the answer. Demo data.",
    },
    {
      id: "chat",
      label: "Chat",
      src: "/konvo/dm-dark.webp",
      width: 1440,
      height: 900,
      alt: "A Konvo direct message in dark mode with suggested replies",
      caption: "Direct messages with read ticks, quoted replies and suggested replies. Demo data.",
    },
    {
      id: "mobile",
      label: "Mobile",
      src: "/konvo/mobile.webp",
      width: 780,
      height: 1560,
      alt: "A Konvo channel on a phone, in the dark theme",
      caption: "The same app on a phone. Demo data.",
    },
    {
      id: "settings",
      label: "AI settings",
      src: "/konvo/ai-settings.webp",
      width: 1366,
      height: 800,
      alt: "Konvo workspace AI settings with provider, API key and daily call limit",
      caption: "Each company can use its own AI account and set a daily limit.",
    },
  ],
  features: [
    {
      title: "Answers with sources",
      text: "Catch up on a channel, summarise a thread or ask a question. Answers number the messages they came from, and citations the model invents are removed.",
    },
    {
      title: "Search by meaning and keyword",
      text: "Message embeddings in pgvector are merged with keyword results, so a question can match different wording.",
    },
    {
      title: "Permission-aware AI",
      text: "The model only receives messages the person asking could already open.",
    },
    {
      title: "Choice of model",
      text: "Works with Gemini, Anthropic, OpenAI-compatible APIs or a local model through Ollama. Company keys are stored encrypted.",
    },
    {
      title: "Tested",
      text: "More than 100 backend tests, run by GitHub Actions on every push against SQLite and PostgreSQL.",
    },
    {
      title: "Sign-in",
      text: "An email code or link, a passkey, or a QR code approved from your phone.",
    },
  ],
  stack: [
    "Django",
    "Django Channels",
    "PostgreSQL + pgvector",
    "Redis",
    "React",
    "TypeScript",
    "Docker",
  ],
  repo: "https://github.com/SIWNUS/konvo",
  note: "I'm happy to walk you through it on a scheduled call.",
};

export const workflow = {
  title: "How I work with AI",
  intro: "The steps I followed for Konvo.",
  steps: [
    { name: "Define", who: "Me", text: "I decide what the software has to do." },
    { name: "Generate", who: "AI", text: "AI tools write most of the code." },
    { name: "Review", who: "Me", text: "I go through what comes back and push back on what's wrong." },
    { name: "Test", who: "Me", text: "I check that it behaves. Automated tests run on every push." },
    { name: "Run", who: "Me", text: "I start the whole stack, database included, and use it." },
  ],
};

export const experiences = [
  {
    role: "Associate Software Developer",
    company: "Zigma Global Environ Solutions",
    period: "June 2026 to present",
    achievements: [
      "Lead the team migrating our live ERP from PHP and MySQL to Django, React and PostgreSQL, with mobile and desktop apps.",
      "Set up Podman containers and a CI/CD pipeline to the UAT server from the start, keeping development and deployment simple and scalable.",
      "Built the Windows and Linux desktop apps with Electron and the Android app with Capacitor, and am testing OCR with the Gemini API.",
      "Secured sign-in: direct backend sign-ins are rejected, and a slider CAPTCHA issues a new puzzle and token each time.",
      "Introduced a Digital Adoption Platform and several new add-ons.",
    ],
  },
  {
    role: "Junior Developer",
    company: "Zigma Global Environ Solutions",
    period: "July 2025 to May 2026",
    achievements: [
      "Built ERP modules for GRN/SRN, attendance, payroll and reports.",
      "Helped turn Blue Planet Biofuels' scattered ERP modules into one production system.",
      "Was the point of contact for my modules, taking client requirements and fixing issues.",
      "Brought in Git and GitHub, and led the move to Linux development environments.",
      "Set up local servers with port forwarding for outside testing, and supported Zabbix monitoring.",
    ],
  },
  {
    role: "Junior Developer Trainee",
    company: "Zigma Global Environ Solutions",
    period: "April to June 2025",
    achievements: [
      "Learned the ERP workflows and helped build backend modules in PHP and MySQL.",
      "Supported testing, debugging and data validation.",
    ],
  },
];

export const skillGroups = [
  {
    title: "AI, as used in Konvo and relay-handoff",
    items: ["Claude Code", "LLM APIs", "MCP servers", "Retrieval with pgvector", "Cited answers"],
  },
  { title: "Languages", items: ["Python", "PHP", "JavaScript", "TypeScript", "SQL"] },
  { title: "Web and backend", items: ["Django", "Flask", "React", "REST APIs", "Electron", "Capacitor"] },
  { title: "Data and systems", items: ["PostgreSQL", "MySQL", "Linux", "Docker", "Podman", "CI/CD", "Git", "Zabbix"] },
];

export const projects = [
  {
    name: "relay-handoff (in testing)",
    description:
      "An open-source Claude Code add-on in TypeScript. It saves work between sessions, asks before risky actions and stops runaway tasks. My own benchmark found no saving on small tasks, so its agents only step in on larger ones, which I'm testing now.",
    link: "https://github.com/SIWNUS/relay-handoff",
  },
];

export const background = [
  { title: "LLM engineering course", detail: "In progress since April 2026" },
  {
    title: "B.E. Computer Science and Engineering",
    detail: "Anna University Regional Campus, Tirunelveli. 2019 to 2023, CGPA 7.74",
  },
  { title: "ITSMS ISO Internal Auditor", detail: "Bureau Veritas" },
];

export const contact = {
  title: "Building AI into a real product?",
  text: "Email is the quickest way to reach me.",
};
