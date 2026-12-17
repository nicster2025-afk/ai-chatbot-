
"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  MessageSquare,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";

const steps = [
  {
    icon: Compass,
    label: "Your ARCH workspace",
    title: "Welcome to ARCH!",
    description:
      "Your AI workspace is ready. Here you can think through ideas, explore topics, learn new things and build projects.",
    mission: "Explore your new workspace.",
  },
  {
    icon: MessageSquare,
    label: "Start a conversation",
    title: "Your ideas start here",
    description:
      "Use the message box at the bottom of the screen to ask questions, request explanations, brainstorm or get help with code.",
    mission: "Try asking ARCH a question.",
  },
  {
    icon: Sparkles,
    label: "Discover AI models",
    title: "Meet your AI models",
    description:
      "Tap the model selector near the message box to explore the available ARCH models. Different models can have different strengths.",
    mission: "Explore the model selector.",
  },
  {
    icon: MessageSquare,
    label: "Create new chats",
    title: "Keep ideas organised",
    description:
      "Use New chat in the sidebar whenever you want to start a separate conversation. Your previous conversations stay in your history.",
    mission: "Find the New chat button.",
  },
  {
    icon: Trophy,
    label: "Your chat history",
    title: "Your journey is saved",
    description:
      "Your conversations appear in the History section of the sidebar. You can return to earlier chats whenever you need them.",
    mission: "Take a look at your chat history.",
  },
];

export function FirstRunTutorial({
  userId,
  userType,
}: {
  userId: string | null;
  userType: "guest" | "regular" | null;
}) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!userId || userType !== "regular") return;

    try {
      const completed = localStorage.getItem(
        `arch-tutorial-completed-${userId}`
      );

      if (!completed) {
        setOpen(true);
      }
    } catch {
      setOpen(false);
    }
  }, [userId, userType]);

  const finish = () => {
    if (userId) {
      try {
        localStorage.setItem(
          `arch-tutorial-completed-${userId}`,
          "true"
        );
      } catch {
        // The tutorial can still close if browser storage is unavailable.
      }
    }

    setOpen(false);
  };

  const next = () => {
    if (step === steps.length - 1) {
      finish();
    } else {
      setStep((current) => current + 1);
    }
  };

  const previous = () => {
    setStep((current) => Math.max(0, current - 1));
  };

  if (!open) return null;

  const current = steps[step];
  const StepIcon = current.icon;
  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#211b10]/60 p-4 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="arch-tutorial-title"
        className="relative my-auto w-full max-w-lg overflow-hidden rounded-[2rem] border border-[#e6d8bc] bg-[#fbf9f4] shadow-[0_30px_100px_rgba(0,0,0,0.25)]"
      >
        <div className="h-1.5 w-full bg-[#eee5d4]">
          <div
            className="h-full rounded-r-full bg-gradient-to-r from-[#9b7028] to-[#d0ae68] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <button
          type="button"
          onClick={finish}
          aria-label="Skip tutorial"
          className="absolute right-5 top-5 flex size-9 items-center justify-center rounded-full text-[#8b806d] transition hover:bg-[#eee7d8] hover:text-[#493a24]"
        >
          <X className="size-5" />
        </button>

        <div className="p-6 sm:p-9">
          <div className="flex items-center justify-between pr-10">
            <div className="flex items-center gap-2">
              <div className="flex size-9 items-center justify-center rounded-xl border border-[#e4d4b3] bg-white">
                <span className="font-serif text-lg font-bold text-[#a47c35]">
                  A
                </span>
              </div>

              <span className="text-xs font-bold tracking-[0.2em] text-[#9b762f]">
                ARCH ACADEMY
              </span>
            </div>

            <span className="rounded-full border border-[#e7dcc8] bg-white px-3 py-1.5 text-xs font-semibold text-[#887653]">
              {step + 1} / {steps.length}
            </span>
          </div>

          <div className="mt-9 flex size-20 items-center justify-center rounded-[1.6rem] border border-[#e5d6b8] bg-white shadow-[0_10px_30px_rgba(120,91,42,0.08)]">
            <StepIcon className="size-9 text-[#a47c35]" strokeWidth={1.6} />
          </div>

          <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.25em] text-[#a17b39]">
            Mission {String(step + 1).padStart(2, "0")}
          </p>

          <h2
            id="arch-tutorial-title"
            className="mt-3 text-3xl font-semibold tracking-tight text-[#302a20] sm:text-4xl"
          >
            {current.title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#766d5d] sm:text-base">
            {current.description}
          </p>

          <div className="mt-7 flex items-center gap-3 rounded-2xl border border-[#e7dcc8] bg-[#f3ecdf] p-4">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#a47c35]">
              <Check className="size-4" />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#a17b39]">
                Your mission
              </p>
              <p className="mt-1 text-sm font-medium text-[#5d503b]">
                {current.mission}
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-1.5">
            {steps.map((item, index) => (
              <div
                key={item.label}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  index <= step ? "bg-[#b28a43]" : "bg-[#e9dfce]"
                }`}
              />
            ))}
          </div>

          <div className="mt-7 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={previous}
              disabled={step === 0}
              className="flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[#806d4d] transition hover:bg-[#eee7d8] disabled:invisible"
            >
              <ArrowLeft className="size-4" />
              Back
            </button>

            <button
              type="button"
              onClick={next}
              className="flex items-center gap-2 rounded-full bg-[#a9823d] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(139,104,43,0.18)] transition hover:bg-[#89672e]"
            >
              {step === steps.length - 1 ? "Finish tutorial" : "Continue"}
              {step === steps.length - 1 ? (
                <Check className="size-4" />
              ) : (
                <ArrowRight className="size-4" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={finish}
            className="mt-5 w-full text-center text-xs text-[#a09480] transition hover:text-[#80602a]"
          >
            Skip introduction
          </button>
        </div>
      </section>
    </div>
  );
}
