import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { FeaturesCarousel } from "@/components/FeaturesCarousel";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ExpertAction® Share Market Trading Academy — Price Action. Precision Execution." },
      {
        name: "description",
        content:
          "ExpertAction® — Price Action Trading Academy in Pune. From Beginner to Market Expert with 11 Copyrighted Entry Setups by Mangesh Waghmare.",
      },
      { property: "og:title", content: "ExpertAction® Share Market Trading Academy" },
      {
        property: "og:description",
        content:
          "Price Action. Precision Execution. From Beginner to Market Expert.",
      },
    ],
  }),
  component: HomePage,
});

const highlights = [
  "Copyright 11 Entry Set up",
  "Micro SL",
  "Start Your Journey to Financial Success Today!",
  "अर्थसाक्षर आणि अर्थसक्षम मराठी पाऊल आर्थिक सक्षमतेकडे",
];

function HomePage() {
  return (
    <SiteLayout>
      <HeroSlider />

      {/* Author Quotes / Intro */}
      <section className="py-24 relative bg-[#0B1120]">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#1E293B]/30 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 grid gap-6 md:grid-cols-2 z-10">
          <div className="rounded-3xl border border-[#1E293B]/50 bg-[#1E293B] p-8 lg:p-10 hover:-translate-y-2 transition-transform duration-300 shadow-lg shadow-black/20">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#10B981]/10 border border-[#10B981]/20 px-3 py-1 text-[10px] font-semibold text-[#10B981] uppercase tracking-widest">
              लेखकाचे विचार
            </div>
            <Quote className="mt-6 h-8 w-8 text-[#10B981]/50" />
            <p
              lang="mr"
              className="mt-4 text-lg leading-relaxed text-[#F8FAFC]"
            >
              "यशस्वी ट्रेडिंग हे बाजाराचा अंदाज लावण्यावर अवलंबून नसून योग्य
              नियोजन, जोखीम नियंत्रण आणि शिस्तबद्ध अंमलबजावणीवर आधारित असते."
            </p>
            <div className="mt-6 pt-6 border-t border-[#0B1120] text-sm text-[#94A3B8]">
              — Mangesh Balasaheb Waghmare, Founder
            </div>
          </div>
          <div className="rounded-3xl border border-[#10B981]/30 bg-linear-to-br from-[#10B981]/10 via-[#1E293B] to-[#1E293B] p-8 lg:p-10 hover:-translate-y-2 transition-transform duration-300 shadow-lg shadow-[#10B981]/5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/30 px-3 py-1 text-[10px] font-semibold text-[#F59E0B] uppercase tracking-widest">
              ध्येय
            </div>
            <Quote className="mt-6 h-8 w-8 text-[#F59E0B]/60" />
            <p
              lang="mr"
              className="mt-4 text-lg leading-relaxed text-[#F8FAFC]"
            >
              "शिस्तबद्ध ट्रेडिंग, प्रभावी रिस्क मॅनेजमेंट आणि संरचित ट्रेडिंग
              पद्धतींच्या माध्यमातून ट्रेडर्सना आर्थिक बाजारपेठेत दीर्घकालीन
              यश."
            </p>
            <div className="mt-6 pt-6 border-t border-[#0B1120] text-sm text-[#94A3B8]">
              ExpertAction® Academy
            </div>
          </div>
        </div>
      </section>

      {/* Features / Why Choose Us */}
      <section className="py-24 relative bg-[#0B1120] overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#10B981]">
              Why choose us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC]">
              Copyright 11 Entry Set up. Micro SL. Start Your Journey to
              Financial Success Today!
            </h2>
            <p
              lang="mr"
              className="mt-4 text-lg text-[#F59E0B]"
            >
              अर्थसाक्षर आणि अर्थसक्षम — मराठी पाऊल आर्थिक सक्षमतेकडे.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {highlights.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center rounded-full border border-[#1E293B]/80 bg-[#1E293B] px-3 py-1.5 text-xs text-[#94A3B8] shadow-sm"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
          <FeaturesCarousel />
        </div>
      </section>

      {/* Stats banner */}
      <section className="py-16 border-y border-[#1E293B]/50 bg-[#1E293B]/30 relative">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
          {[
            { n: "1,500+", l: "Students Trained" },
            { n: "11", l: "Copyrighted Setups" },
            { n: "Since 2019", l: "Established" },
            { n: "ISBN Author", l: "978-81-19064-07-6" },
          ].map((s) => (
            <div key={s.l} className="hover:scale-105 transition-transform duration-300">
              <div className="text-3xl lg:text-4xl font-bold text-[#10B981]">
                {s.n}
              </div>
              <div className="mt-2 text-xs uppercase tracking-wider text-[#94A3B8]">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0B1120]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#10B981]/30 bg-linear-to-br from-[#1E293B] via-[#1E293B] to-[#10B981]/10 p-10 lg:p-16 text-center shadow-xl shadow-black/40">
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-56 w-96 rounded-full bg-[#10B981]/20 blur-[100px] pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-2xl mx-auto text-[#F8FAFC]">
                From Beginner to Market Expert.
              </h2>
              <p className="mt-4 text-[#94A3B8] max-w-xl mx-auto">
                Join ExpertAction® and learn Price Action, Risk Management and
                the 11 Copyrighted Entry Setups directly from the author.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to="/training"
                  className="inline-flex items-center gap-2 rounded-full bg-[#10B981] hover:bg-[#059669] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(16,185,129,0.8)] transition-all hover:scale-[1.03]"
                >
                  Browse Courses <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/60 bg-[#1E293B]/80 px-7 py-3.5 text-sm font-semibold text-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#0B1120] transition-all backdrop-blur"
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
