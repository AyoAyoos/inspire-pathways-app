import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHeader } from "@/components/SiteLayout";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ExpertAction Academy" },
      { name: "description", content: "Get in touch with the ExpertAction team for enrollments, advisory or partnerships." },
      { property: "og:title", content: "Contact ExpertAction" },
      { property: "og:description", content: "Talk to our team about mentorship, courses and consulting." },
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
        title="Let's build your trading edge together."
        description="Fill the form and our advisory team will reach out with the right program for your goals."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: Mail, label: "Email", value: "hello@expertaction.in" },
              { icon: Phone, label: "Phone", value: "+91 98765 43210" },
              { icon: MapPin, label: "Office", value: "BKC, Mumbai, Maharashtra 400051" },
            ].map((c) => (
              <div key={c.label} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary shrink-0">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                  <div className="mt-1 font-semibold">{c.value}</div>
                </div>
              </div>
            ))}
            <div className="aspect-video rounded-2xl overflow-hidden border border-border bg-card">
              <iframe
                title="Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.86%2C19.05%2C72.88%2C19.07&layer=mapnik"
                className="w-full h-full grayscale contrast-125 opacity-80"
              />
            </div>
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-3 rounded-2xl border border-border bg-card p-8 space-y-5">
            <div>
              <label className="text-sm font-medium">Name</label>
              <input
                required
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition"
                placeholder="Your full name"
              />
            </div>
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
    </SiteLayout>
  );
}
