
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Code2, Lightbulb, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "Write code",
    description: "Build, debug, and bring your ideas to life.",
    image: "/arch/arch-code.webp",
    icon: Code2,
  },
  {
    title: "Explore ideas",
    description: "Discover possibilities and think beyond limits.",
    image: "/arch/arch-explore.webp",
    icon: Lightbulb,
  },
  {
    title: "Learn something",
    description: "Understand new concepts and expand your knowledge.",
    image: "/arch/arch-learn.webp",
    icon: BookOpen,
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
  const Icon = slide.icon;

  return (
    <div
      className="relative flex w-full flex-col items-center px-4 pt-12 pb-40 md:pt-20"
      key="overview"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex size-14 items-center justify-center rounded-2xl border border-purple-400/25 bg-purple-500/10 shadow-lg shadow-purple-500/10"
      >
        <Sparkles className="size-7 text-purple-300" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="mt-6 text-center bg-gradient-to-r from-purple-200 via-fuchsia-300 to-purple-400 bg-clip-text text-3xl font-semibold tracking-tight text-transparent md:text-4xl"
      >
        What can I help with?
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mt-3 max-w-md text-center text-sm leading-6 text-slate-400 md:text-base"
      >
        Your ideas, questions, and projects start here.
        Let’s make something useful.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-8 w-full max-w-3xl"
      >
        <div className="relative overflow-hidden rounded-3xl border border-purple-400/20 bg-[#100b18] shadow-[0_0_45px_rgba(147,51,234,0.12)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, scale: 1.025 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="relative flex min-h-[300px] flex-col justify-end bg-cover bg-center p-6 sm:min-h-[360px] sm:p-9"
              style={{
                backgroundImage: `linear-gradient(to top, rgba(8, 6, 13, 0.98) 0%, rgba(8, 6, 13, 0.55) 48%, rgba(8, 6, 13, 0.12) 100%), url("${slide.image}")`,
              }}
            >
              <div className="absolute inset-0 bg-purple-950/10" />

              <div className="relative z-10">
                <div className="mb-4 flex size-11 items-center justify-center rounded-xl border border-purple-300/30 bg-purple-500/20 backdrop-blur-md">
                  <Icon className="size-5 text-purple-200" />
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  {slide.title}
                </h2>

                <p className="mt-2 max-w-md text-sm leading-6 text-slate-300 sm:text-base">
                  {slide.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2">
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
