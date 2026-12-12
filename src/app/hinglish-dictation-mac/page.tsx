import Link from 'next/link';
import CTAButton from '@/components/CTAButton';
import PageShell, { Panel, Section } from '@/components/PageShell';
import { pageMetadata } from '@/lib/pageMetadata';

const media = '/blog/hinglish-transcription-2026';
const linkClass = 'text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]';
const sample = 'Ok, kal ek client call bhi hai, so uske lie prepare hokar aana.';

export const metadata = pageMetadata(
  '/hinglish-dictation-mac',
  'Hinglish Dictation for Mac | MemoFlow',
  'Speak Hindi and English in the same sentence and type into Slack, Notes, or email on your Mac. See MemoFlow’s on-device dictation demo and try it for 7 days.',
);

export default function HinglishDictationPage() {
  return (
    <PageShell
      eyebrow="On-device voice typing"
      title="Hinglish dictation for Mac"
      meta={
        <p className="max-w-xl text-lg leading-relaxed text-[var(--muted)]">
          Speak Hindi and English the way you normally do. MemoFlow types what you
          say into the Mac app you’re already using, without uploading your audio.
        </p>
      }
      hero={
        <div className="space-y-6">
          <figure className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)]">
            <div className="px-5 py-3 text-xs font-medium text-[var(--muted)]">
              MemoFlow in action · 16 seconds
            </div>
            <video
              aria-label="Silent screen recording of MemoFlow inserting a Hinglish message into a Mac chat app"
              poster={`${media}/hinglish-dictation-poster.webp`}
              width={1600}
              height={280}
              controls
              muted
              playsInline
              preload="none"
              className="block h-auto w-full bg-black"
            >
              <source src={`${media}/hinglish-dictation.webm`} type="video/webm" />
              <source src={`${media}/hinglish-dictation.mp4`} type="video/mp4" />
            </video>
            <figcaption className="px-5 py-4 text-sm leading-relaxed text-[var(--muted)]">
              <strong className="font-medium text-[var(--text)]">What MemoFlow typed:</strong>{' '}
              <span lang="hi-Latn">“{sample}”</span>
            </figcaption>
          </figure>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <CTAButton>Download for Mac</CTAButton>
            <span className="text-sm text-[var(--muted)]">7-day trial · Apple Silicon · macOS 26 or later</span>
          </div>
        </div>
      }
    >
      <Section title="Set up Hinglish voice typing" id="setup">
        <ol className="list-decimal space-y-3 pl-5">
          <li>Install MemoFlow and allow Microphone and Accessibility access so it can hear you and type into other apps.</li>
          <li>In MemoFlow, open <strong>Settings → AI</strong> and choose <strong>Apex</strong> for Hindi and Hinglish. Let the one-time download and optimisation finish.</li>
          <li>Click a text field in Slack, Notes, or email. Hold your dictation shortcut, speak naturally, and release it to insert the text.</li>
        </ol>
      </Section>

      <Section title="Try it with a real work message">
        <Panel>
          <p lang="hi-Latn" className="text-[var(--text)]">“Kal client ke saath demo hai. Deck Thursday tak bhej dena.”</p>
          <p className="mt-2 text-sm">Check that your Hindi and English phrases, the app or project name, and the deadline come through before you hit send.</p>
        </Panel>
      </Section>

      <Section title="Does Hinglish dictation work offline?">
        <p>Yes. After Apex is downloaded and ready, MemoFlow transcribes on your Mac without an internet connection. If text copies to the clipboard instead of typing into the app, check the <Link href="/support" className={linkClass}>Accessibility setup in Support</Link>.</p>
      </Section>

      <Section title="Looking to transcribe a whole meeting?">
        <p>For both sides of a call rather than a message you speak yourself, see <Link href="/blog/transcribe-hinglish-meeting-mac" className={linkClass}>how to transcribe a Hinglish meeting on Mac</Link>. If you’re comparing dictation tools, see <Link href="/compare/dictation-without-subscription" className={linkClass}>Mac dictation apps without a subscription</Link>.</p>
      </Section>
    </PageShell>
  );
}
