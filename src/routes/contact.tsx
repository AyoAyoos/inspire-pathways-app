import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { Phone, MapPin, Send, Calendar, User, Clock, MessageCircle } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ExpertAction® Trading Academy, Pune" },
      {
        name: "description",
        content:
          "Contact ExpertAction® Price Action Trading Academy — Kharadi, Pune. Phone 8237220005. Book a free online appointment with Mangesh Waghmare.",
      },
      { property: "og:title", content: "Contact ExpertAction®" },
      {
        property: "og:description",
        content:
          "Book a free online appointment with Mangesh Waghmare or visit our Kharadi, Pune office.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent! We'll get back to you within 24 hours.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Get in touch"
        title="Book your free online appointment."
        description="Talk to Mangesh Waghmare and our advisory team about ExpertAction® programs and mentorship."
      />

      {/* Booking Info Banner */}
      <section className="pb-10">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/10 via-card to-card p-6 lg:p-8 grid gap-4 sm:grid-cols-4 items-center">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Type
                </div>
                <div className="font-semibold">Online Appointments</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-primary" />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  With
                </div>
                <div className="font-semibold">Mangesh Waghmare</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Duration
                </div>
                <div className="font-semibold">1 hr</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5 text-accent" />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Pricing
                </div>
                <div className="font-semibold text-accent">Free</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-6 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex gap-3 items-start">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    Office
                  </div>
                  <div className="mt-2 font-semibold text-foreground leading-relaxed">
                    ExpertAction Price Action Trading Academy
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    Office No 23, 3rd Floor, B Wing, City Vista Downtown,
                    Fountain Road, Kharadi, Pune - 411014
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex gap-3 items-start">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    Phone
                  </div>
                  <a
                    href="tel:8237220005"
                    className="mt-1 block font-semibold text-foreground hover:text-primary transition"
                  >
                    8237220005
                  </a>
                  <div className="mt-1 text-xs text-accent flex items-center gap-1.5">
                    <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Support
                    available
                  </div>
                </div>
              </div>
            </div>

            <div className="aspect-video rounded-2xl overflow-hidden border border-border bg-card">
              <iframe
                title="Map — ExpertAction Kharadi, Pune"
                src="https://www.openstreetmap.org/export/embed.html?bbox=73.938%2C18.548%2C73.964%2C18.567&layer=mapnik&marker=18.5575%2C73.951"
                className="w-full h-full grayscale contrast-125 opacity-90"
              />
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="lg:col-span-3 rounded-2xl border border-border bg-card p-8 space-y-5"
          >
            <div>
              <label className="text-sm font-medium">Name</label>
              <input
                required
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition"
                placeholder="Your full name"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Email</label>
                <input
                  required
                  type="email"
                  className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Phone</label>
                <input
                  type="tel"
                  className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition"
                  placeholder="+91"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea
                required
                rows={5}
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition resize-none"
                placeholder="Tell us about your trading experience and goals…"
              />
            </div>
            <button
              disabled={sending}
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-[var(--primary-hover)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_rgba(16,185,129,0.8)] transition disabled:opacity-70"
            >
              {sending ? "Sending…" : "Send Message"}
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>

      {/* Additional / SEO text */}
      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl border border-border bg-card/60 p-8 lg:p-10 text-sm text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">
                Best Stock Market Book | Intraday &amp; Option Trading for
                Beginners
              </strong>{" "}
              from an expert academy in Pune. This book does not constitute
              investment advice, stock recommendation, or solicitation. The
              author is not a SEBI registered Investment Advisor or Research
              Analyst, but is associated with an expert's trading institute,
              aiming to help you become an expert trader through effective
              expert trading strategies.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
