"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SectionLabel from "@/components/ui/SectionLabel";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";

const dishes = [
  {
    name: "Ember-Kissed Ribeye",
    note: "Dry-aged, finished over charcoal",
    image:
      "https://images.unsplash.com/photo-1625604086816-4bfaf603e842?w=1600&q=80&auto=format&fit=crop",
  },
  {
    name: "Seared Zambezi Bream",
    note: "Brown butter, capers, lemon",
    image:
      "https://images.unsplash.com/photo-1584300005420-38486f627b07?w=1600&q=80&auto=format&fit=crop",
  },
  {
    name: "Heritage Grain Risotto",
    note: "Wild mushroom, aged parmesan",
    image:
      "https://images.unsplash.com/photo-1791409287840-f56f8611bc84?w=1600&q=80&auto=format&fit=crop",
  },
  {
    name: "Smoked Springbok Loin",
    note: "Applewood smoke, juniper reduction",
    image:
      "https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=1600&q=80&auto=format&fit=crop",
  },
  {
    name: "Tilapia Crudo",
    note: "Citrus cure, chili oil, coriander",
    image:
      "https://images.unsplash.com/photo-1794867871299-6ff782372edb?w=1600&q=80&auto=format&fit=crop",
  },
  {
    name: "Wild Mushroom Tart",
    note: "Flaky pastry, foraged mushroom, thyme",
    image:
      "https://images.unsplash.com/photo-1518311297794-ec7298ffba64?w=1600&q=80&auto=format&fit=crop",
  },
  {
    name: "Dark Chocolate Fondant",
    note: "Molten centre, vanilla bean",
    image:
      "https://images.unsplash.com/photo-1626125323072-bc20d2674d9e?w=1600&q=80&auto=format&fit=crop",
  },
];

export default function DishShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<HTMLDivElement[]>([]);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Each frame's distance from the "current" slot drives both its
      // opacity and a gentle dolly-forward scale — like walking past a
      // sequence of rooms, only the one in front of you is ever in focus.
      const applyProgress = (continuousIndex: number) => {
        frameRefs.current.forEach((frame, i) => {
          if (!frame) return;
          const d = gsap.utils.clamp(-1, 1, continuousIndex - i);
          const opacity = 1 - Math.abs(d);
          const scale = 1 + Math.abs(d) * 0.22;

          gsap.set(frame, {
            opacity,
            scale,
            pointerEvents: opacity > 0.5 ? "auto" : "none",
          });
        });

        const step = Math.round(continuousIndex);
        if (step !== activeRef.current) {
          activeRef.current = step;
          setActive(step);
        }
      };

      applyProgress(0);

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${dishes.length * 70}%`,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          applyProgress(self.progress * (dishes.length - 1));
        },
      });

      return () => trigger.kill();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      nameRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
    ).fromTo(
      noteRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
      "-=0.35"
    );
    return () => {
      tl.kill();
    };
  }, [active]);

  const dish = dishes[active];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--color-bg)] md:h-screen md:min-h-[640px]"
    >
      <div className="grid grid-cols-1 md:h-full md:grid-cols-2">
        {/* Left — static branding + CTA */}
        <div className="relative z-10 flex flex-col justify-center bg-[var(--color-bg)] px-6 py-16 md:px-12 lg:px-16">
          <SectionLabel>Seven Signature Dishes</SectionLabel>
          <RevealText
            as="h2"
            className="mt-4 font-serif text-[length:var(--text-display)] leading-[0.95] text-[var(--color-text)]"
          >
            Tour the table.
          </RevealText>
          <p className="mt-6 max-w-sm font-sans text-[length:var(--text-body)] text-[var(--color-text-muted)]">
            Seven dishes that define Ember &amp; Ash. Scroll to move through
            each one.
          </p>

          <div className="mt-10 hidden md:block">
            <p ref={nameRef} className="font-serif text-[length:var(--text-h1)] italic text-[var(--color-text)]">
              {dish.name}
            </p>
            <p ref={noteRef} className="mt-2 font-sans text-[length:var(--text-body)] text-[var(--color-text-muted)]">
              {dish.note}
            </p>
          </div>

          <div className="mt-10">
            <MagneticButton
              href="/menu"
              className="min-h-[48px] border border-[var(--color-accent-muted)] px-8 py-4 font-sans text-sm uppercase tracking-widest text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent)]/10"
            >
              View the Menu
            </MagneticButton>
          </div>
        </div>

        {/* Right — full-bleed dish, one at a time (desktop) */}
        <div className="relative hidden overflow-hidden md:block">
          {dishes.map((d, i) => (
            <div
              key={d.name}
              ref={(el) => {
                if (el) frameRefs.current[i] = el;
              }}
              className="absolute inset-0"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <Image
                src={d.image}
                alt={d.name}
                fill
                sizes="50vw"
                className="object-cover"
                priority={i === 0}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to left, rgba(10,8,6,0) 60%, rgba(10,8,6,0.5) 100%)",
                }}
              />
            </div>
          ))}
        </div>

        {/* Mobile fallback — simple stacked list, no scroll trap */}
        <div className="flex flex-col gap-10 px-6 pb-16 md:hidden">
          {dishes.map((d) => (
            <div key={d.name}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 font-serif text-[length:var(--text-h2)] italic text-[var(--color-text)]">
                {d.name}
              </p>
              <p className="mt-1 font-sans text-[length:var(--text-body)] text-[var(--color-text-muted)]">
                {d.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
