import { useEffect, useState, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { heroSlides } from "@/data/heroSlides";
import mentorAsset from "@/assets/mentor.png.asset.json";
import { cn } from "@/lib/utils";

export function HeroSlider() {
  const slides = heroSlides.filter((s) => s.isActive);
  const [index, setIndex] = useState(0);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % slides.length),
    [slides.length],
  );
  const prev = () =>
    setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const slide = slides[index];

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
            style={{ backgroundImage: `url(${s.imageUrl})` }}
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

      {/* Mentor portrait */}
      <div className="pointer-events-none absolute bottom-0 right-0 hidden md:flex items-end justify-end w-1/2 h-full">
        <div className="relative h-[105%] w-full flex items-end justify-end">
          <div className="absolute inset-0 bg-gradient-to-l from-primary/20 via-transparent to-transparent blur-3xl" />
          <img
            src={mentorAsset.url}
            alt="Lead mentor at ExpertAction Academy"
            className="relative z-10 h-[95%] w-auto object-contain object-bottom drop-shadow-[0_25px_60px_rgba(16,185,129,0.35)]"
            style={{
              maskImage:
                "radial-gradient(ellipse 90% 90% at 50% 55%, black 70%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 90% 90% at 50% 55%, black 70%, transparent 100%)",
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl pt-20">
          <div
            key={`kicker-${slide.id}`}
            className="animate-slide-up-fade inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary uppercase tracking-widest"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Trading Academy
          </div>
          <h1
            key={`title-${slide.id}`}
            className="animate-slide-up-fade mt-6 text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-foreground"
            style={{ animationDelay: "0.1s" }}
          >
            {slide.title.split(" ").map((word, i, arr) =>
              i === arr.length - 2 || i === arr.length - 1 ? (
                <span key={i} className="text-primary">
                  {word}{" "}
                </span>
              ) : (
                <span key={i}>{word} </span>
              ),
            )}
          </h1>
          <p
            key={`sub-${slide.id}`}
            className="animate-slide-up-fade mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed"
            style={{ animationDelay: "0.25s" }}
          >
            {slide.subtitle}
          </p>
          <div
            key={`cta-${slide.id}`}
            className="animate-slide-up-fade mt-9 flex flex-wrap gap-4"
            style={{ animationDelay: "0.4s" }}
          >
            <Link
              to={slide.buttonUrl}
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-[var(--primary-hover)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_rgba(16,185,129,0.8)] transition-all hover:scale-[1.03]"
            >
              {slide.buttonText}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-7 py-3.5 text-sm font-semibold text-accent hover:bg-accent hover:text-accent-foreground transition"
            >
              Meet the Mentor
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { n: "15K+", l: "Students" },
              { n: "92%", l: "Success Rate" },
              { n: "20Y", l: "Experience" },
            ].map((s) => (
              <div key={s.l}>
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

      {/* Dots */}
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
    </section>
  );
}
