export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: "AI/ML" | "Compilers" | "HCI" | "Full-Stack";
  year: string;
  stack: string[];
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  features: string[];
  challenges: string;
  lessons: string;
  impact: string;
  future: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "minilang-plus-plus",
    title: "MiniLang++ Compiler Front-End",
    tagline: "A full compiler pipeline from source text to typed intermediate code.",
    category: "Compilers",
    year: "2026",
    stack: ["C++", "LL(1) Parsing", "AST Design", "Symbol Tables", "TAC IR"],
    overview:
      "MiniLang++ is a front-end compiler built from a partial baseline into a submission-ready, fully documented pipeline for a custom language. It covers lexical analysis, LL(1) recursive-descent parsing, semantic analysis, and optional three-address-code (TAC) generation.",
    problem:
      "The starting codebase handled only basic tokenization. It had no grammar-driven parser, no semantic checking, and no defined path from syntax tree to intermediate representation — the gap between 'it lexes' and 'it compiles' was the entire assignment.",
    solution:
      "Designed an LL(1) grammar for MiniLang++, eliminating left recursion and ambiguity, then implemented a recursive-descent parser producing a typed AST. Layered semantic analysis on top using scoped symbol tables to catch undeclared variables, type mismatches, and redeclaration errors before code generation. Added an optional TAC generator so the front-end output could feed a downstream code generator.",
    architecture: [
      "Lexer → token stream with line/column tracking for diagnostics",
      "LL(1) recursive-descent parser → typed Abstract Syntax Tree",
      "Semantic analyzer → scoped symbol table (block-level scoping, shadowing rules)",
      "TAC generator → linear intermediate representation ready for a back end",
    ],
    features: [
      "Custom LL(1) grammar with FIRST/FOLLOW set derivation",
      "Descriptive compiler diagnostics with line/column error reporting",
      "Nested scope resolution via a stack of symbol tables",
      "Optional three-address code emission for arithmetic and control flow",
    ],
    challenges:
      "The hardest part was scope correctness — getting variable shadowing right across nested blocks without leaking symbols between scopes required rethinking the symbol table as a proper stack rather than a flat map.",
    lessons:
      "Writing a compiler front-end made grammar ambiguity and type-checking rules concrete instead of theoretical — debugging a shift in parser state taught me more about formal language theory than any lecture had.",
    impact:
      "Delivered as a complete, documented submission for the Compiler Construction course project (CCP), including a written report covering grammar design, parser correctness, and semantic analysis rules.",
    future:
      "Extend to a full code generator targeting a stack-based virtual machine, and add basic optimization passes (constant folding, dead code elimination) on the TAC output.",
    githubUrl: "https://github.com/[your-username]/minilang-plusplus",
    featured: true,
  },
  {
    slug: "student-guide-ai",
    title: "Student Guide AI",
    tagline: "An AI career-counseling platform that turns uncertainty into a clear next step.",
    category: "AI/ML",
    year: "2026 — In Progress",
    stack: ["Claude API", "Python", "Personality Modeling", "Graduate Outcome Data"],
    overview:
      "Student Guide AI is an EdTech platform that pairs a student's personality profile with outcome data from large graduate cohorts to recommend degree paths and careers — built for students in Pakistan and the US who don't have access to a personal counselor.",
    problem:
      "Career guidance for most students is either a generic 10-question quiz or a scarce, expensive human counselor. Neither uses what actually predicts satisfaction and success: how a student's personality maps to outcomes of people who've already walked a similar path.",
    solution:
      "Built a matching engine that combines a personality-assessment layer with a large graduate-outcomes dataset, using the Claude API to translate the resulting match into plain-language, personalized guidance rather than a raw score.",
    architecture: [
      "Personality intake → structured trait profile",
      "Peer-comparison engine → nearest-neighbor matching against graduate outcome data",
      "Claude API layer → converts matches into conversational, personalized guidance",
      "Feedback loop → refines recommendations as students report outcomes",
    ],
    features: [
      "Personality-based path matching, not a static quiz score",
      "Peer comparison drawn from large graduate datasets",
      "Conversational guidance generated via the Claude API",
      "Designed for both Pakistani and US student populations",
    ],
    challenges:
      "Balancing statistical rigor (real graduate outcome data) against making the output feel human and encouraging rather than clinical — the AI layer exists specifically to bridge that gap.",
    lessons:
      "Prompting an LLM to explain a data-driven match is a different skill from building the match itself — the two layers needed to be designed together, not bolted on afterward.",
    impact:
      "Currently in active development as a founder-led project, with the core matching engine and Claude-powered guidance layer built and being tested against real student personas.",
    future:
      "Add longitudinal outcome tracking so recommendations improve as real students report back on their paths, and expand peer-comparison data coverage across more institutions.",
    featured: true,
  },
  {
    slug: "desi-pakwaan",
    title: "Desi PAKwaan",
    tagline: "A browser-based cooking game celebrating Pakistani cuisine.",
    category: "Full-Stack",
    year: "2025",
    stack: ["Python", "Maze Generation Algorithms", "JavaScript", "HTML/CSS"],
    overview:
      "Desi PAKwaan is a six-file, full-stack cooking game where players navigate procedurally generated kitchen mazes to collect ingredients and prepare Pakistani dishes — a personal project built to combine algorithmic game design with cultural storytelling.",
    problem:
      "Most cooking or culture-themed browser games are static and visually flat. The goal was a genuinely playable game with real algorithmic depth — not just a themed skin on a template.",
    solution:
      "Built a Python backend implementing maze-generation algorithms to produce a new kitchen layout per playthrough, paired with a vanilla JavaScript/HTML frontend that renders the maze, tracks ingredient collection, and drives game state without any external game framework.",
    architecture: [
      "Python backend → procedural maze generation and game-state logic",
      "Vanilla JS frontend → rendering, input handling, win/lose conditions",
      "HTML/CSS → responsive game board and ingredient UI",
    ],
    features: [
      "Procedurally generated maze per playthrough (no two runs identical)",
      "Ingredient-collection mechanics tied to real Pakistani recipes",
      "Custom error handling for edge-case player movement",
      "Fully vanilla implementation — no external game engine dependency",
    ],
    challenges:
      "Getting maze generation to guarantee a solvable layout every time, while keeping difficulty balanced, required iterating on the generation algorithm rather than trusting the first working version.",
    lessons:
      "Shipping something end-to-end — backend logic, frontend rendering, and game feel — reinforced that 'working' and 'fun' are two different bars to clear.",
    impact:
      "A complete, playable personal project that connects technical skill (procedural generation, game logic) with cultural identity and storytelling.",
    future:
      "Add a difficulty-scaling system and a recipe-accuracy mode aimed at teaching real Pakistani cooking techniques through gameplay.",
    githubUrl: "https://github.com/[your-username]/desi-pakwaan",
    featured: true,
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  duration: string;
  type: "Research" | "Leadership" | "Program";
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Undergraduate Research Assistant — Explainable AI & Fault Diagnosis",
    org: "University of Management and Technology, Lahore",
    duration: "2025 — Present",
    type: "Research",
    responsibilities: [
      "Supported research on explainable AI methods applied to fault-diagnosis problems under faculty supervision",
      "Investigated interpretability techniques for model decisions in applied diagnostic settings",
    ],
    achievements: [
      "Contributed to research direction connecting XAI methods with real diagnostic use cases",
    ],
    technologies: ["Python", "Explainable AI", "Model Interpretability"],
  },
  {
    role: "Undergraduate Research Assistant — Computer Vision (CNNs)",
    org: "University of Management and Technology, Lahore",
    duration: "2024 — 2025",
    type: "Research",
    responsibilities: [
      "Worked under faculty supervision on convolutional neural network approaches to computer vision tasks",
      "Assisted with model experimentation and evaluation workflows",
    ],
    achievements: [
      "Built foundational experience in applied CNN architectures ahead of independent AI/ML project work",
    ],
    technologies: ["Python", "CNNs", "Computer Vision"],
  },
  {
    role: "Participant — Code in Place 2026",
    org: "Stanford University",
    duration: "2026",
    type: "Program",
    responsibilities: [
      "Completed the full Python curriculum, including the Karel robot environment and course-custom graphics library",
      "Built and debugged interactive programs including a mouse-tracking ball exercise and a Baby Snake game",
    ],
    achievements: [
      "Worked within the constraints of Code in Place's non-standard Canvas class to deliver polished, fully functional assignments",
    ],
    technologies: ["Python", "Karel", "Course Graphics Library"],
  },
  {
    role: "Applicant, Youth Delegate Track",
    org: "V Kazan Global Youth Summit 2026",
    duration: "2026",
    type: "Leadership",
    responsibilities: [
      "Prepared a professional application highlighting technical background across Generative AI, Azure, Python, C++, JavaScript, LLM fine-tuning, and Arduino",
      "Represented community work spanning youth leadership, biodiversity initiatives, and global diplomacy",
    ],
    achievements: [
      "Completed ESCAP behavioral science training as part of youth leadership development",
    ],
    technologies: ["Generative AI", "Azure", "Arduino"],
  },
];

