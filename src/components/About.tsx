import { ArrowRight, BadgeCheck, CheckCircle2, Flame, HeartPulse, Sparkles } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";

const aboutImg =
  "https://images.pexels.com/photos/9545909/pexels-photo-9545909.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const aboutImg2 =
  "https://images.pexels.com/photos/19025673/pexels-photo-19025673.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

const features = [
  "Imported strength & cardio equipment",
  "Certified, competition-level coaches",
  "Personalised diet & workout plans",
  "Separate training zones for men & women",
  "Clean, hygienic & fully air-conditioned floor",
  "Flexible morning & evening batches",
];

export default function About() {
  return (
    <section id="about" className="relative bg-mist-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Images */}
          <Reveal className="relative">
            <div className="img-zoom overflow-hidden rounded-[28px] shadow-xl shadow-slate-900/10">
              <img
                src={aboutImg}
                alt="Flex Studio Gym strength and cardio training floor in Chhatrapati Sambhajinagar"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="img-zoom absolute -bottom-10 -right-2 hidden w-56 overflow-hidden rounded-3xl border-4 border-white shadow-2xl sm:block lg:-right-6">
              <img
                src={aboutImg2}
                alt="Barbell and weight plates at Flex Studio Gym"
                className="aspect-square w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -left-3 -top-5 flex items-center gap-2.5 rounded-2xl bg-slate-900 px-4 py-3 text-white shadow-xl lg:-left-6">
              <Flame size={20} className="text-brand-400" />
              <div className="leading-tight">
                <span className="block font-display text-lg font-bold">Since 2019</span>
                <span className="text-[11px] text-slate-400">Building stronger Sambhajinagar</span>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Flex Studio"
              title={
                <>
                  More Than a Gym.
                  <br />
                  It's Your <span className="text-brand-600">Second Home.</span>
                </>
              }
            />
            <Reveal delay={1}>
              <p className="mt-5 text-[15.5px] leading-relaxed text-slate-500">
                Located near Satara Police Station on Amdar Road, Flex Studio Gym has become the
                fitness destination of choice for Chhatrapati Sambhajinagar. Led by{" "}
                <strong className="font-semibold text-slate-800">Mr. India Ganesh Dusariya</strong>,
                our team blends championship experience with modern science — so whether your goal
                is muscle gain, fat loss, or competition prep, you get a plan that actually works.
              </p>
            </Reveal>

            <Reveal delay={2}>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[14px] font-medium text-slate-700">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-600" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#programs"
                  className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-[14px] font-bold text-white shadow-lg shadow-slate-900/20 transition hover:bg-brand-600"
                >
                  Explore Programs
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
                <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-600">
                  <BadgeCheck size={18} className="text-emerald-600" />
                  100% Result-Oriented Coaching
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Value cards */}
        <div className="mt-24 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: HeartPulse,
              title: "Health First Approach",
              text: "Every membership starts with a free fitness assessment — body composition, BMI and goal mapping.",
            },
            {
              icon: Sparkles,
              title: "Premium Environment",
              text: "A spotless, well-lit, air-conditioned training floor with imported machines and a dedicated cardio zone.",
            },
            {
              icon: BadgeCheck,
              title: "Proven Track Record",
              text: "Our athletes compete at district, state and national levels — coached by a Mr. India title holder.",
            },
          ].map((c, i) => (
            <Reveal key={c.title} delay={(i + 1) as 1 | 2 | 3}>
              <div className="group h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <c.icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold uppercase tracking-wide text-slate-900">
                  {c.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-slate-500">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
