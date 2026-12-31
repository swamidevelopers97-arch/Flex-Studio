import { ArrowRight, Award, CalendarCheck, MapPin, Play, ShieldCheck, Star, Users } from "lucide-react";
import { Counter, Reveal, Stars } from "./ui";

const heroImg = new URL("../assets/Gym-8K.webp", import.meta.url).href;
const coachImg =
  "https://images.pexels.com/photos/29773896/pexels-photo-29773896.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Active Members" },
  { icon: Award, value: 12, suffix: "+", label: "Titles & Medals" },
  { icon: ShieldCheck, value: 8, suffix: "+", label: "Expert Coaches" },
  { icon: CalendarCheck, value: 6, suffix: "+", label: "Years of Trust" },
];

export default function Hero() {
  return (
    <section id="home" aria-label="Flex Studio Gym hero" className="relative overflow-hidden bg-white pt-[76px] md:pt-[118px]">
      {/* Background decor */}
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 top-64 h-[380px] w-[380px] rounded-full bg-orange-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 pb-16 pt-10 lg:grid-cols-2 lg:gap-8 lg:pb-24 lg:pt-14">
          {/* Copy */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[12px] font-semibold text-slate-600 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Now Open · 5:00 AM – 10:00 PM
                <span className="hidden text-slate-300 sm:inline">|</span>
                <span className="hidden items-center gap-1 sm:inline-flex">
                  <MapPin size={13} className="text-brand-600" />
                  Satara Deolai Parisar
                </span>
              </span>
            </Reveal>

            <Reveal delay={1}>
              <h1 className="mt-6 font-display text-[52px] font-bold uppercase leading-[0.98] tracking-tight text-slate-900 sm:text-7xl lg:text-[84px]">
                Train Hard.
                <br />
                Stay <span className="relative inline-block text-brand-600">
                  Flexed
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 200 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 9C60 3 140 3 198 8"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      className="text-brand-300"
                    />
                  </svg>
                </span>
                <br />
                For Life.
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-slate-500 sm:text-lg">
                Chhatrapati Sambhajinagar's highest-rated gym —{" "}
                <strong className="font-semibold text-slate-800">5.0★ on Google</strong>. World-class
                equipment, championship-level coaching by{" "}
                <strong className="font-semibold text-slate-800">Mr. India Ganesh Dusariya</strong>,
                and a community that pushes you further.
              </p>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#pricing"
                  className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-[15px] font-bold text-white shadow-xl shadow-brand-600/25 transition hover:bg-brand-700 hover:shadow-brand-700/30"
                >
                  Start Your Journey
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#gallery"
                  className="group inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-[15px] font-bold text-slate-800 shadow-sm transition hover:border-slate-300 hover:shadow-md"
                >
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white pulse-ring">
                    <Play size={13} fill="currentColor" />
                  </span>
                  View Gallery
                </a>
              </div>
            </Reveal>

            <Reveal delay={4}>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {[
                      "https://images.pexels.com/photos/29773894/pexels-photo-29773894.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=80&w=80",
                      "https://images.pexels.com/photos/13965872/pexels-photo-13965872.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=80&w=80",
                      "https://images.pexels.com/photos/27823130/pexels-photo-27823130.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=80&w=80",
                      "https://images.pexels.com/photos/14599068/pexels-photo-14599068.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=80&w=80",
                    ].map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`Flex Studio Gym member ${i + 1}`}
                        className="h-10 w-10 rounded-full border-2 border-white object-cover shadow"
                        loading="lazy"
                        decoding="async"
                      />
                    ))}
                  </div>
                  <div className="text-[13px] leading-tight">
                    <span className="block font-bold text-slate-900">500+ members</span>
                    <span className="text-slate-500">transforming daily</span>
                  </div>
                </div>
                <div className="h-10 w-px bg-slate-200" />
                <div>
                  <div className="flex items-center gap-2">
                    <Stars size={15} />
                    <span className="text-[15px] font-extrabold text-slate-900">5.0</span>
                  </div>
                  <span className="text-[13px] text-slate-500">Google rating · Verified reviews</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Visual */}
          <Reveal delay={2} className="relative">
            <div className="relative">
              <div className="img-zoom relative overflow-hidden rounded-[28px] shadow-2xl shadow-slate-900/20">
                <img
                  src={heroImg}
                  alt="Flex Studio Gym interior in Satara Deolai Parisar, Chhatrapati Sambhajinagar with strength training machines and benches"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                {/* Bottom info bar */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-white/90 px-5 py-3.5 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                      <Star size={18} fill="currentColor" />
                    </span>
                    <div className="leading-tight">
                      <span className="block text-[14px] font-extrabold text-slate-900">
                        #1 Rated Gym
                      </span>
                      <span className="text-[12px] text-slate-500">in Chhatrapati Sambhajinagar</span>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-emerald-700">
                    Open Now
                  </span>
                </div>
              </div>

              {/* Floating coach card */}
              <div className="animate-float-slow absolute -left-4 -top-6 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 pr-5 shadow-xl shadow-slate-900/10 sm:flex lg:-left-10">
                <img
                  src={coachImg}
                  alt="Head Coach Ganesh Dusariya — Mr. India at Flex Studio Gym"
                  className="h-14 w-14 rounded-xl object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="leading-tight">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600">
                    Head Coach
                  </span>
                  <span className="block text-[14px] font-extrabold text-slate-900">
                    Ganesh Dusariya
                  </span>
                  <span className="text-[11.5px] font-medium text-slate-500">Mr. India · Bodybuilding</span>
                </div>
              </div>

              {/* Floating rating card */}
              <div className="absolute -right-3 top-8 hidden rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl shadow-slate-900/10 sm:block lg:-right-6">
                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl font-bold text-slate-900">5.0</span>
                  <Stars size={13} />
                </div>
                <span className="text-[11px] font-medium text-slate-500">Google Reviews</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats strip */}
        <Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-sm lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="group flex items-center gap-4 bg-white px-6 py-6 transition-colors hover:bg-brand-50/60"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <s.icon size={22} />
                </span>
                <div className="leading-tight">
                  <span className="block font-display text-[26px] font-bold text-slate-900">
                    <Counter value={s.value} suffix={s.suffix} />
                  </span>
                  <span className="text-[12.5px] font-medium text-slate-500">{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Marquee */}
        <div className="relative mt-10 overflow-hidden pb-10">
          <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
            {Array.from({ length: 2 }).map((_, dup) => (
              <div key={dup} className="flex items-center gap-10">
                {[
                  "Strength Training",
                  "Bodybuilding",
                  "Weight Loss",
                  "Personal Coaching",
                  "Cardio Zone",
                  "HIIT & CrossFit",
                  "Nutrition Plans",
                  "Competition Prep",
                ].map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-10 font-display text-lg font-semibold uppercase tracking-[0.14em] text-slate-300"
                  >
                    {t}
                    <span className="h-2 w-2 rotate-45 bg-brand-500" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
