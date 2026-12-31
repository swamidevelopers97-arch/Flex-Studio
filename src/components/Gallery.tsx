import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";
import { InstagramIcon } from "./icons";
import { cn } from "../utils/cn";

const photos = [
  {
    src: "https://images.pexels.com/photos/40371837/pexels-photo-40371837.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    label: "Main Training Floor",
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "https://images.pexels.com/photos/19025674/pexels-photo-19025674.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    label: "Dumbbell Rack",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/29773896/pexels-photo-29773896.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    label: "Coach Ganesh",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    label: "Personal Training",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/13965872/pexels-photo-13965872.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    label: "Women's Zone",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/19025673/pexels-photo-19025673.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    label: "Strength Zone",
    span: "sm:col-span-2",
  },
  {
    src: "https://images.pexels.com/photos/14599068/pexels-photo-14599068.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    label: "HIIT Sessions",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/32085334/pexels-photo-32085334.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    label: "Competition Prep",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/9545909/pexels-photo-9545909.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    label: "Equipment Floor",
    span: "",
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((cur) =>
        cur === null ? cur : (cur + dir + photos.length) % photos.length
      ),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  return (
    <section id="gallery" className="bg-mist-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Inside The Studio"
          title={
            <>
              A Look Inside <span className="text-brand-600">Flex Studio</span>
            </>
          }
          description="Real photos from our floor — no filters needed. Click any photo to view it full-screen."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {photos.map((p, i) => (
            <Reveal key={p.label} delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className={cn(p.span)}>
              <button
                onClick={() => setLightbox(i)}
                aria-label={`View ${p.label} photo full screen`}
                className="group relative block h-full w-full overflow-hidden rounded-3xl text-left shadow-sm transition hover:shadow-xl"
              >
                <img
                  src={p.src}
                  alt={`${p.label} at Flex Studio Gym Chhatrapati Sambhajinagar`}
                  className="h-full min-h-44 w-full object-cover transition duration-700 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 opacity-0 transition duration-500 group-hover:opacity-100">
                  <span className="text-[13px] font-bold text-white">{p.label}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 text-white backdrop-blur">
                    <Expand size={15} />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white px-7 py-6 shadow-sm sm:flex-row">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white">
                <InstagramIcon size={22} />
              </span>
              <div>
                <p className="font-display text-lg font-semibold uppercase tracking-wide text-slate-900">
                  Follow Our Journey
                </p>
                <p className="text-[13px] text-slate-500">
                  Daily workouts, transformations & competition updates
                </p>
              </div>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-slate-900 px-6 py-3 text-[13.5px] font-bold text-white transition hover:bg-brand-600"
            >
              @flexstudiogym
            </a>
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="animate-fade-in fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-600"
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-600"
            aria-label="Previous"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-600"
            aria-label="Next"
          >
            <ChevronRight size={22} />
          </button>
          <figure
            className="animate-zoom-in max-h-[85vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[lightbox].src}
              alt={`${photos[lightbox].label} at Flex Studio Gym Chhatrapati Sambhajinagar`}
              className="max-h-[78vh] w-full rounded-2xl object-contain shadow-2xl"
              decoding="async"
            />
            <figcaption className="mt-4 flex items-center justify-between text-white">
              <span className="text-sm font-semibold">{photos[lightbox].label}</span>
              <span className="text-xs text-slate-400">
                {lightbox + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
