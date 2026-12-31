// Single brand config: rename the platform here only. Final brand and domain
// are pending from the owner; "History / AI Discovery" is the working name.
export const site = {
  name: "History / AI Discovery",
  headline: "Discover the Past. Understand the Present. Explore What Comes Next.",
  tagline: "Your Gateway to the Entire Story of Human History",
  brandTagline: "Discover the Past. Understand the Present.",
  description:
    "A digital museum, premium publication, interactive atlas, research library and AI knowledge engine for the entire story of human history: civilizations, events, people, wars, places, archaeology, discoveries, mysteries and primary sources, with evidence labelled on every claim.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://history-ai-discovery.vercel.app",
  email: "",
  lastUpdated: "31 December 2026",
};

export type Sub = { slug: string; name: string; desc: string };
export type Section = { slug: string; name: string; tagline: string; desc: string; subs: Sub[] };
const sub = (slug: string, name: string, desc: string): Sub => ({ slug, name, desc });

export const sections: Section[] = [
  { slug: "history", name: "Explore History", tagline: "The whole story, organised",
    desc: "Start anywhere: by period, civilization, event, person, place or theme. Every path leads into the same connected knowledge graph.",
    subs: [
      sub("periods", "History by Period", "Eight periods from prehistory to contemporary history."),
      sub("themes", "History by Theme", "Writing, trade, technology, belief and power across time."),
      sub("regions", "History by Region", "The past organised by where it happened."),
      sub("stories", "Historical Stories", "Narrative articles that bring turning points to life."),
    ] },
  { slug: "periods", name: "Periods", tagline: "Eight ages of humanity",
    desc: "Prehistory to contemporary history: each period with overview, timeline, civilizations, events, people, geography, culture and science.",
    subs: [] },
  { slug: "civilizations", name: "Civilizations", tagline: "Whole worlds, mapped and compared",
    desc: "Fifteen great civilizations profiled in depth: geography, rulers, beliefs, writing, architecture, science, trade, decline and legacy.",
    subs: [] },
  { slug: "events", name: "Events", tagline: "Turning points, dated and evidenced",
    desc: "Major historical events with date, context, causes, people, chronology, consequences and interpretations.",
    subs: [
      sub("ancient", "Ancient Events", "Events of the ancient and classical world."),
      sub("medieval", "Medieval Events", "Events of the middle ages."),
      sub("modern", "Modern Events", "Events from the early modern period to today."),
      sub("political", "Political Events", "Empires rising, falling and changing hands."),
      sub("scientific", "Scientific Events", "Discoveries that changed what humanity knows."),
      sub("cultural", "Cultural Events", "Writing, art, religion and ideas in motion."),
      sub("economic", "Economic Events", "Trade, money and the systems between them."),
      sub("religious-history", "Religious History", "Faiths, institutions and their historical impact, treated neutrally."),
      sub("exploration", "Exploration", "Journeys that redrew the map of the known world."),
    ] },
  { slug: "people", name: "People", tagline: "Lives behind the turning points",
    desc: "Well-documented historical figures only: rulers, scholars, explorers, artists and reformers, with disputed claims labelled.",
    subs: [
      sub("rulers", "Rulers", "Pharaohs, kings, queens and emperors."),
      sub("emperors", "Emperors", "The men and women who ruled empires."),
      sub("kings-and-queens", "Kings and Queens", "Monarchs who bent history."),
      sub("political-leaders", "Political Leaders", "Statesmen, reformers and revolutionaries."),
      sub("military-leaders", "Military Leaders", "Commanders studied objectively, without glorification."),
      sub("philosophers", "Philosophers", "Thinkers whose ideas outlived their empires."),
      sub("scientists", "Scientists", "Observers and experimenters who changed knowledge."),
      sub("inventors", "Inventors", "Makers of tools that changed daily life."),
      sub("explorers", "Explorers", "Travellers who connected distant worlds."),
      sub("writers", "Writers", "Chroniclers, poets and historians."),
      sub("artists", "Artists", "Makers whose work still speaks."),
      sub("reformers", "Reformers", "People who changed laws, faiths and societies."),
    ] },
  { slug: "wars", name: "Wars & Conflicts", tagline: "Studied objectively, never glorified",
    desc: "Wars and conflicts examined through causes, turning points, consequences and historical interpretation.",
    subs: [
      sub("ancient", "Ancient Wars", "Wars of antiquity and the classical world."),
      sub("medieval", "Medieval Wars", "Wars of the middle ages."),
      sub("early-modern", "Early Modern Wars", "Gunpowder, empire and confessional conflict."),
      sub("modern", "Modern Wars", "Industrial-age warfare and its consequences."),
      sub("world-wars", "World Wars", "The two global conflicts of the twentieth century."),
      sub("civil-wars", "Civil Wars", "Nations divided against themselves."),
      sub("independence-wars", "Independence Wars", "Struggles for self-rule across continents."),
      sub("regional-conflicts", "Regional Conflicts", "Localised wars with global echoes."),
    ] },
  { slug: "revolutions", name: "Revolutions", tagline: "When the old order broke",
    desc: "Political, scientific and industrial revolutions: causes, chronology, consequences and debate.",
    subs: [] },
  { slug: "places", name: "Places", tagline: "Where history happened",
    desc: "Historic places with approximate map locations, period context and significance: pyramids, lost cities, battlefields and sacred sites.",
    subs: [] },
  { slug: "archaeology", name: "Archaeology", tagline: "Reading the ground like a document",
    desc: "Sites, artefacts, excavations, manuscripts and the methods, from stratigraphy to LiDAR, that recover the physical past.",
    subs: [
      sub("archaeological-sites", "Archaeological Sites", "The great dig sites of the world."),
      sub("ancient-artifacts", "Ancient Artifacts", "Objects that carry evidence across millennia."),
      sub("excavations", "Excavations", "How digging works and what it proves."),
      sub("ancient-manuscripts", "Ancient Manuscripts", "Scrolls, codices and the texts inside them."),
      sub("inscriptions", "Inscriptions", "Writing carved, stamped and painted on the world."),
      sub("lost-cities", "Lost Cities", "Cities that vanished and were found again."),
      sub("ancient-technology", "Ancient Technology", "Engineering and invention in the ancient world."),
      sub("historical-discoveries", "Historical Discoveries", "Finds that changed the record."),
    ] },
  { slug: "discoveries", name: "Discoveries", tagline: "Finds that changed what we know",
    desc: "The great discoveries of archaeology and history, each with evidence status, dating, interpretations and open questions.",
    subs: [] },
  { slug: "mysteries", name: "Historical Mysteries", tagline: "Evidence first, mystery second",
    desc: "Unsolved questions with honest labels: verified evidence, credible hypothesis, disputed, legend or unsupported speculation. No manufactured mystery.",
    subs: [
      sub("lost-civilizations", "Lost Civilizations", "Societies known mainly from what they left behind."),
      sub("unsolved-historical-questions", "Unsolved Questions", "Genuine open problems in historical research."),
      sub("ancient-engineering", "Ancient Engineering", "How was it built? Evidence-based answers."),
      sub("historical-artifacts", "Mysterious Artifacts", "Objects whose purpose is still argued over."),
      sub("lost-manuscripts", "Lost Manuscripts", "Texts that survive unread, or not at all."),
      sub("historical-legends", "Historical Legends", "Legends examined against the evidence."),
    ] },
  { slug: "timelines", name: "Timelines", tagline: "Twelve thousand years on one line",
    desc: "Horizontal and vertical timelines with zoom, filters by period, civilization, region and type, and parallel events across regions.",
    subs: [] },
  { slug: "ai-discovery", name: "AI Discovery", tagline: "The AI knowledge engine",
    desc: "Ask History AI, compare civilizations, generate timelines, explore the knowledge graph and map, and trace people connections. Honest retrieval over curated records until an AI provider key is connected.",
    subs: [
      sub("ask", "Ask History AI", "Structured answers with citations to site records."),
      sub("explain", "Explain History", "Any topic explained at the depth you choose."),
      sub("compare", "Compare History", "Side-by-side structured comparison."),
      sub("timeline-generator", "Timeline Generator", "Build a filtered timeline for any subject."),
      sub("historical-context", "Historical Context", "What else was happening at the same time?"),
      sub("source-explorer", "Source Explorer", "Search primary sources and research records."),
      sub("map-explorer", "Map Explorer", "Places, sites and events on an approximate map."),
      sub("people-connections", "People Connections", "Who knew, fought, succeeded or influenced whom."),
      sub("civilization-explorer", "Civilization Explorer", "Compare and connect civilizations."),
      sub("knowledge-graph", "Knowledge Graph", "The connected web of people, events, places and discoveries."),
      sub("research-assistant", "Research Assistant", "Guided research over the library, with citations."),
    ] },
  { slug: "research-library", name: "Research Library", tagline: "Sources, records and references",
    desc: "Searchable research records: primary sources with provenance, holding institution, access and copyright status, plus glossaries and references.",
    subs: [] },
  { slug: "primary-sources", name: "Primary Sources", tagline: "Evidence in its original form",
    desc: "Real, well-known primary sources with honest metadata. Summaries and provenance only, no copyrighted text reproduction.",
    subs: [] },
  { slug: "compare", name: "Compare History", tagline: "Side by side, structured",
    desc: "Compare civilizations, empires, people, wars and periods across background, geography, politics, culture, technology and influence.",
    subs: [] },
  { slug: "topics", name: "Topics", tagline: "Themes across all of history",
    desc: "Writing, trade, technology, belief, power, exploration and daily life, traced across periods and civilizations.",
    subs: [] },
  { slug: "learning", name: "Learn", tagline: "Structured paths into history",
    desc: "Learning paths with objectives, difficulty, modules, articles, timelines and quizzes. Local progress tracking, no accreditation claimed.",
    subs: [
      sub("beginner-history", "Beginner History", "The essential story, from the first cities to today."),
      sub("ancient-civilizations", "Ancient Civilizations", "Egypt, Mesopotamia, Indus, Greece, Rome and beyond."),
      sub("world-history", "World History", "Connected history across continents."),
      sub("medieval-history", "Medieval History", "Vikings, caliphates, castles and universities."),
      sub("modern-history", "Modern History", "Revolutions, industry, world wars and after."),
      sub("historical-research", "Historical Research", "How historians find, judge and cite evidence."),
      sub("archaeology-basics", "Archaeology Basics", "Excavation, dating and interpretation for beginners."),
      sub("historical-thinking", "Historical Thinking", "Causation, perspective, evidence and argument."),
    ] },
  { slug: "glossary", name: "Glossary", tagline: "Terms, defined plainly",
    desc: "Archaeology, history and AI-method terms with definitions, detail and related terms.",
    subs: [] },
  { slug: "resources", name: "Resources", tagline: "Tools and references",
    desc: "Timeline tools, date helpers, quiz, search and reference pages for students, teachers and researchers.",
    subs: [] },
];

