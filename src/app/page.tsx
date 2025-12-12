import Header from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Philosophy />
      <Services />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
