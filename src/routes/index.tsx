import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Challenge } from "@/components/Challenge";
import { Chatbot } from "@/components/Chatbot";
import { Insights } from "@/components/Insights";
import { Skills } from "@/components/Skills";
import { Infographics } from "@/components/Infographics";
import { Team } from "@/components/Team";
import { Footer } from "@/components/Footer";
import { FloatingBackdrop } from "@/components/FloatingBackdrop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Screen2Skill — From Screens to Skills" },
      {
        name: "description",
        content:
          "AI-powered learning platform for Grade IX–X students. Turn screen time into coding, design, video and AI skills.",
      },
      { property: "og:title", content: "Screen2Skill — From Screens to Skills" },
      {
        property: "og:description",
        content:
          "AI-powered learning platform for Grade IX–X students. Turn screen time into real, future-ready skills.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Inter:wght@400;500;600;700&family=Caveat:wght@500;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <FloatingBackdrop count={32} className="!absolute" />
      </div>
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Challenge />
        <Chatbot />
        <Insights />
        <Skills />
        <Infographics />
        <Team />
      </main>
      <Footer />
    </div>
  );
}
