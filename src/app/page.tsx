import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IntroScene } from "@/components/intro/IntroScene";
import { LightboxProvider } from "@/components/Lightbox";
import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { JapanCollection } from "@/components/sections/JapanCollection";
import { Motion } from "@/components/sections/Motion";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Studio } from "@/components/sections/Studio";
import { Works } from "@/components/sections/Works";

export default function Home() {
  return (
    <LightboxProvider>
      <IntroScene />
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Studio />
        <JapanCollection />
        <Works />
        <Motion />
      </main>
      <Footer />
    </LightboxProvider>
  );
}
