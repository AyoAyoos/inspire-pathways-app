import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard,
  Images,
  Settings,
  Users,
  LogOut,
  TrendingUp,
  Upload,
  Save,
  Trash2,
  Plus,
} from "lucide-react";
import { heroSlides as initialSlides, type HeroSlide } from "@/data/heroSlides";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — ExpertAction" },
      { name: "description", content: "Manage hero slider content and site settings." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [slides, setSlides] = useState<HeroSlide[]>(initialSlides);
  const [selectedId, setSelectedId] = useState(slides[0]?.id ?? "");
  const selected = slides.find((s) => s.id === selectedId) ?? slides[0];

  const update = (patch: Partial<HeroSlide>) => {
    setSlides((prev) =>
      prev.map((s) => (s.id === selectedId ? { ...s, ...patch } : s)),
    );
  };

  const addSlide = () => {
    const id = String(Date.now());
    const newSlide: HeroSlide = {
      id,
      title: "New Slide Title",
      subtitle: "Add a compelling subtitle here.",
      imageUrl:
        "https://images.unsplash.com/photo-1554260570-e9689a3418b8?w=1920&auto=format&fit=crop&q=80",
      buttonText: "Learn More",
      buttonUrl: "/services",
      isActive: false,
    };
    setSlides((p) => [...p, newSlide]);
    setSelectedId(id);
    toast.success("New slide added");
  };

  const removeSlide = (id: string) => {
    setSlides((p) => p.filter((s) => s.id !== id));
    toast.success("Slide deleted");
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-border bg-card/60 p-6 sticky top-0 h-screen">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <TrendingUp className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="font-bold">
            Expert<span className="text-primary">Action</span>
          </span>
        </Link>
        <nav className="mt-10 flex flex-col gap-1 text-sm">
          {[
            { icon: LayoutDashboard, label: "Dashboard" },
            { icon: Images, label: "Hero Slider", active: true },
            { icon: Users, label: "Students" },
            { icon: Settings, label: "Settings" },
          ].map((n) => (
            <button
              key={n.label}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 text-left transition",
                n.active
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/50",
              )}
            >
              <n.icon className="h-4 w-4" />
              {n.label}
            </button>
          ))}
        </nav>
        <Link
          to="/"
          className="mt-auto flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <LogOut className="h-4 w-4" /> Back to site
        </Link>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className="border-b border-border px-6 lg:px-10 py-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold">Hero Slider CMS</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage the slides shown on the homepage hero.
            </p>
          </div>
          <button
            onClick={addSlide}
            className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-[var(--primary-hover)] px-5 py-2.5 text-sm font-semibold text-primary-foreground transition"
          >
            <Plus className="h-4 w-4" /> New Slide
          </button>
        </header>

        <div className="p-6 lg:p-10 grid gap-6 lg:grid-cols-5">
          {/* List */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              All Slides ({slides.length})
            </h2>
            {slides.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                className={cn(
                  "w-full text-left rounded-2xl border p-3 flex gap-3 transition",
                  s.id === selectedId
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:border-primary/40",
                )}
              >
                <img
                  src={s.imageUrl}
                  alt=""
                  className="h-16 w-24 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold truncate">{s.title}</div>
                  <div className="text-xs text-muted-foreground truncate mt-0.5">
                    {s.subtitle}
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span
                      className={cn(
                        "text-[10px] px-2 py-0.5 rounded-full font-semibold",
                        s.isActive
                          ? "bg-primary/20 text-primary"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      {s.isActive ? "ACTIVE" : "DRAFT"}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Editor */}
          {selected && (
            <div className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 lg:p-8 space-y-5 h-fit">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h2 className="text-lg font-semibold">Edit Slide</h2>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">Active</span>
                  <Switch
                    checked={selected.isActive}
                    onCheckedChange={(v) => update({ isActive: v })}
                  />
                </div>
              </div>

              <div className="aspect-video rounded-xl overflow-hidden relative border border-border">
                <img src={selected.imageUrl} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent flex items-end p-6">
                  <div>
                    <div className="text-xl font-bold">{selected.title}</div>
                    <div className="text-xs text-muted-foreground mt-1 line-clamp-2 max-w-md">
                      {selected.subtitle}
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => toast.success("Upload dialog would open here")}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-border py-3 text-sm text-muted-foreground hover:text-primary hover:border-primary transition"
              >
                <Upload className="h-4 w-4" /> Upload New Picture
              </button>

              <div className="space-y-4">
                <Field label="Title">
                  <input
                    value={selected.title}
                    onChange={(e) => update({ title: e.target.value })}
                    className="input"
                  />
                </Field>
                <Field label="Subtitle">
                  <textarea
                    rows={3}
                    value={selected.subtitle}
                    onChange={(e) => update({ subtitle: e.target.value })}
                    className="input resize-none"
                  />
                </Field>
                <Field label="Image URL">
                  <input
                    value={selected.imageUrl}
                    onChange={(e) => update({ imageUrl: e.target.value })}
                    className="input"
                  />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Button Text">
                    <input
                      value={selected.buttonText}
                      onChange={(e) => update({ buttonText: e.target.value })}
                      className="input"
                    />
                  </Field>
                  <Field label="Button URL">
                    <input
                      value={selected.buttonUrl}
                      onChange={(e) => update({ buttonUrl: e.target.value })}
                      className="input"
                    />
                  </Field>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => toast.success("Changes saved successfully")}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-[var(--primary-hover)] px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)]"
                >
                  <Save className="h-4 w-4" /> Save Changes
                </button>
                <button
                  onClick={() => removeSlide(selected.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-destructive/40 text-destructive px-6 py-3 text-sm font-semibold hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" /> Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid var(--border);
          background: var(--background);
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          color: var(--foreground);
          outline: none;
          transition: border-color .15s;
        }
        .input:focus { border-color: var(--primary); }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
