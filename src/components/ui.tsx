// Small shared building blocks.

export function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
      ( {children} )
    </p>
  );
}

export function Eyebrow({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-[0.2em] text-dim uppercase">
      {index} — {children}
    </p>
  );
}

export function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-3 text-4xl font-bold tracking-tight uppercase sm:text-5xl">{children}</h2>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-dim">
      {children}
    </span>
  );
}
