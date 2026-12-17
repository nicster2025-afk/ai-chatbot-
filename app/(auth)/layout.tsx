import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-dvh w-full bg-[#fbf9f4] text-[#302a20]">
      <section className="flex min-h-dvh w-full flex-col px-6 py-7 sm:px-12 xl:w-[52%] xl:px-20">
        <Link href="/welcome" className="flex w-fit items-center gap-3">
          <Image
            src="/arch/arch-app-icon.webp"
            alt="ARCH"
            width={42}
            height={42}
            priority
            className="rounded-xl object-contain"
          />
          <span className="text-lg font-bold tracking-[0.25em] text-[#9b762f]">
            ARCH
          </span>
        </Link>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          {children}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#928673]">
          <Link href="/privacy" className="hover:text-[#9b762f]">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-[#9b762f]">
            Terms of Service
          </Link>
          <Link href="/welcome" className="hover:text-[#9b762f]">
            Back to ARCH
          </Link>
        </div>
      </section>

      <aside className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-[#eee5d3] p-12 xl:flex">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[35rem] w-[35rem] rounded-full bg-[#d9c49b]/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[30rem] w-[30rem] rounded-full bg-white/70 blur-3xl" />

        <div className="relative z-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#92713b]">
          Your ideas deserve a workspace
        </div>

        <div className="relative z-10 max-w-xl">
          <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-[#d8c69f] bg-white/80 p-4 shadow-xl">
            <Image
              src="/arch/arch-app-icon.webp"
              alt="ARCH emblem"
              width={88}
              height={88}
              className="h-full w-full object-contain"
            />
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#a17b39]">
            Intelligence, reimagined.
          </p>

          <h2 className="text-5xl font-semibold leading-tight tracking-tight text-[#342c1e]">
            Think clearly.
            <span className="block text-[#9b762f]">Create boldly.</span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-[#766d5d]">
            Your space to code, learn, research and turn ambitious ideas into
            something real. Welcome to ARCH.
          </p>
        </div>

        <p className="relative z-10 text-xs text-[#928673]">
          ARCH AI · Built for curious minds.
        </p>
      </aside>
    </main>
  );
}