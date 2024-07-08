import { signIn } from "@/auth";
import { GithubIcon } from "@/components/icons/github";
import { LemonSqueezyIcon } from "@/components/icons/lemonsqueezy";
import { SubmitButton } from "@/components/submit-button";

export default function Home() {
  return (
    <div className="grid min-h-lvh auto-rows-[1fr_auto] grid-cols-1 items-center justify-center gap-10 lg:auto-rows-auto lg:grid-cols-2">
      <main className="container w-full max-w-xl space-y-8 py-24 text-center lg:text-start">
        <div className="inline-flex size-20 items-center justify-center rounded-3xl border border-surface-100 text-primary shadow-wg-xs backdrop-blur-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z" />
            <path d="M19.65 15.66A8 8 0 0 1 8.35 4.34" />
            <path d="m14 10-5.5 5.5" />
            <path d="M14 17.85V10H6.15" />
          </svg>
        </div>

        <h1 className="text-balance text-3xl text-surface-900 lg:text-4xl">
          Sign in
        </h1>

        <p className="text-balance text-lg text-surface-500">
          on Take Seat Onboard
        </p>

        <form
          className="pt-2"
          action={async () => {
            "use server";
            await signIn("github");
          }}
        >
          <SubmitButton>
            <GithubIcon className="mr-2 h-full" /> Sign in with GitHub
          </SubmitButton>
        </form>
      </main>

      <aside className="relative isolate flex size-full flex-col items-center justify-center gap-10 overflow-hidden p-3 text-surface-900 lg:p-6">
        <div className="flex size-full flex-col items-center justify-center gap-10 rounded-xl p-8 pt-10 lg:bg-surface-100/70">
          <a
            className="mt-auto text-black"
            href="https://www.lemonsqueezy.com"
            rel="noreferrer noopener"
            target="_blank"
          >
            <LemonSqueezyIcon className="h-6 lg:h-8" />
          </a>

          <footer className="mt-auto flex flex-wrap items-center justify-center gap-4 text-sm text-surface-400">
            <a
              href="https://docs.lemonsqueezy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-surface-400 hover:text-surface-600 hover:underline"
            >
              propulsed by Lemonsqueezy
            </a>
          </footer>
        </div>
      </aside>
    </div>
  );
}
