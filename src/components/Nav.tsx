import { motion } from "framer-motion";
import { Menu } from "lucide-react";

const links = [
  { label: "Challenge", href: "#challenge" },
  { label: "AI Mentor", href: "#chat" },
  { label: "Insights", href: "#insights" },
  { label: "Skills", href: "#skills" },
  { label: "Team", href: "#team" },
];

export function Nav() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 px-6 py-5"
    >
      <div className="max-w-[1300px] mx-auto flex items-center justify-between">
        <a href="#" className="flex items-baseline gap-1">
          <span className="font-display text-2xl tracking-tight text-ink">
            screen2skill
          </span>
          <span className="text-coral text-xl leading-none">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-foreground/70">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-coral transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            aria-label="Menu"
            className="md:hidden size-10 rounded-full bg-foreground/10 text-foreground flex items-center justify-center border border-foreground/20 btn-glow-subtle"
          >
            <Menu className="size-4" />
          </button>
          <a
            href="#chat"
            className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-foreground/90 transition-colors btn-glow"
          >
            Try Mentor
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
