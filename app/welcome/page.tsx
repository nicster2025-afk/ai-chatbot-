
import Link from "next/link";
import { continueAsGuest } from "@/app/(auth)/actions";

function ArchMark({ large = false }: { large?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-2xl border border-[#d8c69f] bg-white shadow-[0_8px_25px_rgba(120,91,42,0.09)] ${
        large ? "size-24 p-4" : "size-11 p-2"
      }`}
    >
      <svg viewBox="0 0 48 48" fill="none" className="size-full">
        <path
          d="M8 42V21C8 12.16 15.16 5 24 5C32.84 5 40 12.16 40 21V42"
          stroke="#A9823D"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M15 42V22C15 17.03 19.03 13 24 13C28.97 13 33 17.03 33 22V42"
          stroke="#C5A66C"
          strokeWidth="2.5"
        />
        <path
          d="M5 42H43"
          stroke="#A9823D"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function WelcomePage() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-[#fbf9f4] text-[#29251d]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#e9d8ad] blur-3xl" />
        <div className="absolute -bottom-48 -right-32 h-[30rem] w-[30rem] rounded-full bg-[#eadfc9] blur-3xl" />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 py-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/welcome" className="flex w-fit items-center gap-3">
          <ArchMark />
          <span className="text-xl font-bold tracking-[0.25em] text-[#9b762f]">
            ARCH
          </span>
        </Link>

        <nav className="flex w-full items-center gap-3 lg:w-auto">
          <Link
            href="/login"
            className="flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full border border-[#e4d8c3] bg-white/70 px-5 text-sm font-semibold text-[#51452f] transition hover:bg-[#eee7d8] lg:flex-none"
          >
            Sign in
          </Link>

          <Link
            href="/register"
            className="flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-[#a9823d] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#89672e] lg:flex-none"
          >
            Get started
          </Link>
        </nav>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-12 text-center sm:px-10 sm:pt-16">
        <div className="relative mb-8 flex min-h-[54px] w-full max-w-[340px] items-center justify-center rounded-full border border-[#d8c69f] bg-white/80 px-7 py-3 text-center text-[10px] font-bold uppercase leading-5 tracking-[0.13em] text-[#947239] shadow-sm sm:max-w-none sm:w-fit sm:px-6 sm:text-xs sm:tracking-[0.2em]">
          <span className="absolute left-4 size-2 rounded-full bg-[#b18a43]" />
          <span>A new way to think, build and create</span>
        </div>

        <div className="mb-8">
          <ArchMark large />
        </div>

        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#a17b39] sm:text-xs sm:tracking-[0.35em]">
          Intelligence, reimagined.
        </p>

        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#29251d] sm:text-6xl lg:text-7xl">
          Think beyond.
          <span className="mt-1 block bg-gradient-to-r from-[#9a702d] via-[#c3a05b] to-[#80602c] bg-clip-text text-transparent">
            Build without limits.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-sm leading-7 text-[#766d5d] sm:text-lg sm:leading-8">
          Meet ARCH, your AI workspace for coding, learning, research and
          exploring ideas. Bring your questions, shape your ideas and turn
          what you imagine into something real.
        </p>

        <div className="mt-9 flex w-full max-w-4xl flex-col gap-3 sm:flex-row">
          <Link
            href="/register"
            className="flex min-h-14 flex-1 items-center justify-center rounded-full bg-[#a9823d] px-6 py-4 text-sm font-bold text-white shadow-[0_10px_25px_rgba(139,104,43,0.2)] transition hover:-translate-y-0.5 hover:bg-[#89672e]"
          >
            Create your ARCH account
          </Link>

          <Link
            href="/login"
            className="flex min-h-14 flex-1 items-center justify-center rounded-full border border-[#d8c69f] bg-white/80 px-6 py-4 text-sm font-bold text-[#665332] transition hover:bg-[#f2eadb]"
          >
            I already have an account
          </Link>

          <form action={continueAsGuest} className="flex flex-1">
            <button
              type="submit"
              className="min-h-14 w-full rounded-full border border-[#d8c69f] bg-[#f2eadb] px-6 py-4 text-sm font-bold text-[#665332] transition hover:bg-[#e9ddc6]"
            >
              Try ARCH as a guest
            </button>
          </form>
        </div>

        <p className="mt-3 text-xs text-[#928673]">
          Guest sessions have limited usage and may not be recoverable if
          your session is lost.
        </p>

        <div className="mt-16 grid w-full max-w-4xl gap-4 text-left sm:mt-20 sm:grid-cols-3">
          {[
            {
              number: "01",
              title: "Write code",
              description:
                "Build, debug and understand software with an AI coding companion.",
            },
            {
              number: "02",
              title: "Explore ideas",
              description:
                "Research questions, develop concepts and think through possibilities.",
            },
            {
              number: "03",
              title: "Learn something",
              description:
                "Break down difficult topics and make learning easier to follow.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-[#e8dfce] bg-white/75 p-6 shadow-[0_8px_30px_rgba(80,62,31,0.05)] backdrop-blur-sm"
            >
              <span className="text-xs font-bold tracking-[0.2em] text-[#b18a43]">
                {item.number}
              </span>
              <h2 className="mt-4 text-lg font-semibold text-[#383022]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#817765]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 border-t border-[#e8dfce] px-6 py-6 text-center text-xs text-[#8b806d] sm:flex-row sm:px-10">
        <span>© 2026 ARCH AI. Built for curious minds.</span>
        <div className="flex gap-5">
          <Link href="/privacy" className="transition hover:text-[#9b762f]">
            Privacy Policy
          </Link>
          <Link href="/terms" className="transition hover:text-[#9b762f]">
            Terms of Service
          </Link>
        </div>
      </footer>
    </main>
  );
}
