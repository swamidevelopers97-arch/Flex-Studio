import { useMemo, useState } from "react";
import { Calculator, Dumbbell, Crown, Flame, Sparkles } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";
import { cn } from "../utils/cn";

const plans = [
  { name: "1 Month", icon: Sparkles, months: 1, price: 1999 },
  { name: "3 Months", icon: Dumbbell, months: 3, price: 4999 },
  { name: "6 Months", icon: Flame, months: 6, price: 7499 },
  { name: "12 Months", icon: Crown, months: 12, price: 12599 },
];

export default function Pricing() {
  /* BMI calculator */
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const bmi = useMemo(() => weight / Math.pow(height / 100, 2), [height, weight]);
  const bmiInfo = useMemo(() => {
    if (bmi < 18.5) return { label: "Underweight", color: "text-sky-600", bar: "bg-sky-500", pos: "8%", tip: "Let's build healthy muscle with a calorie surplus plan." };
    if (bmi < 25) return { label: "Healthy", color: "text-emerald-600", bar: "bg-emerald-500", pos: "38%", tip: "Great shape! Maintain & build strength with consistent training." };
    if (bmi < 30) return { label: "Overweight", color: "text-amber-600", bar: "bg-amber-500", pos: "66%", tip: "Our Weight Loss program can get you fit in 90 days." };
    return { label: "Obese", color: "text-rose-600", bar: "bg-rose-500", pos: "92%", tip: "Start today — personal coaching will guide every step." };
  }, [bmi]);

  return (
    <section id="pricing" className="relative bg-mist-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Membership Plans"
          title={
            <>
              Honest Pricing. <span className="text-brand-600">No Hidden Fees.</span>
            </>
          }
          description="Choose your Standard membership duration. Prices are for the full term."
        />

        {/* Plans */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-[28px] border p-6 transition duration-500 hover:-translate-y-2",
                  p.months === 12
                    ? "border-brand-600 bg-slate-900 text-white shadow-2xl shadow-brand-600/20 lg:scale-[1.04]"
                    : "border-slate-200 bg-white shadow-sm hover:shadow-xl"
                )}
              >
                {p.months === 12 && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
                    Best Value
                  </span>
                )}
                <span
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-2xl",
                    p.months === 12 ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600"
                  )}
                >
                  <p.icon size={22} />
                </span>
                <h3
                  className={cn(
                    "mt-5 font-display text-2xl font-semibold uppercase tracking-wide",
                    p.months === 12 ? "text-white" : "text-slate-900"
                  )}
                >
                  {p.name}
                </h3>
                <p className={cn("mt-1.5 text-[13.5px]", p.months === 12 ? "text-slate-400" : "text-slate-500")}>
                  Standard membership
                </p>

                <div className="mt-6 flex items-end gap-2">
                  <span
                    className={cn(
                      "font-display text-5xl font-bold leading-none",
                      p.months === 12 ? "text-white" : "text-slate-900"
                    )}
                  >
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className={cn("mt-2 text-[13px] font-semibold", p.months === 12 ? "text-emerald-400" : "text-emerald-700")}>
                  {p.months > 1 && "≈ "}₹{Math.round(p.price / p.months).toLocaleString("en-IN")}/month
                </p>

                <a
                  href="#contact"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-[14px] font-bold transition",
                    p.months === 12
                      ? "bg-brand-600 text-white hover:bg-brand-500"
                      : "bg-slate-900 text-white hover:bg-brand-600"
                  )}
                >
                  Join for {p.name}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 grid items-center gap-6 rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm md:grid-cols-[1.5fr_1fr_1fr_auto]">
            <div>
              <h3 className="font-display text-2xl font-semibold uppercase text-slate-900">Personal Training</h3>
              <p className="mt-1 text-sm font-semibold text-emerald-700">Free diet and nutrition guidance</p>
            </div>
            {["12 Sessions", "1 Month"].map((duration, i) => (
              <div key={duration} className="flex items-center justify-between md:block md:border-l md:border-slate-200 md:pl-6">
                <p className="text-sm font-medium text-slate-600">{duration}</p>
                <p className="font-display text-3xl font-bold text-slate-900">{i === 0 ? "₹6,000" : "₹8,000"}</p>
              </div>
            ))}
            <a href="#contact" className="rounded-xl bg-slate-900 px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-brand-600">Ask About Training</a>
          </div>
        </Reveal>

        {/* BMI Calculator */}
        <Reveal>
          <div className="mt-16 grid overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm lg:grid-cols-2">
            <div className="bg-slate-900 p-8 text-white sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-300">
                <Calculator size={13} /> Free Tool
              </span>
              <h3 className="mt-5 font-display text-3xl font-semibold uppercase leading-tight">
                Know Your BMI in 10 Seconds
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-slate-400">
                Slide to your height and weight — we'll instantly tell you where you stand and which
                program fits you best.
              </p>
              <div className="mt-8 space-y-6">
                <div>
                  <div className="flex items-center justify-between text-[13px] font-semibold">
                    <span className="text-slate-300">Height</span>
                    <span className="rounded-lg bg-white/10 px-2.5 py-1 font-display text-base font-bold">
                      {height} cm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={120}
                    max={210}
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="mt-3 w-full accent-brand-500"
                    aria-label="Height in cm"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-[13px] font-semibold">
                    <span className="text-slate-300">Weight</span>
                    <span className="rounded-lg bg-white/10 px-2.5 py-1 font-display text-base font-bold">
                      {weight} kg
                    </span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={150}
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="mt-3 w-full accent-brand-500"
                    aria-label="Weight in kg"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10">
              <div className="flex items-end gap-4">
                <span className="font-display text-7xl font-bold leading-none text-slate-900">
                  {bmi.toFixed(1)}
                </span>
                <div className="pb-2">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-slate-400">Your BMI</p>
                  <p className={cn("text-lg font-extrabold", bmiInfo.color)}>{bmiInfo.label}</p>
                </div>
              </div>

              <div className="relative mt-8">
                <div className="h-2.5 rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-rose-500" />
                <span
                  className="absolute -top-1.5 h-5 w-5 -translate-x-1/2 rounded-full border-[3px] border-white bg-slate-900 shadow transition-all duration-300"
                  style={{ left: bmiInfo.pos }}
                />
                <div className="mt-2.5 flex justify-between text-[10.5px] font-bold uppercase tracking-wide text-slate-400">
                  <span>Under</span>
                  <span>Healthy</span>
                  <span>Over</span>
                  <span>Obese</span>
                </div>
              </div>

              <p className="mt-6 rounded-2xl bg-brand-50 px-5 py-4 text-[13.5px] font-medium leading-relaxed text-slate-700">
                <strong className="text-brand-700">Coach's note:</strong> {bmiInfo.tip}
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-[13.5px] font-bold text-white transition hover:bg-brand-600"
              >
                Get Free Assessment
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
