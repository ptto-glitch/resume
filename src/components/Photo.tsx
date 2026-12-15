"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content";

// Shows public/me.jpg if it exists, otherwise a monogram.
export default function Photo() {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // the image may have failed before React attached onError
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  const initials = site.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <div className="relative w-fit max-w-full overflow-hidden rounded-3xl border border-line bg-panel">
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={site.photo}
          alt={site.name}
          width={579}
          height={972}
          className="block h-auto max-w-full"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex aspect-[4/5] w-80 items-center justify-center font-mono text-7xl font-bold text-accent/40">
          {initials}
        </div>
      )}
    </div>
  );
}
