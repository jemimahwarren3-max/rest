"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";

export default function RevealText({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
}: {
  children: string;
  className?: string;
  as?: React.ElementType;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const split = new SplitText(el, { type: "words" });

    gsap.set(split.words, { yPercent: 100, opacity: 0 });

    const tween = gsap.to(split.words, {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      delay,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      split.revert();
    };
  }, [delay]);

  return (
    <Tag ref={ref as React.Ref<HTMLElement>} className={`overflow-hidden ${className}`}>
      {children}
    </Tag>
  );
}
