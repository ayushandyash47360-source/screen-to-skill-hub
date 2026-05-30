import { motion } from "framer-motion";

const team = [
  { name: "Ayush Singh", role: "Lead Architect", initials: "AS" },
  { name: "Ashish", role: "AI Strategist", initials: "A" },
  { name: "Alabhya", role: "Design Lead", initials: "A" },
  { name: "Nikul", role: "Curriculum & Outreach", initials: "N" },
];

const gradients = [
  "from-brand-blue/40 to-brand-purple/40",
  "from-brand-purple/40 to-pink-500/30",
  "from-cyan-500/30 to-brand-blue/40",
  "from-pink-500/30 to-brand-purple/40",
];

export function Team() {
  return (
    <section id="team" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-brand-purple mb-4">
            06 — Team
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
            Built by students. <span className="text-gradient">For students.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass rounded-3xl p-6 text-center hover:-translate-y-1 transition-transform"
            >
              <div
                className={`relative mx-auto mb-5 size-24 rounded-2xl bg-gradient-to-br ${gradients[i]} flex items-center justify-center font-display text-2xl font-bold text-[#c8d0e0] border border-glass-border`}
              >
                <span>{m.initials}</span>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="font-display font-semibold">{m.name}</div>
              <div className="text-xs text-muted-foreground font-mono mt-1">
                {m.role}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
