import { useEffect, useState } from "react";
import { Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { cn } from "../utils/cn";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Achievements", href: "#achievements" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div
        className={cn(
          "hidden overflow-hidden bg-ink-900 text-slate-300 transition-all duration-500 md:block",
          scrolled ? "max-h-0" : "max-h-12"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[12.5px]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-brand-400" />
              Amdar Rd, Near Satara Police Station, Chhatrapati Sambhajinagar
            </span>
            <span className="hidden items-center gap-1.5 lg:flex">
              <Clock size={13} className="text-brand-400" />
              Open Daily · 5:00 AM – 10:00 PM
            </span>
          </div>
          <a
            href="tel:+918888363921"
            className="flex items-center gap-1.5 font-semibold text-white transition hover:text-brand-300"
          >
            <Phone size={13} className="text-brand-400" />
            088883 63921
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={cn(
          "transition-all duration-500",
          scrolled
            ? "border-b border-slate-200/80 bg-white/90 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.15)] backdrop-blur-xl"
            : "bg-white/60 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-3">
            <img
              src={new URL("../assets/Flex-Studio-8K.webp", import.meta.url).href}
              alt="Flex Studio Gym logo"
              width={72}
              height={44}
              decoding="async"
              className="h-11 w-16 shrink-0 rounded-lg object-cover sm:w-[72px]"
            />
            <span className="leading-none">
              <span className="block font-display text-[22px] font-bold uppercase tracking-wide text-slate-900">
                Flex<span className="text-brand-600"> Studio</span>
              </span>
              <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.32em] text-slate-400">
                Gym · Est. Sambhajinagar
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  "relative rounded-lg px-3.5 py-2 text-[13.5px] font-semibold transition",
                  active === l.href
                    ? "text-brand-700"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand-600 transition-all duration-300",
                    active === l.href ? "opacity-100" : "opacity-0"
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="hidden rounded-xl bg-slate-900 px-5 py-2.5 text-[13.5px] font-bold text-white shadow-lg shadow-slate-900/20 transition hover:bg-brand-600 hover:shadow-brand-600/30 sm:inline-flex"
            >
              Join Now
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-500 lg:hidden",
            open ? "max-h-[480px] border-t border-slate-100" : "max-h-0"
          )}
        >
          <nav aria-label="Mobile navigation" className="space-y-1 px-4 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-lg px-4 py-2.5 text-sm font-semibold transition",
                  active === l.href
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-600 hover:bg-slate-50"
                )}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl bg-brand-600 px-4 py-3 text-center text-sm font-bold text-white"
            >
              Join Now
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
