"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SectionLabel from "@/components/ui/SectionLabel";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";

const categories = [
  {
    title: "Small Bites",
    image:
      "https://images.unsplash.com/photo-1664992892797-781fcf7b7541?w=800&q=80&auto=format&fit=crop",
    alt: "Elegant small plates for fine dining",
    dishes: [
      {
        name: "Charred Corn Elote",
        description: "Smoked mayo, cotija, lime, chilli dust",
        price: "$9",
      },
      {
        name: "Beef Tartare",
        description: "Hand-cut sirloin, egg yolk, capers, crostini",
        price: "$14",
        pick: true,
      },
      {
        name: "Smoked Trout Rillettes",
        description: "Soft herbs, pickled shallot, grilled sourdough",
        price: "$12",
      },
      {
        name: "Charcoal Flatbread",
        description: "Confit garlic, whipped feta, chilli oil",
        price: "$10",
      },
    ],
  },
  {
    title: "Fire & Smoke",
    image:
      "https://images.unsplash.com/photo-1625604086816-4bfaf603e842?w=800&q=80&auto=format&fit=crop",
    alt: "Grilled meat seared over open flame",
    dishes: [
      {
        name: "Ember-Kissed Ribeye",
        description: "Dry-aged ribeye finished over charcoal, bone marrow jus",
        price: "$32",
        pick: true,
      },
      {
        name: "Smoked Springbok Loin",
        description: "Applewood-smoked loin, juniper berry reduction",
        price: "$28",
      },
      {
        name: "Fire-Roasted Aubergine",
        description: "Charred aubergine, tahini, pomegranate",
        price: "$14",
      },
      {
        name: "Charcoal Lamb Rack",
        description: "Rosemary smoke, salsa verde, roasted garlic",
        price: "$30",
      },
    ],
  },
  {
    title: "The Sea",
    image:
      "https://images.unsplash.com/photo-1783705956232-a3001ee91440?w=800&q=80&auto=format&fit=crop",
    alt: "Elegant seafood plating in dark fine dining style",
    dishes: [
      {
        name: "Tilapia Crudo",
        description: "Citrus-cured tilapia, chili oil, coriander",
        price: "$16",
      },
      {
        name: "Seared Zambezi Bream",
        description: "Pan-seared bream, brown butter, capers",
        price: "$26",
        pick: true,
      },
      {
        name: "Prawn Bisque",
        description: "Slow-reduced prawn bisque, cognac, cream",
        price: "$15",
      },
      {
        name: "Grilled Octopus",
        description: "Smoked paprika, crushed potato, chimichurri",
        price: "$24",
      },
    ],
  },
  {
    title: "From the Earth",
    image:
      "https://images.unsplash.com/photo-1777994505601-fe18ab41f8f0?w=800&q=80&auto=format&fit=crop",
    alt: "Vegetable dish plated in dark restaurant style",
    dishes: [
      {
        name: "Heritage Grain Risotto",
        description: "Indigenous grains, wild mushroom, parmesan",
        price: "$18",
        pick: true,
      },
      {
        name: "Roasted Root Medley",
        description: "Charred root vegetables, herb oil, dukkah",
        price: "$13",
      },
      {
        name: "Wild Mushroom Tart",
        description: "Flaky pastry, foraged mushrooms, thyme",
        price: "$15",
      },
      {
        name: "Charred Cauliflower Steak",
        description: "Romesco, almond, pickled raisin",
        price: "$16",
      },
    ],
  },
  {
    title: "From the Cellar",
    image:
      "https://images.unsplash.com/photo-1724882207681-9e7e8c3dd45c?w=800&q=80&auto=format&fit=crop",
    alt: "Dark wine cellar lined with bottles",
    dishes: [
      {
        name: "Mukuyu Reserve Red",
        description: "Zimbabwean cabernet blend, full-bodied",
        price: "$9 / glass",
      },
      {
        name: "Eastern Highlands White",
        description: "Crisp chenin blanc, citrus & stone fruit",
        price: "$8 / glass",
        pick: true,
      },
      {
        name: "Sommelier's Pairing Flight",
        description: "Three pours, chosen to match your main course",
        price: "$22",
      },
      {
        name: "Marula Old Fashioned",
        description: "House bourbon, marula liqueur, orange bitters",
        price: "$12",
      },
    ],
  },
  {
    title: "Sweet Endings",
    image:
      "https://images.unsplash.com/photo-1759146233677-292a2f1a2236?w=800&q=80&auto=format&fit=crop",
    alt: "Chocolate dessert plated for fine dining",
    dishes: [
      {
        name: "Dark Chocolate Fondant",
        description: "Molten centre, vanilla bean ice cream",
        price: "$12",
        pick: true,
      },
      {
        name: "Marula Panna Cotta",
        description: "Marula fruit panna cotta, honeycomb",
        price: "$11",
      },
      {
        name: "Flame-Caramelised Figs",
        description: "Torched figs, mascarpone, pistachio",
        price: "$12",
      },
      {
        name: "Smoked Vanilla Crème Brûlée",
        description: "Burnt sugar crust, Madagascan vanilla",
        price: "$11",
      },
    ],
  },
];

