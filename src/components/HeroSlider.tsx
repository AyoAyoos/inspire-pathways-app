import { useEffect, useState, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fallbackHeroSlides, type HeroSlide } from "@/data/heroSlides";
import { cn } from "@/lib/utils";

async function fetchActiveSlides(): Promise<HeroSlide[]> {
  const { data, error } = await supabase
    .from("hero_slides")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as HeroSlide[];
}

export function HeroSlider() {
  const { data } = useQuery({
    queryKey: ["hero_slides", "active"],
    queryFn: fetchActiveSlides,
  });

  const slides = data && data.length > 0 ? data : fallbackHeroSlides;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= slides.length) setIndex(0);
  }, [slides.length, index]);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % slides.length),
    [slides.length],
  );
  const prev = () =>
    setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next, slides.length]);

  const slide = slides[Math.min(index, slides.length - 1)];

  const bg =
    slide.background_image_url ||
    "https://images.unsplash.com/photo-1642790551116-18e150f248e5?auto=format&fit=crop&w=1920&q=80";

  return (
    <section className="relative h-screen min-h-[720px] w-full overflow-hidden group">
      {/* Background images with Ken Burns */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1200ms]",
            i === index ? "opacity-100" : "opacity-0",
          )}
        >
          <div
            key={`${s.id}-${index === i}`}
            className={cn(
              "absolute inset-0 bg-cover bg-center",
              i === index && "animate-ken-burns",
            )}
            style={{
              backgroundImage: `url(${s.background_image_url || bg})`,
            }}
          />
        </div>
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />

      {/* Emerald glow behind mentor */}
      <div className="pointer-events-none absolute right-[-8%] top-1/2 -translate-y-1/2 hidden md:block">
        <div className="h-[720px] w-[720px] rounded-full bg-primary/25 blur-[120px] animate-glow-pulse" />
      </div>

      {/* Foreground / mentor portrait */}
      {slide.foreground_image_url && (
        <div className="pointer-events-none absolute bottom-0 right-0 hidden md:flex items-end justify-end w-1/2 h-full">
          <img
            key={`fg-${slide.id}`}
            src={slide.foreground_image_url}
            alt=""
            loading="eager"
            decoding="async"
            className="relative h-[95%] w-auto object-contain object-bottom animate-slide-up-fade drop-shadow-[0_20px_60px_rgba(16,185,129,0.35)]"
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl pt-20">
          {slide.badge_text && (
            <div
              key={`kicker-${slide.id}`}
              className="animate-slide-up-fade inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary uppercase tracking-widest"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {slide.badge_text}
            </div>
          )}
          <h1
            key={`title-${slide.id}`}
            className="animate-slide-up-fade mt-6 text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-foreground"
            style={{ animationDelay: "0.1s" }}
          >
            {slide.title}
            {slide.highlighted_text && (
              <>
                {" "}
                <span className="text-primary">{slide.highlighted_text}</span>
              </>
            )}
          </h1>
          {slide.description && (
            <div
              key={`sub-${slide.id}`}
              className="animate-slide-up-fade mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed prose-hero"
              style={{ animationDelay: "0.25s" }}
              dangerouslySetInnerHTML={{ __html: slide.description }}
            />
          )}
          <div
            key={`cta-${slide.id}`}
            className="animate-slide-up-fade mt-9 flex flex-wrap gap-4"
            style={{ animationDelay: "0.4s" }}
          >
            {slide.primary_button_text && (
              <Link
                to={slide.primary_button_url || "/"}
                className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-[var(--primary-hover)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_rgba(16,185,129,0.8)] transition-all hover:scale-[1.03]"
              >
                {slide.primary_button_text}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            {slide.secondary_button_text && (
              <Link
                to={slide.secondary_button_url || "/about"}
                className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-7 py-3.5 text-sm font-semibold text-accent hover:bg-accent hover:text-accent-foreground transition"
              >
                {slide.secondary_button_text}
              </Link>
            )}
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { n: slide.stat1_value, l: slide.stat1_label },
              { n: slide.stat2_value, l: slide.stat2_label },
              { n: slide.stat3_value, l: slide.stat3_label },
            ]
              .filter((s) => s.n || s.l)
              .map((s, i) => (
                <div key={`${slide.id}-stat-${i}`}>
                  <div className="text-2xl lg:text-3xl font-bold text-foreground">
                    {s.n}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {s.l}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 grid h-12 w-12 place-items-center rounded-full border border-border bg-card/70 backdrop-blur text-foreground opacity-0 group-hover:opacity-100 transition hover:bg-primary hover:text-primary-foreground hover:border-primary md:opacity-70"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 grid h-12 w-12 place-items-center rounded-full border border-border bg-card/70 backdrop-blur text-foreground opacity-0 group-hover:opacity-100 transition hover:bg-primary hover:text-primary-foreground hover:border-primary md:opacity-70"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === index
                    ? "w-10 bg-primary"
                    : "w-4 bg-muted-foreground/40 hover:bg-muted-foreground",
                )}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
