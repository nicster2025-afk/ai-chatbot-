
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
    <div className="relative flex w-full flex-col items-center px-4 pt-14 pb-8 md:pt-12 md:pb-12">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex size-12 items-center justify-center overflow-hidden rounded-2xl border border-purple-400/25 bg-purple-500/10 shadow-lg shadow-purple-500/10"
      >
        <img
          src="/arch/arch-app-icon.webp"
          alt="ARCH emblem"
          className="size-full object-contain"
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="mt-4 bg-gradient-to-r from-purple-200 via-fuchsia-300 to-purple-400 bg-clip-text text-center text-2xl font-semibold tracking-tight text-transparent sm:text-3xl md:text-4xl"
      >
        What can I help with?
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="mt-2 max-w-md text-center text-xs leading-5 text-slate-400 sm:text-sm"
      >
        Your ideas, questions, and projects start here.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.5 }}
        className="mt-5 w-full max-w-3xl"
      >
        <div className="relative overflow-hidden rounded-2xl border border-purple-400/20 bg-[#100b18] shadow-[0_0_35px_rgba(147,51,234,0.12)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0.3, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="relative aspect-[16/9] w-full bg-center bg-no-repeat"
              style={{
                backgroundImage: `url("${slide.image}")`,
                backgroundSize: "contain",
              }}
              role="img"
              aria-label={slide.title}
            />
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-center gap-2">
          {slides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${item.title}`}
              aria-current={activeSlide === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? "w-8 bg-purple-400"
                  : "w-2 bg-purple-400/30 hover:bg-purple-400/60"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};
