import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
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
  ArrowUp,
  ArrowDown,
  Loader2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { HeroSlide } from "@/data/heroSlides";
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

const BUCKET = "hero-slides";
const SIGNED_URL_EXPIRES = 60 * 60 * 24 * 365 * 10; // 10 years

async function fetchSlides(): Promise<HeroSlide[]> {
  const { data, error } = await supabase
    .from("hero_slides")
    .select("*")
    .order("display_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as HeroSlide[];
}

function emptySlide(order: number): Omit<HeroSlide, "id"> {
  return {
    title: "New Slide Title",
    highlighted_text: "Highlight",
    description: "Add a compelling description here.",
    background_image_url: "",
    foreground_image_url: "",
    badge_text: "Trading Academy",
    primary_button_text: "Get Started",
    primary_button_url: "/training",
    secondary_button_text: "Learn More",
    secondary_button_url: "/about",
    stat1_value: "15K+",
    stat1_label: "Students",
    stat2_value: "92%",
    stat2_label: "Success Rate",
    stat3_value: "20Y",
    stat3_label: "Experience",
    display_order: order,
    is_active: false,
  };
}

function AdminPage() {
  const qc = useQueryClient();
  const { data: slides = [], isLoading } = useQuery({
    queryKey: ["hero_slides", "all"],
    queryFn: fetchSlides,
  });

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<HeroSlide | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<"bg" | "fg" | null>(null);

  const bgInputRef = useRef<HTMLInputElement>(null);
  const fgInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!selectedId && slides.length > 0) setSelectedId(slides[0].id);
  }, [slides, selectedId]);

  useEffect(() => {
    const s = slides.find((x) => x.id === selectedId);
    setDraft(s ? { ...s } : null);
  }, [selectedId, slides]);

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["hero_slides"] });
  };

  const update = (patch: Partial<HeroSlide>) => {
    setDraft((d) => (d ? { ...d, ...patch } : d));
  };

  const addSlide = async () => {
    const nextOrder = (slides[slides.length - 1]?.display_order ?? 0) + 1;
    const { data, error } = await supabase
      .from("hero_slides")
      .insert(emptySlide(nextOrder))
      .select()
      .single();
    if (error) return toast.error(error.message);
    toast.success("New slide added");
    invalidate();
    setSelectedId(data.id);
  };

  const removeSlide = async (id: string) => {
    if (!confirm("Delete this slide?")) return;
    const { error } = await supabase.from("hero_slides").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Slide deleted");
    setSelectedId(null);
    invalidate();
  };

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    const { id, ...rest } = draft;
    const { error } = await supabase
      .from("hero_slides")
      .update(rest)
      .eq("id", id);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Changes saved");
    invalidate();
  };

  const toggleActive = async (slide: HeroSlide, v: boolean) => {
    update({ is_active: v });
    const { error } = await supabase
      .from("hero_slides")
      .update({ is_active: v })
      .eq("id", slide.id);
    if (error) return toast.error(error.message);
    invalidate();
  };

  const move = async (slide: HeroSlide, dir: -1 | 1) => {
    const sorted = [...slides].sort((a, b) => a.display_order - b.display_order);
    const idx = sorted.findIndex((s) => s.id === slide.id);
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= sorted.length) return;
    const other = sorted[swapIdx];
    const a = supabase
      .from("hero_slides")
      .update({ display_order: other.display_order })
      .eq("id", slide.id);
    const b = supabase
      .from("hero_slides")
      .update({ display_order: slide.display_order })
      .eq("id", other.id);
    const [r1, r2] = await Promise.all([a, b]);
    if (r1.error || r2.error)
      return toast.error(r1.error?.message ?? r2.error?.message ?? "Reorder failed");
    invalidate();
  };

  const upload = async (file: File, kind: "bg" | "fg") => {
    if (!draft) return;
    setUploading(kind);
    try {
      const ext = file.name.split(".").pop() || "png";
      const path = `${draft.id}/${kind}-${Date.now()}.${ext}`;
      const up = await supabase.storage
        .from(BUCKET)
        .upload(path, file, { upsert: true, contentType: file.type });
      if (up.error) throw up.error;
      const signed = await supabase.storage
        .from(BUCKET)
        .createSignedUrl(path, SIGNED_URL_EXPIRES);
      if (signed.error) throw signed.error;
      const url = signed.data.signedUrl;
      if (kind === "bg") update({ background_image_url: url });
      else update({ foreground_image_url: url });
      toast.success("Image uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(null);
    }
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
            {isLoading && (
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading slides…
              </div>
            )}
            {slides.map((s) => (
              <div
                key={s.id}
                className={cn(
                  "rounded-2xl border p-3 flex gap-3 transition",
                  s.id === selectedId
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:border-primary/40",
                )}
              >
                <button
                  onClick={() => setSelectedId(s.id)}
                  className="flex gap-3 min-w-0 flex-1 text-left"
                >
                  {s.background_image_url ? (
                    <img
                      src={s.background_image_url}
                      alt=""
                      className="h-16 w-24 rounded-lg object-cover shrink-0"
                    />
                  ) : (
                    <div className="h-16 w-24 rounded-lg bg-muted shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold truncate">
                      {s.title}{" "}
                      <span className="text-primary">{s.highlighted_text}</span>
                    </div>
                    <div className="text-xs text-muted-foreground truncate mt-0.5">
                      Order #{s.display_order}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span
                        className={cn(
                          "text-[10px] px-2 py-0.5 rounded-full font-semibold",
                          s.is_active
                            ? "bg-primary/20 text-primary"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        {s.is_active ? "ACTIVE" : "DRAFT"}
                      </span>
                    </div>
                  </div>
                </button>
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => move(s, -1)}
                    className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10"
                    aria-label="Move up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => move(s, 1)}
                    className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10"
                    aria-label="Move down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Editor */}
          {draft && (
            <div className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 lg:p-8 space-y-5 h-fit">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h2 className="text-lg font-semibold">Edit Slide</h2>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">Active</span>
                  <Switch
                    checked={draft.is_active}
                    onCheckedChange={(v) => toggleActive(draft, v)}
                  />
                </div>
              </div>

              {/* Preview */}
              <div className="aspect-video rounded-xl overflow-hidden relative border border-border bg-muted">
                {draft.background_image_url && (
                  <img
                    src={draft.background_image_url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-background/85 to-transparent flex items-end p-6">
                  <div>
                    <div className="text-xl font-bold">
                      {draft.title}{" "}
                      <span className="text-primary">
                        {draft.highlighted_text}
                      </span>
                    </div>
                    <div
                      className="text-xs text-muted-foreground mt-1 line-clamp-2 max-w-md"
                      dangerouslySetInnerHTML={{ __html: draft.description }}
                    />
                  </div>
                </div>
                {draft.foreground_image_url && (
                  <img
                    src={draft.foreground_image_url}
                    alt=""
                    className="absolute bottom-0 right-2 h-[92%] w-auto object-contain object-bottom"
                  />
                )}
              </div>

              {/* Uploads */}
              <div className="grid gap-3 sm:grid-cols-2">
                <UploadCard
                  label="Background Image"
                  url={draft.background_image_url}
                  loading={uploading === "bg"}
                  onPick={() => bgInputRef.current?.click()}
                  onClear={() => update({ background_image_url: "" })}
                />
                <input
                  ref={bgInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) upload(f, "bg");
                    e.target.value = "";
                  }}
                />
                <UploadCard
                  label="Foreground / Hero Image"
                  url={draft.foreground_image_url}
                  loading={uploading === "fg"}
                  onPick={() => fgInputRef.current?.click()}
                  onClear={() => update({ foreground_image_url: "" })}
                />
                <input
                  ref={fgInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) upload(f, "fg");
                    e.target.value = "";
                  }}
                />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Badge Text">
                    <input
                      value={draft.badge_text}
                      onChange={(e) => update({ badge_text: e.target.value })}
                      className="input"
                    />
                  </Field>
                  <Field label="Display Order">
                    <input
                      type="number"
                      value={draft.display_order}
                      onChange={(e) =>
                        update({ display_order: Number(e.target.value) || 0 })
                      }
                      className="input"
                    />
                  </Field>
                </div>
                <Field label="Title">
                  <input
                    value={draft.title}
                    onChange={(e) => update({ title: e.target.value })}
                    className="input"
                  />
                </Field>
                <Field label="Highlighted Text (emerald accent)">
                  <input
                    value={draft.highlighted_text}
                    onChange={(e) =>
                      update({ highlighted_text: e.target.value })
                    }
                    className="input"
                  />
                </Field>
                <Field label="Description (HTML rich text supported)">
                  <textarea
                    rows={4}
                    value={draft.description}
                    onChange={(e) => update({ description: e.target.value })}
                    className="input resize-none"
                  />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Primary Button Text">
                    <input
                      value={draft.primary_button_text}
                      onChange={(e) =>
                        update({ primary_button_text: e.target.value })
                      }
                      className="input"
                    />
                  </Field>
                  <Field label="Primary Button URL">
                    <input
                      value={draft.primary_button_url}
                      onChange={(e) =>
                        update({ primary_button_url: e.target.value })
                      }
                      className="input"
                    />
                  </Field>
                  <Field label="Secondary Button Text">
                    <input
                      value={draft.secondary_button_text}
                      onChange={(e) =>
                        update({ secondary_button_text: e.target.value })
                      }
                      className="input"
                    />
                  </Field>
                  <Field label="Secondary Button URL">
                    <input
                      value={draft.secondary_button_url}
                      onChange={(e) =>
                        update({ secondary_button_url: e.target.value })
                      }
                      className="input"
                    />
                  </Field>
                </div>

                <div className="pt-2">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                    Statistics
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {([1, 2, 3] as const).map((n) => (
                      <div key={n} className="space-y-3">
                        <Field label={`Stat ${n} Value`}>
                          <input
                            value={
                              draft[
                                `stat${n}_value` as keyof HeroSlide
                              ] as string
                            }
                            onChange={(e) =>
                              update({
                                [`stat${n}_value`]: e.target.value,
                              } as Partial<HeroSlide>)
                            }
                            className="input"
                          />
                        </Field>
                        <Field label={`Stat ${n} Label`}>
                          <input
                            value={
                              draft[
                                `stat${n}_label` as keyof HeroSlide
                              ] as string
                            }
                            onChange={(e) =>
                              update({
                                [`stat${n}_label`]: e.target.value,
                              } as Partial<HeroSlide>)
                            }
                            className="input"
                          />
                        </Field>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={save}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-[var(--primary-hover)] px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)] disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Save Changes
                </button>
                <button
                  onClick={() => removeSlide(draft.id)}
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

function UploadCard({
  label,
  url,
  loading,
  onPick,
  onClear,
}: {
  label: string;
  url: string;
  loading: boolean;
  onPick: () => void;
  onClear: () => void;
}) {
  return (
    <div className="rounded-xl border border-border p-3 space-y-2">
      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      {url ? (
        <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
          <img src={url} alt="" className="h-full w-full object-cover" />
        </div>
      ) : (
        <div className="aspect-video rounded-lg bg-muted grid place-items-center text-xs text-muted-foreground">
          No image
        </div>
      )}
      <div className="flex gap-2">
        <button
          onClick={onPick}
          disabled={loading}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-dashed border-border py-2 text-xs text-muted-foreground hover:text-primary hover:border-primary transition disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Upload className="h-3.5 w-3.5" />
          )}
          {url ? "Replace" : "Upload"}
        </button>
        {url && (
          <button
            onClick={onClear}
            className="rounded-lg border border-border py-2 px-3 text-xs text-muted-foreground hover:text-destructive hover:border-destructive/40 transition"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
