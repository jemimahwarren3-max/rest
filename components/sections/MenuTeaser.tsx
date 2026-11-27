"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SectionLabel from "@/components/ui/SectionLabel";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";

// Diagonal cut corners instead of plain rectangles — a different corner per
// card so the row reads as composed, not stamped from one template.
const CLIP_SHAPES = [
  "polygon(0 0, 100% 0, 100% 78%, 78% 100%, 0 100%)",
  "polygon(26% 0, 100% 0, 100% 100%, 0 100%, 0 26%)",
  "polygon(0 0, 100% 0, 100% 100%, 28% 100%, 0 76%)",
];

const picks = [
  {
    name: "Ember-Kissed Ribeye",
    category: "Fire & Smoke",
    price: "$32",
    image:
      "https://images.unsplash.com/photo-1625604086816-4bfaf603e842?w=900&q=80&auto=format&fit=crop",
  },
  {
    name: "Seared Zambezi Bream",
    category: "The Sea",
    price: "$26",
    image:
      "https://images.unsplash.com/photo-1584300005420-38486f627b07?w=900&q=80&auto=format&fit=crop",
  },
  {
    name: "Dark Chocolate Fondant",
    category: "Sweet Endings",
    price: "$12",
    image:
      "https://images.unsplash.com/photo-1626125323072-bc20d2674d9e?w=900&q=80&auto=format&fit=crop",
  },
];

export default function MenuTeaser() {
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const tween = gsap.fromTo(
      cardRefs.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRefs.current[0],
          start: "top 88%",
          once: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="menu" className="mx-auto max-w-6xl px-6 py-[var(--space-section)] md:px-8">
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <SectionLabel>A Taste of the Menu</SectionLabel>
          <RevealText
            as="h2"
            className="mt-4 font-serif text-[length:var(--text-display)] leading-[0.95] text-[var(--color-text)]"
          >
            Craft without compromise.
          </RevealText>
        </div>
        <p className="max-w-xs font-sans text-[length:var(--text-body)] text-[var(--color-text-muted)] md:text-right">
          A few guest favourites — the full menu changes with Zimbabwe&apos;s
          seasons.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        {picks.map((pick, i) => (
          <div
            key={pick.name}
            ref={(el) => {
              if (el) cardRefs.current[picks.indexOf(pick)] = el;
            }}
            className="group"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--color-accent-muted)]/20">
              <div
                className="absolute inset-0"
                style={{ clipPath: CLIP_SHAPES[i % CLIP_SHAPES.length] }}
              >
                <Image
                  src={pick.image}
                  alt={pick.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <p className="font-sans text-xs uppercase tracking-widest text-[var(--color-accent)]">
                  {pick.category}
                </p>
                <p className="mt-1 font-serif text-[length:var(--text-h2)] italic text-[var(--color-text)]">
                  {pick.name}
                </p>
              </div>
              <span className="font-sans text-[length:var(--text-body)] text-[var(--color-accent)]">
                {pick.price}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <MagneticButton
          href="/menu"
          className="group min-h-[48px] border border-[var(--color-accent-muted)] px-8 py-4 font-sans text-sm uppercase tracking-widest text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent)]/10"
        >
          View the Full Menu
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </MagneticButton>
      </div>
    </section>
  );
}
