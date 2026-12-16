import SiteFooter from '@/components/SiteFooter';
import Link from "next/link";
import { pageMetadata } from '@/lib/pageMetadata';
import CTAButton from "@/components/CTAButton";
import TierCard from "@/components/TierCard";
import { TIERS, TRIAL_DAYS } from "@/lib/pricing";
import { latestRelease } from "@/lib/releaseNotes";
import {
  SummaryFrame,
  ChatFrame,
  DictationFrame,
  HinglishFrame,
} from "@/components/ui-frames";

export const metadata = pageMetadata(
  '/',
  "Voice Typing and Meeting Notes for Mac | MemoFlow",
  "Dictate in English, Hindi or Hinglish on your Mac. Get live meeting transcripts without a bot. Try MemoFlow for 7 days, then pay once.",
);

const faqs = [
  {
    q: "Can I dictate in Hindi or Hinglish on my Mac?",
    a: "Click where you want to type. Hold your shortcut, speak, and release to insert the text. You can use English, Hindi, or both in the same sentence. Review names and dates before sending.",
  },
  {
    q: "Is anything uploaded to the cloud?",
    a: "Recording, transcription, summaries, and chat run on your Mac by default. Audio stays on your device. If you configure a cloud model with your own API key, transcript text can be sent to that provider.",
  },
  {
    q: "Can I transcribe Zoom, Google Meet, or Teams without a bot?",
    a: "Yes. MemoFlow records your microphone and Mac system audio during the call and labels the two sides You and Others. The app runs on your Mac, so no meeting bot joins the call. You can optionally link the recording to a calendar event.",
  },
  {
    q: "Can MemoFlow transcribe Hindi and English in the same meeting?",
    a: "Yes. MemoFlow supports Hinglish, including switches between Hindi and English within a sentence. The transcript stays on your Mac.",
  },
  {
    q: "How is this different from Otter, Fireflies, or Granola?",
    a: "MemoFlow captures your microphone and system audio without joining the call as a bot. It transcribes English, Hindi, and Hinglish locally and can generate summaries offline after setup.",
  },
  {
    q: "Does meeting transcription work offline on a Mac?",
    a: "Yes. After the one-time model download, MemoFlow can transcribe audio without sending it to a server. Online calls still need an internet connection for Zoom, Google Meet, or Teams.",
  },
  {
    q: "What are the system requirements?",
    a: "An Apple Silicon Mac running macOS 26 or later. You can dictate offline after the one-time setup.",
  },
  {
    q: "How much does it cost?",
    a: "Try MemoFlow free for 7 days. A lifetime Personal licence costs $20 once, with no subscription. Team is $40 for three people; Organisation is $300 for up to twenty.",
  },
  {
    q: "Can I ask questions about old meetings?",
    a: "Yes — Ask works across your whole library. Answers come only from your transcripts and carry citations; click one and MemoFlow jumps to that exact moment in the recording.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function Hero() {
  return (
    <section className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-16 pt-12 text-center sm:pb-20 sm:pt-20">
      <p className="mb-4 text-sm font-medium text-[var(--accent)]">
        For macOS · On-device by default
      </p>
      <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
        Dictation and meeting notes for Mac
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-[var(--muted)]">
        Speak in English, Hindi, or both in one sentence. MemoFlow types into
        the app you’re already using and transcribes meetings without a bot.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CTAButton>Email me the download link</CTAButton>
        <a
          href="#dictation-demo"
          className="px-4 py-3 text-sm text-[var(--muted)] hover:text-[var(--text)]"
        >
          See it type in Hinglish ↓
        </a>
      </div>
      <p className="mt-4 text-sm text-[var(--muted)]">
        7-day free trial · $20 lifetime Personal licence · Apple Silicon · macOS 26 or later
      </p>

      <figure id="dictation-demo" className="mx-auto mt-9 max-w-4xl scroll-mt-32 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] text-left">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-4">
          <h2 className="text-sm font-semibold text-[var(--text)] sm:text-base">
            Hinglish dictation in ChatGPT
          </h2>
          <span className="text-xs text-[var(--muted)]">35 sec · Sound on</span>
        </div>
        <video
          aria-label="MemoFlow demo: dictating a React debugging prompt in Hindi and English into ChatGPT"
          className="block h-auto w-full border-y border-[var(--line)] bg-black"
          controls
          playsInline
          preload="none"
          width={1920}
          height={1246}
          poster="/demo/memoflow-chatgpt-dictation-poster.webp"
        >
          <source src="/demo/memoflow-chatgpt-dictation.mp4" type="video/mp4" />
          <track kind="captions" src="/demo/memoflow-chatgpt-dictation.vtt" srcLang="en" label="Hinglish captions" />
          <a href="/demo/memoflow-chatgpt-dictation.mp4">Open the demo video</a>
        </video>
        <figcaption className="space-y-2 px-5 py-3 text-sm text-[var(--muted)]">
          <p>Real screen recording. The wait before the text appears was shortened.</p>
          <details>
            <summary className="cursor-pointer text-[var(--text)]">Read the prompt MemoFlow typed</summary>
            <blockquote className="mt-3 max-w-2xl space-y-2 leading-relaxed" lang="hi-Latn">
              <p>Okay, I am debugging a React bug. Jab user filter change karta hai aur immediately back press karta hai, URL update ho jaata hai, but table puraana data dikhaati hai.</p>
              <p>So pahle batao, isko reproduce kaise karoon? Then suggest the smallest fix. Also write 1 regression test. Actually, fix abhi mat likho. Pahle batao, logs kahaan daaloon to confirm this issue?</p>
            </blockquote>
          </details>
        </figcaption>
      </figure>

      <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[var(--muted)]">
        <li>Works offline after setup</li>
        <li>Recordings stay on your Mac</li>
        <li>No account needed</li>
      </ul>
    </section>
  );
}

function Privacy() {
  return (
    <section id="privacy" className="border-y border-[var(--line)] bg-black/20">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Your meetings are not training data.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[var(--muted)]">
          MemoFlow runs speech recognition on your Mac. Your audio, transcripts,
          summaries, and chat history are stored locally. If you configure a cloud
          model with your own API key, transcript text can be sent to that provider.
          {" "}<Link href="/privacy" className="underline underline-offset-4">Read the privacy policy</Link>.
        </p>
        <div className="mx-auto mt-10 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
          {[
            ["On your Mac", "Dictate and transcribe without uploading your audio."],
            ["Works offline", "Dictate and transcribe after a one-time setup."],
            ["You hold the keys", "No account, no sync, no telemetry on your conversations."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
              <div className="font-semibold">{title}</div>
              <p className="mt-1 text-sm text-[var(--muted)]">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureRow({
  eyebrow,
  title,
  body,
  bullets,
  guide,
  visual,
  flip = false,
}: {
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  guide?: { href: string; label: string };
  visual: React.ReactNode;
  flip?: boolean;
}) {
  return (
    <div
      className={`mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-16 lg:gap-16 ${
        flip ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      <div className="w-full max-w-md shrink-0">
        <p className="text-sm font-medium text-[var(--accent)]">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 text-[var(--muted)]">{body}</p>
        <ul className="mt-5 space-y-2 text-sm">
          {bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="text-[var(--accent)]">—</span>
              <span className="text-[var(--muted)]">{b}</span>
            </li>
          ))}
        </ul>
        {guide && (
          <Link href={guide.href} className="mt-5 inline-block text-sm underline underline-offset-4">
            {guide.label}
          </Link>
        )}
      </div>
      <div className="w-full min-w-0">{visual}</div>
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="py-8">
      <FeatureRow
        eyebrow="Dictation"
        title="Offline dictation for Mac"
        body="Hold your dictation shortcut and speak in English, Hindi, or Hinglish. MemoFlow inserts the text into the Mac app you are using, with punctuation and spoken corrections applied."
        bullets={[
          "Add punctuation and tidy filler words as you dictate",
          "Any shortcut you like — hold-to-talk or toggle",
        ]}
        guide={{
          href: "/dictation-mac",
          label: "Explore dictation for Mac",
        }}
        visual={<DictationFrame />}
      />
      <FeatureRow
        eyebrow="Meetings"
        title="Bot-free transcription for Zoom, Meet, and Teams"
        body="MemoFlow captures your microphone and Mac system audio in Zoom, Google Meet, and Microsoft Teams without sending a bot into the call."
        bullets={[
          "Read along live and add optional speaker labels",
          "Filler words removed, punctuation fixed — original always kept",
          "Summaries and action items after the call",
        ]}
        guide={{
          href: "/meeting-transcription-mac",
          label: "Explore live meeting transcription",
        }}
        visual={<SummaryFrame />}
      />
      <FeatureRow
        flip
        eyebrow="Ask"
        title="Ask your meetings anything."
        body="Ask a question about a past meeting. Open the source in the recording to hear the answer in context."
        bullets={[
          "Works across one meeting or your entire library",
          "See the passage used to answer your question",
        ]}
        visual={<ChatFrame />}
      />
    </section>
  );
}

function Hinglish() {
  return (
    <section id="hinglish" className="border-y border-[var(--line)] bg-black/20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-20 lg:flex-row lg:gap-16">
        <div className="w-full max-w-md shrink-0">
          <p className="text-sm font-medium text-[var(--accent)]">
            Made for how India actually talks
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Hinglish meeting transcription on Mac
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            When a teammate says <span lang="hi">“कल client के साथ meeting है”</span>,
            MemoFlow can follow both languages without asking you to switch mid-sentence.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-[var(--muted)]">
            <li>— Hindi and English together, in the same sentence</li>
            <li>— Follow Hindi and English in a live meeting transcript</li>
            <li>— Hindi dictation into any app</li>
          </ul>
          <Link href="/blog/transcribe-hinglish-meeting-mac" className="mt-5 inline-block text-sm underline underline-offset-4">
            Set up a Hinglish meeting transcript
          </Link>
        </div>
        <div className="w-full min-w-0">
          <HinglishFrame />
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ["Install", "Download MemoFlow and drag it to Applications. No account needed."],
    ["Choose a language", "Follow the in-app setup for English, Hindi, or Hinglish."],
    ["Record or dictate", "Grant the permissions you need, then follow meeting transcripts live or hold fn to dictate into your current app."],
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-center text-3xl font-semibold tracking-tight">
        Ready after one-time setup
      </h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {steps.map(([title, body], i) => (
          <div key={title} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6">
            <div className="text-sm font-semibold text-[var(--accent)]">{i + 1}</div>
            <div className="mt-1 font-semibold">{title}</div>
            <p className="mt-1.5 text-sm text-[var(--muted)]">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="border-y border-[var(--line)] bg-black/20">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-center text-sm font-medium text-[var(--accent)]">Pricing</p>
        <h2 className="mt-3 text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          Free for {TRIAL_DAYS} days. Then one payment, for life.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[var(--muted)]">
          Everything is free for {TRIAL_DAYS} days — no card, no account. Keep it with a
          licence you buy once. There is no subscription, and there never will be.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {TIERS.map((tier) => (
            <TierCard key={tier.id} tier={tier} source="web" />
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-[var(--muted)]/80">
          US dollars; local taxes added at checkout · card, Apple Pay, Google Pay · 14-day full
          refund ·{" "}
          <a href="/pricing" className="text-[var(--accent)] hover:underline">
            How the licence works →
          </a>
        </p>
      </div>
    </section>
  );
}

function WhatsNew() {
  const release = latestRelease;
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-3xl font-semibold tracking-tight">
          New in MemoFlow {release.version}
        </h2>
        <span className="text-sm text-[var(--muted)]">{release.date}</span>
      </div>
      {release.headline && (
        <p className="mt-3 max-w-2xl text-[var(--muted)]">{release.headline}</p>
      )}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {release.groups.slice(0, 6).map((group) => (
          <div key={group.title} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
            <div className="font-semibold">{group.title}</div>
            <p className="mt-1.5 text-sm text-[var(--muted)]">{group.items[0]}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm">
        <a href="/release-notes" className="text-[var(--accent)] hover:underline">
          Full release notes, every version →
        </a>
      </p>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-20">
      <h2 className="text-center text-3xl font-semibold tracking-tight">
        Questions, answered
      </h2>
      <div className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {faqs.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="pr-8 font-medium">{f.q}</summary>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="border-t border-[var(--line)] bg-black/20">
      <div className="mx-auto max-w-6xl px-6 py-24 text-center">
        <div className="mx-auto mb-8 flex h-12 w-64 items-center">
          <span className="wave w-full" aria-hidden="true">
            {Array.from({ length: 40 }).map((_, i) => (
              <i key={i} />
            ))}
          </span>
        </div>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Your next meeting deserves a private notetaker.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[var(--muted)]">
          Free for 7 days, then one payment for life. macOS 26, Apple Silicon.
          Recording and transcription run on your Mac.
        </p>
        <div className="mt-8">
          <CTAButton>Email me the download link</CTAButton>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="memo-original">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <Features />
      <Privacy />
      <Hinglish />
      <HowItWorks />
      <Pricing />
      <WhatsNew />
      <FAQ />
      <FinalCTA />
      <SiteFooter />
    </main>
  );
}
