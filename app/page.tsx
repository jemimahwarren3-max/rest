import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import DishShowcase from "@/components/motion/DishShowcase";
import OurStory from "@/components/sections/OurStory";
import MenuTeaser from "@/components/sections/MenuTeaser";
import Experience from "@/components/sections/Experience";
import Reserve from "@/components/sections/Reserve";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <DishShowcase />
        <MenuTeaser />
        <OurStory />
        <Experience />
        <Reserve />
      </main>
      <Footer />
    </>
  );
}
