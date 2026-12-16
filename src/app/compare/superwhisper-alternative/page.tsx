import Link from 'next/link';
import PageShell, { Panel, Section } from '@/components/PageShell';
import CTAButton from '@/components/CTAButton';
import { pageMetadata } from '@/lib/pageMetadata';

const copy = {
  "title": "Superwhisper Alternative for Mac: MemoFlow",
  "description": "Compare MemoFlow and Superwhisper for offline Mac voice typing, Hinglish and meeting notes. See which is free, which is a trial, and when each fits.",
  "lead": "Start with the job you need to do. Superwhisper offers a free plan and paid upgrades. MemoFlow offers a seven-day Mac trial for dictation and meetings, then a one-time licence.",
  "sections": [
    [
      "Can you use Superwhisper for free?",
      "Yes. Superwhisper lists a free plan and a limited trial of Pro features. MemoFlow is not a permanent free plan. A lifetime Personal licence costs $20 once after the seven-day trial. No subscription."
    ],
    [
      "Which fits offline dictation on Mac?",
      "Both offer local speech processing options. Complete the setup first, choose a local option and try the same phrase with Wi-Fi off. If you use cloud cleanup, check what text it sends."
    ],
    [
      "Which fits mixed Hindi and English?",
      "Try a message you already send at work. Check whether the result keeps both languages and writes Hindi in the script you want. Try a date or name correction as well, and review it before sending."
    ]
  ],
  "vendor": "https://superwhisper.com/",
  "label": "Superwhisper’s current plans and features"
} as const;
const link = 'underline underline-offset-4 hover:text-[var(--text)]';

export const metadata = pageMetadata('/compare/superwhisper-alternative', copy.title, copy.description);

export default function Comparison() {
  return (
    <PageShell eyebrow="Comparison" title={copy.title.replace(' | MemoFlow', '')} updated="16 December 2026">
      <Panel>{copy.lead}</Panel>
      {copy.sections.map(([heading, answer]) => (
        <Section key={heading} title={heading}><p>{answer}</p></Section>
      ))}
      <Section title="Try it with a real message">
        <p><Link href="/hinglish-dictation-mac" className={link}>Watch the Hinglish dictation demo</Link>, or <Link href="/compare/free-dictation-app-mac" className={link}>compare free Mac dictation apps</Link>.</p>
        <p><a href={copy.vendor} className={link}>{copy.label}</a> · <Link href="/pricing" className={link}>MemoFlow’s trial and pricing</Link></p>
        <CTAButton>Email me the download link</CTAButton>
      </Section>
    </PageShell>
  );
}
