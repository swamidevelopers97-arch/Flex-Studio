import { Award, Crown, Medal, Trophy } from "lucide-react";
import { Counter, Reveal, SectionHeading } from "./ui";
import { InstagramIcon as Instagram } from "./icons";

const heroAthlete = new URL("../assets/head-coach.webp", import.meta.url).href;

const achievements = [
  {
    icon: Crown,
    title: "Mr. India Title",
    org: "National Bodybuilding Federation",
    year: "2023",
    desc: "Crowned Mr. India — the pinnacle of Indian bodybuilding, representing Maharashtra on the national stage.",
  },
  {
    icon: Trophy,
    title: "State Championship Gold",
    org: "Maharashtra State Bodybuilding",
    year: "2022",
    desc: "Gold medal in the senior men's category with a flawless posing routine and peak conditioning.",
  },
  {
    icon: Medal,
    title: "District Champion ×3",
    org: "Chhatrapati Sambhajinagar District",
    year: "2019 – 2022",
    desc: "Three consecutive district titles, inspiring a generation of local athletes to take up the sport.",
  },
  {
    icon: Award,
    title: "Best Poser Award",
    org: "National Fitness Expo",
    year: "2023",
    desc: "Recognised for stage presence, symmetry and presentation — the art of bodybuilding at its finest.",
  },
];

const instaShots = [
  {
    img: "https://images.pexels.com/photos/32085334/pexels-photo-32085334.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    caption: "Peak conditioning. No shortcuts.",
    likes: "2.4k",
  },
  {
    img: "https://images.pexels.com/photos/11267102/pexels-photo-11267102.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    caption: "Stage lights. Full house. Gold medal.",
    likes: "3.1k",
  },
  {
    img: "https://images.pexels.com/photos/27823130/pexels-photo-27823130.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    caption: "Discipline > Motivation. Every single day.",
    likes: "1.9k",
  },
  {
    img: "https://images.pexels.com/photos/29773894/pexels-photo-29773894.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    caption: "Training the next Mr. India.",
    likes: "2.8k",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden bg-ink-900 py-24">
      {/* Decor */}
      <div className="stripes pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          dark
          eyebrow="Champions' Corner"
          title={
            <>
              Coached by a <span className="text-brand-400">Mr. India</span>
            </>
          }
          description="When you train at Flex Studio, you learn from a champion. Meet the man behind the medals — and the results our members achieve."
        />

        {/* Athlete spotlight */}
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="group relative overflow-hidden rounded-[28px] border border-white/10 shadow-2xl">
              <img
                src={heroAthlete}
                alt="Mr. India Ganesh Dusariya, Head Coach and Founder of Flex Studio Gym"
                className="aspect-[3/4] w-full object-cover object-top origin-top transition duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-white">
                  <Crown size={12} /> Head Coach & Founder
                </span>
                <h3 className="mt-3 font-display text-3xl font-bold uppercase text-white">
                  Ganesh Dusariya
                </h3>
                <p className="text-[13px] font-medium text-slate-300">
                  Mr. India · Maharashtra State Champion
                </p>
              </div>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-brand-600"
                aria-label="Instagram profile"
              >
                <Instagram size={18} />
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-3">
            <div className="grid gap-4 sm:grid-cols-2">
              {achievements.map((a, i) => (
                <Reveal key={a.title} delay={((i % 2) + 1) as 1 | 2}>
                  <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:border-brand-500/40 hover:bg-white/[0.07]">
                    <div className="flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600/20 text-brand-400 transition group-hover:bg-brand-600 group-hover:text-white">
                        <a.icon size={20} />
                      </span>
                      <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-300">
                        {a.year}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold uppercase tracking-wide text-white">
                      {a.title}
                    </h3>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-brand-400">
                      {a.org}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{a.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Mini stats */}
            <Reveal delay={2}>
              <div className="mt-5 grid grid-cols-3 gap-4">
                {[
                  { v: 12, s: "+", l: "Titles Won" },
                  { v: 40, s: "+", l: "Athletes Coached" },
                  { v: 15, s: "+", l: "Stage Medals" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-5 text-center"
                  >
                    <span className="block font-display text-3xl font-bold text-white">
                      <Counter value={s.v} suffix={s.s} />
                    </span>
                    <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {s.l}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Instagram strip */}
        <Reveal>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4">
            <h3 className="flex items-center gap-2.5 font-display text-2xl font-semibold uppercase tracking-wide text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white">
                <Instagram size={17} />
              </span>
              From Our Instagram
            </h3>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 px-5 py-2.5 text-[13px] font-bold text-white transition hover:border-brand-500 hover:bg-brand-600"
            >
              @flexstudiogym
            </a>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {instaShots.map((s, i) => (
            <Reveal key={s.caption} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-3xl border border-white/10"
              >
                <img
                  src={s.img}
                  alt={`${s.caption} — Flex Studio Gym Instagram`}
                  className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-5 opacity-0 transition duration-500 group-hover:opacity-100">
                  <p className="text-[13px] font-semibold leading-snug text-white">{s.caption}</p>
                  <span className="mt-2 flex items-center gap-1.5 text-[12px] font-medium text-slate-300">
                    <Instagram size={13} /> {s.likes} likes
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
