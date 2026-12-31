import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { Reveal, SectionHeading } from "./ui";
import { cn } from "../utils/cn";

const timings = [
  { day: "Monday – Saturday", time: "5:00 AM – 10:00 PM", today: true },
  { day: "Sunday", time: "6:00 AM – 9:00 PM", today: false },
  { day: "Morning Batch", time: "5:00 AM – 9:00 AM", today: false },
  { day: "Evening Batch", time: "5:00 PM – 10:00 PM", today: false },
];

const faqs = [
  {
    q: "Do I get a free trial before joining?",
    a: "Yes! Your first session is completely free — including a full fitness assessment, BMI check and a guided workout with our coaches. No card required.",
  },
  {
    q: "What are the gym timings?",
    a: "We're open Monday to Saturday from 5:00 AM to 10:00 PM, and Sunday from 6:00 AM to 9:00 PM. Morning and evening batches are available every day.",
  },
  {
    q: "Is there a separate area for women?",
    a: "Absolutely. We have dedicated training zones and timings for women, plus female coaches for personal training and group sessions.",
  },
  {
    q: "Do you provide diet plans?",
    a: "Yes, diet and nutrition guidance is free with personal training.",
  },
  {
    q: "Can I freeze my membership?",
    a: "Yes, quarterly and yearly memberships can be frozen for up to 30 days per year for travel or medical reasons. Just inform the front desk in advance.",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", goal: "Weight Loss", message: "" });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.replace(/\D/g, "").length < 10) return;
    setSent(true);
  };

  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Visit Us"
          title={
            <>
              Start Today. <span className="text-brand-600">Your First Session Is Free.</span>
            </>
          }
          description="Drop by the studio, call us, or send the form — our team replies within a few hours."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Info cards */}
          <div className="space-y-5">
            <Reveal>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <MapPin size={20} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide text-slate-900">
                  Our Address
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-500">
                  Plot No. 28, Amdar Rd, Near Satara Police Station, Satara Deolai Parisar,
                  Chhatrapati Sambhajinagar, Maharashtra 431009
                </p>
                <a
                  href="https://maps.google.com/?q=Flex+Studio+Gym+Chhatrapati+Sambhajinagar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-700 transition hover:gap-2.5"
                >
                  <Navigation size={14} /> Get Directions
                </a>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Clock size={20} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide text-slate-900">
                  Gym Timings
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {timings.map((t) => (
                    <li
                      key={t.day}
                      className="flex items-center justify-between text-[13px]"
                    >
                      <span className="font-medium text-slate-600">{t.day}</span>
                      <span className="flex items-center gap-2 font-bold text-slate-900">
                        {t.time}
                        {t.today && (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700">
                            Today
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={2}>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Phone size={20} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide text-slate-900">
                  Call / WhatsApp
                </h3>
                <a
                  href="tel:+918888363921"
                  className="mt-1.5 block text-[15px] font-extrabold text-slate-900 transition hover:text-brand-700"
                >
                  088883 63921
                </a>
                <a
                  href="mailto:flexstudiogym@gmail.com"
                  className="mt-1 flex items-center gap-1.5 text-[13px] text-slate-500 transition hover:text-brand-700"
                >
                  <Mail size={13} /> flexstudiogym@gmail.com
                </a>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={1} className="lg:col-span-1">
            <div className="h-full min-h-[320px] overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <iframe
                title="Flex Studio Gym location map"
                src="https://www.google.com/maps?q=R8XM%2BPH%20Chhatrapati%20Sambhajinagar%2C%20Maharashtra%20431009&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={2}>
            <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              {sent ? (
                <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 size={32} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold uppercase text-slate-900">
                    Request Received!
                  </h3>
                  <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed text-slate-500">
                    Thanks {form.name.split(" ")[0]}! Our team will call you shortly to schedule
                    your free trial session.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", phone: "", goal: "Weight Loss", message: "" });
                    }}
                    className="mt-6 rounded-xl border border-slate-200 px-5 py-2.5 text-[13px] font-bold text-slate-700 transition hover:border-brand-300 hover:text-brand-700"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="flex flex-1 flex-col">
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-slate-900">
                    Book Free Trial
                  </h3>
                  <p className="mt-1 text-[12.5px] text-slate-500">
                    Fill this in — we call back within 2 hours.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="name" className="text-[12px] font-bold uppercase tracking-wider text-slate-500">
                        Full Name
                      </label>
                      <input
                        id="name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Rohit Deshmukh"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-mist-50 px-4 py-3 text-[14px] font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="text-[12px] font-bold uppercase tracking-wider text-slate-500">
                        Mobile Number
                      </label>
                      <input
                        id="phone"
                        required
                        inputMode="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-mist-50 px-4 py-3 text-[14px] font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
                      />
                    </div>
                    <div>
                      <label htmlFor="goal" className="text-[12px] font-bold uppercase tracking-wider text-slate-500">
                        Your Goal
                      </label>
                      <select
                        id="goal"
                        value={form.goal}
                        onChange={(e) => setForm({ ...form, goal: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-mist-50 px-4 py-3 text-[14px] font-medium text-slate-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
                      >
                        {["Weight Loss", "Muscle Gain", "Bodybuilding", "General Fitness", "Sports Performance"].map(
                          (g) => (
                            <option key={g}>{g}</option>
                          )
                        )}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="text-[12px] font-bold uppercase tracking-wider text-slate-500">
                        Message (Optional)
                      </label>
                      <textarea
                        id="message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Anything we should know?"
                        className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-mist-50 px-4 py-3 text-[14px] font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-[14px] font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
                  >
                    <Send size={16} /> Book My Free Trial
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-20 max-w-3xl">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Questions? <span className="text-brand-600">Answered.</span>
              </>
            }
          />
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-white transition",
                    openFaq === i ? "border-brand-200 shadow-md" : "border-slate-200"
                  )}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-answer-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left"
                  >
                    <span className="text-[14.5px] font-bold text-slate-900">{f.q}</span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition",
                        openFaq === i ? "rotate-180 bg-brand-600 text-white" : "bg-slate-100 text-slate-600"
                      )}
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${i}`}
                    className={cn(
                      "grid transition-all duration-400",
                      openFaq === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <p className="overflow-hidden px-6 pb-5 text-[13.5px] leading-relaxed text-slate-500">
                      {f.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
