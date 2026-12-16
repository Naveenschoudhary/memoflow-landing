"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (email: string, signal: AbortSignal) => Promise<void>;
  trigger: HTMLButtonElement | null;
}

export default function SignupModal({ isOpen, onClose, onSubmit, trigger }: SignupModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const successMessage = useRef<HTMLParagraphElement>(null);
  const run = useRef(0);
  const pending = useRef<AbortController | null>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "timeout">("idle");

  useEffect(() => {
    if (!isOpen || !dialog.current) return;
    const panel = dialog.current;
    const opener = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    const previousOverflow = document.body.style.overflow;
    const viewport = window.visualViewport;
    function fit() {
      panel.style.setProperty("--signup-height", `${viewport?.height ?? window.innerHeight}px`);
      panel.style.setProperty("--signup-top", `${viewport?.offsetTop ?? 0}px`);
    }
    fit();
    viewport?.addEventListener("resize", fit);
    viewport?.addEventListener("scroll", fit);
    window.addEventListener("resize", fit);
    document.body.style.overflow = "hidden";
    if (!panel.open) panel.showModal();
    title.current?.focus({ preventScroll: true });

    return () => {
      run.current += 1;
      pending.current?.abort();
      pending.current = null;
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
      window.removeEventListener("resize", fit);
      panel.close();
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [isOpen, trigger]);

  useEffect(() => {
    if (status === "success") successMessage.current?.focus({ preventScroll: true });
  }, [status]);

  function close() {
    run.current += 1;
    pending.current?.abort();
    pending.current = null;
    setStatus("idle");
    setEmail("");
    onClose();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const request = new AbortController();
    pending.current = request;
    const timeout = window.setTimeout(() => request.abort(), 15000);
    const attempt = ++run.current;
    setStatus("loading");
    try {
      await onSubmit(email.trim(), request.signal);
      if (attempt === run.current) setStatus("success");
    } catch {
      if (attempt === run.current) setStatus(request.signal.aborted ? "timeout" : "error");
    } finally {
      window.clearTimeout(timeout);
      if (pending.current === request) pending.current = null;
    }
  }

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="signup-title"
      aria-describedby="signup-description"
      className="memo-signup-dialog rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 text-[var(--text)] shadow-2xl sm:p-7"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const r = event.currentTarget.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close();
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 id="signup-title" ref={title} tabIndex={-1} className="pt-2 text-xl font-semibold tracking-tight">
          Get MemoFlow for Mac
        </h2>
        <button type="button" onClick={close} aria-label="Close download form" className="grid size-11 shrink-0 place-items-center rounded-lg border border-[var(--line)] text-xl text-[var(--muted)] hover:bg-white/5">×</button>
      </div>
      <p id="signup-description" className="mt-1 text-sm text-[var(--muted)]">
        We’ll email the download link. Try MemoFlow free for 7 days.
      </p>

      {status === "success" ? (
        <div className="mt-5 rounded-xl border border-[var(--line)] bg-black/20 p-4">
          <p ref={successMessage} tabIndex={-1} role="status" className="font-medium">Link sent. Check your inbox.</p>
          <p className="mt-2 text-sm text-[var(--muted)]">If you don’t see it, check your spam folder. The link is valid for 10 minutes.</p>
          <button className="mt-3 min-h-11 rounded-lg border border-[var(--line)] px-4 text-sm" type="button" onClick={close}>Done</button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-5 space-y-3" aria-busy={status === "loading"}>
          <label htmlFor="memo-signup-email" className="block text-sm font-medium">Email address</label>
          <input id="memo-signup-email" name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false}
            value={email} onChange={event => { setEmail(event.target.value); if (status === "error" || status === "timeout") setStatus("idle"); }}
            placeholder="you@example.com" required
            className="w-full rounded-xl border border-[var(--line)] bg-black/30 px-4 py-3 text-base text-[var(--text)]"
          />
          {status === "error" && <p role="alert" className="text-sm text-[var(--accent)]">We couldn’t send the link. Check your connection and try again. Your email is still here.</p>}
          {status === "timeout" && <p role="alert" className="text-sm text-[var(--accent)]">This is taking longer than usual. Check your inbox before trying again.</p>}
          <button type="submit" disabled={status === "loading"}
            className="min-h-11 w-full rounded-xl bg-[var(--action)] px-4 py-3 font-semibold text-white hover:bg-[var(--action-hover)] disabled:opacity-60">
            {status === "loading" ? "Sending…" : (status === "error" || status === "timeout") ? "Try again" : "Send me the download link"}
          </button>
          <p className="text-sm text-[var(--muted)]">
            By downloading, you agree to the{" "}
            <Link href="/terms" onClick={close} className="underline">Terms</Link>{" "}
            and <Link href="/privacy" onClick={close} className="underline">Privacy Policy</Link>.
          </p>
        </form>
      )}
    </dialog>
  );
}
