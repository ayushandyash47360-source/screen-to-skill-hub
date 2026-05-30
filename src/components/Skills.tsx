import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Video,
  Palette,
  Sparkles,
  MessageCircle,
  Search,
  ChevronDown,
  ExternalLink,
  CheckCircle2,
  Circle,
} from "lucide-react";

type Module = { title: string; minutes: number; resource: { label: string; url: string } };
type Track = {
  id: string;
  icon: typeof Code2;
  title: string;
  body: string;
  level: string;
  accent: string;
  modules: Module[];
};

const tracks: Track[] = [
  {
    id: "coding",
    icon: Code2,
    title: "Coding",
    body: "Python and JavaScript from zero — build games, bots and tiny apps.",
    level: "Beginner",
    accent: "from-brand-blue/40",
    modules: [
      { title: "Setup: Python on your computer", minutes: 20, resource: { label: "python.org downloads", url: "https://www.python.org/downloads/" } },
      { title: "Variables, types & input", minutes: 30, resource: { label: "W3Schools Python Intro", url: "https://www.w3schools.com/python/python_intro.asp" } },
      { title: "If / else & comparison", minutes: 35, resource: { label: "Python Conditionals", url: "https://www.w3schools.com/python/python_conditions.asp" } },
      { title: "Loops: for and while", minutes: 40, resource: { label: "Python Loops", url: "https://www.w3schools.com/python/python_for_loops.asp" } },
      { title: "Lists, tuples & dictionaries", minutes: 45, resource: { label: "Python Data Structures", url: "https://docs.python.org/3/tutorial/datastructures.html" } },
      { title: "Functions & parameters", minutes: 40, resource: { label: "Python Functions", url: "https://www.w3schools.com/python/python_functions.asp" } },
      { title: "Mini project: Number guessing game", minutes: 60, resource: { label: "Real Python Tutorial", url: "https://realpython.com/python-quiz-application/" } },
      { title: "Working with files", minutes: 45, resource: { label: "Python File I/O", url: "https://www.w3schools.com/python/python_file_handling.asp" } },
      { title: "Intro to JavaScript & the browser", minutes: 30, resource: { label: "MDN JS Basics", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/JavaScript_basics" } },
      { title: "DOM: making buttons do things", minutes: 45, resource: { label: "MDN DOM Intro", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction" } },
      { title: "Mini project: To-do list in JS", minutes: 70, resource: { label: "freeCodeCamp", url: "https://www.freecodecamp.org/news/build-a-todo-list-with-javascript/" } },
      { title: "Capstone: Build your own chatbot CLI", minutes: 90, resource: { label: "Real Python Chatbot", url: "https://realpython.com/build-a-chatbot-python-chatterbot/" } },
    ],
  },
  {
    id: "video",
    icon: Video,
    title: "Video Editing",
    body: "Cinematic storytelling with CapCut, DaVinci and Premiere Pro.",
    level: "Intermediate",
    accent: "from-brand-purple/40",
    modules: [
      { title: "Story basics: hook, middle, payoff", minutes: 25, resource: { label: "StudioBinder Story", url: "https://www.studiobinder.com/blog/what-is-narrative-structure/" } },
      { title: "Tour of CapCut (free)", minutes: 30, resource: { label: "CapCut Help", url: "https://www.capcut.com/tools/desktop-video-editor" } },
      { title: "Cuts, J-cuts and L-cuts", minutes: 35, resource: { label: "Premiere Beginner", url: "https://helpx.adobe.com/premiere-pro/tutorials.html" } },
      { title: "Color correction vs colour grading", minutes: 45, resource: { label: "DaVinci Resolve Training", url: "https://www.blackmagicdesign.com/products/davinciresolve/training" } },
      { title: "Sound design & royalty-free music", minutes: 40, resource: { label: "YouTube Audio Library", url: "https://studio.youtube.com/" } },
      { title: "Titles, captions & motion text", minutes: 35, resource: { label: "Premiere Titles", url: "https://helpx.adobe.com/premiere-pro/using/titles-essential-graphics.html" } },
      { title: "Mini project: 60-second short film", minutes: 90, resource: { label: "No Film School", url: "https://nofilmschool.com/" } },
      { title: "Export settings for YouTube/Reels", minutes: 25, resource: { label: "YouTube Specs", url: "https://support.google.com/youtube/answer/1722171" } },
    ],
  },
  {
    id: "design",
    icon: Palette,
    title: "Graphic Design",
    body: "Figma, colour theory, and visual identity for the digital age.",
    level: "All levels",
    accent: "from-pink-500/40",
    modules: [
      { title: "Sign up for Figma & UI tour", minutes: 20, resource: { label: "Figma Learn", url: "https://help.figma.com/hc/en-us/categories/360002051613-Learn-Figma" } },
      { title: "Colour theory & 60-30-10 rule", minutes: 30, resource: { label: "Interaction Design Foundation", url: "https://www.interaction-design.org/literature/topics/color-theory" } },
      { title: "Typography fundamentals", minutes: 35, resource: { label: "Practical Typography", url: "https://practicaltypography.com/" } },
      { title: "Layout, grids & spacing", minutes: 40, resource: { label: "Figma Layout", url: "https://help.figma.com/hc/en-us/articles/360040451373" } },
      { title: "Components & auto-layout", minutes: 45, resource: { label: "Auto Layout", url: "https://help.figma.com/hc/en-us/articles/5731482952599" } },
      { title: "Designing an Instagram post pack", minutes: 60, resource: { label: "Canva templates", url: "https://www.canva.com/templates/" } },
      { title: "Logo design basics", minutes: 50, resource: { label: "Logo Design Love", url: "https://www.logodesignlove.com/" } },
      { title: "Mini project: Brand kit for your channel", minutes: 75, resource: { label: "Figma Community", url: "https://www.figma.com/community" } },
      { title: "Mockups & presenting your work", minutes: 30, resource: { label: "Mockup World", url: "https://www.mockupworld.co/" } },
      { title: "Capstone: Mini brand identity", minutes: 90, resource: { label: "Figma Tutorial", url: "https://www.figma.com/resource-library/" } },
    ],
  },
  {
    id: "ai",
    icon: Sparkles,
    title: "AI Tools",
    body: "Prompt engineering, AI art, and using LLMs responsibly.",
    level: "Beginner",
    accent: "from-cyan-500/40",
    modules: [
      { title: "What is an LLM? (plain English)", minutes: 20, resource: { label: "Google AI Intro", url: "https://ai.google/discover/" } },
      { title: "Prompt engineering basics", minutes: 35, resource: { label: "OpenAI Prompting Guide", url: "https://platform.openai.com/docs/guides/prompt-engineering" } },
      { title: "Using AI for homework — ethically", minutes: 25, resource: { label: "Common Sense Education", url: "https://www.commonsense.org/education/articles/chatgpt-and-beyond-how-to-handle-ai-in-schools" } },
      { title: "AI image generation hands-on", minutes: 40, resource: { label: "Stable Diffusion Online", url: "https://stablediffusionweb.com/" } },
      { title: "Spotting AI hallucinations", minutes: 30, resource: { label: "MIT Sloan: Hallucinations", url: "https://mitsloanedtech.mit.edu/ai/basics/addressing-ai-hallucinations-and-bias/" } },
      { title: "Build a custom GPT / Gem", minutes: 50, resource: { label: "OpenAI GPTs", url: "https://help.openai.com/en/articles/8554407-gpts" } },
    ],
  },
  {
    id: "comm",
    icon: MessageCircle,
    title: "Communication",
    body: "Public speaking, writing, and presenting your work with clarity.",
    level: "All levels",
    accent: "from-amber-500/30",
    modules: [
      { title: "Beating stage fright", minutes: 25, resource: { label: "TED-Ed", url: "https://ed.ted.com/lessons/the-science-of-stage-fright-and-how-to-overcome-it-mikael-cho" } },
      { title: "Structuring a 5-minute talk", minutes: 30, resource: { label: "Toastmasters Tips", url: "https://www.toastmasters.org/resources/public-speaking-tips" } },
      { title: "Writing clearly: the BLUF method", minutes: 25, resource: { label: "Animalz on Clarity", url: "https://www.animalz.co/" } },
      { title: "Slide design that doesn't bore", minutes: 35, resource: { label: "Presentation Zen", url: "https://www.presentationzen.com/" } },
      { title: "Storytelling with data", minutes: 40, resource: { label: "Storytelling w/ Data", url: "https://www.storytellingwithdata.com/" } },
      { title: "Mini project: Record a 3-min explainer", minutes: 60, resource: { label: "Loom", url: "https://www.loom.com/" } },
      { title: "Q&A and handling tough questions", minutes: 25, resource: { label: "HBR: Q&A", url: "https://hbr.org/2017/10/how-to-handle-difficult-conversations-at-work" } },
      { title: "Capstone: Present this project to class", minutes: 60, resource: { label: "Canva Presentations", url: "https://www.canva.com/presentations/" } },
    ],
  },
  {
    id: "research",
    icon: Search,
    title: "Research Skills",
    body: "Find truth in a sea of data — fact-checking, sourcing, citing.",
    level: "Intermediate",
    accent: "from-emerald-500/30",
    modules: [
      { title: "Google search like a pro (operators)", minutes: 25, resource: { label: "Google Search Operators", url: "https://support.google.com/websearch/answer/2466433" } },
      { title: "Evaluating a source: CRAAP test", minutes: 30, resource: { label: "CSU CRAAP Test", url: "https://library.csuchico.edu/help/source-or-information-good" } },
      { title: "Lateral reading & fact-checking", minutes: 35, resource: { label: "News Literacy Project", url: "https://newslit.org/" } },
      { title: "Finding peer-reviewed articles", minutes: 30, resource: { label: "Google Scholar", url: "https://scholar.google.com/" } },
      { title: "Citation styles: APA & MLA basics", minutes: 35, resource: { label: "Purdue OWL", url: "https://owl.purdue.edu/owl/research_and_citation/resources.html" } },
      { title: "Note-taking systems (Cornell, Zettel)", minutes: 30, resource: { label: "Cornell Notes", url: "https://lsc.cornell.edu/how-to-study/taking-notes/cornell-note-taking-system/" } },
      { title: "Avoiding plagiarism with AI", minutes: 25, resource: { label: "Plagiarism.org", url: "https://www.plagiarism.org/" } },
      { title: "Capstone: 1-page research brief", minutes: 60, resource: { label: "Zotero (free)", url: "https://www.zotero.org/" } },
    ],
  },
];

const STORAGE_KEY = "s2s.completedModules";

export function Skills() {
  const [openTrack, setOpenTrack] = useState<string | null>(null);
  const [completed, setCompleted] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") return {};
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });

  const toggleComplete = (key: string) => {
    setCompleted((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-brand-purple mb-4">
              04 — Skill Tracks
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
              Six tracks. <span className="text-gradient">Real</span> modules.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Click any track to expand its full module list. Tick modules off as
            you go — your progress is saved on this device.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tracks.map((t, i) => {
            const isOpen = openTrack === t.id;
            const doneCount = t.modules.filter((m) => completed[`${t.id}:${m.title}`]).length;
            const totalMin = t.modules.reduce((s, m) => s + m.minutes, 0);
            const pct = Math.round((doneCount / t.modules.length) * 100);
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`group relative glass rounded-3xl overflow-hidden transition-all ${
                  isOpen ? "lg:col-span-3 md:col-span-2" : "hover:-translate-y-1"
                }`}
              >
                <div
                  className={`absolute -top-20 -right-20 size-48 rounded-full bg-gradient-to-br ${t.accent} to-transparent blur-2xl opacity-50 group-hover:opacity-90 transition-opacity pointer-events-none`}
                />
                <button
                  onClick={() => setOpenTrack(isOpen ? null : t.id)}
                  className="relative w-full text-left p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="size-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-brand-purple/40 transition-colors">
                      <t.icon className="size-5 text-brand-purple" />
                    </div>
                    <ChevronDown
                      className={`size-5 text-muted-foreground transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                  <h3 className="font-display text-xl font-semibold mt-6 mb-2">{t.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">{t.body}</p>
                  <div className="flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-widest mb-4">
                    <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-muted-foreground">
                      {t.modules.length} Modules
                    </span>
                    <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-muted-foreground">
                      {Math.round(totalMin / 60)}h {totalMin % 60}m
                    </span>
                    <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-muted-foreground">
                      {t.level}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-blue to-brand-purple transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-2 text-[10px] font-mono text-muted-foreground">
                    {doneCount}/{t.modules.length} complete · {pct}%
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="relative overflow-hidden border-t border-glass-border"
                    >
                      <ol className="p-6 space-y-2">
                        {t.modules.map((m, idx) => {
                          const key = `${t.id}:${m.title}`;
                          const done = !!completed[key];
                          return (
                            <li
                              key={m.title}
                              className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-colors"
                            >
                              <button
                                onClick={() => toggleComplete(key)}
                                className="shrink-1 rounded-full p-0.5 hover:bg-white/10 transition-colors"
                                aria-label={done ? "Mark incomplete" : "Mark complete"}
                              >
                                {done ? (
                                  <CheckCircle2 className="size-5 text-emerald-400" />
                                ) : (
                                  <Circle className="size-5 text-muted-foreground hover:text-brand-purple transition-colors" />
                                )}
                              </button>
                              <div className="text-[10px] font-mono text-muted-foreground w-6 shrink-0">
                                {String(idx + 1).padStart(2, "0")}
                              </div>
                              <div className={`flex-1 min-w-0 ${done ? "line-through opacity-50" : ""}`}>
                                <div className="text-sm font-medium truncate">{m.title}</div>
                                <div className="text-[11px] text-muted-foreground">
                                  {m.minutes} min
                                </div>
                              </div>
                              <a
                                href={m.resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="shrink-0 text-[11px] font-mono inline-flex items-center gap-1 px-3 py-1.5 rounded-full glass hover:bg-white/10 transition-colors btn-glow-subtle"
                              >
                                {m.resource.label}
                                <ExternalLink className="size-3" />
                              </a>
                            </li>
                          );
                        })}
                      </ol>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
