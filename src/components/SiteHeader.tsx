"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CTAButton from "./CTAButton";
import MemoMark from "./MemoMark";
import { POSTS, postPath } from "@/lib/posts";

const primary = [
  ["/dictation-mac", "Dictation"],
  ["/hinglish-dictation-mac", "Hinglish"],
  ["/meeting-transcription-mac", "Meetings"],
  ["/pricing", "Pricing"],
] as const;

const groups = [
  ["Guides", [
    ["/blog", "All guides"],
    ...POSTS.map((post) => [postPath(post.slug), post.title]),
  ]],
  ["Compare", [
    ["/compare", "All comparisons"],
    ["/compare/wispr-flow-alternative", "Wispr Flow alternative"],
    ["/compare/superwhisper-alternative", "Superwhisper alternative"],
    ["/compare/free-dictation-app-mac", "Free offline dictation"],
    ["/compare/dictation-without-subscription", "Dictation without a subscription"],
  ]],
  ["Help", [
    ["/support", "Support"],
    ["/release-notes", "Release notes"],
    ["/is-memoflow-legit", "Verify MemoFlow"],
    ["/privacy", "Privacy"],
    ["/terms", "Terms"],
    ["/refunds", "Refunds"],
  ]],
] satisfies [string, string[][]][];

function Chevron() {
  return <svg width="11" height="8" viewBox="0 0 11 8" aria-hidden="true"><path d="m1 2 4.5 4L10 2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>;
}

export default function SiteHeader() {
  const path = usePathname();
  const disclosure = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const exit = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef("");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  function openDrawer() {
    if (!drawer.current || drawer.current.open) return;
    drawer.current.querySelectorAll("details").forEach(section => { section.open = false; });
    const content = drawer.current.querySelector(".memo-drawer-content");
    if (content) content.scrollTop = 0;
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer.current.showModal();
    setDrawerOpen(true);
    exit.current?.focus({ preventScroll: true });
  }

  function closeDrawer(options: { immediate?: boolean; restoreFocus?: boolean } = {}) {
    const panel = drawer.current;
    if (!panel?.open) return;
    if (closeTimer.current) {
      if (!options.immediate) return;
      clearTimeout(closeTimer.current);
    }
    const finish = () => {
      closeTimer.current = null;
      delete panel.dataset.closing;
      panel.close();
      document.body.style.overflow = previousOverflow.current;
      setDrawerOpen(false);
      if (options.restoreFocus !== false && trigger.current?.offsetWidth) trigger.current.focus({ preventScroll: true });
    };
    if (options.immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
    } else {
      panel.dataset.closing = "true";
      closeTimer.current = setTimeout(finish, 170);
    }
  }

  useEffect(() => {
    if (disclosure.current) disclosure.current.open = false;
    closeDrawer({ immediate: true, restoreFocus: false });
  }, [path]);

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (disclosure.current?.open && !disclosure.current.contains(event.target as Node)) disclosure.current.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && disclosure.current?.open) {
        disclosure.current.open = false;
        summary.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 768px)");
    const resize = () => { if (desktop.matches) closeDrawer({ immediate: true, restoreFocus: false }); };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", resize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", resize);
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (drawer.current?.open) {
        drawer.current.close();
        document.body.style.overflow = previousOverflow.current;
      }
    };
  }, []);

  if (path === "/superadmin" || path?.startsWith("/superadmin/")) return null;
  const current = (href: string) => path === href ? "page" as const : undefined;
  function followDrawerLink() { closeDrawer({ immediate: true, restoreFocus: false }); }

  return (
    <header className="memo-original-header sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--page)]/95 backdrop-blur">
      <a href="#memo-content" className="memo-skip">Skip to content</a>
      <nav aria-label="Main navigation" className="memo-original-nav relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" aria-current={current("/")} className="flex items-center gap-2 font-semibold">
          <MemoMark className="text-[var(--accent)]" />
          MemoFlow
        </Link>
        <div className="memo-original-links flex items-center gap-5 text-sm text-[var(--muted)] lg:gap-8">
          {primary.map(([href, label]) => <Link key={href} href={href} aria-current={current(href)}>{label}</Link>)}
          <details ref={disclosure} className="memo-nav-more">
            <summary ref={summary} aria-controls="memo-nav-more-panel">More <Chevron /></summary>
            <div id="memo-nav-more-panel" className="memo-nav-panel">
              {groups.map(([label, items]) => (
                <div key={label} className="memo-nav-group">
                  <p>{label}</p>
                  <ul>
                    {items.map(([href, text]) => (
                      <li key={href}><Link href={href} aria-current={current(href)} onClick={() => { if (disclosure.current) disclosure.current.open = false; }}>{text}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </div>
        <button type="button" className="memo-drawer-trigger" ref={trigger} aria-haspopup="dialog" aria-controls="memo-mobile-drawer" aria-expanded={drawerOpen} onClick={openDrawer}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          Menu
        </button>
        <div className="memo-header-download"><CTAButton variant="ghost">Download</CTAButton></div>
      </nav>

      <dialog ref={drawer} id="memo-mobile-drawer" className="memo-mobile-drawer" aria-labelledby="memo-mobile-menu-title"
        onCancel={event => { event.preventDefault(); closeDrawer(); }}
        onClick={event => {
          if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) closeDrawer();
        }}>
        <div className="memo-drawer-heading">
          <h2 id="memo-mobile-menu-title">Menu</h2>
          <button ref={exit} type="button" onClick={() => closeDrawer()}>Close <span aria-hidden="true">×</span></button>
        </div>
        <nav aria-label="Mobile navigation" className="memo-drawer-content">
          <ul className="memo-drawer-primary">
            {[["/", "Home"], ...primary].map(([href, label]) => <li key={href}><Link href={href} aria-current={current(href)} onClick={followDrawerLink}>{label}</Link></li>)}
          </ul>
          {groups.map(([label, items]) => (
            <details key={label} className="memo-drawer-group">
              <summary>{label} <Chevron /></summary>
              <ul>
                {items.map(([href, text]) => (
                  <li key={href}><Link href={href} aria-current={current(href)} onClick={followDrawerLink}>{text}</Link></li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
