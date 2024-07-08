import { signIn } from "@/auth";
import { GithubIcon } from "@/components/icons/github";
import { Example } from "@/components/landing/example";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Libraries } from "@/components/landing/librairies";
import { SubmitButton } from "@/components/submit-button";

export default function Home() {
  return (
    <main className="">
      <Header />
      <Hero />
      <Libraries />
      <Example />

      <form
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
  );
}
