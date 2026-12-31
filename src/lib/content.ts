import articlesAJson from "./data/articles-a.json";
import articlesBJson from "./data/articles-b.json";
import articlesDaily20261230Json from "./data/articles-daily-2026-12-30.json";
import articlesDaily20261231AJson from "./data/articles-daily-2026-12-31-a.json";
import articlesDaily20261231BJson from "./data/articles-daily-2026-12-31-b.json";
import civilizationsJson from "./data/civilizations.json";
import civilizationsExtraJson from "./data/civilizations-extra.json";
import discoveriesJson from "./data/discoveries.json";
import timelineJson from "./data/timeline.json";
import glossaryJson from "./data/glossary.json";
import peopleJson from "./data/people.json";
import quizJson from "./data/quiz.json";
import periodsJson from "./data/periods.json";
import warsJson from "./data/wars.json";
import placesJson from "./data/places.json";
import sourcesJson from "./data/sources.json";
import todayJson from "./data/today.json";

export type Article = {
  slug: string; title: string; category: string; dek: string; readMins: number;
  era: string; region: string;
  sections: { heading: string; paragraphs: string[]; table?: { caption: string; headers: string[]; rows: string[][]; note?: string } }[];
  faqs: { q: string; a: string }[]; keyTakeaways: string[];
  datePublished?: string;
  thumbnail?: { src: string; alt: string };
  sources?: { label: string; url: string }[];
};
export type Civilization = {
  slug: string; name: string; region: string; period: string;
  startYear: number; endYear: number; summary: string;
  knownFor: string[]; keySites: string[]; legacy: string;
};
export type Discovery = {
  slug: string; title: string; yearFound: string; location: string;
  evidenceStatus: string; dek: string; summary: string;
  significance: string; openQuestions: string[];
};
export type TimelineEvent = {
  slug: string; year: number; yearLabel: string; title: string;
  subject: string; summary: string;
};
export type GlossaryTerm = { slug: string; term: string; definition: string; detail: string; related: string[] };
export type Person = { slug: string; name: string; dates: string; role: string; summary: string; legacy: string };
export type QuizQuestion = { q: string; options: string[]; answer: number; explain: string };
export type Period = {
  slug: string; name: string; span: string; startYear: number; endYear: number;
  overview: string; geography: string; culture: string; scienceTech: string;
  faqs: { q: string; a: string }[];
};
export type War = {
  slug: string; name: string; dates: string; startYear: number; endYear: number;
  category: string; sides: string; summary: string; causes: string[];
  turningPoints: string[]; consequences: string[]; interpretations: string;
};
export type Place = {
  slug: string; name: string; country: string; period: string;
  lat: number; lng: number; summary: string; significance: string; relatedCivilization: string;
};
export type SourceRecord = {
  slug: string; title: string; creator: string; date: string; origin: string;
  language: string; type: string; form: string; provenance: string;
  holdingInstitution: string; access: string; copyright: string;
  summary: string; relatedTopics: string[];
};
export type TodayEntry = {
  month: number; day: number; year: number; yearLabel: string;
  title: string; type: string; summary: string;
};

export const articles = [...(articlesDaily20261231AJson as Article[]), ...(articlesDaily20261231BJson as Article[]), ...(articlesDaily20261230Json as Article[]), ...(articlesAJson as Article[]), ...(articlesBJson as Article[])];
export const civilizations = [...(civilizationsJson as Civilization[]), ...(civilizationsExtraJson as Civilization[])];
export const discoveries = discoveriesJson as Discovery[];
export const timeline = (timelineJson as TimelineEvent[]).slice().sort((a, b) => a.year - b.year);
export const glossary = glossaryJson as GlossaryTerm[];
export const people = peopleJson as Person[];
export const quiz = quizJson as QuizQuestion[];
export const periods = periodsJson as Period[];
export const wars = warsJson as War[];
export const places = placesJson as Place[];
export const sources = sourcesJson as SourceRecord[];
export const todayEntries = todayJson as TodayEntry[];

