"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SectionLabel from "@/components/ui/SectionLabel";
import RevealText from "@/components/ui/RevealText";

export default function OurStory() {
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<HTMLParagraphElement[]>([]);

  useEffect(() => {
    gsap.set(imgWrapRef.current, { clipPath: "inset(0 0 100% 0)" });

    const tween = gsap.to(imgWrapRef.current, {
      clipPath: "inset(0 0 0% 0)",
      ease: "none",
      scrollTrigger: {
        trigger: imgWrapRef.current,
        start: "top 85%",
        end: "top 35%",
        scrub: 1,
      },
    });

    const stagger = gsap.fromTo(
      textRefs.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRefs.current[0],
          start: "top 85%",
          once: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      stagger.scrollTrigger?.kill();
      stagger.kill();
    };
  }, []);

  return (
    <section id="story" className="mx-auto max-w-7xl px-6 py-[var(--space-section)] md:px-8">
      <div className="relative md:flex md:items-start">
        <div className="w-full md:w-[62%]">
          <div ref={imgWrapRef} className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[3/4]">
            <Image
              src="https://images.unsplash.com/photo-1654922207993-2952fec328ae?w=1200&q=80&auto=format&fit=crop"
              alt="A chef at work over fire in a dark kitchen"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="relative z-10 mt-10 w-full bg-[var(--color-bg)] px-0 md:absolute md:top-16 md:right-0 md:mt-0 md:w-[48%] md:border-l md:border-[var(--color-divider)] md:bg-[var(--color-bg)]/95 md:px-10 md:py-10 md:backdrop-blur-sm">
        <SectionLabel>Our Story</SectionLabel>
        <RevealText
          as="h2"
          className="mt-4 font-serif text-[length:var(--text-display)] leading-[0.95] text-[var(--color-text)]"
        >
          Born from the embers of tradition.
        </RevealText>

        <p
          ref={(el) => {
            if (el) textRefs.current[0] = el;
          }}
          className="mt-8 max-w-[480px] font-sans text-[length:var(--text-body)] leading-[1.8] text-[var(--color-text-muted)]"
        >
          Ember &amp; Ash was founded on a singular belief: that the oldest
          cooking method — fire — still holds secrets worth discovering. Our
          kitchen is built around the flame. Every dish begins there.
        </p>

        <p
          ref={(el) => {
            if (el) textRefs.current[1] = el;
          }}
          className="mt-5 max-w-[480px] font-sans text-[length:var(--text-body)] leading-[1.8] text-[var(--color-text-muted)]"
        >
          We source from Zimbabwe&apos;s finest farms, working directly with
          growers in Mazowe and the Eastern Highlands. The menu changes with
          what arrives, never the other way around.
        </p>

        <p
          ref={(el) => {
            if (el) textRefs.current[2] = el;
          }}
          className="mt-8 font-sans text-[length:var(--text-sm)] uppercase tracking-widest text-[var(--color-accent)]"
        >
          Est. 2021 · Harare, Zimbabwe · 14 Tables
        </p>
        </div>
      </div>
    </section>
  );
}
