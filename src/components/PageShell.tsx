import Link from 'next/link';

import SiteFooter from "./SiteFooter";

/**
 * Chrome for the sub-pages (terms, privacy, release notes).
 *
 * These used light Tailwind greys and a yellow accent from an older design,
 * which looked like a different product than the home page. This puts them on
 * the same tokens: --page, --panel, --line, --muted, --accent.
 *
 * Server-rendered on purpose — it is static text, so there is nothing to
 * hydrate and the content is indexable.
 */
export default function PageShell({
  eyebrow,
  title,
  updated,
  meta,
  hero,
  backHref,
  backLabel,
  children,
}: {
  eyebrow?: string;
  title: string;
  updated?: string;
  /** Replaces the "Last updated" line — used by articles for a byline row. */
  meta?: React.ReactNode;
  /** Full-column media directly under the title, before the body. */
  hero?: React.ReactNode;
  backHref?: string;
  backLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--text)]">
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-14">
        {backHref && backLabel && (
          <Link href={backHref} className="mb-5 inline-block text-sm text-[var(--muted)] hover:text-[var(--text)]">{backLabel}</Link>
        )}
        {eyebrow && (
          <p className="mb-3 text-sm font-medium text-[var(--accent)]">{eyebrow}</p>
        )}
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        {updated && (
          <p className="mt-3 text-sm text-[var(--muted)]">Last updated {updated}</p>
        )}
        {meta && <div className="mt-4">{meta}</div>}
        {hero && <div className="mt-8">{hero}</div>}
        <div className="mt-12 space-y-10">{children}</div>
      </main>

      <SiteFooter />
    </div>
  );
}

/** A titled block of legal or explanatory prose. */
export function Section({
  title,
  id,
  children,
}: {
  title: string;
  /** Anchor target, so a table of contents can link to the heading. */
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={id ? 'scroll-mt-24' : undefined}>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-[var(--muted)]">{children}</div>
    </section>
  );
}

/** The panel treatment used for feature cards on the home page. */
export function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 leading-relaxed text-[var(--muted)]">
      {children}
    </div>
  );
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="text-[var(--accent)]">—</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