export const sectionBySlug = (s: string) => sections.find((x) => x.slug === s);

export type NavItem = { label: string; href: string; desc: string; groups: { heading: string; links: { label: string; href: string; desc?: string }[] }[]; featured?: { label: string; href: string; desc: string } };
const L = (label: string, href: string, desc?: string) => ({ label, href, desc });

export const nav: NavItem[] = [
  { label: "Home", href: "/", desc: "The gateway to the entire story of human history.", groups: [
    { heading: "Start here", links: [L("Today in History", "/today-in-history/"), L("Explore History", "/history/"), L("Ask History AI", "/ai-discovery/ask/"), L("Full Timeline", "/timelines/")] },
  ], featured: { label: "Today in History", href: "/today-in-history/", desc: "What happened on this date, across the centuries." } },
  { label: "Explore History", href: "/history/", desc: "Periods, themes, regions and stories.", groups: [
    { heading: "By period", links: [L("Prehistory", "/periods/prehistory/"), L("Ancient History", "/periods/ancient-history/"), L("Classical Antiquity", "/periods/classical-antiquity/"), L("Middle Ages", "/periods/middle-ages/"), L("Modern History", "/periods/modern-history/"), L("All Periods", "/periods/")] },
    { heading: "By theme", links: [L("Topics", "/topics/"), L("Historical Stories", "/history/stories/"), L("Archaeology", "/archaeology/"), L("Mysteries", "/mysteries/")] },
  ] },
  { label: "Civilizations", href: "/civilizations/", desc: "Fifteen civilizations profiled in depth.", groups: [
    { heading: "Ancient world", links: [L("Ancient Egypt", "/civilizations/ancient-egypt/"), L("Mesopotamia", "/civilizations/mesopotamia/"), L("Indus Valley", "/civilizations/indus-valley/"), L("Ancient Greece", "/civilizations/ancient-greece/"), L("Roman Civilization", "/civilizations/roman-civilization/"), L("Ancient China", "/civilizations/ancient-china/")] },
    { heading: "Empires and worlds", links: [L("Persian Empire", "/civilizations/persian-empire/"), L("Maya Civilization", "/civilizations/maya-civilization/"), L("Inca Civilization", "/civilizations/inca-civilization/"), L("Mongol Empire", "/civilizations/mongol-empire/"), L("Ottoman Empire", "/civilizations/ottoman-empire/"), L("All Civilizations", "/civilizations/")] },
  ], featured: { label: "Compare Civilizations", href: "/compare/", desc: "Structured side-by-side comparison." } },
  { label: "Events", href: "/events/", desc: "Turning points, dated and evidenced.", groups: [
    { heading: "By era", links: [L("Ancient Events", "/events/ancient/"), L("Medieval Events", "/events/medieval/"), L("Modern Events", "/events/modern/")] },
    { heading: "By type", links: [L("Political", "/events/political/"), L("Scientific", "/events/scientific/"), L("Cultural", "/events/cultural/"), L("Exploration", "/events/exploration/"), L("Revolutions", "/revolutions/")] },
  ] },
  { label: "People", href: "/people/", desc: "Well-documented lives only.", groups: [
    { heading: "By role", links: [L("Rulers", "/people/rulers/"), L("Emperors", "/people/emperors/"), L("Philosophers", "/people/philosophers/"), L("Scientists", "/people/scientists/"), L("Explorers", "/people/explorers/"), L("Reformers", "/people/reformers/")] },
    { heading: "Explore", links: [L("All People", "/people/"), L("People Connections", "/ai-discovery/people-connections/"), L("Knowledge Graph", "/ai-discovery/knowledge-graph/")] },
  ] },
  { label: "Wars & Conflicts", href: "/wars/", desc: "Objective history, never glorified.", groups: [
    { heading: "By era", links: [L("Ancient Wars", "/wars/ancient/"), L("Medieval Wars", "/wars/medieval/"), L("Early Modern Wars", "/wars/early-modern/"), L("Modern Wars", "/wars/modern/")] },
    { heading: "By type", links: [L("World Wars", "/wars/world-wars/"), L("Civil Wars", "/wars/civil-wars/"), L("Independence Wars", "/wars/independence-wars/"), L("Regional Conflicts", "/wars/regional-conflicts/")] },
  ] },
  { label: "Places", href: "/places/", desc: "Where history happened.", groups: [
    { heading: "Explore places", links: [L("All Places", "/places/"), L("Map Explorer", "/ai-discovery/map-explorer/"), L("Archaeological Sites", "/archaeology/archaeological-sites/"), L("Lost Cities", "/archaeology/lost-cities/")] },
  ], featured: { label: "Map Explorer", href: "/ai-discovery/map-explorer/", desc: "Sites and places on an approximate historical map." } },
  { label: "Discoveries", href: "/discoveries/", desc: "Finds with evidence status.", groups: [
    { heading: "Discoveries", links: [L("All Discoveries", "/discoveries/"), L("Archaeology", "/archaeology/"), L("Ancient Manuscripts", "/archaeology/ancient-manuscripts/"), L("Historical Mysteries", "/mysteries/")] },
  ], featured: { label: "Discovery Explorer", href: "/discoveries/", desc: "Filter finds by evidence status." } },
  { label: "AI Discovery", href: "/ai-discovery/", desc: "The AI knowledge engine.", groups: [
    { heading: "Ask and explain", links: [L("Ask History AI", "/ai-discovery/ask/"), L("Explain History", "/ai-discovery/explain/"), L("Historical Context", "/ai-discovery/historical-context/"), L("Research Assistant", "/ai-discovery/research-assistant/")] },
    { heading: "Explore", links: [L("Compare History", "/compare/"), L("Timeline Generator", "/ai-discovery/timeline-generator/"), L("Knowledge Graph", "/ai-discovery/knowledge-graph/"), L("Map Explorer", "/ai-discovery/map-explorer/"), L("Source Explorer", "/ai-discovery/source-explorer/"), L("Civilization Explorer", "/ai-discovery/civilization-explorer/")] },
  ], featured: { label: "Ask History AI", href: "/ai-discovery/ask/", desc: "Structured answers with citations to curated records." } },
  { label: "Timelines", href: "/timelines/", desc: "Zoom, filter, compare regions.", groups: [
    { heading: "Timelines", links: [L("Full Timeline", "/timelines/"), L("Timeline Generator", "/ai-discovery/timeline-generator/"), L("Today in History", "/today-in-history/"), L("Periods", "/periods/")] },
  ] },
  { label: "Research Library", href: "/research-library/", desc: "Primary sources and records.", groups: [
    { heading: "Library", links: [L("Research Library", "/research-library/"), L("Primary Sources", "/primary-sources/"), L("Source Explorer", "/ai-discovery/source-explorer/"), L("Glossary", "/glossary/"), L("Resources", "/resources/")] },
  ] },
  { label: "Learn", href: "/learning/", desc: "Paths, modules and quizzes.", groups: [
    { heading: "Learning paths", links: [L("Beginner History", "/learning/beginner-history/"), L("Ancient Civilizations", "/learning/ancient-civilizations/"), L("World History", "/learning/world-history/"), L("Archaeology Basics", "/learning/archaeology-basics/"), L("Historical Thinking", "/learning/historical-thinking/"), L("All Paths", "/learning/")] },
  ] },
];

