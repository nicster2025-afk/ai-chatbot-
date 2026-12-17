import Image from "next/image";
import Link from "next/link";

const sections = [
  {
    title: "1. Information we collect",
    content: [
      "When you create an ARCH account, we collect your email address and the password information needed to authenticate you. Passwords are hashed before being stored.",
      "We also store conversations, messages and documents you create in ARCH so that you can return to your work.",
      "When you use AI features, the prompts, files or other content you submit may be processed by the AI services required to generate a response.",
    ],
  },
  {
    title: "2. How we use information",
    content: [
      "We use account information to create and manage your account.",
      "We use conversations and documents to provide chat history, saved work and AI features.",
      "We may process technical information when necessary to maintain, protect and troubleshoot the service.",
    ],
  },
  {
    title: "3. AI services and third parties",
    content: [
      "ARCH uses third-party infrastructure and AI model providers to operate its features. When you submit a prompt, relevant content may be sent to the provider serving your selected model.",
      "Those providers process information under their own terms and privacy policies. Their data practices may differ, so review the relevant provider's policy when using a model.",
      "We do not sell your personal information.",
    ],
  },
  {
    title: "4. Storage and security",
    content: [
      "ARCH uses database and hosting services to store account information, conversations and saved documents.",
      "We take reasonable steps to protect information, but no internet service or storage system can be guaranteed to be completely secure.",
      "You should avoid submitting passwords, financial details or other highly sensitive information into AI conversations.",
    ],
  },
  {
    title: "5. Your choices",
    content: [
      "You can choose what information you submit to ARCH and which AI features you use.",
      "Chat history and saved documents may be stored with your account. Removing a conversation from your history does not necessarily remove copies already processed by a third-party AI provider.",
      "Account deletion and data-request procedures should be provided through an official ARCH contact channel before public launch.",
    ],
  },
  {
    title: "6. Children's privacy",
    content: [
      "ARCH is not intended to collect personal information from children in ways that are prohibited by applicable law. Anyone using ARCH should have any required parent or guardian permission.",
    ],
  },
  {
    title: "7. Changes to this policy",
    content: [
      "This policy may be updated as ARCH develops. The latest version will be published on this page, with its updated date shown below.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-dvh bg-[#fbf9f4] text-[#302a20]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link href="/welcome" className="flex items-center gap-3">
          <Image
            src="/arch/arch-app-icon.webp"
            alt="ARCH"
            width={42}
            height={42}
            className="rounded-xl object-contain"
          />
          <span className="font-bold tracking-[0.25em] text-[#9b762f]">
            ARCH
          </span>
        </Link>
        <Link
          href="/welcome"
          className="rounded-full border border-[#dfd2b9] px-5 py-2.5 text-sm font-semibold text-[#806333] transition hover:bg-[#f1eadc]"
        >
          Back to home
        </Link>
      </header>

      <article className="mx-auto max-w-3xl px-6 pb-20 pt-12">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a17b39]">
          ARCH · Legal
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[#8c806d]">
          Last updated: December 17, 2026
        </p>

        <div className="mt-8 rounded-2xl border border-[#e6d9c2] bg-[#f3ecdf] p-5 text-sm leading-7 text-[#74664e]">
          This is the initial privacy policy for ARCH. It should be reviewed
          and completed with the operator's contact details and applicable
          legal requirements before the service is publicly launched.
        </div>

        <p className="mt-8 text-base leading-8 text-[#716858]">
          Your privacy matters. This page explains what information ARCH
          handles, why it is used and how third-party services may be involved
          when you use the platform.
        </p>

        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold text-[#403624]">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3">
                {section.content.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-8 text-[#756b5b]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 border-t border-[#e8dfce] pt-6 text-sm leading-7 text-[#8c806d]">
          Questions about privacy? An official ARCH privacy contact address
          should be added here before public launch.
        </div>
      </article>

      <footer className="border-t border-[#e8dfce] px-6 py-6 text-center text-xs text-[#928673]">
        © {new Date().getFullYear()} ARCH AI.
        <span className="mx-3">·</span>
        <Link href="/terms" className="hover:text-[#9b762f]">
          Terms of Service
        </Link>
      </footer>
    </main>
  );
}