import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { ArrowRight, LineChart, Briefcase, Users2, Bot, PieChart, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — ExpertAction Academy" },
      { name: "description", content: "Consulting, mentorship, algo strategy and portfolio services from ExpertAction." },
      { property: "og:title", content: "Services — ExpertAction" },
      { property: "og:description", content: "End-to-end trading services from advisory to algorithmic execution." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: LineChart, title: "Trading Consultancy", desc: "Custom market strategies and setup reviews for active traders and HNIs." },
  { icon: Briefcase, title: "Portfolio Advisory", desc: "Long-term wealth building with risk-managed equity allocation." },
  { icon: Users2, title: "Mentorship Program", desc: "6-month intensive coaching with weekly calls and live journaling." },
  { icon: Bot, title: "Algo Strategy Lab", desc: "Backtest, deploy and monitor rule-based systems on Indian markets." },
  { icon: PieChart, title: "Options Research", desc: "Weekly research reports on Nifty, Bank Nifty and top F&O stocks." },
  { icon: GraduationCap, title: "Corporate Training", desc: "In-house sessions for banks, brokers and treasury desks." },
];

function ServicesPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="What we do"
        title="Services engineered for serious traders."
        description="From one-on-one advisory to institutional-grade algo systems — pick the engagement that fits your journey."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group relative rounded-2xl border border-border bg-card p-8 hover:border-primary/50 transition">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
