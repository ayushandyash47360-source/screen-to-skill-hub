import { motion } from "framer-motion";
import { Lightbulb, BookOpen, Palette, Rocket } from "lucide-react";

const pillars = [
  {
    icon: Lightbulb,
    title: "Positive Tech",
    body: "Reframe phones and laptops as creative tools, not endless distractions.",
    color: "from-brand-blue/30 to-transparent",
  },
  {
    icon: BookOpen,
    title: "Digital Learning",
    body: "Self-paced paths aligned to the Grade IX–X curriculum — and far beyond.",
    color: "from-brand-purple/30 to-transparent",
  },
  {
    icon: Palette,
    title: "Creativity & Collaboration",
    body: "Build, remix and ship real projects with peers across the country.",
    color: "from-pink-500/25 to-transparent",
  },
  {
    icon: Rocket,
    title: "Skill Development",
    body: "Concrete, portfolio-grade outcomes — not just certificates of completion.",
    color: "from-cyan-500/25 to-transparent",
  },
];

export function Challenge() {
  return (
    <section id="challenge" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-brand-purple mb-4">
            01 — The Challenge
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
            Teenagers spend <span className="text-gradient">7+ hours</span> daily on screens.
            What if even <em className="not-italic text-gradient">half</em> of it built a skill?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="relative group glass rounded-3xl p-7 overflow-hidden hover:bg-white/[0.07] transition-colors"
            >
              <div
                className={`absolute -top-16 -right-16 size-40 rounded-full bg-gradient-radial ${p.color} blur-2xl opacity-60 group-hover:opacity-100 transition-opacity`}
              />
              <div className="relative">
                <div className="size-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
                  <p.icon className="size-5 text-brand-purple" />
                </div>
                <div className="text-xs font-mono text-muted-foreground mb-2">
                  0{i + 1}
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
