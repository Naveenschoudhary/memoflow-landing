import Link from 'next/link';
import CTAButton from '@/components/CTAButton';
import PageShell, { Section } from '@/components/PageShell';
import { FeatureCard, OnThisPage, RelatedFeatures, SampleFrame, guideLink } from '@/components/FeatureGuide';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata(
  '/meeting-transcription-mac',
  "Live Meeting Transcription on Mac Without a Bot | MemoFlow",
  "Read Zoom, Google Meet and Teams conversations as they happen. Transcribe on your Mac and review speaker labels and meeting notes after the call.",
);

export default function MeetingTranscriptionPage() {
  return (
    <PageShell
      title="Live meeting transcription for Mac"
      meta={<p className="max-w-xl text-lg leading-relaxed text-[var(--muted)]">
        Follow the conversation as it happens. When the call ends, revisit what was said, see what needs doing, or ask a question about the meeting. No bot joins your call.
      </p>}
      hero={<div className="space-y-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <CTAButton>Email me the download link</CTAButton>
          <a href="#meeting-demo" className={guideLink}>Watch the recorder</a>
        </div>
        <figure id="meeting-demo" className="scroll-mt-24 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)]">
          <video
            aria-label="Screen recording of the MemoFlow Mac meeting recorder running"
            width={1120}
            height={532}
            controls
            muted
            playsInline
            preload="none"
            poster="/demo/memoflow-live-meeting-recorder.jpg"
            className="block h-auto w-full bg-black"
          >
            <source src="/demo/memoflow-live-meeting-recorder.mp4" type="video/mp4" />
          </video>
          <figcaption className="px-5 py-3 text-sm text-[var(--muted)]">Real MemoFlow recorder · 14 seconds. Meeting audio and text are omitted for privacy.</figcaption>
        </figure>
        <p className="text-sm text-[var(--muted)]">Apple Silicon · macOS 26 or later</p>
      </div>}
    >
      <OnThisPage links={[{id:'live-transcript',label:'Live transcript'},{id:'speaker-labels',label:'Speaker labels'},{id:'summaries',label:'Summaries'},{id:'ask',label:'Ask your meetings'},{id:'private',label:'Privacy'},{id:'setup',label:'Setup'}]} />

      <Section title="Read live captions as people speak" id="live-transcript">
        <p>Start recording in MemoFlow when your call begins. The transcript appears as people speak, so you can catch a detail you missed without interrupting the call. With live transcription enabled, the transcript is saved when you stop.</p>
        <FeatureCard icon="audio-lines" title="Record Zoom, Google Meet, or Teams without a bot">MemoFlow records both sides of the call on your Mac. There’s no notetaker in the participant list.</FeatureCard>
        <SampleFrame label="Illustration · Client demo planning">
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]"><span className="h-2 w-2 rounded-full bg-[var(--accent)]" />Live transcript</div>
          <div><p className="text-xs font-medium text-[var(--accent)]">You</p><p>Can we send the revised deck on Tuesday?</p></div>
          <div><p className="text-xs font-medium text-[var(--muted)]">Speaker 1</p><p lang="hi-Latn">Tuesday nahi, Wednesday. Main bhej dungi.</p></div>
          <div><p className="text-xs font-medium text-[var(--accent)]">You</p><p>Wednesday works. Thanks, Priya.</p></div>
        </SampleFrame>
      </Section>

      <Section title="See who said what" id="speaker-labels">
        <p>Your microphone is labeled <strong>You</strong>. With experimental speaker labels enabled, MemoFlow can also separate other voices as <strong>Speaker 1</strong>, <strong>Speaker 2</strong>, and so on. It does not identify people by name.</p>
        <FeatureCard icon="users" title="Check speaker labels before sharing">If people talk over each other or share a microphone, labels can be wrong. Play back the section if the attribution matters.</FeatureCard>
      </Section>

      <Section title="Turn the transcript into a meeting summary" id="summaries">
        <p>Read a summary after the call instead of replaying the whole meeting. Pull out decisions and action items, then check names and dates before you share an update.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FeatureCard icon="list-checks" title="Decision">Send the revised deck on Wednesday, not Tuesday.</FeatureCard>
          <FeatureCard icon="users" title="Action item">Priya will send the revised deck on Wednesday.</FeatureCard>
        </div>
        <p className="text-sm">Illustrative notes from the sample conversation above.</p>
      </Section>

      <Section title="Ask a question about a meeting" id="ask">
        <p>Ask “When did we agree to send the deck?” MemoFlow answers from the transcript and links back to the moment it used. Open the source to hear how the decision was made.</p>
        <SampleFrame label="Illustration · Ask your meeting">
          <p><strong>You:</strong> When did we agree to send the revised deck?</p>
          <FeatureCard icon="message-square-text" title="Wednesday">Priya corrected Tuesday to Wednesday and said she would send it. Source: Client demo planning.</FeatureCard>
        </SampleFrame>
      </Section>

      <Section title="Recordings stay on your Mac" id="private">
        <p>Meeting audio and transcripts stay on your Mac by default. After setup, transcription can run offline, though your call app still needs a connection. If you choose to use an online AI provider, transcript text may be sent to that provider. See the <Link href="/privacy" className={guideLink}>privacy policy</Link>.</p>
      </Section>

      <Section title="Try MemoFlow free for 7 days" id="trial-and-pricing">
        <p>After the trial, a lifetime Personal licence costs $20 once. No subscription. <Link href="/pricing" className="underline underline-offset-4">See licence and refund details</Link>.</p>
      </Section>
      <Section title="Try it in a short test call" id="setup">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Install MemoFlow and allow microphone and system audio access.</li>
          <li>Finish the one-time setup, tell participants before recording, and start a short call.</li>
          <li>Check that both sides appear in the live transcript. Stop, open the saved meeting, and ask a question you can verify against the recording.</li>
        </ol>
        <p><Link href="/blog/transcribe-google-meet-mac-without-bot" className={guideLink}>Read the Google Meet setup guide</Link> or <Link href="/blog/transcribe-hinglish-meeting-mac" className={guideLink}>see how to test a Hinglish meeting</Link>.</p>
      </Section>

      <Section title="Dictating your own words instead?">
        <RelatedFeatures links={[{href:'/dictation-mac',title:'Offline dictation for Mac',text:'Speak to write a message, email, or note.'},{href:'/hinglish-dictation-mac',title:'Hinglish dictation for Mac',text:'Speak Hindi and English in the same sentence.'}]} />
      </Section>
    </PageShell>
  );
}
