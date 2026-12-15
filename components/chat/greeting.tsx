import { motion } from "framer-motion";
import {
  Code2,
  Lightbulb,
  PenLine,
  Sparkles,
} from "lucide-react";

const suggestions = [
  {
    icon: Code2,
    title: "Write code",
    description: "Build, debug, and improve your code.",
  },
  {
    icon: Lightbulb,
    title: "Explore ideas",
    description: "Think through concepts and solutions.",
  },
  {
    icon: PenLine,
    title: "Write something",
    description: "Create, rewrite, and refine your work.",
  },
];

function SuggestionCard({
  item,
}: {
  item: (typeof suggestions)[number];
}) {
  const Icon = item.icon;

  return (
    <div className="flex w-56 shrink-0 items-center gap-3 rounded-2xl border border-purple-400/15 bg-[#120d1c] p-4 transition-all duration-300 hover:border-purple-400/40 hover:shadow-[0_0_25px_rgba(168,85,247,0.12)]">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/15 bg-purple-500/10">
        <Icon className="size-5 text-purple-300" />
      </div>

      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-slate-200">
          {item.title}
        </h2>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export const Greeting = () => (
  <div
    className="relative flex w-full flex-col items-center px-4 pt-16 pb-36 md:pt-24"
    key="overview"
  >
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 14 }}
      transition={{ delay: 0.15, duration: 0.55 }}
      className="flex size-14 items-center justify-center rounded-2xl border border-purple-400/25 bg-purple-500/10 shadow-lg shadow-purple-500/10"
    >
      <Sparkles className="size-7 text-purple-300" />
    </motion.div>

    <motion.h1
      animate={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 14 }}
      transition={{ delay: 0.3, duration: 0.55 }}
      className="mt-7 bg-gradient-to-r from-purple-200 via-fuchsia-300 to-purple-400 bg-clip-text text-center text-3xl font-semibold tracking-tight text-transparent md:text-4xl"
    >
      What can I help with?
    </motion.h1>

    <motion.p
      animate={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 14 }}
      transition={{ delay: 0.4, duration: 0.55 }}
      className="mt-3 max-w-md text-center text-sm leading-6 text-slate-400 md:text-base"
    >
      Your ideas, questions, and projects start here.
      Let’s make something useful.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.55 }}
      className="mt-10 w-full max-w-4xl overflow-hidden"
    >
      <motion.div
        className="flex w-max gap-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 24,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1}
            className="flex shrink-0 gap-3"
          >
            {suggestions.map((item) => (
              <SuggestionCard
                key={`${group}-${item.title}`}
                item={item}
              />
            ))}
          </div>
        ))}
      </motion.div>
    </motion.div>
  </div>
);