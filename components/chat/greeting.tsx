
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "Write code",
    image: "/arch/arch-code.webp",
  },
  {
    title: "Explore ideas",
    image: "/arch/arch-explore.webp",
  },
  {
    title: "Learn something",
    image: "/arch/arch-learn.webp",
  },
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
    <main className="relative flex min-h-[calc(100dvh-4rem)] w-full flex-col items-center overflow-hidden bg-[#f8f5ed] px-4 pb-8 pt-7 text-[#302719] sm:px-6 sm:pt-10">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-24 top-20 size-64 rounded-full bg-[#e8d8b7]/30 blur-3xl" />
        <div className="absolute -right-24 bottom-10 size-72 rounded-full bg-[#d8c49b]/20 blur-3xl" />
      </div>

      {/* Arch emblem */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 flex size-16 items-center justify-center overflow-hidden rounded-[1.35rem] border border-[#d8c49b] bg-white shadow-[0_8px_25px_rgba(111,79,29,0.12)] sm:size-[4.5rem]"
      >
        <img
          src="/arch/arch-app-icon.webp"
          alt="ARCH"
          className="size-full object-contain"
        />
      </motion.div>

      {/* Brand */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.4 }}
        className="relative z-10 mt-5 flex items-center gap-2"
      >
        <span className="size-1.5 rounded-full bg-[#ad8234]" />
        <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#96702e]">
          ARCH Intelligence
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.4 }}
        className="relative z-10 mt-4 max-w-xl text-center text-[2rem] font-semibold leading-[1.12] tracking-[-0.055em] text-[#302719] sm:text-4xl md:text-5xl"
      >
        What can I help with?
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="relative z-10 mt-3 max-w-sm text-center text-[13px] leading-6 text-[#83765e] sm:text-sm"
      >
        A smarter space to build, explore, research and bring your ideas to life.
      </motion.p>

      {/* Showcase */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.5 }}
        className="relative z-10 mt-8 w-full max-w-[620px] sm:mt-10"
      >
        {/* Outer card */}
        <div className="rounded-[1.65rem] border border-[#dfd0b1] bg-white p-2.5 shadow-[0_14px_45px_rgba(91,67,30,0.10)] sm:rounded-[2rem] sm:p-3.5">
          {/* Inner card */}
          <div className="relative aspect-[1.38/1] w-full overflow-hidden rounded-[1.2rem] border border-[#e8dfce] bg-[#f0ebdf] sm:aspect-[16/9] sm:rounded-[1.5rem]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide}
                src={slide.image}
                alt={slide.title}
                initial={{ opacity: 0, scale: 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="absolute inset-0 size-full object-cover"
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#302719]/35 to-transparent" />

            <div className="absolute bottom-3 left-3 rounded-full border border-white/50 bg-white/85 px-3 py-1.5 shadow-sm backdrop-blur-md sm:bottom-4 sm:left-4">
              <span className="text-[10px] font-semibold tracking-wide text-[#594321] sm:text-xs">
                {slide.title}
              </span>
            </div>
          </div>
        </div>

        {/* Carousel controls */}
        <div className="mt-5 flex items-center justify-center gap-2.5">
          {slides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${item.title}`}
              aria-current={activeSlide === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ad8234] ${
                activeSlide === index
                  ? "w-8 bg-[#ad8234]"
                  : "w-1.5 bg-[#d8c9a9] hover:bg-[#ad8234]/60"
              }`}
            />
          ))}
        </div>

        <p className="mt-4 text-center text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a08b66]">
          Intelligence, reimagined
        </p>
      </motion.section>
    </main>
  );
};
