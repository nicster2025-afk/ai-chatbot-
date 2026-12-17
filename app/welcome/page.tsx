import Image from "next/image";
import Link from "next/link";

export default function WelcomePage() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-[#fbf9f4] text-[#29251d]">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#e9d8ad] blur-3xl" />
        <div className="absolute -bottom-48 -right-32 h-[30rem] w-[30rem] rounded-full bg-[#eadfc9] blur-3xl" />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <Link href="/welcome" className="flex items-center gap-3">
          <Image
            src="/arch/arch-app-icon.webp"
            alt="ARCH logo"
            width={44}
            height={44}
            priority
            className="rounded-xl object-contain"
          />
          <span className="text-xl font-bold tracking-[0.22em] text-[#9b762f]">
            ARCH
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-sm font-semibold text-[#51452f] transition hover:bg-[#eee7d8]"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-[#a9823d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#89672e]"
          >
            Get started
          </Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-6 pb-20 pt-12 text-center sm:px-10 sm:pt-16">
        <div className="mb-8 flex items-center gap-2 rounded-full border border-[#d8c69f] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#947239] shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#b18a43]" />
          A new way to think, build and create
        </div>

        <div className="relative mb-8 flex h-28 w-28 items-center justify-center rounded-[2rem] border border-[#e2d4b8] bg-white/80 p-4 shadow-[0_18px_55px_rgba(120,91,42,0.13)] sm:h-36 sm:w-36">
          <Image
            src="/arch/arch-app-icon.webp"
            alt="ARCH"
            width={120}
            height={120}
            priority
            className="h-full w-full object-contain"
          />
        </div>

        <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#a17b39]">
          Intelligence, reimagined.
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight text-[#29251d] sm:text-7xl">
          Think beyond.
          <span className="block bg-gradient-to-r from-[#9a702d] via-[#c3a05b] to-[#80602c] bg-clip-text text-transparent">
            Build without limits.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-[#766d5d] sm:text-lg">
          Meet ARCH, your AI workspace for coding, learning, research and
          exploring ideas. Bring your questions, shape your ideas and turn
          what you imagine into something real.
        </p>

        <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <Link
            href="/register"
            className="flex flex-1 items-center justify-center rounded-full bg-[#a9823d] px-8 py-4 text-sm font-bold text-white shadow-[0_10px_25px_rgba(139,104,43,0.2)] transition hover:-translate-y-0.5 hover:bg-[#89672e]"
          >
            Create your ARCH account
          </Link>
          <Link
            href="/login"
            className="flex flex-1 items-center justify-center rounded-full border border-[#d8c69f] bg-white/80 px-8 py-4 text-sm font-bold text-[#665332] transition hover:bg-[#f2eadb]"
          >
            I already have an account
          </Link>
        </div>

        <div className="mt-20 grid w-full max-w-4xl gap-4 text-left sm:grid-cols-3">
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

      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 border-t border-[#e8dfce] px-6 py-6 text-xs text-[#8b806d] sm:flex-row sm:px-10">
        <span>© {new Date().getFullYear()} ARCH AI. Built for curious minds.</span>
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