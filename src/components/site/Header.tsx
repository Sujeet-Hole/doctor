import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { clinicConfig } from "@/config";
import { navLinks } from "@/data/site";
import { WhatsAppButton } from "./ui";

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`grid size-10 place-items-center rounded-xl ${light ? "bg-white text-primary" : "bg-primary text-white"}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-xl font-semibold ${light ? "text-white" : "text-ink"}`}
        >
          {clinicConfig.doctorName}
        </span>
        <span className={`block text-xs ${light ? "text-white/70" : "text-muted-foreground"}`}>
          Obstetrics &amp; Gynaecology
        </span>
      </span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/92 backdrop-blur">
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" aria-label={`${clinicConfig.doctorName}, home`}>
          <BrandMark />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={isActive(l.to) ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-[0.95rem] font-medium transition-colors ${
                isActive(l.to)
                  ? "bg-accent text-primary"
                  : "text-foreground/80 hover:bg-muted hover:text-primary"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <WhatsAppButton className="min-h-11">Book on WhatsApp</WhatsAppButton>
        </div>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-line lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-background lg:hidden"
        >
          <div className="container-x flex flex-col gap-1 py-3">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                aria-current={isActive(l.to) ? "page" : undefined}
                className={`rounded-lg px-3 py-3 text-base font-medium ${
                  isActive(l.to) ? "bg-accent text-primary" : "text-foreground/85"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <WhatsAppButton className="mt-2 w-full">Book on WhatsApp</WhatsAppButton>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
