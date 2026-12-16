import Link from 'next/link';
import CTAButton from '@/components/CTAButton';
import PageShell, { Panel, Section } from '@/components/PageShell';
import Image from 'next/image';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata(
  '/dictation-mac',
  "Offline Voice Typing for Mac | MemoFlow",
  "Dictate straight into Slack, email, Notes or ChatGPT on your Mac. See how to test offline voice typing after setup. Free for 7 days, then pay once.",
);

const link = 'text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]';

export default function MacDictationPage() {
  return (
    <PageShell
      title="Offline dictation for Mac"
      meta={<p className="max-w-xl text-lg leading-relaxed text-[var(--muted)]">
        Dictate a reply in Slack, an email, or a prompt for ChatGPT. Hold your shortcut, speak, and release. MemoFlow types into the app you’re already using.
      </p>}
      hero={<div className="space-y-5">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <CTAButton>Email me the download link</CTAButton>
          <Link href="/#dictation-demo" className={link}>Watch the dictation demo</Link>
        </div>
        <p className="text-sm text-[var(--muted)]">Apple Silicon · macOS 26 or later</p>
        <figure className="memo-dictation-still">
          <Image src="/demo/memoflow-hinglish-dictation-result.jpg" alt="Real MemoFlow dictation result in a chat message field" width={1600} height={144} sizes="(min-width: 768px) 720px, 95vw" />
          <figcaption className="space-y-1">
            <span className="block text-sm text-[var(--muted)]">What MemoFlow typed in the demo</span>
            <strong lang="hi-Latn" className="block font-medium">“Ok, kal ek client call bhi hai, so uske lie prepare hokar aana.”</strong>
          </figcaption>
        </figure>
      </div>}
    >
      <Section title="What you can dictate">
        <div className="grid gap-3 sm:grid-cols-3">
          <Panel><strong className="text-[var(--text)]">A quick reply</strong><p>“I’ll review the deck before lunch.”</p></Panel>
          <Panel><strong className="text-[var(--text)]">An email</strong><p>Get the first draft down without stopping to type every line.</p></Panel>
          <Panel><strong className="text-[var(--text)]">Notes and prompts</strong><p>Talk through an idea while it’s still fresh.</p></Panel>
        </div>
      </Section>
      <Section title="From speech to text in three steps">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Click where you’d normally type.</li>
          <li>Hold your dictation shortcut and say what you want to write.</li>
          <li>Release the shortcut. Check the text before you send it.</li>
        </ol>
      </Section>
      <Section title="Speak the way you normally do">
        <p>Use English, Hindi, or both in the same sentence. See the <Link href="/hinglish-dictation-mac" className={link}>Hinglish dictation demo</Link> for a real example.</p>
      </Section>
      <Section title="Try MemoFlow free for 7 days" id="trial-and-pricing">
        <p>After the trial, a lifetime Personal licence costs $20 once. No subscription. <Link href="/pricing" className="underline underline-offset-4">See licence and refund details</Link>.</p>
      </Section>
      <Section title="Works offline after setup">
        <p>After the one-time download, you can dictate a note in TextEdit even with Wi-Fi off. MemoFlow turns your speech into text on your Mac without uploading the audio. Slack and email still need an internet connection when you’re ready to send.</p>
      </Section>
      <Section title="Need to capture both sides of a call?">
        <p>Use <Link href="/meeting-transcription-mac" className={link}>live meeting transcription for Mac</Link> instead. It gives you captions as people speak and a saved transcript after the call.</p>
      </Section>
    </PageShell>
  );
}