// Events are the dated timeline records, categorised for the Events section.
export function eventCategory(t: TimelineEvent): string {
  if (t.year < 500) return "ancient";
  if (t.year < 1500) return "medieval";
  return "modern";
}
export function eventType(t: TimelineEvent): string {
  const s = t.subject.toLowerCase();
  if (s.includes("science") || s.includes("discovery")) return "scientific";
  if (s.includes("writing") || s.includes("culture")) return "cultural";
  if (s.includes("empire") || s.includes("civilization")) return "political";
  if (s.includes("archaeology")) return "scientific";
  return "political";
}

// Mysteries: discoveries whose evidence is still open, with PRD evidence labels.
export const mysteryLabel = (d: Discovery): string =>
  d.evidenceStatus === "Debated" ? "Disputed" :
  d.evidenceStatus === "Actively researched" ? "Credible hypothesis" :
  d.evidenceStatus === "Well documented" ? "Verified evidence" : "Verified evidence";
export const mysteries = discoveries.filter((d) => d.evidenceStatus === "Debated" || d.evidenceStatus === "Actively researched");

export const topics = [
  { slug: "writing-and-scripts", name: "Writing and Scripts", desc: "Cuneiform to alphabets: how humanity learned to record itself." },
  { slug: "trade-and-money", name: "Trade and Money", desc: "Silk roads, sea lanes, coinage and the networks between worlds." },
  { slug: "technology-and-invention", name: "Technology and Invention", desc: "Tools, engineering and ideas that changed daily life." },
  { slug: "belief-and-religion", name: "Belief and Religion", desc: "Faiths and institutions in history, treated neutrally." },
  { slug: "power-and-empire", name: "Power and Empire", desc: "How states rose, ruled and fell." },
  { slug: "exploration-and-migration", name: "Exploration and Migration", desc: "Journeys and movements that connected continents." },
  { slug: "daily-life", name: "Daily Life", desc: "Food, homes, work and family in past societies." },
  { slug: "ai-and-the-past", name: "AI and the Past", desc: "How artificial intelligence is changing historical research." },
];

export type LearningPath = {
  slug: string; name: string; desc: string; difficulty: string; hours: string;
  objectives: string[]; modules: { title: string; desc: string }[];
};
const path = (slug: string, name: string, desc: string, difficulty: string, hours: string, objectives: string[], modules: [string, string][]): LearningPath =>
  ({ slug, name, desc, difficulty, hours, objectives, modules: modules.map(([title, d]) => ({ title, desc: d })) });
