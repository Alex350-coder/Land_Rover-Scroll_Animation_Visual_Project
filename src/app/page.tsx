import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollHero } from "@/components/hero/ScrollHero";
import { CraftedSection } from "@/components/sections/CraftedSection";
import { StatsSection } from "@/components/sections/StatsSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <ScrollHero />
        <CraftedSection />
        <StatsSection />
      </main>
      <Footer />
    </>
  );
}
