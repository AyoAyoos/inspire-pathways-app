import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { Target, Eye, Heart } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — ExpertAction Academy" },
      {
        name: "description",
        content:
          "Meet the mentors and mission behind ExpertAction — India's premium trading education platform.",
      },
      { property: "og:title", content: "About ExpertAction Academy" },
      {
        property: "og:description",
        content: "Our mission, vision and the team building India's finest trading academy.",
      },
    ],
  }),
  component: AboutPage,
});

const team = [
  { name: "Vikram Sethi", role: "Founder & Head Mentor", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&auto=format&fit=crop&q=80" },
  { name: "Anita Rao", role: "Derivatives Coach", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80" },
  { name: "Karan Malhotra", role: "Algo Strategy Lead", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=80" },
  { name: "Sneha Iyer", role: "Trading Psychologist", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=80" },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Our Story"
        title="Building disciplined traders, one cohort at a time."
        description="ExpertAction was founded to bridge the gap between institutional trading and retail participants — with transparency and structure at its core."
      />
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-6 grid gap-6 md:grid-cols-3">
          {[
            { icon: Target, title: "Mission", body: "Democratize professional trading education with real, actionable frameworks — not gurus and hype." },
            { icon: Eye, title: "Vision", body: "Empower 100,000 Indians to trade profitably and independently by 2030." },
            { icon: Heart, title: "Values", body: "Radical transparency, risk-first thinking, and a genuine student-first commitment." },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-border bg-card p-8">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary">
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center">
            Meet the mentors
          </h2>
          <p className="mt-3 text-center text-muted-foreground max-w-xl mx-auto">
            Practitioners with decades of live trading experience across equities, F&amp;O and global markets.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div key={m.name} className="group rounded-2xl overflow-hidden border border-border bg-card">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={m.img} alt={m.name} className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                </div>
                <div className="p-5">
                  <div className="font-semibold">{m.name}</div>
                  <div className="text-sm text-primary mt-0.5">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