export type SkillCategory = {
  category: string;
  skills: { name: string; level: number }[]; // level 0-100
};

export const skills: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Python", level: 92 },
      { name: "C++", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "TypeScript", level: 65 },
    ],
  },
  {
    category: "AI / Machine Learning",
    skills: [
      { name: "Explainable AI (XAI)", level: 80 },
      { name: "Computer Vision / CNNs", level: 82 },
      { name: "NLP", level: 70 },
      { name: "LLM Fine-Tuning", level: 72 },
      { name: "Generative AI (Claude API, Azure AI)", level: 78 },
    ],
  },
  {
    category: "Systems & Compilers",
    skills: [
      { name: "Compiler Construction (LL(1), AST, TAC)", level: 78 },
      { name: "Data Structures & Algorithms", level: 85 },
    ],
  },
  {
    category: "Frontend & HCI",
    skills: [
      { name: "HTML / CSS / Vanilla JS", level: 82 },
      { name: "HCI Evaluation (KLM-GOMS)", level: 75 },
      { name: "Next.js / React", level: 60 },
    ],
  },
  {
    category: "Cloud & Tools",
    skills: [
      { name: "Microsoft Azure", level: 68 },
      { name: "Git / GitHub", level: 85 },
      { name: "Arduino / Embedded Basics", level: 60 },
    ],
  },
  {
    category: "Soft Skills",
    skills: [
      { name: "Cross-cultural Communication", level: 90 },
      { name: "Youth Leadership & Diplomacy", level: 88 },
      { name: "Technical Writing", level: 82 },
    ],
  },
];

