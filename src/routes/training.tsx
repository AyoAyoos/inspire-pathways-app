import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { Check, Sparkles, Clock, IndianRupee } from "lucide-react";

export const Route = createFileRoute("/training")({
  head: () => ({
    meta: [
      { title: "Training — ExpertAction® Intraday Trading Courses" },
      {
        name: "description",
        content:
          "ExpertAction® courses: 2, 7 and 11 Copyrighted Entry Setups. From Beginner to Master with Live Market Mentoring and Certificate of Completion.",
      },
      { property: "og:title", content: "ExpertAction® Training Programs" },
      {
        property: "og:description",
        content:
          "Structured intraday trading programs from beginner to master, with Copyrighted Entry Setups.",
      },
    ],
  }),
  component: TrainingPage,
});

const commonFeatures = [
  "Understanding Price Action (Basic to Advanced)",
  "Conceptual Framework of Entry Observation",
  "Micro Risk Awareness & Micro Stop-Loss Concept",
  "Risk & Capital Management",
  "Micro Stop Loss Strategy",
  "Copyrighted Educational Study Models",
  "Dynamic Price Levels – A Study Approach",
  "Introduction to Derivatives (Options) – Educational Overview",
  "Intraday Market Behavior – Conceptual View",
  "Future & Options Trading Concepts",
  "Operator Behavior – Based Trading Market Psychology",
  "Live Market Mentoring",
  "Practical Trading Sessions",
  "Certificate of Completion",
];

const courses = [
  {
    name: "ExpertAction Intraday Trading",
    subtitle: "02 Copyrighted Entry Setup",
    tag: "Beginner",
    kicker: "Understanding Price Action (Basic to Advanced) — Perfect for Beginners",
    setupsLine: "2 Copyrighted Entry Setups",
    extra: [] as string[],
    duration: "2 Days",
    fee: "₹20,000",
    featured: false,
  },
  {
    name: "ExpertAction Intraday Trading",
    subtitle: "07 Copyrighted Entry Setup",
    tag: "Advanced Trader Program",
    kicker: "For Serious Traders — Advanced Price Action Options Trading Concepts",
    setupsLine: "7 Copyrighted Entry Setups",
    extra: [] as string[],
    duration: "15 Days",
    fee: "₹50,000",
    featured: true,
  },
  {
    name: "ExpertAction Intraday Trading",
    subtitle: "11 Copyrighted Entry Setup",
    tag: "Professional Master Program",
    kicker: "Complete Price Action Framework — Complete Professional Trading",
    setupsLine: "11 Copyrighted Entry Setups",
    extra: ["Advanced Risk Management"],
    duration: "30 Days",
    fee: "₹1,00,000",
    featured: false,
  },
];

function TrainingPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Programs"
        title="From Beginner to Market Expert."
        description="Choose the ExpertAction® Copyrighted program that matches your ambition. Every track is mentor-led with live market sessions and a completion certificate."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 grid gap-8 lg:grid-cols-3">
          {courses.map((c) => {
            const features = [
              c.setupsLine,
              ...commonFeatures.filter((f) => f !== "Micro Stop Loss Strategy" ? true : true),
              ...c.extra,
            ];
            // Build the full ordered feature list: setups line where "2 Copyrighted Entry Setups" would be
            const orderedFeatures = [
              "Understanding Price Action (Basic to Advanced)",
              "Conceptual Framework of Entry Observation",
              "Micro Risk Awareness & Micro Stop-Loss Concept",
              "Risk & Capital Management",
              c.setupsLine,
              "Micro Stop Loss Strategy",
              "Copyrighted Educational Study Models",
              "Dynamic Price Levels – A Study Approach",
              "Introduction to Derivatives (Options) – Educational Overview",
              "Intraday Market Behavior – Conceptual View",
              "Future & Options Trading Concepts",
              "Operator Behavior – Based Trading Market Psychology",
              "Live Market Mentoring",
              "Practical Trading Sessions",
              "Certificate of Completion",
              ...c.extra,
            ];

            return (
              <div
                key={c.subtitle}
                className={`relative rounded-3xl border p-8 flex flex-col ${
                  c.featured
                    ? "border-primary/60 bg-gradient-to-b from-primary/15 via-card to-card shadow-[0_20px_60px_-20px_rgba(16,185,129,0.4)]"
                    : "border-border bg-card"
                }`}
              >
                {c.featured ? (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
                    <Sparkles className="h-3 w-3" /> Most Popular
                  </div>
                ) : null}
                <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                  {c.tag}
                </span>
                <h3 className="mt-3 text-xl font-bold leading-tight">
                  {c.name}
                </h3>
                <div className="mt-1 text-primary font-semibold text-lg">
                  {c.subtitle}
                </div>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {c.kicker}
                </p>

                <ul className="mt-6 space-y-2.5 flex-1">
                  {orderedFeatures.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground leading-relaxed">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-border grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-accent" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Duration
                      </div>
                      <div className="font-semibold text-foreground">
                        {c.duration}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <IndianRupee className="h-4 w-4 text-primary" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Course Fee
                      </div>
                      <div className="font-semibold text-foreground">
                        {c.fee}
                      </div>
                    </div>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className={`mt-6 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition ${
                    c.featured
                      ? "bg-primary hover:bg-[var(--primary-hover)] text-primary-foreground shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)]"
                      : "border border-border text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  Enroll Now
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
