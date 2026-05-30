import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useServerFn } from "@tanstack/react-start";
import { Send, Sparkles, Code2, Box, Loader2 } from "lucide-react";
import { chatWithBot } from "@/lib/chat.functions";

type BotId = "general" | "python" | "blender";
type Msg = { role: "user" | "assistant"; content: string };

const BOTS: Record<
  BotId,
  { label: string; tagline: string; icon: typeof Sparkles; greeting: string; suggestions: string[] }
> = {
  general: {
    label: "Skill Guide",
    tagline: "Study tips · focus · skill discovery",
    icon: Sparkles,
    greeting:
      "Hi! I'm Skill Guide. Ask me about study habits, focus, time management or which skill to learn next.",
    suggestions: [
      "How do I beat procrastination?",
      "Plan my study week",
      "Healthy screen-time habits",
      "Which skill should I learn first?",
    ],
  },
  python: {
    label: "PyMentor",
    tagline: "Python coding tutor for teens",
    icon: Code2,
    greeting:
      "Hey! I'm PyMentor. Ask me anything about Python — syntax, loops, functions, projects, or debugging.",
    suggestions: [
      "Explain for vs while loops",
      "Build a simple calculator",
      "What is a list comprehension?",
      "Debug: IndentationError",
    ],
  },
  blender: {
    label: "BlendMaster",
    tagline: "Blender 3D modelling & animation",
    icon: Box,
    greeting:
      "Hello! I'm BlendMaster. Ask me about modelling, shading, lighting, sculpting or animating in Blender.",
    suggestions: [
      "How do I add a subdivision modifier?",
      "Make a glass material",
      "Beginner sculpting workflow",
      "Set up a 3-point light rig",
    ],
  },
};

export function Chatbot() {
  const callChat = useServerFn(chatWithBot);
  const [bot, setBot] = useState<BotId>("general");
  const [conversations, setConversations] = useState<Record<BotId, Msg[]>>({
    general: [],
    python: [],
    blender: [],
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const messages = conversations[bot];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, bot, loading]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: trimmed }];
    setConversations((c) => ({ ...c, [bot]: next }));
    setInput("");
    setLoading(true);
    try {
      const { reply } = await callChat({ data: { bot, messages: next } });
      setConversations((c) => ({
        ...c,
        [bot]: [...next, { role: "assistant", content: reply }],
      }));
    } catch (err) {
      setConversations((c) => ({
        ...c,
        [bot]: [
          ...next,
          {
            role: "assistant",
            content:
              "Sorry — I couldn't reach the model just now. Please try again in a few seconds.",
          },
        ],
      }));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const Active = BOTS[bot];

  return (
    <section id="chat" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-brand-purple mb-4">
            02 — AI Mentors
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance mb-6">
            Three <span className="text-gradient">specialised</span> AI mentors.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
            Pick a mentor below. Each one is tuned for a specific skill —
            general study help, Python coding, or Blender 3D — and powered by a
            real language model.
          </p>

          <div className="space-y-3">
            {(Object.keys(BOTS) as BotId[]).map((id) => {
              const B = BOTS[id];
              const active = id === bot;
              return (
                <button
                  key={id}
                  onClick={() => setBot(id)}
                  className={`w-full text-left flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                    active
                      ? "bg-gradient-to-r from-brand-blue/15 to-brand-purple/15 border-brand-purple/50 glow-purple"
                      : "glass hover:bg-white/[0.06]"
                  }`}
                >
                    <div
                    className={`size-11 rounded-xl flex items-center justify-center shrink-0 ${
                      active
                        ? "bg-gradient-to-br from-brand-blue to-brand-purple text-[#c8d0e0]"
                        : "bg-white/5 border border-white/10 text-brand-purple"
                    }`}
                  >
                    <B.icon className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold">{B.label}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      {B.tagline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl overflow-hidden flex flex-col h-[600px] glow-purple"
        >
          <div className="px-5 py-4 border-b border-glass-border flex items-center justify-between bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center">
                <Active.icon className="size-4 text-[#c8d0e0]" />
              </div>
              <div>
                <div className="text-sm font-semibold">{Active.label}</div>
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <div className="size-1.5 rounded-full bg-emerald-400" /> Live
                </div>
              </div>
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              gemini-2.5-flash
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.length === 0 && (
              <div className="flex">
                <div className="max-w-[82%] px-4 py-3 rounded-2xl rounded-tl-sm glass text-sm leading-relaxed">
                  {Active.greeting}
                </div>
              </div>
            )}
            <AnimatePresence initial={false}>
              {messages.map((m, i) => (
                <motion.div
                  key={`${bot}-${i}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[82%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-gradient-to-br from-brand-blue to-brand-purple text-[#c8d0e0] rounded-tr-sm"
                        : "glass rounded-tl-sm"
                    }`}
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {loading && (
              <div className="flex">
                <div className="px-4 py-3 rounded-2xl rounded-tl-sm glass text-sm flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="size-3.5 animate-spin" /> Thinking…
                </div>
              </div>
            )}
          </div>

          {messages.length === 0 && (
            <div className="px-5 pb-3 flex flex-wrap gap-2">
              {Active.suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-xs px-3 py-1.5 rounded-full glass hover:bg-white/10 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="p-4 border-t border-glass-border flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder={`Ask ${Active.label}…`}
              className="flex-1 bg-white/5 border border-glass-border rounded-full px-5 py-3 text-sm focus:outline-none focus:border-brand-purple/60 transition-colors disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="size-11 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-[#c8d0e0] hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 btn-glow"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
