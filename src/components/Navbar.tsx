import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, TrendingUp, Phone, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/training", label: "Training" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Promo Top Banner */}
      <div className="bg-primary text-primary-foreground text-xs sm:text-sm">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-medium truncate">
            <Tag className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              Get 20% off this month when you try our services!
            </span>
          </div>
          <a
            href="tel:8237220005"
            className="hidden sm:inline-flex items-center gap-2 font-semibold hover:opacity-90"
          >
            <Phone className="h-3.5 w-3.5" /> 8237220005
          </a>
        </div>
      </div>

      <div
        className={cn(
          "transition-all duration-500",
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 group">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_20px_rgba(16,185,129,0.5)] group-hover:scale-105 transition">
                <TrendingUp className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="text-lg font-bold tracking-tight text-foreground">
                Expert<span className="text-primary">Action</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {links.map((l) => {
                const active = location.pathname === l.to;
                return (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={cn(
                      "px-4 py-2 text-sm font-medium rounded-full transition-colors",
                      active
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <Button
                asChild
                className="hidden sm:inline-flex bg-primary hover:bg-[var(--primary-hover)] text-primary-foreground font-semibold rounded-full px-6 shadow-[0_6px_24px_-6px_rgba(16,185,129,0.7)]"
              >
                <Link to="/contact">Get Started</Link>
              </Button>
              <button
                className="lg:hidden grid h-10 w-10 place-items-center rounded-lg border border-border text-foreground"
                onClick={() => setOpen((v) => !v)}
                aria-label="Menu"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {open && (
            <div className="lg:hidden pb-6 pt-2 animate-slide-up-fade">
              <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-3">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background/50"
                  >
                    {l.label}
                  </Link>
                ))}
                <a
                  href="tel:8237220005"
                  className="px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background/50 flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" /> 8237220005
                </a>
                <Link
                  to="/contact"
                  className="mt-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground text-center text-sm font-semibold"
                >
                  Get Started
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
