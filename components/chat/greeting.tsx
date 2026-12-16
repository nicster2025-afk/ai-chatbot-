"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const slides = [
  { title: "Write code", image: "/arch/arch-code.svg" },
  { title: "Explore ideas", image: "/arch/arch-explore.svg" },
  { title: "Learn something", image: "/arch/arch-learn.svg" },
];

export const Greeting = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[activeSlide];

  return (
    <main className="relative flex h-full w-full min-h-0 flex-col items-center justify-center overflow-y-auto bg-[#f8f5ed] px-4 py-5 text-[#302719] sm:px-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 size-56 rounded-full bg-[#e8d8b7]/30 blur-3xl" />
        <div className="absolute -right-24 bottom-0 size-64 rounded-full bg-[#d8c49b]/20 blur-3xl" />
      </div>

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <svg viewBox="0 0 64 64" fill="none" className="size-12">
            <path
              d="M10 54V30C10 17.85 19.85 8 32 8s22 9.85 22 22v24"
              stroke="#AD8234"
              strokeWidth="5"
            />
            <path
              d="M19 54V31C19 23.82 24.82 18 32 18s13 5.82 13 13v23"
              stroke="#D2AD63"
              strokeWidth="3"
            />
            <path d="M6 54h52M6 59h52" stroke="#AD8234" strokeWidth="2" />
          </svg>
          <span className="font-serif text-3xl tracking-[0.12em] text-[#96702e]">
            ARCH
          </span>
        </motion.div>

        <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.32em] text-[#96702e]">
          Intelligence, reimagined
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center text-2xl font-semibold tracking-tight text-[#302719] sm:text-4xl"
        >
          What can I help with?
        </motion.h1>

        <p className="mt-2 max-w-md text-center text-xs leading-5 text-[#83765e] sm:text-sm">
          Build, explore, research and bring your ideas to life.
        </p>

        <section className="mt-5 w-full max-w-[540px]">
          <div className="rounded-2xl border border-[#dfd0b1] bg-white p-2 shadow-[0_10px_35px_rgba(91,67,30,0.09)]">
            <div className="relative h-[145px] overflow-hidden rounded-xl bg-[#f0ebdf] sm:h-[190px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSlide}
                  src={slide.image}
                  alt={slide.title}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="absolute inset-0 size-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#302719]/65 to-transparent px-4 pb-3 pt-8">
                <span className="text-xs font-semibold text-white">
                  {slide.title}
                </span>
                <span className="text-[9px] font-medium tracking-[0.18em] text-white/80">
                  ARCH STUDIO
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            {slides.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Show ${item.title}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all ${
                  activeSlide === index
                    ? "w-7 bg-[#ad8234]"
                    : "w-1.5 bg-[#d8c9a9]"
                }`}
              />
            ))}
          </div>
        </section>

        <p className="mt-3 text-center text-[9px] font-semibold uppercase tracking-[0.22em] text-[#a08b66]">
          Search · Research · Create
        </p>
      </div>
    </main>
  );
};