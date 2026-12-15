"use client";

import { useEffect, useState } from "react";
import { site } from "@/content";

const items = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    const hero = document.getElementById("top");
    if (hero) observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-center px-4 py-4 sm:justify-between sm:px-8">
      <a
        href="#top"
        className="hidden rounded-full border border-line bg-bg/70 px-3 py-1.5 font-mono text-xs font-bold tracking-widest backdrop-blur sm:block"
      >
        {site.shortName}
      </a>
      <nav className="flex gap-1 rounded-full border border-line bg-bg/70 p-1 backdrop-blur">
        {items.map((it) => (
          <a
            key={it.id}
            href={`#${it.id}`}
            className={`rounded-full px-2.5 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors sm:px-4 sm:text-xs sm:tracking-widest ${
              active === it.id ? "bg-accent/15 text-accent" : "text-dim hover:text-ink"
            }`}
          >
            {it.label}
          </a>
        ))}
      </nav>
      <span className="hidden w-[84px] sm:block" />
    </header>
  );
}
