import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { Check, Sparkles } from "lucide-react";

export const Route = createFileRoute("/training")({
  head: () => ({
    meta: [
      { title: "Training & Courses — ExpertAction Academy" },
      { name: "description", content: "Structured trading courses from beginner to advanced — technicals, options, algo and psychology." },
      { property: "og:title", content: "Training — ExpertAction" },
      { property: "og:description", content: "Enroll in India's most structured trading education programs." },
    ],
  }),
  component: TrainingPage,
});

const courses = [
  {
    name: "Foundation Track",
    price: "₹14,999",
    tag: "Beginner",
    features: ["8 weeks live classes", "Market basics + technical analysis", "Community access", "Certificate on completion"],
    featured: false,
  },
  {
    name: "Pro Trader Mastery",
    price: "₹49,999",
    tag: "Most Popular",
    features: ["12 weeks intensive", "Options + futures deep-dive", "Live trading room access", "1-on-1 mentor calls (4x)", "Algo strategy templates"],
    featured: true,
  },
  {
    name: "Institutional Elite",
    price: "₹1,49,999",
    tag: "Advanced",
    features: ["6 months mentorship", "Portfolio review sessions", "Private mentor Slack", "Algo deployment support", "Lifetime updates"],
    featured: false,
  },
];

function TrainingPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Programs"
        title="Choose the track that matches your ambition."
        description="Every course is cohort-based, mentor-led and built on real market case studies from Indian and global desks."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 grid gap-6 lg:grid-cols-3">
          {courses.map((c) => (
            <div
              key={c.name}
              className={`relative rounded-3xl border p-8 flex flex-col ${
                c.featured
                  ? "border-primary/60 bg-gradient-to-b from-primary/15 via-card to-card shadow-[0_20px_60px_-20px_rgba(16,185,129,0.4)]"
                  : "border-border bg-card"
              }`}
            >
              {c.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
                  <Sparkles className="h-3 w-3" /> {c.tag}
                </div>
              )}
              {!c.featured && (
                <span className="text-xs font-semibold uppercase tracking-widest text-accent">{c.tag}</span>
              )}
              <h3 className="mt-4 text-2xl font-bold">{c.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{c.price}</span>
                <span className="text-sm text-muted-foreground">/one-time</span>
              </div>
              <ul className="mt-6 space-y-3 flex-1">
                {c.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm">
                    <Check className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition ${
                  c.featured
                    ? "bg-primary hover:bg-[var(--primary-hover)] text-primary-foreground shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)]"
                    : "border border-border text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                Enroll Now
              </Link>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
