import { Bento } from "@/components/landing/bento";
import { Example } from "@/components/landing/example";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Libraries } from "@/components/landing/librairies";

export default function Home() {
  return (
    <main className="">
      <Header />
      <Hero />
      <Libraries />
      <Example />
      <Bento />
    </main>
  );
}
