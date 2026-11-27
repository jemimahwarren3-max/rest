import type { Metadata } from "next";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import TheMenu from "@/components/sections/TheMenu";
import Reserve from "@/components/sections/Reserve";
import SectionLabel from "@/components/ui/SectionLabel";
import RevealText from "@/components/ui/RevealText";

export const metadata: Metadata = {
  title: "The Full Menu — Ember & Ash",
  description:
    "The complete seasonal menu at Ember & Ash — small bites, fire-grilled mains, fresh seafood, vegetable dishes, cellar selections and desserts.",
};

export default function MenuPage() {
  return (
    <>
      <Navigation />
      <main>
        <section className="mx-auto max-w-5xl px-6 pt-[calc(var(--space-section)+2rem)] pb-4 md:px-8">
          <SectionLabel>Ember &amp; Ash — Fine Dining Restaurant</SectionLabel>
          <RevealText
            as="h1"
            className="mt-4 font-serif text-[length:var(--text-display)] italic text-[var(--color-text)]"
          >
            The full menu.
          </RevealText>
          <p className="mt-6 max-w-xl font-sans text-[length:var(--text-body)] text-[var(--color-text-muted)]">
            Every dish begins with fire. Explore the complete seasonal menu
            below, from small bites to our cellar selections.
          </p>
        </section>

        <TheMenu />
        <Reserve />
      </main>
      <Footer />
    </>
  );
}
