import { pageMetadata } from '@/lib/pageMetadata';
import Link from 'next/link';
import PageShell, { Panel } from '@/components/PageShell';

export const metadata = pageMetadata(
  '/compare',
  "Compare Mac Dictation Apps | MemoFlow",
  "Compare Mac dictation apps for offline use, Hindi and English, and one-time or subscription pricing. See where each option fits.",
);

const pages = [
  {
    href: '/compare/wispr-flow-alternative',
    title: 'Wispr Flow alternative for Mac',
    blurb: 'Compare offline Hinglish dictation, device support and regional pricing.',
  },
  {
    href: '/compare/superwhisper-alternative',
    title: 'Superwhisper alternative for Mac',
    blurb: 'Compare free and paid options, local setup and meeting features.',
  },
  {
    href: '/compare/free-dictation-app-mac',
    title: 'The best free dictation apps for Mac',
    blurb: 'Compare Handy, OpenWhispr and FluidVoice. MemoFlow is listed separately as a trial, not a free plan.',
  },
  {
    href: '/compare/dictation-without-subscription',
    title: 'Mac dictation without a subscription',
    blurb: 'Decide between built-in dictation, a free offline app, or a one-time licence.',
  },
];

export default function CompareIndex() {
  return (
    <PageShell
      eyebrow="Comparisons"
      title="Compare Mac dictation apps"
      updated="16 December 2026"
    >
      <Panel>
        These pages name the cases where a competitor is the better buy, because a
        comparison that always concludes in our favour is not worth reading. Prices
        are checked against vendor sites and dated.
      </Panel>

      <div className="grid gap-4 sm:grid-cols-2">
        {pages.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 transition hover:border-[var(--accent)]/40"
          >
            <h2 className="font-semibold tracking-tight text-[var(--text)]">{p.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{p.blurb}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
