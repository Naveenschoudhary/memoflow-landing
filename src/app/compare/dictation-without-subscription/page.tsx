import Link from 'next/link';
import PageShell, { Panel, Section } from '@/components/PageShell';
import CTAButton from '@/components/CTAButton';
import { pageMetadata } from '@/lib/pageMetadata';

const copy = {
  "title": "Mac Dictation Without a Subscription | MemoFlow",
  "description": "Compare free offline Mac dictation and pay-once licences. Find out what works offline, whether you need a trial, and what to test first.",
  "lead": "You don’t have to subscribe to dictate on a Mac. The choice is between built-in dictation, free apps and paid licences. Pick based on the speech you actually dictate.",
  "sections": [
    [
      "When is the built-in option enough?",
      "Start with Mac Dictation if you want to try voice typing without installing anything. Test a few phrases in the app you normally use before you pay for a separate tool."
    ],
    [
      "Where do free and pay-once apps fit?",
      "Try a free offline app if you mainly need short replies. Choose MemoFlow if the same Mac app should also give you live meeting transcripts and notes. MemoFlow is free for 7 days, then $20 once for a lifetime Personal licence. No subscription."
    ],
    [
      "What should you test before buying?",
      "Use one short message, a longer prompt and a sentence with names and numbers. Test with Wi-Fi off after setup if offline use matters. If you need the same app across Mac and phone, compare device support as well as price."
    ]
  ],
  "vendor": "https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac",
  "label": "How to use built-in Mac Dictation"
} as const;
const link = 'underline underline-offset-4 hover:text-[var(--text)]';

export const metadata = pageMetadata('/compare/dictation-without-subscription', copy.title, copy.description);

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
