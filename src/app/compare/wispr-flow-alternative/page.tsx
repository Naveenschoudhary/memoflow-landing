import Link from 'next/link';
import PageShell, { Panel, Section } from '@/components/PageShell';
import CTAButton from '@/components/CTAButton';
import { pageMetadata } from '@/lib/pageMetadata';

const copy = {
  "title": "Wispr Flow Alternative for Mac: Offline Hinglish",
  "description": "Compare MemoFlow and Wispr Flow for offline Hinglish dictation on Mac. Try MemoFlow free for 7 days, then $20 once for a lifetime Personal licence.",
  "lead": "Both apps support Hinglish. Choose MemoFlow if you want Mac dictation that runs locally after setup. Choose Wispr Flow if you want the same dictation tool across more devices.",
  "sections": [
    [
      "Does Wispr Flow support Hinglish?",
      "Yes. Wispr Flow lists Hindi and Hinglish. In MemoFlow, you can speak Hindi and English in the same sentence and see the result in English letters with the Hinglish setup. Try the same message in both apps and check names, dates and the script before sending."
    ],
    [
      "Does dictation work offline?",
      "After finishing the one-time setup, try MemoFlow in TextEdit with Wi-Fi off. Wispr Flow’s India site says its fastest models need an internet connection. Your chat or email app still needs a connection when you send."
    ],
    [
      "Is MemoFlow free?",
      "It is a 7-day trial, then $20 once for a lifetime Personal licence. No subscription. Wispr Flow has a limited free plan. For India, Wispr lists Pro at ₹400 per month or ₹3,840 billed yearly. Check the official regional page for current terms rather than treating a US price as universal."
    ]
  ],
  "vendor": "https://wisprflow.ai/india",
  "label": "Wispr Flow’s India pricing and language support"
} as const;
const link = 'underline underline-offset-4 hover:text-[var(--text)]';

export const metadata = pageMetadata('/compare/wispr-flow-alternative', copy.title, copy.description);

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
