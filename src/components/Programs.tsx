import { ArrowUpRight, Dumbbell, Flame, HeartPulse, Trophy, User, Zap } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";

const programs = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    desc: "Build raw power with progressive overload programs on our full free-weight and machine floor.",
    img: "https://images.pexels.com/photos/19025673/pexels-photo-19025673.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tag: "Most Popular",
  },
  {
    icon: Trophy,
    title: "Bodybuilding & Competition Prep",
    desc: "Posing, conditioning and stage prep under Mr. India Ganesh Dusariya — from first show to national titles.",
    img: "https://images.pexels.com/photos/29773894/pexels-photo-29773894.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tag: "Pro Level",
  },
  {
    icon: Flame,
    title: "Weight Loss & Fat Burn",
    desc: "Structured calorie plans + metabolic conditioning sessions designed for sustainable, visible fat loss.",
    img: "https://images.pexels.com/photos/14599068/pexels-photo-14599068.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tag: "Results in 90 Days",
  },
  {
    icon: User,
    title: "Personal Training",
    desc: "1-on-1 coaching with custom programming, form correction and weekly progress tracking.",
    img: "https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tag: "1-on-1",
  },
  {
    icon: Zap,
    title: "HIIT & CrossFit",
    desc: "High-intensity functional circuits that torch calories, build athleticism and mental toughness.",
    img: "https://images.pexels.com/photos/32830368/pexels-photo-32830368.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tag: "High Energy",
  },
  {
    icon: HeartPulse,
    title: "Cardio & Wellness",
    desc: "Treadmills, cycles and mobility work to improve heart health, stamina and everyday energy.",
    img: "https://images.pexels.com/photos/13965872/pexels-photo-13965872.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tag: "All Levels",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Programs"
          title={
            <>
              Train Your Way. <span className="text-brand-600">We've Got a Plan.</span>
            </>
          }
          description="Six specialised programs, one goal — the strongest version of you. Every plan includes coach supervision and a custom diet chart."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-900/15">
                <div className="img-zoom relative h-52 overflow-hidden">
                  <img
                    src={p.img}
                    alt={`${p.title} program at Flex Studio Gym Chhatrapati Sambhajinagar`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-800 backdrop-blur">
                    {p.tag}
                  </span>
                  <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/40">
                    <p.icon size={20} />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-[21px] font-semibold uppercase tracking-wide text-slate-900">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-500">{p.desc}</p>
                  <a
                    href="#pricing"
                    className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-700 transition hover:gap-2.5"
                  >
                    View Plans
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
