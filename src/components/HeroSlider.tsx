import { useEffect, useState, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fallbackHeroSlides, type HeroSlide } from "@/data/heroSlides";
import { cn } from "@/lib/utils";

// Inline MagicRings component to avoid extending the number of files
const MagicRings = ({ color, colorTwo, ringCount, hoverScale, opacity }: any) => {
  return (
    <div
      className="relative flex items-center justify-center transition-transform duration-500 ease-out hover:scale-125"
      style={{ opacity, transform: `scale(${hoverScale || 1})` }}
    >
      {[...Array(ringCount)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full border-2"
          style={{
            width: `${100 + i * 40}px`,
            height: `${100 + i * 40}px`,
            borderColor: i % 2 === 0 ? color : colorTwo,
            animation: `spin ${10 + i * 2}s linear infinite ${i % 2 === 0 ? "normal" : "reverse"}`,
            opacity: 1 - i * 0.15,
          }}
        />
      ))}
    </div>
  );
};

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
    <section className="relative h-screen min-h-[720px] w-full overflow-hidden group bg-[#0B1120]">
      {/* Inline styles for custom animations like Float and Spin */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
        .slider-transition {
          transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.8s ease-in-out;
        }
      `}</style>

      {/* Background images with Ken Burns and Parallax (bg-fixed) */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-1200",
            i === index ? "opacity-100 z-0" : "opacity-0 -z-10",
          )}
        >
          <div
            key={`${s.id}-${index === i}`}
            className={cn(
              "absolute inset-0 bg-cover bg-center bg-fixed",
              i === index && "animate-ken-burns",
            )}
            style={{
              backgroundImage: `url(${s.background_image_url || bg})`,
            }}
          />
        </div>
      ))}

      {/* Premium Navy Overlays */}
      <div className="absolute inset-0 bg-linear-to-r from-[#0B1120] via-[#0B1120]/85 to-[#0B1120]/40 z-0" />
      <div className="absolute inset-0 bg-linear-to-t from-[#0B1120] via-transparent to-[#0B1120]/60 z-0" />

      {/* Emerald glow behind mentor */}
      <div className="pointer-events-none absolute right-[-8%] top-1/2 -translate-y-1/2 hidden md:block z-0">
        <div className="h-[720px] w-[720px] rounded-full bg-[#10B981]/20 blur-[120px] animate-glow-pulse" />
      </div>

      {/* Floating Magic Rings Integration */}
      <div className="absolute top-1/2 right-[10%] -translate-y-1/2 z-0 animate-float opacity-50 hidden md:block">
        <div style={{ width: '600px', height: '400px', position: 'relative' }} className="flex items-center justify-center">
          <MagicRings
            color="#A855F7"
            colorTwo="#6366F1"
            ringCount={6}
            speed={1}
            attenuation={10}
            lineThickness={2}
            baseRadius={0.35}
            radiusStep={0.1}
            scaleRate={0.1}
            opacity={1}
            blur={0}
            noiseAmount={0.1}
            rotation={0}
            ringGap={1.5}
            fadeIn={0.7}
            fadeOut={0.5}
            followMouse={false}
            mouseInfluence={0.2}
            hoverScale={1.2}
            parallax={0.05}
            clickBurst={false}
          />
        </div>
      </div>

      {/* Foreground / mentor portrait */}
      {slide.foreground_image_url && (
        <div className="pointer-events-none absolute bottom-0 right-0 hidden md:flex items-end justify-end w-1/2 h-full z-10">
          <img
            key={`fg-${slide.id}`}
            src={slide.foreground_image_url}
            alt=""
            loading="eager"
            decoding="async"
            className="relative h-[95%] w-auto object-contain object-bottom animate-slide-up-fade drop-shadow-[0_20px_60px_rgba(16,185,129,0.35)] animate-float"
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 h-full flex items-center">
        {slides.map((s, i) => (
          <div 
            key={`content-${s.id}`}
            className={cn(
              "absolute max-w-2xl pt-20 slider-transition",
              i === index ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-8 pointer-events-none"
            )}
          >
            {s.badge_text && (
              <div
                className="animate-slide-up-fade inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#1E293B]/80 backdrop-blur px-4 py-1.5 text-xs font-semibold text-[#10B981] uppercase tracking-widest"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                {s.badge_text}
              </div>
            )}
            <h1
              className="animate-slide-up-fade mt-6 text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-[#F8FAFC]"
              style={{ animationDelay: "0.1s" }}
            >
              {s.title}
              {s.highlighted_text && (
                <>
                  {" "}
                  <span className="text-[#10B981]">{s.highlighted_text}</span>
                </>
              )}
            </h1>
            {s.description && (
              <div
                className="animate-slide-up-fade mt-6 max-w-xl text-base sm:text-lg text-[#94A3B8] leading-relaxed prose-hero"
                style={{ animationDelay: "0.25s" }}
                dangerouslySetInnerHTML={{ __html: s.description }}
              />
            )}
            <div
              className="animate-slide-up-fade mt-9 flex flex-wrap gap-4"
              style={{ animationDelay: "0.4s" }}
            >
              {s.primary_button_text && (
                <Link
                  to={s.primary_button_url || "/"}
                  className="inline-flex items-center gap-2 rounded-full bg-[#10B981] hover:bg-[#059669] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(16,185,129,0.8)] transition-all hover:scale-[1.03]"
                >
                  {s.primary_button_text}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              {s.secondary_button_text && (
                <Link
                  to={s.secondary_button_url || "/about"}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/60 bg-[#1E293B]/80 px-7 py-3.5 text-sm font-semibold text-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#0B1120] transition backdrop-blur"
                >
                  {s.secondary_button_text}
                </Link>
              )}
            </div>

            <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
              {[
                { n: s.stat1_value, l: s.stat1_label },
                { n: s.stat2_value, l: s.stat2_label },
                { n: s.stat3_value, l: s.stat3_label },
              ]
                .filter((stat) => stat.n || stat.l)
                .map((stat, idx) => (
                  <div key={`${s.id}-stat-${idx}`}>
                    <div className="text-2xl lg:text-3xl font-bold text-[#F8FAFC]">
                      {stat.n}
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-wider text-[#94A3B8]">
                      {stat.l}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 grid h-12 w-12 place-items-center rounded-full border border-[#1E293B] bg-[#1E293B]/70 backdrop-blur text-[#F8FAFC] opacity-0 group-hover:opacity-100 transition hover:bg-[#10B981] hover:border-[#10B981] md:opacity-70"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 grid h-12 w-12 place-items-center rounded-full border border-[#1E293B] bg-[#1E293B]/70 backdrop-blur text-[#F8FAFC] opacity-0 group-hover:opacity-100 transition hover:bg-[#10B981] hover:border-[#10B981] md:opacity-70"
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
                    ? "w-10 bg-[#10B981]"
                    : "w-4 bg-[#94A3B8]/40 hover:bg-[#94A3B8]",
                )}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}