/* ==========================================================================
   PORTFOLIO CONTENT - edit this file only.
   Everything on the site (name, projects, skills, timeline...) comes from here.
   ========================================================================== */

window.PORTFOLIO = {
  // ---- Identity -----------------------------------------------------------
  name: "Jihan Lee",
  handle: "jhleez1",
  initials: "JL",
  avatar: "",                       // e.g. "me.jpg" next to index.html. Empty = initials
  roles: ["Maths & Computer Science student", "Algorithms and problem solving", "Olympiad problem writer", "Python & Django developer", "PLC programmer (Structured Text, STEP 7)", "Builder of simulators"],
  // Wrap words in *stars* to give them the gradient highlight.
  headline: "Algorithms, maths and *the machines they run on.*",
  bio: "Sixth-form student who likes algorithms, maths and the machines they run on. My biggest project is Lemma, an olympiad practice website with 69 problems I wrote and a judge that marks code automatically. I also program industrial controllers in Structured Text and Siemens STEP 7, which is how I ended up writing a Sudoku solver that runs on a PLC.",
  languages: ["EN", "KO"],          // spoken languages
  location: "Tonbridge, UK",
  timezone: "Europe/London",
  clocks: [
    { city: "Tonbridge", tz: "Europe/London" },
    { city: "Seoul", tz: "Asia/Seoul" },
    { city: "New York", tz: "America/New_York" }
  ],

  // ---- Education ------------------------------------------------------------
  education: {
    school: "Tonbridge School",
    place: "Tonbridge, Kent, UK",
    stage: "Year 12 (Sixth Form)",
    subjects: [
      { name: "Computer Science", board: "AQA" },
      { name: "Mathematics", board: "OCR (MEI)" },
      { name: "Further Mathematics", board: "OCR (MEI)" },
      { name: "Physics", board: "Eduqas" },
      { name: "Extended Project (EPQ)", board: "AQA" }
    ]
  },
  availability: { open: true, text: "Open to internships and research projects" },

  // ---- GitHub ---------------------------------------------------------------
  github: "jhleez1",
  // GitHub guesses languages from file extensions and gets B&R files wrong:
  // .st -> Smalltalk, .fun -> Standard ML, .prg -> xBase. They are all Structured Text.
  githubLanguageNames: { Smalltalk: "Structured Text", "Standard ML": "Structured Text", xBase: "Structured Text" },

  // ---- Contact --------------------------------------------------------------
  email: "jihanlee155@gmail.com",
  socials: [
    { label: "GitHub", url: "https://github.com/jhleez1", icon: "github" }
  ],

  // ---- "Now" ----------------------------------------------------------------
  now: {
    building:  "A conveyor sorting station in B&R Automation Studio",
    learning:  "Siemens TIA Portal and OPC UA",
    reading:   "Programmable Logic Controllers by Frank Petruzella",
    listening: "Whatever keeps the ladder logic flowing"
  },

  // ---- Quick numbers in the hero (count up on load) -------------------------
  facts: [
    { value: 69, suffix: "", label: "olympiad problems written for Lemma" },
    { value: 134, suffix: "", label: "automated tests in Lemma" },
    { value: 2023, suffix: "", label: "writing code since", plain: true }
  ],

  // ---- Skills (plain grouped lists, no self-ratings) -------------------------
  skills: [
    { group: "Maths & algorithms", icon: "spark", items: [
      "Algorithms & backtracking",
      "Parsing (lexers, block analysis)",
      "State machines",
      "Numerical methods",
      "LaTeX" ] },
    { group: "Programming", icon: "code", items: [
      "Python",
      "Django",
      "JavaScript",
      "C",
      "HTML & CSS",
      "Canvas & simulations",
      "Git & GitHub" ] },
    { group: "Automation", icon: "cpu", items: [
      "Structured Text (B&R)",
      "Siemens STEP 7 (STL / LAD)",
      "Siemens STEP 5",
      "B&R Automation Studio",
      "Ladder logic design",
      "VNC & Watch debugging",
      "Reading electrical schematics" ] }
  ],

  // ---- Projects ---------------------------------------------------------------
  // demo: sudoku | factory | orbits | traffic  (playable demo in the popup)
  // featured: true  -> main grid (in this order). Everything else -> "Other projects".
  // Optional write-up shown in the popup: problem, approach, hardest, next.
  // draft: true marks a write-up Claude drafted from the facts on this page.
  //   Rewrite it in your own words, then delete draft: true.
  projects: [
    {
      title: "Lemma",
      year: 2026, category: "Software", featured: true,
      status: "Presented to the heads of Maths, Physics and Computer Science, who are deciding whether the school will host it.",
      summary: "A Django website for practising four olympiads: BIO, the Perse Coding Team Challenge, BMO and BPhO.",
      details: "A practice site for the British Informatics Olympiad, the Perse Coding Team Challenge, the British Mathematical Olympiad and the British Physics Olympiad, with 69 original problems. Code is marked automatically by a judge that runs pupils' Python in a WebAssembly (wasmtime) sandbox against hidden tests, and bigger tests catch slow solutions, as in the real BIO. Physics answers are numbers checked to a tolerance, with hints and worked solutions. There are timed mock contests, and BMO mocks are written proofs, typed with LaTeX maths or uploaded as photos, which teachers mark out of 10 with a comment.",
      highlights: ["69 original problems across four olympiads", "Python judged in a wasmtime sandbox against hidden tests", "Teacher tools: classes, assigned problem sets, progress by topic and year group, CSV export", "134 automated tests"],
      stack: ["Python", "Django", "WebAssembly (wasmtime)", "LaTeX"],
      draft: true,
      problem: "Pupils preparing for BIO, the Perse challenge, BMO and BPhO need practice problems and someone to mark them, and each olympiad is marked differently: code has to run correctly and fast enough, physics answers are numbers, and BMO answers are written proofs.",
      approach: "One Django site with three kinds of marking. Python solutions run in a WebAssembly (wasmtime) sandbox against hidden tests, with bigger tests to catch slow solutions. Physics answers are checked to a tolerance. BMO proofs are typed in LaTeX or uploaded as photos and marked by a teacher out of 10.",
      hardest: "Running pupils' code safely and fairly: it has to be sandboxed, and the hidden tests have to be big enough to separate a fast algorithm from a slow one, as in the real BIO.",
      next: "The school is deciding whether to host it. If it does, pupils and teachers start using it for real.",
      links: {}
    },
    {
      title: "PLC Sudoku Solver",
      year: 2025, category: "Automation", featured: true, demo: "sudoku",
      summary: "A Sudoku solver written in Structured Text that runs on a B&R PLC.",
      details: "PLCs are built to run conveyors and valves, not puzzles. This program reads a puzzle from a text file, then solves it with backtracking. PLCs have no recursion, so it keeps its own stack: every guess pushes a copy of the board, and every dead end pops back to the last good one. You watch it solve live through VNC and Automation Studio's Watch window.",
      highlights: ["Backtracking with a hand-built stack of board states", "Reads puzzles from a file, Unicode or ASCII", "Split into functions: checkNum, checkCell, push, pop"],
      stack: ["Structured Text", "B&R Automation Studio", "IEC 61131-3"],
      draft: true,
      problem: "Can a PLC, a controller built to run conveyors and valves, solve a Sudoku?",
      approach: "Read the puzzle from a text file, then solve it by backtracking: try a digit, check the row, column and box (checkNum, checkCell), and go back when a cell has no valid digit left.",
      hardest: "Structured Text on a PLC has no recursion, so the backtracking needs its own stack. Every guess pushes a copy of the board and every dead end pops back to the last good one.",
      links: { code: "https://github.com/jhleez1/Structured-Text-ST-language-PLC-Sudoku-Solver" }
    },
    {
      title: "st-tidy",
      year: 2026, category: "Software", featured: true,
      summary: "A parser-based formatter and linter for Structured Text, for B&R and CODESYS projects.",
      details: "Automation Studio has no auto-formatter, so I built one, and it is essentially a small parser. A lexer turns the source into tokens, a block analysis pass matches every IF, CASE, loop and VAR block against its END with a stack, and the formatter and linter work from that structure. It re-indents code, upper-cases keywords and fixes spacing, but never touches comments or strings. It also catches mistakes before they reach the PLC: an END_IF that closes a CASE, a missing semicolon, or \"=\" where \":=\" was meant. I tested it on my Sudoku solver.",
      highlights: ["Lexer → block analysis → formatter and linter", "--check mode for CI; keeps Windows line endings and encodings", "Pure Python with no dependencies, 33 tests"],
      stack: ["Python", "Structured Text", "CLI"],
      draft: true,
      problem: "Automation Studio has no auto-formatter, and mistakes such as an END_IF closing a CASE, a missing semicolon or \"=\" instead of \":=\" are easy to make and only show up later.",
      approach: "Treat it as a parsing problem. A lexer splits the source into tokens (keywords, names, operators, comments, strings). A block analysis pass keeps a stack of open blocks, so every END_IF, END_CASE or END_VAR is matched against what is actually open. The formatter re-indents from that structure, and the linter checks the token stream for the common mistakes.",
      hardest: "Changing the layout without changing the program: comments and strings are never touched, and Windows line endings and file encodings are kept as they were.",
      links: { code: "https://github.com/jhleez1/st-tidy" }
    },
    {
      title: "Conveyor Sorter",
      year: 2026, category: "Automation", featured: true, demo: "factory",
      summary: "A B&R Structured Text program that sorts parts by colour, with a browser simulator.",
      details: "A colour sensor identifies each part, and two pushers knock red and blue parts into their bins. The pushers sit further down the belt, so the program tracks every part by encoder count in a ring buffer and fires a pusher when the belt has carried its part into place. Speed changes and stops can't confuse it. The emergency stop latches until reset. The browser simulator runs a line-for-line port of the same logic, with unit tests.",
      highlights: ["Encoder-based part tracking with fixed-size ring buffers", "IDLE / RUNNING / FAULT state machine; E-STOP latches until Reset", "Same logic runs in the browser, covered by tests"],
      stack: ["Structured Text", "B&R Automation Studio", "JavaScript"],
      draft: true,
      problem: "The colour sensor is at one point on the belt and the pushers are further down, so the program has to know when each part reaches its pusher, even if the belt speeds up, slows down or stops.",
      approach: "Track parts by encoder count instead of time. Each part's position goes into a fixed-size ring buffer, and a pusher fires when the belt has carried that part into place. An IDLE / RUNNING / FAULT state machine runs the line, and the emergency stop latches until Reset.",
      hardest: "Making the tracking independent of belt speed and stops, which is why it counts encoder pulses rather than using timers.",
      links: { code: "https://github.com/jhleez1/conveyor-sorter", demo: "https://jhleez1.github.io/conveyor-sorter/" }
    },
    {
      title: "Space Sim",
      year: 2026, category: "Software", featured: true, demo: "orbits",
      summary: "A solar system simulator with planet facts and live orbits.",
      details: "Interactive simulation of the planets and some stars. Click a body to read about it and watch the orbits play out.",
      highlights: ["Animated orbits for every planet", "Info panel for each planet and star", "Runs in any browser"],
      stack: ["JavaScript", "HTML Canvas", "CSS"],
      draft: true,
      problem: "Show the planets and some stars in a browser, with facts about each one.",
      approach: "Draw the bodies on an HTML canvas and move each planet along an animated orbit. Clicking a body opens its info panel. The orbits are animated paths, not a gravity simulation.",
      next: "Replace the animated orbits with real gravity, then compare Euler, Verlet and RK4 integration by how much the total energy drifts over time.",
      links: { code: "https://github.com/jhleez1/Space-Sim" }
    },
    {
      title: "Traffic Light Controller",
      year: 2026, category: "Automation", demo: "traffic",
      summary: "A junction with a pedestrian crossing, programmed in Siemens STEP 7 STL.",
      details: "A seven-step light sequence with a latched pedestrian request and a night mode with flashing amber, written in STL for an S7-300. To test it without a PLC, I wrote a small S7 CPU emulator in JavaScript that runs the real .awl source scan by scan. The web page shows which lines ran in the last scan, and you can edit the program and reload it. The same controller is also written in Structured Text for comparison.",
      highlights: ["Jump list (JL) and S5 timer step sequencer in STL", "S7 emulator: bit logic, timers, jumps, clock memory", "Tests run the real OB1.awl and check every step and timing"],
      stack: ["STEP 7", "STL", "Structured Text", "JavaScript"],
      links: { code: "https://github.com/jhleez1/traffic-light-controller", demo: "https://jhleez1.github.io/traffic-light-controller/" }
    },
    {
      title: "revise",
      year: 2026, category: "Software",
      summary: "Offline flashcards with spaced repetition and a focus timer, for revising A-levels.",
      details: "A study app that works offline and keeps data on your device. You grade each card Again, Hard, Good or Easy, and a simplified SM-2 algorithm (the one behind Anki) decides when you see it again. It also has a 25/5 focus timer, a streak and a 30-day chart, and comes with A-level Physics and Computer Science decks.",
      highlights: ["Spaced repetition scheduler with unit tests", "Installable, works offline (service worker)", "Paste cards from a spreadsheet; backup and restore"],
      stack: ["JavaScript", "PWA", "HTML", "CSS"],
      links: { code: "https://github.com/jhleez1/revise", demo: "https://jhleez1.github.io/revise/" }
    }
  ],

  // ---- Experience (shown at the top of Journey) ------------------------------
  experience: [
    {
      company: "Tonbridge School CanSat 2027 team",
      role: "Programming consultant",
      place: "Tonbridge School",
      date: "2026–27",
      icon: "code",
      points: ["GPS programming", "3D printed and assembled the base station antenna handle"]
    },
    {
      company: "GIAutomation",
      role: "Work experience",
      place: "Daejeon, Korea",
      date: "2025",
      points: ["Saw PLC control panels and production systems working on site", "Followed engineers through programming and testing", "Learned how I/O lists and electrical drawings connect to the code"]
    }
  ],

  // ---- Journey / timeline (newest first) ------------------------------------
  // type: start | learn | github | work | project
  timeline: [
    { date: "2026", type: "work", title: "Programming consultant for the CanSat 2027 team", place: "Tonbridge School", text: "GPS programming, and a 3D-printed antenna handle for the base station." },
    { date: "2026", type: "project", title: "Built Lemma, an olympiad practice website", place: "Python · Django", text: "69 original problems for BIO, the Perse challenge, BMO and BPhO, with a sandboxed code judge." },
    { date: "2026", type: "project", title: "Space Sim and this portfolio", place: "JavaScript", text: "A solar system simulator with live orbits." },
    { date: "2025", type: "project", title: "Solved Sudoku on a PLC", place: "B&R · Structured Text", text: "Proved a controller built for factories can also solve puzzles." },
    { date: "2025", type: "work", title: "Work experience at GIAutomation", place: "Daejeon, Korea", text: "Saw industrial automation on a real site." },
    { date: "2024", type: "learn", title: "Started Structured Text on B&R", place: "Automation Studio", text: "Moved from STL to the modern IEC 61131-3 language." },
    { date: "2024", type: "github", title: "Joined GitHub", place: "@jhleez1", text: "First commit in July 2024." },
    { date: "2023", type: "learn", title: "Discovered PLCs with Siemens STEP 5 & 7", place: "STL", text: "Learned assembly-style Statement List and fell for automation." },
    { date: "2023", type: "start", title: "Wrote my first programs", place: "Python", text: "Turtle graphics and small games." }
  ],

  // ---- Setup ("uses") -------------------------------------------------------
  setup: [
    { label: "PLC IDE", value: "B&R Automation Studio" },
    { label: "Siemens", value: "SIMATIC Manager / STEP 7" },
    { label: "Editor", value: "VS Code" },
    { label: "Languages", value: "ST, STL, Python, C, JS" },
    { label: "Debugging", value: "VNC Viewer + Watch" },
    { label: "Code lives on", value: "GitHub" }
  ]
};
