
import Image from "next/image";
import Link from "next/link";

const sections = [
  {
    title: "1. Information ARCH handles",
    content: [
      "When you register with an email and password, ARCH stores your email address and a securely hashed password. When you sign in with Google, ARCH receives account information made available through Google, such as your email address, name and profile image.",
      "When you use guest mode, ARCH creates an internal guest identity so that your session and conversations can be associated with you. Guest mode does not ask you to provide an email address.",
      "ARCH stores prompts, messages, chat titles, documents and other content you create or submit.",
      "Technical information, including your IP address and request information, may be processed to operate the service, apply usage limits, prevent abuse and investigate errors.",
    ],
  },
  {
    title: "2. How information is used",
    content: [
      "Information is used to authenticate users, maintain sessions, provide chat history, operate AI features, enforce usage limits, protect the platform and troubleshoot technical problems.",
      "Guest and registered users may have different usage limits. Current intended hourly message limits are 20 for guests and 100 for registered users. Additional anti-abuse limits may apply.",
    ],
  },
  {
    title: "3. Private conversations",
    content: [
      "ARCH conversations are intended to be private. Access to a conversation is restricted by the application to the account or guest session that owns it.",
      "Private does not mean end-to-end encrypted. ARCH and the infrastructure providers required to operate the service may process stored content.",
      "You should protect your sign-in details and avoid sharing your guest session or device with other people.",
    ],
  },
  {
    title: "4. AI providers and other services",
    content: [
      "ARCH uses third-party AI providers to generate responses. When you send a prompt, the relevant text and any supported attachments may be transmitted to the provider serving your selected model.",
      "ARCH also relies on hosting, database and file-storage providers to operate the platform. These providers may process information as needed to provide their services.",
      "Third-party providers have their own privacy policies, terms and data-handling practices. Review those policies when deciding what information to submit.",
      "ARCH does not sell your personal information.",
    ],
  },
  {
    title: "5. Files and attachments",
    content: [
      "Supported image uploads are stored using private file storage and are served through authenticated application routes. Access is restricted to the owner of the relevant session or account.",
      "If you submit an image to an AI feature, its contents may also be processed by the AI provider needed to answer your request.",
      "Deleting a conversation may not automatically remove every separately stored file or copy already processed by a third-party provider.",
    ],
  },
  {
    title: "6. Storage and retention",
    content: [
      "Account information and conversations are stored so that ARCH can provide account features and chat history.",
      "You can use the available chat deletion controls to remove conversations from your ARCH history. Deletion from ARCH does not guarantee immediate deletion from backups, technical logs or third-party provider systems.",
      "Guest sessions use an internal guest identity. If you lose the browser session or its authentication data, you may not be able to recover the guest conversations.",
      "A complete account-deletion and data-request process should be published before public launch. Until then, do not assume that deleting chat history deletes every account record.",
    ],
  },
  {
    title: "7. Security",
    content: [
      "ARCH uses access controls and reasonable technical measures to protect information. No internet service or storage system can be guaranteed to be completely secure.",
      "Do not submit passwords, payment details, private credentials or highly sensitive personal information into AI conversations.",
    ],
  },
  {
    title: "8. Children and guardian permission",
    content: [
      "Users must follow the age requirements and parent or guardian permission rules that apply where they live. Where required, a parent or guardian should review ARCH before a young person uses it.",
      "ARCH should not be used to collect or share another person's personal information without a lawful reason and appropriate permission.",
    ],
  },
  {
    title: "9. Changes to this policy",
    content: [
      "This policy may change as ARCH develops. The latest version will be published on this page with its updated date.",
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
          Last updated: December 18, 2026
        </p>

        <div className="mt-8 rounded-2xl border border-[#e6d9c2] bg-[#f3ecdf] p-5 text-sm leading-7 text-[#74664e]">
          This policy describes the current intended operation of ARCH. The
          operator's legal identity, monitored privacy contact address,
          retention schedule and formal data-request process must be added
          and reviewed before public launch.
        </div>

        <p className="mt-8 text-base leading-8 text-[#716858]">
          This policy explains what information ARCH handles, why it is used,
          and how third-party services may be involved when you use the
          platform.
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
          Privacy contact: the operator must publish a monitored contact
          address before public launch. Do not send sensitive information
          until an official contact channel is available.
        </div>
      </article>

      <footer className="border-t border-[#e8dfce] px-6 py-6 text-center text-xs text-[#928673]">
        © 2026 ARCH AI.
        <span className="mx-3">·</span>
        <Link href="/terms" className="hover:text-[#9b762f]">
          Terms of Service
        </Link>
      </footer>
    </main>
  );
}
