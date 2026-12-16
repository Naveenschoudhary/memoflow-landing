"use client";

import { useState } from "react";

export default function CopyTextButton({ text, label }: { text: string; label: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Copied.");
    } catch {
      setMessage("Couldn’t copy. Select the text to copy it.");
    }
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className="min-h-11 rounded-lg border border-[var(--line)] px-3 py-2 text-sm text-[var(--text)]">{label}</button>
      <span role="status" className="text-xs text-[var(--muted)]">{message}</span>
    </span>
  );
}