export type CorePage = { slug: string; title: string; desc: string; body: string[] };
export const corePages: CorePage[] = [
  { slug: "about", title: "About", desc: "What History / AI Discovery is: digital museum, publication, atlas, library and AI knowledge engine.",
    body: [
      "History / AI Discovery is an independent platform for the entire story of human history. It combines a digital museum, a premium publication, an interactive atlas, a research library and an AI knowledge engine in one connected system.",
      "We are not a museum, university or official authority, and we do not present ourselves as one. Our job is explanation with evidence: clear accounts of well-established history, debated points labelled as debated, and evidence status shown on discoveries and mysteries.",
      "The working name and domain are temporary. The platform is built so the brand can change in one configuration file without touching content or URLs.",
    ] },
  { slug: "contact", title: "Contact", desc: "How to reach the editorial team.",
    body: ["A public contact email will be added when the final brand and domain are confirmed. Until then, this page is intentionally honest rather than decorated with an address nobody monitors."] },
  { slug: "editorial-policy", title: "Editorial Policy", desc: "How we choose topics, check facts and label uncertainty.",
    body: [
      "We publish well-established historical facts and clearly hedge points where scholarship is genuinely divided. Approximate dates are marked c. (circa). Discoveries carry an evidence status, and mysteries carry labels separating verified evidence, credible hypothesis, disputed claims, legend and unsupported speculation.",
      "We never invent statistics, quotations, citations, authors or credentials. Wars are covered objectively, without glorifying violence. Religious history is treated neutrally and descriptively.",
      "AI-assisted answers are retrieval over our curated records with citations until an AI provider is connected. A model output is never presented as proof.",
    ] },
  { slug: "research-standards", title: "Research Standards", desc: "Source verification, editorial workflow and fact checking.",
    body: [
      "Editorial workflow: Research, Source Verification, Draft, Historical Review, Editorial Review, SEO and Accessibility check, Approval, Publication, then ongoing Fact Checking as new evidence appears.",
      "Primary source records carry creator, date, origin, language, provenance, holding institution, access and copyright status. We summarise sources; we do not reproduce copyrighted text or invent holdings.",
      "Corrections are part of the method. When evidence changes a date or interpretation, we update and say what changed.",
    ] },
  { slug: "privacy-policy", title: "Privacy Policy", desc: "What data this site collects and why.",
    body: [
      "Reading this site does not require an account. Bookmarks, reading lists, quiz answers and learning progress are stored locally in your browser, not on our servers.",
      "Analytics and newsletter services are not yet connected. If they are added, this policy will name the provider and what it collects before they go live.",
    ] },
  { slug: "terms", title: "Terms of Use", desc: "The terms for reading and reusing this platform.",
    body: [
      "Content is provided for education and general information. Historical interpretation changes as evidence grows; nothing here replaces primary sources or specialist scholarship.",
      "You may link to any page. Please do not republish articles wholesale without permission.",
    ] },
  { slug: "cookie-policy", title: "Cookie Policy", desc: "Cookies and local storage on this site.",
    body: [
      "This site sets no advertising or tracking cookies. Local storage is used only for your own bookmarks, reading progress and quiz state, on your device.",
      "If analytics is connected later, this policy will be updated first and consent handled as required.",
    ] },
  { slug: "copyright", title: "Copyright & Attribution", desc: "Ownership, attribution and source rights.",
    body: [
      "Original text, design and data compilations on this platform belong to its publisher. Historical facts themselves are not owned by anyone; our expression and structure are.",
      "Primary source records describe real artefacts and documents held by the institutions named. Those institutions retain all rights in their collections and images.",
    ] },
  { slug: "accessibility", title: "Accessibility", desc: "Our WCAG 2.2 AA target and how to report barriers.",
    body: [
      "We design toward WCAG 2.2 AA: semantic headings, keyboard-operable menus and tools, visible focus, text alternatives for maps and timelines, and reduced-motion support.",
      "If you find a barrier, the contact page explains the current honest route to reach us once the final brand email is live.",
    ] },
  { slug: "newsletter", title: "Newsletter", desc: "The discovery briefing, and its honest current status.",
    body: [
      "A newsletter is planned: one short briefing on new discoveries, AI-and-history research and timeline additions. The email provider is not connected yet, so there is no signup form pretending to work.",
      "When the provider is connected, this page will carry the real form and the privacy details that go with it.",
    ] },
  { slug: "saved", title: "Saved & Reading Lists", desc: "Your bookmarks and progress, stored on this device.",
    body: [
      "Guest-first by design: bookmarks, reading lists and learning progress live in your browser local storage. No account is needed, and nothing is sent to a server.",
      "Account sync is architected but pending an auth provider; when it arrives, saved items will be able to follow you across devices.",
    ] },
];
