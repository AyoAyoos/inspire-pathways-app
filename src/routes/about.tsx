import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { BookOpen, BarChart3, GraduationCap, PenLine, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ExpertAction® — Mangesh Balasaheb Waghmare" },
      {
        name: "description",
        content:
          "ExpertAction® is founded by Mangesh Balasaheb Waghmare, author of 'ExpertAction Intraday Trading – 11 Entry Setup'. Since 2019, 1,500+ students trained.",
      },
      { property: "og:title", content: "About ExpertAction®" },
      {
        property: "og:description",
        content:
          "Research-based trading education focused on Price Action, Risk Management and Trading Psychology.",
      },
    ],
  }),
  component: AboutPage,
});

const credentials = [
  { icon: BookOpen, label: "Author – ExpertAction Intraday Trading – 11 Entry Setup" },
  { icon: BarChart3, label: "NISM-Certified Research Analyst" },
  { icon: GraduationCap, label: "Founder – ExpertAction® Stock Market Trading Academy" },
  { icon: PenLine, label: "Copyright-Registered Author" },
];

const copyrights = [
  "L 124192/2023",
  "A 144930/2023",
  "A 156405/2024",
  "A 158276/2025",
  "A 158303/2025",
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="About Us"
        title="About ExpertAction®"
        description="Founded by Mangesh Balasaheb Waghmare — author, NISM-certified Research Analyst and dedicated trading educator."
      />

      {/* Main English content */}
      <section className="pb-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-3xl border border-border bg-card p-8 lg:p-12 space-y-5 text-muted-foreground leading-relaxed">
            <p className="text-foreground text-lg">
              <strong>ExpertAction®</strong> is the official platform founded by{" "}
              <strong>Mangesh Balasaheb Waghmare</strong>, Author of the book
              <em> "ExpertAction Intraday Trading – 11 Entry Setup" </em>
              (ISBN: 978-81-19064-07-6).
            </p>
            <p>
              ExpertAction® is dedicated to providing high-quality stock market
              education focused on Price Action Trading, Risk Management,
              Trading Psychology, and Intraday Trading Strategies. Our mission
              is to help traders build practical market knowledge through
              structured learning and disciplined trading methods.
            </p>
            <p>
              Founded in <strong className="text-foreground">2019</strong>,
              ExpertAction® has trained{" "}
              <strong className="text-primary">1,500+ students</strong> through
              classroom and online programs. The platform emphasizes
              educational content designed to improve trading skills and
              decision-making while encouraging responsible participation in the
              financial markets.
            </p>
          </div>
        </div>
      </section>

      {/* Marathi About */}
      <section className="pb-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card p-8 lg:p-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] font-semibold text-primary uppercase tracking-widest">
              ExpertAction® विषयी
            </div>
            <p
              lang="mr"
              className="mt-6 text-foreground text-lg leading-relaxed"
            >
              ExpertAction® ही संशोधनाधारित ट्रेडिंग शिक्षणाला समर्पित संस्था
              आहे. प्रॅक्टिकल मार्केट अॅनालिसिस, प्राइस अॅक्शन ट्रेडिंग आणि
              शिस्तबद्ध ट्रेडिंग पद्धतींच्या माध्यमातून ट्रेडर्सना व्यावसायिक
              ज्ञान उपलब्ध करून देणे हे संस्थेचे प्रमुख उद्दिष्ट आहे.
              ExpertAction® नवोदित आणि अनुभवी ट्रेडर्सना आर्थिक बाजारपेठेतील
              कौशल्ये विकसित करण्यासाठी मार्गदर्शन करते.
            </p>
          </div>
        </div>
      </section>

      {/* Founder credentials */}
      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Founder Credentials
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Mangesh Balasaheb Waghmare
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {credentials.map((c) => (
              <div
                key={c.label}
                className="flex gap-4 items-start rounded-2xl border border-border bg-card p-5"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary shrink-0">
                  <c.icon className="h-5 w-5" />
                </div>
                <p className="text-sm text-foreground leading-relaxed pt-1">
                  {c.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-accent/30 bg-accent/5 p-6">
            <div className="flex items-center gap-2 text-accent mb-3">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-widest">
                Copyright Registration Nos.
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {copyrights.map((r) => (
                <span
                  key={r}
                  className="inline-flex items-center rounded-full border border-accent/40 bg-background px-3 py-1.5 text-xs font-mono text-foreground"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
