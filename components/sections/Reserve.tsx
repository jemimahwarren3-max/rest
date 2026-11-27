"use client";

import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SectionLabel from "@/components/ui/SectionLabel";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";

const details = [
  { label: "Hours", value: ["Tue–Sat", "7pm – 11pm"] },
  { label: "Location", value: ["4 Josiah Tongogara", "Avenue, Harare"] },
  { label: "Dress Code", value: ["Smart casual", "to formal"] },
];

export default function Reserve() {
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tween = gsap.fromTo(
      contentRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 85%",
          once: true,
        },
      }
    );

    const pulse = gsap.to(buttonRef.current, {
      boxShadow: "0 0 0 10px rgba(201, 151, 90, 0)",
      repeat: -1,
      duration: 1.8,
      ease: "power2.out",
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      pulse.kill();
    };
  }, []);

  return (
    <section
      id="reserve"
      className="relative overflow-hidden bg-[var(--color-surface)] px-6 py-[var(--space-section)] md:px-8"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-serif text-[22vw] leading-none font-medium text-[var(--color-text)]/[0.03] select-none"
      >
        Reserve
      </span>

      <div ref={contentRef} className="relative z-10 mx-auto max-w-2xl text-center">
        <SectionLabel>Reservations</SectionLabel>
        <RevealText
          as="h2"
          className="mt-4 font-serif text-[length:var(--text-display)] italic text-[var(--color-text)]"
        >
          Your table awaits.
        </RevealText>
        <p className="mx-auto mt-6 max-w-md font-sans text-[length:var(--text-body)] text-[var(--color-text-muted)]">
          We hold a limited number of tables each evening. Reservations are
          strongly recommended.
        </p>

        <div className="mt-10 flex justify-center">
          <MagneticButton
            href="https://wa.me/2637712345670?text=I'd%20like%20to%20make%20a%20reservation%20at%20Ember%20%26%20Ash"
            target="_blank"
            className="min-h-[48px] bg-[var(--color-accent)] px-10 py-5 font-sans text-lg text-[var(--color-bg)]"
          >
            <span ref={buttonRef} className="flex items-center gap-2">
              <MessageCircle size={22} />
              Reserve via WhatsApp
            </span>
          </MagneticButton>
        </div>

        <p className="mt-6 font-sans text-sm text-[var(--color-text-muted)]">
          Or email us at reservations@emberandash.co.zw
          <br />
          Alternatively call +263 77 123 4567
        </p>

        <div className="mx-auto mt-14 h-px w-24 bg-[var(--color-accent-muted)]/30" />

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {details.map((d) => (
            <div key={d.label}>
              <p className="font-sans text-sm uppercase tracking-widest text-[var(--color-accent)]">
                {d.label}
              </p>
              <p className="mt-2 font-sans text-sm text-[var(--color-text-muted)]">
                {d.value[0]}
                <br />
                {d.value[1]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