export const stats = [
  { label: "CGPA", value: "3.27", suffix: "/4.0" },
  { label: "Research Tracks", value: "2", suffix: "" },
  { label: "Shipped Projects", value: "3", suffix: "+" },
  { label: "Languages Used", value: "6", suffix: "+" },
];

export type EducationItem = {
  degree: string;
  institution: string;
  duration: string;
  gpa: string;
  coursework: string[];
  highlights: string[];
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Science, Computer Science",
    institution: "University of Management and Technology (UMT), Lahore, Pakistan",
    duration: "2022 — 2026 (Final Year)",
    gpa: "3.27 / 4.0",
    coursework: [
      "Compiler Construction",
      "Machine Learning",
      "Computer Vision",
      "Human-Computer Interaction",
      "Data Structures & Algorithms",
      "Artificial Intelligence",
    ],
    highlights: [
      "Undergraduate research in CNN-based computer vision and explainable AI for fault diagnosis",
      "Built a complete compiler front-end (MiniLang++) for the Compiler Construction course project",
      "Completed HCI coursework including KLM-GOMS usability evaluation of a production application",
    ],
  },
];

export type ResearchMaterial = {
  title: string;
  context: string;
  description: string;
  links: { label: string; href: string }[];
};

export const researchMaterials: ResearchMaterial[] = [
  {
    title: "Resume Matching System",
    context: "NLP · Applied ML",
    description:
      "An NLP-based system that scores and ranks resumes against job descriptions, built and evaluated on a 200-entry resume dataset — includes a full Jupyter notebook implementation, a written final report, and a reflection on results.",
    links: [
      { label: "View certificate & project files", href: "https://drive.google.com/drive/folders/1yI_sGsaGw39QzgrmbZNgWkaopkepVkpS?usp=drive_link" },
    ],
  },
  {
    title: "Adaptive & Explainable AI Research",
    context: "Explainable AI · Algorithms",
    description:
      "Final research project archive covering adaptive, explainable AI methods — part of the same explainability-focused research track applied to fault diagnosis.",
    links: [
      { label: "View research archive", href: "https://drive.google.com/file/d/1e18kqZP3irSLl1sJE2J-p75XYOsoW2X6/view?usp=drive_link" },
    ],
  },
  {
    title: "HCI Usability Evaluation — Coursera",
    context: "HCI · KLM-GOMS",
    description:
      "A KLM-GOMS usability evaluation and enhanced prototype for Coursera's platform, completed as part of HCI coursework.",
    links: [
      { label: "View presentation", href: "https://canva.link/hci-coursera-ppt" },
    ],
  },
  {
    title: "Ames Housing Price Prediction",
    context: "Data Science · Regression",
    description:
      "A house price predictor built on the Ames Housing dataset, taking overall quality, living area, basement area, and house age as inputs to estimate sale price.",
    links: [
      { label: "View project files", href: "https://drive.google.com/file/d/1c5PDZpRk-Ed_xwNiNt2ccgOwc-nZYkHJ/view?usp=drive_link" },
    ],
  },
];

export const certifications = [
  {
    name: "Code in Place 2026",
    provider: "Stanford University",
    skills: ["Python", "Programming Fundamentals", "Algorithmic Thinking"],
    verifyUrl: "#",
  },
  {
    name: "ESCAP Behavioral Science Training",
    provider: "UN ESCAP — Youth Leadership Track",
    skills: ["Behavioral Science", "Youth Policy", "Global Diplomacy"],
    verifyUrl: "#",
  },
];
