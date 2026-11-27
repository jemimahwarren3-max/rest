import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-bg)] px-6 py-16 md:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
        <div>
          <p className="font-serif text-2xl tracking-[0.1em] text-[var(--color-accent)]">
            Ember &amp; Ash
          </p>
          <p className="mt-2 font-serif text-lg italic text-[var(--color-text-muted)]">
            &ldquo;Where fire meets finesse.&rdquo;
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 font-sans text-sm uppercase tracking-widest text-[var(--color-text-muted)]">
          <Link href="/menu" className="hover:text-[var(--color-text)]">Full Menu</Link>
          <span className="text-[var(--color-divider)]">·</span>
          <Link href="/#story" className="hover:text-[var(--color-text)]">Story</Link>
          <span className="text-[var(--color-divider)]">·</span>
          <Link href="/#experience" className="hover:text-[var(--color-text)]">Experience</Link>
          <span className="text-[var(--color-divider)]">·</span>
          <Link href="/#reserve" className="hover:text-[var(--color-text)]">Reserve</Link>
        </nav>

        <div className="font-sans text-sm text-[var(--color-text-muted)]">
          <p>Instagram: @emberandash.hrr</p>
          <p>Email: hello@emberandash.co.zw</p>
          <p>+263 77 123 4567</p>
        </div>

        <div className="w-full border-t border-[var(--color-divider)] pt-8 font-sans text-xs text-[var(--color-text-muted)]">
          <p>&copy; 2026 Ember &amp; Ash · All rights reserved</p>
          <p className="mt-1">Site by Yonah Labs</p>
        </div>
      </div>
    </footer>
  );
}
