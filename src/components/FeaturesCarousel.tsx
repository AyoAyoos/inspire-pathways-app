import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  ChevronLeft,
  ChevronRight,
  LineChart,
  ShieldCheck,
  Zap,
  Users,
  Target,
  Award,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

const features: Feature[] = [
  {
    icon: LineChart,
    title: "Live Trading Room",
    desc: "Watch expert traders execute real setups in Indian and global markets every session.",
  },
  {
    icon: ShieldCheck,
    title: "Risk-First Framework",
    desc: "Master position sizing, stop placement and portfolio hedging before chasing returns.",
  },
  {
    icon: Zap,
    title: "Algo & Systems",
    desc: "Backtest and deploy rule-based strategies with our vetted algorithmic playbooks.",
  },
  {
    icon: Users,
    title: "Private Community",
    desc: "Peer network of 15,000+ traders sharing setups, journals and psychology wins.",
  },
  {
    icon: Target,
    title: "1-on-1 Mentorship",
    desc: "Personalized coaching calls with senior mentors to fix leaks in your process.",
  },
  {
    icon: Award,
    title: "Certified Curriculum",
    desc: "Structured tracks recognized across capital markets — beginner to advanced.",
  },
];

export function FeaturesCarousel() {
  const autoplay = useRef(
    Autoplay({ delay: 4000, stopOnMouseEnter: true, stopOnInteraction: false }),
  );
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [autoplay.current],
  );
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    setSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", () => {
      setSnaps(emblaApi.scrollSnapList());
      onSelect();
    });
    onSelect();
  }, [emblaApi]);

  return (
    <div className="relative mt-14">
      <div className="overflow-hidden -mx-3" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {features.map((f) => (
            <div
              key={f.title}
              className="min-w-0 shrink-0 grow-0 basis-full sm:basis-1/2 lg:basis-1/3 px-3"
            >
              <div className="group h-full rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent/50 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(245,158,11,0.35)]">
                <div className="grid h-14 w-14 place-items-center rounded-xl border border-accent/40 bg-background/60 text-accent transition-colors group-hover:border-accent">
                  <f.icon className="h-7 w-7" strokeWidth={1.75} />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={scrollPrev}
        aria-label="Previous"
        className="absolute top-1/2 -left-2 lg:-left-6 -translate-y-1/2 z-10 grid h-11 w-11 place-items-center rounded-full border border-border bg-card/80 backdrop-blur text-foreground transition hover:bg-primary hover:text-primary-foreground hover:border-primary"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={scrollNext}
        aria-label="Next"
        className="absolute top-1/2 -right-2 lg:-right-6 -translate-y-1/2 z-10 grid h-11 w-11 place-items-center rounded-full border border-border bg-card/80 backdrop-blur text-foreground transition hover:bg-primary hover:text-primary-foreground hover:border-primary"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="mt-10 flex items-center justify-center gap-2">
        {snaps.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === selected
                ? "w-10 bg-primary"
                : "w-4 bg-muted-foreground/40 hover:bg-muted-foreground",
            )}
          />
        ))}
      </div>
    </div>
  );
}
