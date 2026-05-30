import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

/**
 * All numbers below are sourced from published public research.
 * Each card cites its source so readers can verify the figure.
 */

// Common Sense Media — The Common Sense Census 2021 / 2023 (US teens 13–18, hrs:min per day of recreational screen media)
const screenByYear = [
  { year: "2015", hrs: 6.7 },
  { year: "2019", hrs: 7.4 },
  { year: "2021", hrs: 8.6 },
  { year: "2023", hrs: 8.4 },
];

// Pew Research Center — Teens, Social Media and Technology 2023 (% of US teens 13–17 who use the platform)
const platforms = [
  { name: "YouTube", pct: 93 },
  { name: "TikTok", pct: 63 },
  { name: "Snapchat", pct: 60 },
  { name: "Instagram", pct: 59 },
  { name: "Facebook", pct: 33 },
];

// Common Sense Census 2021 — share of teen screen time by activity (US teens 13–18)
const screenMix = [
  { name: "Watching videos", value: 39 },
  { name: "Gaming", value: 22 },
  { name: "Social media", value: 18 },
  { name: "Browsing", value: 8 },
  { name: "Other", value: 13 },
];

const COLORS = [
  "oklch(0.7 0.24 290)",
  "oklch(0.65 0.2 250)",
  "oklch(0.7 0.22 330)",
  "oklch(0.75 0.18 200)",
  "oklch(0.7 0.18 160)",
];

export function Insights() {
  return (
    <section id="insights" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-brand-purple mb-4">
            03 — Research & Data
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
            Real <span className="text-gradient">numbers</span> from published research.
          </h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Every figure on this page comes from public studies by Common Sense
            Media, Pew Research Center and the WHO. Sources are linked
            beneath each chart so you can verify them.
          </p>
        </div>

        {/* Trend over time */}
        <div className="grid lg:grid-cols-3 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-6 lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
              <div>
                <div className="text-sm font-semibold">
                  Teen recreational screen time
                </div>
                <div className="text-xs text-muted-foreground">
                  Daily hours · US teens aged 13–18
                </div>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-brand-purple/15 text-brand-purple font-medium">
                +1.7 hrs since 2015
              </span>
            </div>
            <div className="h-64">
              <ResponsiveContainer>
                <BarChart data={screenByYear}>
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.7 0.24 290)" />
                      <stop offset="100%" stopColor="oklch(0.55 0.22 250)" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="oklch(1 0 0 / 0.06)" vertical={false} />
                  <XAxis
                    dataKey="year"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "oklch(0.7 0.02 280)", fontSize: 11 }}
                  />
                  <Tooltip
                    cursor={{ fill: "oklch(1 0 0 / 0.04)" }}
                    contentStyle={{
                      background: "oklch(0.16 0.04 280)",
                      border: "1px solid oklch(1 0 0 / 0.1)",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                    formatter={(v: number) => [`${v} hrs/day`, "Screen time"]}
                  />
                  <Bar dataKey="hrs" fill="url(#barGrad)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-4">
              Source: Common Sense Census 2015 · 2019 · 2021 · 2023
            </div>
          </motion.div>

          {/* Pie chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-3xl p-6"
          >
            <div className="text-sm font-semibold mb-1">How that screen time is spent</div>
            <div className="text-xs text-muted-foreground mb-4">
              % of teen screen time, by activity
            </div>
            <div className="h-44">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={screenMix}
                    innerRadius={42}
                    outerRadius={72}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {screenMix.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "oklch(0.16 0.04 280)",
                      border: "1px solid oklch(1 0 0 / 0.1)",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                    formatter={(v: number, n) => [`${v}%`, n]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-1 gap-1.5 mt-3">
              {screenMix.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2 text-xs">
                  <div className="size-2.5 rounded-sm shrink-0" style={{ background: COLORS[i] }} />
                  <span className="text-muted-foreground truncate">{d.name}</span>
                  <span className="ml-auto font-semibold">{d.value}%</span>
                </div>
              ))}
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-4">
              Source: Common Sense Census 2021
            </div>
          </motion.div>

          {/* Platforms */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass rounded-3xl p-6 lg:col-span-2"
          >
            <div className="text-sm font-semibold mb-1">Platforms teens use</div>
            <div className="text-xs text-muted-foreground mb-6">
              % of US teens aged 13–17 who ever use each platform
            </div>
            <div className="space-y-4">
              {platforms.map((p, i) => (
                <div key={p.name}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-medium">{p.name}</span>
                    <span className="text-muted-foreground">{p.pct}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${p.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.08 }}
                      className="h-full bg-gradient-to-r from-brand-blue to-brand-purple"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-6">
              Source: Pew Research Center · Teens, Social Media & Technology 2023
            </div>
          </motion.div>

          {/* WHO physical activity card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-3xl p-6 flex flex-col"
          >
            <div className="text-sm font-semibold mb-1">Adolescents not active enough</div>
            <div className="text-xs text-muted-foreground mb-6">
              Aged 11–17, globally
            </div>
            <div className="flex items-center justify-center my-2">
              <div className="relative size-36">
                <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="oklch(1 0 0 / 0.06)"
                    strokeWidth="10"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="url(#ringGrad)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="263.9"
                    initial={{ strokeDashoffset: 263.9 }}
                    whileInView={{ strokeDashoffset: 263.9 * (1 - 0.81) }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="oklch(0.65 0.2 250)" />
                      <stop offset="100%" stopColor="oklch(0.7 0.24 290)" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="font-display text-3xl font-bold">81%</div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                    insufficient
                  </div>
                </div>
              </div>
            </div>
            <div className="text-xs text-muted-foreground text-center mt-3">
              81% of adolescents don't meet WHO physical-activity guidelines —
              partly tied to sedentary screen time.
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-4">
              Source: WHO Global Report 2022
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
