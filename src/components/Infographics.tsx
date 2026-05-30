import { motion } from "framer-motion";
import { ShieldCheck, HeartPulse, BrainCircuit } from "lucide-react";

const cards = [
  {
    icon: ShieldCheck,
    title: "Responsible Technology",
    body: "Privacy, digital footprint and ethical AI — the rules of citizenship for the next century.",
    stats: [
      { k: "Avg. apps that share data with 3rd parties", v: "8 in 10" },
      { k: "Records exposed in breaches (2023)", v: "8.2B" },
    ],
    source: "ITRC Data Breach Report 2023 · Mozilla *Privacy Not Included*",
    accent: "from-brand-blue/30 to-transparent",
  },
  {
    icon: HeartPulse,
    title: "Healthy Screen Habits",
    body: "Posture, blue-light and deep-work blocks. Small habits compound into a healthy mind.",
    stats: [
      { k: "20-20-20 eye-rest rule", v: "Every 20 min" },
      { k: "Teens not getting enough sleep", v: "77%" },
    ],
    source: "American Academy of Ophthalmology · CDC YRBS 2023",
    accent: "from-pink-500/25 to-transparent",
  },
  {
    icon: BrainCircuit,
    title: "AI in Education",
    body: "Use generative AI as a tutor — without losing the critical thinking that makes you you.",
    stats: [
      { k: "US teens who've used ChatGPT for schoolwork", v: "26%" },
      { k: "Teachers who say AI improved teaching", v: "60%" },
    ],
    source: "Pew Research 2024 · EdWeek Research Center 2024",
    accent: "from-brand-purple/30 to-transparent",
  },
];

export function Infographics() {
  return (
    <section className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-brand-purple mb-4">
            05 — Knowledge Cards
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
            The <span className="text-gradient">why</span> behind the work.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="relative glass rounded-[2rem] p-8 overflow-hidden flex flex-col"
            >
              <div
                className={`absolute -bottom-20 -left-20 size-56 rounded-full bg-gradient-to-tr ${c.accent} blur-2xl`}
              />
              <div className="relative flex-1">
                <div className="size-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                  <c.icon className="size-5 text-brand-purple" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-7">
                  {c.body}
                </p>
                <div className="space-y-3 pt-5 border-t border-glass-border">
                  {c.stats.map((s) => (
                    <div key={s.k} className="flex justify-between items-baseline gap-3">
                      <span className="text-xs text-muted-foreground">{s.k}</span>
                      <span className="font-display text-lg font-semibold text-gradient whitespace-nowrap">
                        {s.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-6">
                {c.source}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
