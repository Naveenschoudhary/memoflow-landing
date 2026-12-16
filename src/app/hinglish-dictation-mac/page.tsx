import Link from 'next/link';
import Image from 'next/image';
import CTAButton from '@/components/CTAButton';
import PageShell, { Panel, Section } from '@/components/PageShell';
import { FeatureCard, OnThisPage, RelatedFeatures, SampleFrame } from '@/components/FeatureGuide';
import { pageMetadata } from '@/lib/pageMetadata';

const media = '/blog/hinglish-transcription-2026';
const linkClass = 'text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]';
const sample = 'Ok, kal ek client call bhi hai, so uske lie prepare hokar aana.';

export const metadata = pageMetadata(
  '/hinglish-dictation-mac',
  "Hinglish Dictation for Mac in English Letters | MemoFlow",
  "Dictate Hindi and English in the same sentence on your Mac. See Hindi typed in English letters in a real demo. Try free for 7 days, then pay once.",
);

export default function HinglishDictationPage() {
  return (
    <PageShell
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
              className="memo-silent-demo block w-full bg-black"
            >
              <source src={`${media}/hinglish-dictation.webm`} type="video/webm" />
              <source src={`${media}/hinglish-dictation.mp4`} type="video/mp4" />
            </video>
            <figcaption className="px-5 py-4 text-base leading-relaxed text-[var(--muted)]">
              <strong className="font-medium text-[var(--text)]">What MemoFlow typed:</strong>{' '}
              <span lang="hi-Latn" className="mt-1 block text-[var(--text)]">“{sample}”</span>
            </figcaption>
          </figure>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <CTAButton>Email me the download link</CTAButton>
            <span className="text-sm text-[var(--muted)]">7-day trial · Apple Silicon · macOS 26 or later</span>
          </div>
        </div>
      }
    >
      <OnThisPage links={[{id:'how-it-works',label:'How it works'},{id:'examples',label:'Real examples'},{id:'speed',label:'Speed'},{id:'privacy',label:'Privacy'},{id:'setup',label:'Setup'}]} />

      <Section title="Dictate Hindi in English letters on Mac" id="english-letters">
        <p>With MemoFlow’s Hinglish setup, you can speak Hindi and get text in English letters. This keeps the words in Hindi rather than translating them. For example, “Kal client call hai” stays “Kal client call hai.” Try a message in Slack, Notes or ChatGPT, then check names and dates before sending.</p>
        <p>The Hinglish setup runs on your Mac after its one-time download. Try it free for 7 days, then pay $20 once for a lifetime Personal licence. No subscription.</p>
      </Section>
      <Section title="Speak Hindi and English in one go" id="how-it-works">
        <p>Click where you want to type, hold your shortcut, and speak as you normally would. You can switch from Hindi to English halfway through the sentence. Release the shortcut to insert what you said into the app you’re using.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FeatureCard icon="languages" title="Mix languages naturally">Say “kal,” “client demo,” and “deck” in the same breath. There’s no language switch to flip midway through.</FeatureCard>
          <FeatureCard icon="mic" title="Stay in the app you’re using">Dictate a Slack reply, an email draft, a note, or a ChatGPT prompt without copying text from a separate window.</FeatureCard>
        </div>
      </Section>

      <Section title="Set up Hinglish voice typing" id="setup">
        <ol className="list-decimal space-y-3 pl-5">
          <li>Install MemoFlow and allow Microphone and Accessibility access so it can hear you and type into other apps.</li>
          <li>During setup, follow the recommendation for Hindi and Hinglish and wait for the one-time download to finish.</li>
          <li>Click a text field in Slack, Notes, or email. Hold your dictation shortcut, speak naturally, and release it to insert the text.</li>
        </ol>
      </Section>

      <Section title="Hinglish dictation in Slack, email, and ChatGPT" id="examples">
        <p>Click the message box in Slack, hold your dictation shortcut, and say the whole message without switching languages.</p>
        <Panel>
          <p className="text-sm font-medium text-[var(--text)]">Try saying:</p>
          <p lang="hi-Latn" className="mt-1 text-[var(--text)]">“Kal client ke saath demo hai. Deck Thursday tak bhej dena.”</p>
        </Panel>
        <p>Release the shortcut to put the text in Slack. Check the names and deadline, then send it yourself. The same steps work in Notes and email.</p>
      </Section>

      <Section title="Two more things to try">
        <div className="grid gap-3 sm:grid-cols-2">
          <SampleFrame label="Email draft · client update">
            <p lang="hi-Latn">“Hi Kavya, kal ke demo ke liye updated deck bhej rahi hoon. Please review the pricing slide before the call.”</p>
          </SampleFrame>
          <SampleFrame label="ChatGPT prompt · developer work">
            <p lang="hi-Latn">“Filter change karne ke baad old rows dikh rahi hain. Pehle bug reproduce karne ke steps do, phir ek regression test suggest karo.”</p>
          </SampleFrame>
        </div>
        <p className="text-sm">These are sample prompts. Review the text for names, numbers, and dates before sending.</p>
      </Section>

      <Section title="How fast does the text appear?" id="speed">
        <FeatureCard icon="timer" title="Release the shortcut and keep going">For a short message, text can appear about a second after you stop speaking in a warm session. The first dictation after opening the app, a longer message, or extra text cleanup can take longer.</FeatureCard>
        <p>Try the same short sentence twice in Notes. The first run shows what startup feels like; the second shows how a quick reply feels in everyday use. The clip above shows the workflow, not a stopwatch test.</p>
      </Section>

      <Section title="Can I type Hindi in English letters on a Mac?">
        <p>Yes. The Hinglish setup can write Hindi phonetically in English letters. The demo above shows what that looks like when you mix Hindi and English in one message.</p>
        <figure className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)]">
          <Image src="/demo/memoflow-hinglish-dictation-result.jpg" alt="Real dictation result in a Mac chat composer: a sentence mixing Hindi written in English letters and English words" width={1600} height={144} sizes="(max-width: 768px) 100vw, 720px" className="block h-auto w-full" unoptimized />
          <figcaption className="px-5 py-3 text-sm text-[var(--muted)]">A still from the actual Hinglish dictation demo. MemoFlow inserts the text; you decide when to send it.</figcaption>
        </figure>
      </Section>

      <Section title="Private dictation that works offline" id="privacy">
        <p>Yes. After the one-time setup, MemoFlow transcribes on your Mac without an internet connection. Your microphone audio isn’t uploaded for dictation. If you choose an online service for text cleanup, your text can be sent there. If text copies to the clipboard instead of typing into the app, check the <Link href="/support" className={linkClass}>Accessibility setup in Support</Link>.</p>
      </Section>

      <Section title="Related workflows">
        <RelatedFeatures links={[{href:'/dictation-mac',title:'Offline dictation for Mac',text:'Use voice typing for messages, emails, and notes.'},{href:'/meeting-transcription-mac',title:'Live meeting transcription',text:'Follow both sides of a call and find what was said later.'}]} />
        <p>Choosing between apps? See our guide to <Link href="/compare/dictation-without-subscription" className={linkClass}>Mac dictation without a subscription</Link>.</p>
      </Section>
    </PageShell>
  );
}
