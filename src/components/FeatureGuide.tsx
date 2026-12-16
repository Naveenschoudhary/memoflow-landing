import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const guideLink = 'text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]';

type IconName = 'mic' | 'audio-lines' | 'languages' | 'shield-check' | 'users' | 'list-checks' | 'message-square-text' | 'timer';

export function FeatureCard({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <div className="memo-guide-row flex gap-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
      <div className="memo-guide-icon grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-black/20">
        <Image src={`/graphics/lucide/${icon}.svg`} alt="" width={22} height={22} unoptimized />
      </div>
      <div className="min-w-0">
        <h3 className="font-semibold text-[var(--text)]">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed">{children}</p>
      </div>
    </div>
  );
}

export function OnThisPage({ links }: { links: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="memo-section-links flex flex-wrap gap-x-5 gap-y-2 border-y border-[var(--line)] py-3 text-sm text-[var(--muted)]">
      {links.map(({ id, label }) => <a key={id} href={`#${id}`} className="hover:text-[var(--text)]">{label}</a>)}
    </nav>
  );
}

export function RelatedFeatures({ links }: { links: { href: string; title: string; text: string }[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {links.map(({ href, title, text }) => (
        <Link key={href} href={href} className="memo-guide-row rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 transition-colors hover:border-[var(--accent)]">
          <span className="font-semibold text-[var(--text)]">{title} <span aria-hidden="true">→</span></span>
          <span className="mt-1 block text-sm">{text}</span>
        </Link>
      ))}
    </div>
  );
}

export function SampleFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)]">
      <figcaption className="border-b border-[var(--line)] px-5 py-3 text-xs font-semibold text-[var(--muted)]">{label}</figcaption>
      <div className="space-y-4 p-5 text-sm text-[var(--text)]">{children}</div>
    </figure>
  );
}
