"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-line bg-panel py-1.5 pr-1.5 pl-5">
      <span className="font-mono text-sm break-all">{email}</span>
      <button
        onClick={copy}
        className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-bold text-bg uppercase"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
