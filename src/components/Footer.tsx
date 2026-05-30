import { Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative pt-20 pb-10 px-6 border-t border-glass-border mt-12">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-purple/60 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="size-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple glow-purple" />
              <span className="font-display text-xl font-bold tracking-tight">
                Screen2Skill
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md mb-6">
              A initiative redefining digital literacy for the next generation
              of creators, coders and thinkers.
            </p>
            <a
              href="mailto:ayushandyash47360@gmail.com"
              className="inline-flex items-center gap-2 text-sm hover:text-brand-purple transition-colors"
            >
              <Mail className="size-4" />
              <span>ayushandyash47360@gmail.com</span>
            </a>
          </div>

          <div className="md:col-span-2">
            <h5 className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-5">
              Explore
            </h5>
            <ul className="space-y-3 text-sm">
              <li><a href="#challenge" className="hover:text-brand-purple transition-colors">Challenge</a></li>
              <li><a href="#chat" className="hover:text-brand-purple transition-colors">AI Mentor</a></li>
              <li><a href="#skills" className="hover:text-brand-purple transition-colors">Skills</a></li>
              <li><a href="#team" className="hover:text-brand-purple transition-colors">Team</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h5 className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-5">
              Project
            </h5>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-purple transition-colors">Mission</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Press Kit</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Terms</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-glass-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
          <span>© 2026 Screen2Skill Lab</span>
          <span>Built for the National Future Skills Challenge</span>
        </div>
      </div>
    </footer>
  );
}
