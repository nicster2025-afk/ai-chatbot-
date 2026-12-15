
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
    <div className="relative flex w-full flex-col items-center px-4 pb-10 pt-12 sm:pt-16 md:pb-14">
      {/* ARCH emblem */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex size-14 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141417] shadow-xl shadow-black/20"
      >
        <img
          src="/arch/arch-app-icon.webp"
          alt="ARCH"
          className="size-full object-contain"
        />
      </motion.div>

      {/* Brand label */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.4 }}
        className="mt-5 flex items-center gap-2"
      >
        <span className="size-1.5 rounded-full bg-violet-400" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
          ARCH Intelligence
        </span>
      </motion.div>

      {/* Main heading */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.4 }}
        className="mt-4 text-center text-3xl font-semibold tracking-[-0.045em] text-zinc-50 sm:text-4xl md:text-5xl"
      >
        What can I help with?
      </motion.h1>

      {/* Supporting text */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="mt-3 max-w-md text-center text-sm leading-6 text-zinc-400 sm:text-base"
      >
        A smarter space to build, explore, research and bring your ideas to life.
      </motion.p>

      {/* Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.5 }}
        className="mt-9 w-full max-w-2xl"
      >
        {/* Outer card */}
        <div className="rounded-3xl border border-white/[0.09] bg-[#111114] p-3 shadow-[0_20px_60px_rgba(0,0,0,0.3)] sm:p-4">
          {/* Inner image card */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.06] bg-[#09090b]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide}
                src={slide.image}
                alt={slide.title}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Carousel navigation */}
        <div className="mt-5 flex items-center justify-center gap-2.5">
          {slides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${item.title}`}
              aria-current={activeSlide === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400 ${
                activeSlide === index
                  ? "w-8 bg-violet-400"
                  : "w-1.5 bg-zinc-600 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>

        <p className="mt-3 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-600">
          Built for ideas without limits
        </p>
      </motion.div>
    </div>
  );
};
