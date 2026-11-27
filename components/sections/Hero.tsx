"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import MagneticButton from "@/components/ui/MagneticButton";

const WHATSAPP_URL = "https://wa.me/2637712345670";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const split = new SplitText(headlineRef.current, { type: "words" });
    gsap.set(split.words, { y: 60, opacity: 0 });
    gsap.set(labelRef.current, { y: 20, opacity: 0 });
    gsap.set(bodyRef.current, { y: 20, opacity: 0 });
    gsap.set(buttonsRef.current ? Array.from(buttonsRef.current.children) : [], {
      y: 20,
      opacity: 0,
    });
    gsap.set(imgRef.current, { scale: 1.08 });

    const tl = gsap.timeline({ delay: 0.2 });
    tl.to(imgRef.current, { scale: 1, duration: 1.8, ease: "power3.out" })
      .to(labelRef.current, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.5)
      .to(
        split.words,
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out" },
        0.7
      )
      .to(bodyRef.current, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, "+=0.2")
      .to(
        buttonsRef.current ? Array.from(buttonsRef.current.children) : [],
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
        "-=0.3"
      );

    const onScroll = () => {
      gsap.to(chevronRef.current, {
        opacity: window.scrollY > 60 ? 0 : 1,
        duration: 0.3,
      });
    };
    window.addEventListener("scroll", onScroll);

    const parallax = gsap.to(imgRef.current, {
      scale: 1.12,
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tl.kill();
      split.revert();
      window.removeEventListener("scroll", onScroll);
      parallax.scrollTrigger?.kill();
      parallax.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen min-h-[640px] w-full items-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[var(--color-bg)]" />

      {/* a soft diagonal beam across the dark field, echoing a single hard
          light source rather than flat, even darkness */}
      <div
        className="pointer-events-none absolute -left-1/3 top-0 h-[160%] w-2/3 -rotate-[16deg]"
        style={{
          background:
            "linear-gradient(90deg, rgba(201,151,90,0) 0%, rgba(201,151,90,0.07) 45%, rgba(201,151,90,0) 90%)",
        }}
      />

      <div
        ref={imgRef}
        className="absolute top-20 right-6 bottom-20 left-10 overflow-hidden md:top-28 md:right-12 md:bottom-28 md:left-auto md:w-[58%] [clip-path:polygon(7%_0,100%_0,100%_100%,0_100%)] md:[clip-path:polygon(15%_0,100%_0,100%_100%,0_100%)]"
      >
        <Image
          src="https://images.unsplash.com/photo-1599458253959-5d2d95a60397?w=1920&q=80&auto=format&fit=crop"
          alt="Steak grilling over open charcoal flame"
          fill
          priority
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,8,6,0.1) 0%, rgba(10,8,6,0.78) 100%)",
          }}
        />
      </div>

      <p
        ref={labelRef}
        className="absolute top-28 left-6 z-10 font-sans text-[length:var(--text-sm)] uppercase tracking-[0.3em] text-[var(--color-accent)] md:top-32 md:left-8"
      >
        — Fine Dining Restaurant
      </p>

      <div className="relative z-10 flex h-full w-full flex-col justify-end gap-10 px-6 pb-16 md:flex-row md:items-end md:justify-between md:gap-0 md:px-8 md:pb-20">
        <h1
          ref={headlineRef}
          className="max-w-4xl font-serif text-[length:var(--text-hero)] leading-[0.88] text-[var(--color-text)] md:-ml-1"
        >
          <span className="italic font-light">Where fire</span>
          <br />
          <span className="font-medium not-italic">meets finesse.</span>
        </h1>

        <div className="flex max-w-xs flex-col items-start gap-6 md:text-right md:items-end md:pb-2">
          <p
            ref={bodyRef}
            className="font-sans text-[length:var(--text-body)] text-[var(--color-text-muted)]"
          >
            An intimate dining experience where ancient flame meets
            contemporary craft. Reserve your table tonight.
          </p>

          <div ref={buttonsRef} className="flex w-full flex-col items-stretch gap-4">
            <MagneticButton
              href={`${WHATSAPP_URL}?text=I'd%20like%20to%20make%20a%20reservation%20at%20Ember%20%26%20Ash`}
              target="_blank"
              className="min-h-[48px] bg-[var(--color-accent)] px-8 py-4 font-sans text-sm uppercase tracking-widest text-[var(--color-bg)] transition-opacity hover:opacity-90"
            >
              Reserve via WhatsApp
            </MagneticButton>
            <MagneticButton
              href="#menu"
              className="min-h-[48px] border border-[var(--color-accent-muted)] px-8 py-4 font-sans text-sm uppercase tracking-widest text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent)]/10"
            >
              View the Menu
            </MagneticButton>
          </div>
        </div>
      </div>

      <div
        ref={chevronRef}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[var(--color-accent)] md:left-8 md:translate-x-0"
      >
        <ChevronDown className="animate-bounce" size={24} />
      </div>
    </section>
  );
}
