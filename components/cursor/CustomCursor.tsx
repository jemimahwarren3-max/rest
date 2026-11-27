"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function CustomCursor() {
  const glowRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const glow = glowRef.current;
    const core = coreRef.current;
    if (!glow || !core) return;

    const quickGlowX = gsap.quickTo(glow, "x", { duration: 0.5, ease: "power3.out" });
    const quickGlowY = gsap.quickTo(glow, "y", { duration: 0.5, ease: "power3.out" });
    const quickCoreX = gsap.quickTo(core, "x", { duration: 0.12, ease: "power3.out" });
    const quickCoreY = gsap.quickTo(core, "y", { duration: 0.12, ease: "power3.out" });

    gsap.set([glow, core], { opacity: 0 });
    let revealed = false;

    const move = (e: MouseEvent) => {
      if (!revealed) {
        revealed = true;
        gsap.to([glow, core], { opacity: 1, duration: 0.5 });
      }
      quickGlowX(e.clientX);
      quickGlowY(e.clientY);
      quickCoreX(e.clientX);
      quickCoreY(e.clientY);
    };

    const grow = () => gsap.to(glow, { scale: 1.8, opacity: 0.9, duration: 0.4 });
    const shrink = () => gsap.to(glow, { scale: 1, opacity: 0.6, duration: 0.4 });

    window.addEventListener("mousemove", move);

    const interactive = document.querySelectorAll("a, button, [data-cursor-hover]");
    interactive.forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      interactive.forEach((el) => {
        el.removeEventListener("mouseenter", grow);
        el.removeEventListener("mouseleave", shrink);
      });
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={glowRef}
        className="fixed top-0 left-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(201,151,90,0.55) 0%, rgba(201,151,90,0.18) 45%, rgba(201,151,90,0) 75%)",
          filter: "blur(2px)",
          mixBlendMode: "screen",
        }}
      />
      <div
        ref={coreRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-text)]"
        style={{ mixBlendMode: "screen" }}
      />
    </div>
  );
}
