import { Bento } from "@/components/landing/bento";
// import { Example } from "@/components/landing/example";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Libraries } from "@/components/landing/librairies";
import { Pricing } from "@/components/landing/pricing";
import { Video } from "@/components/landing/video";

export default function Home() {
  return (
    <main className="pb-1">
      <Header />
      <Hero />
      <Libraries />
      <Video />
      {/* <Example /> */}
      <Bento />
      <Pricing />
    </main>
  );
}
