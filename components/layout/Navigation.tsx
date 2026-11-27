"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";

const pageLinks = [{ label: "Full Menu", href: "/menu" }];

const anchorLinks = [
  { label: "Story", hash: "#story" },
  { label: "Experience", hash: "#experience" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchor = (hash: string) => {
    setOpen(false);
    if (window.location.pathname === "/") {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/${hash}`);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full px-6 py-6 transition-all duration-500 md:px-8 ${
          scrolled ? "bg-[var(--color-bg)]/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="font-serif text-xl tracking-[0.15em] text-[var(--color-accent)]"
          >
            Ember &amp; Ash
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            {anchorLinks.map((link) => (
              <button
                key={link.hash}
                onClick={() => handleAnchor(link.hash)}
                className="font-sans text-sm uppercase tracking-widest text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                {link.label}
              </button>
            ))}
            {pageLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm uppercase tracking-widest text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => handleAnchor("#reserve")}
              className="border border-[var(--color-accent-muted)] px-6 py-3 font-sans text-sm uppercase tracking-widest text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)]"
            >
              Reserve
            </button>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="text-[var(--color-text)] md:hidden"
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-10 bg-[var(--color-bg)] md:hidden">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-[var(--color-text)]"
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
          {anchorLinks.map((link) => (
            <button
              key={link.hash}
              onClick={() => handleAnchor(link.hash)}
              className="font-serif text-3xl text-[var(--color-text)]"
            >
              {link.label}
            </button>
          ))}
          {pageLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-serif text-3xl text-[var(--color-text)]"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => handleAnchor("#reserve")}
            className="mt-4 border border-[var(--color-accent)] px-8 py-4 font-sans text-sm uppercase tracking-widest text-[var(--color-accent)]"
          >
            Reserve
          </button>
        </div>
      )}
    </>
  );
}