export const learningPaths: LearningPath[] = [
  path("beginner-history", "Beginner History", "The essential story, from the first cities to today.", "Beginner", "6 to 8 hours",
    ["Place major civilizations and events on a timeline", "Explain how historians know what they know", "Use BCE and CE dates confidently"],
    [["The first cities", "Farming, rivers and the birth of civilization."], ["Empires of antiquity", "Egypt, Persia, Greece, Rome, China and India."], ["The medieval world", "Caliphates, Vikings, castles and universities."], ["The modern age", "Revolutions, industry, world wars and the present."]]),
  path("ancient-civilizations", "Ancient Civilizations", "Egypt, Mesopotamia, Indus, Greece, Rome and beyond.", "Beginner to intermediate", "8 to 10 hours",
    ["Compare river-valley civilizations", "Read a civilization profile critically", "Connect writing systems to state power"],
    [["River valleys", "Egypt, Mesopotamia, Indus and Yellow River."], ["Classical worlds", "Greece, Rome, Persia and Han China."], ["The Americas", "Maya, Aztec and Inca worlds."], ["Collapse and continuity", "Why civilizations end, and what survives."]]),
  path("world-history", "World History", "Connected history across continents.", "Intermediate", "10 to 12 hours",
    ["Trace trade networks across regions", "Compare parallel developments", "Avoid single-region narratives"],
    [["Connected antiquity", "Trade and empire across Eurasia and Africa."], ["The medieval web", "Silk roads, sea lanes and scholarship."], ["Global empires", "Exploration, colonisation and resistance."], ["The contemporary world", "World wars, decolonisation and globalisation."]]),
  path("medieval-history", "Medieval History", "Vikings, caliphates, castles and universities.", "Intermediate", "7 to 9 hours",
    ["Describe the post-Roman world", "Explain the Islamic Golden Age", "Assess the Viking Age beyond the raids"],
    [["After Rome", "Byzantium, caliphates and new kingdoms."], ["Faith and learning", "Universities, monasteries and translation movements."], ["War and society", "Feudalism, crusades and Mongol conquests, objectively."], ["Crisis and change", "Plague, printing and the road to modernity."]]),
  path("modern-history", "Modern History", "Revolutions, industry, world wars and after.", "Intermediate", "8 to 10 hours",
    ["Explain causes of revolutions", "Assess industrialisation and empire", "Understand the world wars and their aftermath"],
    [["Revolutions", "America, France and the idea of rights."], ["Industry and empire", "Factories, railways and colonial rule."], ["World wars", "Causes, course and consequences, soberly."], ["After 1945", "Cold War, decolonisation and the digital age."]]),
  path("historical-research", "Historical Research", "How historians find, judge and cite evidence.", "Intermediate", "5 to 7 hours",
    ["Distinguish primary and secondary sources", "Evaluate provenance and bias", "Cite sources honestly"],
    [["Sources", "What counts as evidence, and what does not."], ["Provenance", "Where a source came from and why it matters."], ["Interpretation", "Why historians disagree in good faith."], ["Writing history", "Argument, citation and admitting uncertainty."]]),
  path("archaeology-basics", "Archaeology Basics", "Excavation, dating and interpretation for beginners.", "Beginner", "5 to 6 hours",
    ["Explain stratigraphy and context", "Compare dating methods", "Read a discovery report critically"],
    [["Finding sites", "Survey, satellites and LiDAR."], ["Excavation", "Layers, context and recording."], ["Dating", "Radiocarbon, tree rings and inscriptions."], ["Interpretation", "From objects to arguments, with limits."]]),
  path("historical-thinking", "Historical Thinking", "Causation, perspective, evidence and argument.", "All levels", "4 to 5 hours",
    ["Separate fact, hypothesis and legend", "Spot anachronism and presentism", "Build an evidence-based argument"],
    [["Evidence labels", "Verified, credible, disputed, legend, speculation."], ["Causation", "Causes, triggers and consequences."], ["Perspective", "Whose account survives, and whose does not."], ["Argument", "Claims matched to the strength of evidence."]]),
];

export const articleBySlug = (s: string) => articles.find((a) => a.slug === s);
export const civilizationBySlug = (s: string) => civilizations.find((c) => c.slug === s);
export const discoveryBySlug = (s: string) => discoveries.find((d) => d.slug === s);
export const timelineBySlug = (s: string) => timeline.find((t) => t.slug === s);
export const glossaryBySlug = (s: string) => glossary.find((g) => g.slug === s);
export const personBySlug = (s: string) => people.find((p) => p.slug === s);
export const periodBySlug = (s: string) => periods.find((p) => p.slug === s);
export const warBySlug = (s: string) => wars.find((w) => w.slug === s);
export const placeBySlug = (s: string) => places.find((p) => p.slug === s);
export const sourceBySlug = (s: string) => sources.find((x) => x.slug === s);
export const pathBySlug = (s: string) => learningPaths.find((p) => p.slug === s);
export const periodForYear = (y: number) => periods.find((p) => y >= p.startYear && y <= p.endYear);

export function yearLabel(y: number): string {
  if (y < 0) return `${Math.abs(y).toLocaleString("en-GB")} BCE`;
  if (y === 0) return "1 BCE / 1 CE";
  return `${y} CE`;
}
