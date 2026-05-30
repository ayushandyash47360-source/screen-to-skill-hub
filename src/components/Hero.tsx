import { motion } from "framer-motion";

export function Hero() {
  return (
    <header className="relative pt-32 pb-16 px-6 overflow-hidden">
      {/* soft ceiling light wash on dark blue */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[420px] bg-gradient-to-b from-blue-400/15 via-blue-400/5 to-transparent blur-3xl" />
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-foreground/[0.03] to-transparent" />
      </div>

      <div className="relative max-w-[1300px] mx-auto">
        <div className="relative">
          {/* WOW doodle */}
          <motion.svg
            initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: -10 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewBox="0 0 140 120"
            className="absolute -left-2 md:left-4 top-6 md:top-12 w-24 md:w-32 animate-wiggle"
            aria-hidden
          >
            <path
              d="M70 8 L82 38 L114 32 L92 56 L116 80 L84 74 L78 108 L62 78 L30 96 L46 68 L18 50 L52 50 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
              className="text-ink"
            />
            <text
              x="70"
              y="68"
              textAnchor="middle"
              className="font-hand fill-ink"
              style={{ fontSize: 28, fontWeight: 700 }}
            >
              WOW
            </text>
          </motion.svg>

          {/* Mega headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="display-mega text-[18vw] md:text-[12vw] leading-[0.88] pl-12 md:pl-44 animate-float-slow"
          >
            From Screens
            <br />
            To Real Skills
          </motion.h1>

          {/* Hand-written description + sketch arrow */}
          <div className="mt-10 md:mt-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="font-hand text-2xl md:text-3xl max-w-md leading-snug text-ink/85 md:ml-44"
            >
              A student-built AI lab turning daily screen time into coding,
              design, and creative super-powers
            </motion.p>

            <motion.a
              href="#chat"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="group relative shrink-0"
              aria-label="Try the AI Mentors"
            >
              <svg viewBox="0 0 90 90" className="w-20 md:w-24 text-ink">
                <path
                  d="M10 70 C 30 30, 60 20, 80 30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M80 30 L 66 22 M80 30 L 72 44"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute -bottom-6 right-0 font-hand text-lg text-ink/70 whitespace-nowrap group-hover:text-coral transition-colors">
                try it →
              </span>
            </motion.a>
          </div>
        </div>


        {/* Sourced headline stats — kept, restyled as ticker cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { v: "8h 39m", l: "Daily screen time, US teens 13–18", s: "Common Sense Census 2021" },
            { v: "93%", l: "of US teens use YouTube weekly", s: "Pew Research 2023" },
            { v: "81%", l: "of adolescents not active enough", s: "WHO Global Report 2022" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 + i * 0.08 }}
              className="rounded-2xl border border-foreground/10 bg-card p-6"
            >
              <div className="font-display text-5xl tracking-tight text-coral leading-none">
                {s.v}
              </div>
              <div className="text-sm mt-3 text-foreground/80">{s.l}</div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-3">
                {s.s}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </header>
  );
}
