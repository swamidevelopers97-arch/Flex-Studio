import { BadgeCheck, Quote, ThumbsUp } from "lucide-react";
import { Reveal, SectionHeading, Stars } from "./ui";
import { GoogleIcon } from "./icons";

const reviews = [
  {
    name: "Vishal Thorat",
    meta: "7 reviews · 12 photos",
    when: "2 months ago",
    text: "Best gym must visit, best packages available here. Trainers genuinely care about your form and progress — the atmosphere is unmatched in Sambhajinagar.",
    initials: "VT",
    color: "bg-brand-600",
  },
  {
    name: "Akash Dawre",
    meta: "7 reviews",
    when: "10 months ago",
    text: "Very good gym and supportive trainers. Must join! Training under Mr. India Ganesh Dusariya sir is a blessing — every session is structured and motivating.",
    initials: "AD",
    color: "bg-slate-900",
  },
  {
    name: "Revan Rathod",
    meta: "1 review",
    when: "2 months ago",
    text: "Soo great experience! Clean equipment, proper guidance and a positive vibe. Highly recommended for anyone serious about fitness.",
    initials: "RR",
    color: "bg-emerald-600",
  },
];

const ratingBars = [
  { stars: 5, pct: 100 },
  { stars: 4, pct: 0 },
  { stars: 3, pct: 0 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-white py-24">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Member Reviews"
          title={
            <>
              Rated <span className="text-brand-600">5.0 Stars</span> on Google
            </>
          }
          description="Real words from real members. Every single review of Flex Studio Gym is a perfect five."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Rating summary card */}
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                  <GoogleIcon size={24} />
                </span>
                <div>
                  <p className="text-[15px] font-extrabold text-slate-900">Google Reviews</p>
                  <p className="text-[12px] text-slate-500">Verified member feedback</p>
                </div>
              </div>

              <div className="mt-7 flex items-end gap-3">
                <span className="font-display text-7xl font-bold leading-none text-slate-900">5.0</span>
                <div className="pb-1.5">
                  <Stars size={18} />
                  <p className="mt-1 text-[12.5px] font-medium text-slate-500">Based on 4 reviews</p>
                </div>
              </div>

              <div className="mt-7 space-y-2.5">
                {ratingBars.map((b) => (
                  <div key={b.stars} className="flex items-center gap-3 text-[12px] font-semibold text-slate-500">
                    <span className="w-3">{b.stars}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-amber-400"
                        style={{ width: `${b.pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right">{b.pct}%</span>
                  </div>
                ))}
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-[13.5px] font-bold text-slate-800 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              >
                <BadgeCheck size={16} className="text-emerald-600" />
                Read All Reviews
              </a>
            </div>
          </Reveal>

          {/* Review cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1 xl:grid-cols-2">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={((i % 2) + 1) as 1 | 2}>
                <article className="group relative flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-900/10">
                  <Quote
                    size={44}
                    className="absolute right-6 top-6 text-brand-100 transition group-hover:text-brand-200"
                    fill="currentColor"
                  />
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full ${r.color} font-display text-[15px] font-bold text-white`}
                    >
                      {r.initials}
                    </span>
                    <div>
                      <p className="text-[15px] font-extrabold text-slate-900">{r.name}</p>
                      <p className="text-[12px] text-slate-500">{r.meta}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Stars size={14} />
                    <span className="text-[12px] font-medium text-slate-400">{r.when}</span>
                  </div>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-slate-600">{r.text}</p>
                  <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-4">
                    <button className="flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-500 transition hover:text-brand-700">
                      <ThumbsUp size={14} /> Helpful
                    </button>
                    <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-400">
                      <GoogleIcon size={13} /> Google Review
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}

            {/* CTA card */}
            <Reveal delay={2}>
              <article className="flex h-full flex-col justify-between rounded-3xl bg-slate-900 p-7 text-white">
                <div>
                  <p className="font-display text-2xl font-semibold uppercase leading-snug">
                    Your review could be next.
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
                    Join 500+ members who made the switch. Your first trial session is completely free.
                  </p>
                </div>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-3 text-[13.5px] font-bold text-white transition hover:bg-brand-500"
                >
                  Book Free Trial
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
