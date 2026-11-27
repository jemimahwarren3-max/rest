"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SectionLabel from "@/components/ui/SectionLabel";
import RevealText from "@/components/ui/RevealText";

const panels = [
  {
    title: "The Space",
    image: "https://images.unsplash.com/photo-1709548145082-04d0cde481d4?w=1600&q=80&auto=format&fit=crop",
    alt: "Dark, moody restaurant interior",
    caption: "14 tables. No walk-ins. Every evening, an event.",
  },
  {
    title: "The Light",
    image: "https://images.unsplash.com/photo-1661002114477-e837a787be2b?w=1600&q=80&auto=format&fit=crop",
    alt: "Candle flame glowing in dark restaurant ambience",
    caption: "Candlelit from dusk to close. Designed for conversation.",
  },
  {
    title: "The Service",
    image: "https://images.unsplash.com/photo-1607796199501-8b62f6836192?w=1600&q=80&auto=format&fit=crop",
    alt: "Waiter delivering a dish with elegant service",
    caption: "Our team trains for six months before their first table.",
  },
  {
    title: "The Cellar",
    image: "https://images.unsplash.com/photo-1724882207681-9e7e8c3dd45c?w=1600&q=80&auto=format&fit=crop",
    alt: "Dark wine cellar lined with bottles",
    caption: "Over 200 labels. Our sommelier pairs without pretension.",
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getDistance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          snap: 1 / (panels.length - 1),
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActive(Math.round(self.progress * (panels.length - 1)));
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pt-[var(--space-section)] pb-12 md:px-8">
        <SectionLabel>The Experience</SectionLabel>
        <RevealText
          as="h2"
          className="mt-4 font-serif text-[length:var(--text-display)] text-[var(--color-text)]"
        >
          Every detail, deliberate.
        </RevealText>
      </div>

      <div className="hidden md:block">
        <div className="relative h-[70vh] overflow-hidden">
          <div ref={trackRef} className="flex h-full">
            {panels.map((panel) => (
              <div key={panel.title} className="flex h-full w-screen flex-shrink-0 items-center">
                <div className="relative h-[70%] w-[60%]">
                  <Image
                    src={panel.image}
                    alt={panel.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="w-[40%] px-12">
                  <p className="font-serif text-[length:var(--text-h1)] italic text-[var(--color-text)]">
                    {panel.title}
                  </p>
                  <p className="mt-6 max-w-sm font-sans text-[length:var(--text-body)] text-[var(--color-text-muted)]">
                    {panel.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-10 left-12 font-sans text-sm tracking-widest text-[var(--color-accent)]">
            {String(active + 1).padStart(2, "0")} / {String(panels.length).padStart(2, "0")}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-10 px-6 pb-[var(--space-section)] md:hidden">
        {panels.map((panel) => (
          <div key={panel.title}>
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image src={panel.image} alt={panel.alt} fill className="object-cover" />
            </div>
            <p className="mt-5 font-serif text-[length:var(--text-h2)] italic text-[var(--color-text)]">
              {panel.title}
            </p>
            <p className="mt-2 font-sans text-[length:var(--text-body)] text-[var(--color-text-muted)]">
              {panel.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
