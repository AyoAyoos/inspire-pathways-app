import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Zap,
  LineChart,
  Users,
  Target,
  Award,
  ArrowRight,
  Star,
  Quote,
} from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ExpertAction Academy — Master The Markets" },
      {
        name: "description",
        content:
          "Premium trading mentorship, live consultancy and structured courses for serious investors. Learn from 20-year market veterans.",
      },
      { property: "og:title", content: "ExpertAction Academy" },
      {
        property: "og:description",
        content:
          "Elite trading education and consultancy for the next generation of professional traders.",
      },
    ],
  }),
  component: HomePage,
});

const features = [
  {
    icon: LineChart,
    title: "Live Trading Room",
    desc: "Watch expert traders execute real setups in Indian and global markets every session.",
  },
  {
    icon: ShieldCheck,
    title: "Risk-First Framework",
    desc: "Master position sizing, stop placement and portfolio hedging before chasing returns.",
  },
  {
    icon: Zap,
    title: "Algo & Systems",
    desc: "Backtest and deploy rule-based strategies with our vetted algorithmic playbooks.",
  },
  {
    icon: Users,
    title: "Private Community",
    desc: "Peer network of 15,000+ traders sharing setups, journals and psychology wins.",
  },
  {
    icon: Target,
    title: "1-on-1 Mentorship",
    desc: "Personalized coaching calls with senior mentors to fix leaks in your process.",
  },
  {
    icon: Award,
    title: "Certified Curriculum",
    desc: "Structured tracks recognized across capital markets — beginner to advanced.",
  },
];

const testimonials = [
  {
    name: "Rahul Mehta",
    role: "Full-time Trader",
    body: "The mentorship transformed my consistency. Within 8 months I turned a hobby into a full-time income stream.",
  },
  {
    name: "Priya Kapoor",
    role: "Options Trader",
    body: "Best decision I made this year. The risk framework alone saved me lakhs during volatile weeks.",
  },
  {
    name: "Arjun Shah",
    role: "Swing Trader",
    body: "Clear, structured and no fluff. The team genuinely cares about your growth as a trader.",
  },
];

function HomePage() {
  return (
    <SiteLayout>
      <HeroSlider />

      {/* Features */}
      <section className="py-24 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Why choose us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Built for traders who take the craft seriously.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Everything you need to move from random trades to a disciplined,
              repeatable process — under one roof.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="group relative rounded-2xl border border-border bg-card p-7 hover:border-primary/50 transition-all hover:-translate-y-1"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats banner */}
      <section className="py-16 border-y border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: "15,000+", l: "Active Students" },
            { n: "₹500Cr+", l: "Capital Traded" },
            { n: "92%", l: "Retention Rate" },
            { n: "20 Yrs", l: "Mentor Experience" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-3xl lg:text-4xl font-bold text-primary">
                {s.n}
              </div>
              <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Testimonials
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Loved by traders across India.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-border bg-card p-8 relative"
              >
                <Quote className="h-8 w-8 text-primary/40" />
                <p className="mt-4 text-foreground leading-relaxed">{t.body}</p>
                <div className="mt-6 flex items-center gap-3 pt-6 border-t border-border">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-primary/15 text-primary font-semibold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                  <div className="ml-auto flex gap-0.5 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-card to-primary/10 p-10 lg:p-16 text-center">
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-56 w-96 rounded-full bg-primary/30 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-2xl mx-auto">
                Ready to trade like a professional?
              </h2>
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
                Join our next cohort and get lifetime access to the community,
                live rooms, and mentor Q&amp;A.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to="/training"
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-[var(--primary-hover)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_rgba(16,185,129,0.8)] transition"
                >
                  Browse Courses <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition"
                >
                  Talk to Advisor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
