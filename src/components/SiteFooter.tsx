import Link from "next/link";
import MemoMark from "./MemoMark";

const groups = [
  ["Product", [["/dictation-mac", "Dictation"], ["/hinglish-dictation-mac", "Hinglish"], ["/meeting-transcription-mac", "Meetings"], ["/pricing", "Pricing"]]],
  ["Explore", [["/blog", "Guides"], ["/compare", "Compare"], ["/release-notes", "Release notes"], ["/is-memoflow-legit", "Verify MemoFlow"]]],
  ["Help", [["/support", "Support"], ["/privacy", "Privacy"], ["/terms", "Terms"], ["/refunds", "Refunds"]]],
] as const;

export default function SiteFooter() {
  return (
    <footer className="memo-site-footer border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <Link href="/" className="flex items-center gap-2 text-sm font-medium">
          <MemoMark className="text-[var(--accent)]" /> MemoFlow
        </Link>
        <nav aria-label="Footer" className="mt-4 grid grid-cols-3 gap-2 sm:gap-6">
          {groups.map(([title, links]) => <div key={title}>
            <p className="mb-1 text-xs font-semibold text-[var(--muted)]">{title}</p>
            <ul>{links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </div>)}
        </nav>
      </div>
    </footer>
  );
}