export default function TheMenu() {
  const blockRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const tweens = blockRefs.current.map((block) =>
      gsap.fromTo(
        block,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: block,
            start: "top 88%",
            once: true,
          },
        }
      )
    );

    return () => {
      tweens.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
    };
  }, []);

  return (
    <section className="mx-auto max-w-5xl px-6 py-[var(--space-section)] md:px-8">
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <SectionLabel>The Menu</SectionLabel>
          <h2 className="mt-4 font-serif text-[length:var(--text-display)] leading-[0.95] text-[var(--color-text)]">
            <RevealText as="span" className="inline-block font-medium not-italic">
              Craft without
            </RevealText>
            <br />
            <RevealText as="span" className="inline-block font-light italic" delay={0.1}>
              compromise.
            </RevealText>
          </h2>
        </div>
        <p className="max-w-xs font-sans text-[length:var(--text-body)] text-[var(--color-text-muted)] md:text-right">
          Our menu is a living document. What you see today reflects what
          Zimbabwe&apos;s seasons are offering right now.
        </p>
      </div>

      <div className="mt-16 flex flex-col gap-16">
        {categories.map((cat, i) => (
          <div
            key={cat.title}
            ref={(el) => {
              if (el) blockRefs.current[i] = el;
            }}
            className="border-t border-[var(--color-divider)] pt-10 first:border-t-0 first:pt-0"
          >
            <div className="flex flex-col gap-8 md:flex-row">
              <div className="relative aspect-square w-full flex-shrink-0 overflow-hidden md:w-48">
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(min-width: 768px) 192px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex items-baseline gap-3">
                  <span className="font-sans text-sm text-[var(--color-accent)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-[length:var(--text-h1)] italic text-[var(--color-text)]">
                    {cat.title}
                  </h3>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-8">
                  {cat.dishes.map((dish) => (
                    <div key={dish.name}>
                      <div className="flex items-end gap-3">
                        <span className="font-serif text-[length:var(--text-h2)] text-[var(--color-text)]">
                          {dish.name}
                        </span>
                        <span className="mb-1.5 flex-1 border-b border-dotted border-[var(--color-divider)]" />
                        <span className="font-sans text-[length:var(--text-body)] text-[var(--color-accent)]">
                          {dish.price}
                        </span>
                      </div>
                      <p className="mt-1 flex items-center gap-2 font-sans text-sm text-[var(--color-text-muted)]">
                        {dish.description}
                        {"pick" in dish && dish.pick && (
                          <span className="rounded-full border border-[var(--color-accent-muted)] px-2 py-0.5 text-[10px] tracking-widest text-[var(--color-accent)] uppercase">
                            Chef&apos;s Pick
                          </span>
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="font-sans text-xs text-[var(--color-text-muted)]">
          Prices shown in USD are indicative placeholders and subject to
          change — ask your server for today&apos;s menu.
        </p>
        <p className="mt-2 font-sans text-sm text-[var(--color-text-muted)]">
          Menus change seasonally. Dietary requirements accommodated with
          advance notice.
        </p>
        <MagneticButton
          href="https://wa.me/2637712345670"
          target="_blank"
          className="mt-6 min-h-[48px] border border-[var(--color-accent-muted)] px-8 py-4 font-sans text-sm uppercase tracking-widest text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent)]/10"
        >
          Request Full Menu via WhatsApp
        </MagneticButton>
      </div>
    </section>
  );
}
