import { ArrowUp, Clock, Dumbbell, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "./icons";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Achievements", href: "#achievements" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
];

const programs = [
  "Strength Training",
  "Bodybuilding & Competition Prep",
  "Weight Loss & Fat Burn",
  "Personal Training",
  "HIIT & CrossFit",
  "Cardio & Wellness",
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                <Dumbbell size={22} strokeWidth={2.4} />
              </span>
              <span className="leading-none">
                <span className="block font-display text-[22px] font-bold uppercase tracking-wide text-white">
                  Flex<span className="text-brand-400"> Studio</span>
                </span>
                <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.32em] text-slate-500">
                  Gym · Sambhajinagar
                </span>
              </span>
            </a>
            <p className="mt-5 text-[13.5px] leading-relaxed">
              Chhatrapati Sambhajinagar's 5.0★ rated gym. Championship coaching, premium equipment
              and a community that never lets you quit.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "WhatsApp", href: "https://wa.me/918888363921" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-300 ring-1 ring-white/10 transition hover:bg-brand-600 hover:text-white"
                >
                  {s.label === "Instagram" ? (
                    <InstagramIcon size={17} />
                  ) : (
                    <Phone size={16} />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[13.5px] font-medium transition hover:text-brand-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white">
              Programs
            </h3>
            <ul className="mt-5 space-y-2.5">
              {programs.map((p) => (
                <li key={p}>
                  <a href="#programs" className="text-[13.5px] font-medium transition hover:text-brand-300">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white">
              Get In Touch
            </h3>
            <ul className="mt-5 space-y-4 text-[13.5px]">
              <li className="flex gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-brand-400" />
                <span>
                  Plot No. 28, Amdar Rd, Near Satara Police Station, Satara Deolai Parisar,
                  Chhatrapati Sambhajinagar 431009
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-brand-400" />
                <div>
                  <a href="tel:+918888363921" className="block font-bold text-white transition hover:text-brand-300">
                    088883 63921
                  </a>
                  <a href="mailto:flexstudiogym@gmail.com" className="mt-1 block text-[12.5px] text-slate-400 transition hover:text-brand-300">
                    flexstudiogym@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-brand-400" />
                <span>
                  Mon – Sat: 5 AM – 10 PM
                  <br />
                  Sunday: 6 AM – 9 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[12.5px] sm:flex-row">
          <p>
            © {new Date().getFullYear()} Flex Studio Gym. All rights reserved. Made with strength in
            Chhatrapati Sambhajinagar.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 font-bold text-white ring-1 ring-white/10 transition hover:bg-brand-600"
          >
            Back to Top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
