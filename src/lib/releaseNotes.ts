import type { ReactNode } from 'react';

/**
 * Every release, newest first. Mirrors the GitHub releases on memoflow-models.
 * The release-notes page renders all of it; the home page shows `latest`.
 */
export type Release = {
  version: string;
  date: string;
  headline?: string;
  groups: { title: string; items: ReactNode[] }[];
};

/** Newest first. Mirrors the GitHub releases on memoflow-models. */
export const releases: Release[] = [
  {
    version: '0.9.1',
    date: '15 December 2026',
    headline: 'Faster on-device Hinglish dictation.',
    groups: [
      { title: 'Faster Hinglish Apex MLX', items: ['On the same 20 dictation clips, median transcription after model load went from 0.99 seconds to 0.54 seconds. All 20 clips produced identical transcripts. This measures transcription only, not the full time to paste.'] },
      { title: 'No new setup', items: ['Keep your existing Hinglish model download, dictation settings, and history. Transcription still runs on your Mac.'] },
    ],
  },
  {
    version: '0.9.0',
    date: '14 December 2026',
    headline: 'Live Hinglish meeting transcripts and faster on-device dictation.',
    groups: [
      { title: 'Hinglish Apex MLX', items: ['Transcribe Hindi, English, or both in the same sentence on your Apple Silicon Mac. Apex writes Hindi in Latin script.'] },
      { title: 'Live meeting transcripts', items: ['Follow the transcript as people speak. MemoFlow saves the live transcript when you stop instead of reprocessing the whole meeting.'] },
      { title: 'Experimental speaker labels', items: ['See your own mic as You and get distinct speaker labels for other voices in live Apex meetings. Check the labels when people talk over each other.'] },
      { title: 'MemoFlow-polisher (experimental)', items: ['Try local dictation cleanup alongside Apple Intelligence and optional OpenRouter. Review names, dates, and numbers when using the experimental polisher.'] },
      { title: 'Recommended Hinglish setup', items: ['For Hindi and Hinglish transcription, we recommend Apex MLX, remote speaker labels, and the MemoFlow polisher together. They are a one-time download of about 2 GB. You can choose another speech model or change your setup later.', 'Updating keeps existing preferences and history.'] },
    ],
  },
  {
    version: '0.8.1',
    date: '22 November 2026',
    headline:
      'Organize meetings, format dictation, and keep your workspace comfortable.',
    groups: [
      {
        title: 'Meeting folders',
        items: [
          'Organize recordings into folders in the sidebar and drag meetings between them to keep your library tidy.',
        ],
      },
      {
        title: 'Better dictation formatting',
        items: [
          'Turn spoken paragraphs, bullet points and checklists into structured text, with improved formatting preservation and tighter processing deadlines.',
        ],
      },
      {
        title: 'Models matched to your Mac',
        items: [
          'Speech model recommendations take your Mac’s hardware and selected language into account.',
        ],
      },
      {
        title: 'A clearer sidebar',
        items: [
          'Your name appears at the top, Settings stays within reach at the bottom, and consistent icons and selection colours make navigation easier to follow.',
        ],
      },
      {
        title: 'Quick window-size controls',
        items: [
          'Switch between a compact window and the full usable screen directly from the sidebar, with controls that track resizing across displays.',
        ],
      },
      {
        title: 'Appearance within reach',
        items: [
          'Switch between light and dark appearance directly from the sidebar.',
        ],
      },
    ],
  },
  {
    version: '0.8.0',
    date: '27 September 2026',
    headline:
      'Speak an instruction and MemoFlow writes it, block out time by voice, and a calendar you can drag on.',
    groups: [
      {
        title: 'Write mode',
        items: [
          'Hold fn 1, or say “write mode” first, and speak what you want rather than the words themselves. MemoFlow writes it and inserts the result.',
          'The writing is shaped for the app you are in: an email gets a greeting and a sign-off, a chat message stays short, a note comes out as markdown.',
          'Select a paragraph first and the instruction rewrites it in place.',
          'Sign-offs use a name you set once, and write mode can use your cloud model or stay on-device.',
        ],
      },
      {
        title: 'Block time by voice',
        items: [
          'Say “block 3 to 5 tomorrow for deep work” and it goes on your calendar instead of being typed.',
          'The confirmation names what was created and offers an Undo.',
          'The common phrasings are understood with no model and no network, so this works offline.',
        ],
      },
      {
        title: 'A calendar you can drag on',
        items: [
          'Day and week are now a real time grid, with a line at the current time and overlapping events side by side.',
          'Drag across empty space to block out exactly the hours you want.',
          'Events open in a card beside the block rather than a window over it, with colours you can set per block.',
        ],
      },
      {
        title: 'Extractors are now Dynamic Flows',
        items: [
          'A library of your own Flows, with the generated result up front instead of the prompt.',
          'A Flow can run itself after every meeting, or only after meetings carrying a tag you choose.',
          'Every earlier result is kept and can be reopened.',
        ],
      },
      {
        title: 'Settings and permissions',
        items: [
          'Settings is now seven tabs instead of one long scroll, so related settings sit together.',
          'A Permissions tab lists everything MemoFlow asks for, what each is for, and what stops working without it.',
          'Transcription engines sit beside the model that has to be downloaded for them.',
        ],
      },
      {
        title: 'Fixes',
        items: [
          'Calendar access can finally be granted. The app carried the entitlement but was missing the description macOS needs before it will show the permission prompt.',
          'Fixed a crash on first launch for new installs, caused by a database migration that referenced a column added by a later one.',
          'Dictation now says whether it is transcribing or polishing, and no longer leaves the hands-free notice on screen while it works.',
        ],
      },
    ],
  },
  {
    version: '0.7.1',
    date: '9 September 2026',
    headline: 'Calendar connection now works in the signed Mac release.',
    groups: [
      {
        title: 'Calendar connection fix',
        items: [
          'The signed app now includes the macOS Calendar entitlement, so Connect can request full access and load Google, Outlook and iCloud calendars from your Mac.',
          'If Calendar access is denied, MemoFlow now explains what happened and opens the correct Privacy & Security setting.',
        ],
      },
    ],
  },
  {
    version: '0.7.0',
    date: '9 September 2026',
    headline:
      'A calendar built around today, editable synced meetings, and recordings that find the right event automatically.',
    groups: [
      {
        title: 'Your day, in one calendar',
        items: [
          'Calendar opens on Today with every meeting and reminder in one schedule. Switch to day, week, month or agenda whenever you need a wider view.',
          'Filter the view to the calendars you want and search meetings from the same screen.',
          'The separate Reminders tab is gone. Meeting reminders now live where they belong: alongside the meeting in Calendar.',
        ],
      },
      {
        title: 'Google, Outlook and iCloud',
        items: [
          'MemoFlow shows calendars already connected to Calendar on this Mac, including Google, Outlook and iCloud accounts.',
          'Create a meeting on the calendar account you choose and it syncs through that provider to your other devices.',
          'Calendar access remains local through macOS; MemoFlow does not need your Google or Microsoft password.',
        ],
      },
      {
        title: 'Create, edit and delete meetings',
        items: [
          'Add a meeting or reminder with its title, time, all-day setting, calendar, location, meeting link, alert and notes.',
          'Edit those details later or delete the event from MemoFlow.',
          'For a recurring meeting, changes and deletion apply to the selected occurrence.',
        ],
      },
      {
        title: 'Recordings link themselves',
        items: [
          'Start recording from a calendar event, its detail view or its meeting-time notification and the new recording is linked to that exact event immediately.',
          'Start recording another way and MemoFlow automatically matches the closest active calendar meeting and uses its title.',
          'Open the meeting later to jump directly to its saved notes, summary or transcript.',
        ],
      },
      {
        title: 'Meeting-time notifications',
        items: [
          'MemoFlow can send a Mac notification when a meeting starts, with a Start Recording action built in.',
          'Choose the reminder while creating or editing the event; recurring reminders are scheduled from the Calendar view.',
          'Linked recordings, transcripts and notes remain in MemoFlow if the original calendar event is deleted.',
        ],
      },
    ],
  },
  {
    version: '0.6.0',
    date: '8 September 2026',
    headline:
      'A 7-day trial and a one-time licence, shortcuts you learn by doing, and Parakeet for English.',
    groups: [
      {
        title: 'Trial and licence',
        items: [
          'Everything is free for 7 days from the first launch of this version. After that, recording, dictation, transcription and Ask need a licence key; everything already recorded stays readable and exportable.',
          'One-time licence, never a subscription: Personal $20 (one Mac and one iPhone), Team $40 (three people), Organisation $300 (up to twenty). Keys are issued by Dodo Payments at checkout and entered in Settings › License.',
          'The app re-checks the key on launch and daily; a refunded or disabled key locks at the next launch. Deactivate this Mac from Settings to move the key to another.',
        ],
      },
      {
        title: 'Onboarding, redesigned',
        items: [
          'Four screens in their own window instead of six inside the main window.',
          'All permissions on one screen — Microphone, Accessibility and System Audio — with status that updates the moment you grant them, and a Relaunch button when macOS needs one for system audio.',
          'The System Audio request now actually registers MemoFlow in System Settings; before, the pane opened with no MemoFlow row to switch on.',
          'Model downloads show real progress and each phase — downloading, optimizing, ready — in onboarding and in Settings.',
          'Shortcuts are learned by doing: hold fn to dictate, double-tap fn to lock hands-free, fn ⇥ to start a meeting, rehearsed live. New installs get these defaults; existing shortcuts are unchanged.',
        ],
      },
      {
        title: 'Parakeet v3',
        items: [
          'A second local engine: English plus 25 European languages and Japanese, around 180× faster than real time, with nothing to optimize after the download. Recommended by default on English-first Macs; Hindi and Hinglish stay with the Apex model.',
          'Parakeet-TDT 0.6B v3 is by NVIDIA (CC BY 4.0), run through FluidAudio’s Core ML conversion.',
        ],
      },
      {
        title: 'Updates',
        items: [
          'A new version shows in the sidebar and the menu bar with an Install button, and once as a popup.',
          'A version that has to be retired asks you to update before continuing; nothing already recorded is affected.',
        ],
      },
      {
        title: 'Fixes',
        items: [
          'fn+Tab as a shortcut no longer hijacks the plain Tab key system-wide.',
          'Deleting a model updates the card immediately, and a delete no longer triggers a re-download.',
          'The Parakeet download shows a progress bar rather than sitting on “Loading…”.',
          'The meeting-recording shortcut re-arms itself when the Accessibility permission is granted.',
        ],
      },
    ],
  },
  {
    version: '0.5.0',
    date: '27 August 2026',
    headline:
      'Recordings that survive the real world, and a home screen that shows what you have captured.',
    groups: [
      {
        title: 'Dashboard',
        items: [
          'MemoFlow opens on a summary of what it has captured — words dictated and transcribed, meetings recorded, action items extracted, when you dictate, and activity over time.',
        ],
      },
      {
        title: 'Recording keeps going when your mic does not',
        items: [
          'Unplug a headset mid-meeting and the recording moves to another input instead of ending.',
          'Set a preferred order of microphones, so it falls back the way you want rather than to whatever macOS picks.',
          'A warning when your microphone is clipping — clipped audio silently transcribes to nothing.',
          'A short tone when recording starts and stops, often the only confirmation you get when dictating into another app.',
        ],
      },
      {
        title: 'Dictation modes you define',
        items: [
          'Per-app and per-site modes, each with their own engine, prompt and style rules.',
          'Say a mode’s trigger phrase to switch on the fly.',
          'Auto-send: have Return pressed for you after insertion, per mode.',
          'Word replacements, so names and jargon come out spelled your way every time.',
        ],
      },
      {
        title: 'Better answers in Ask',
        items: [
          'Answers render as Markdown — headings, lists, bold.',
          'A question about a standup on a date, or across a range, is answered day by day.',
          'OpenRouter joins Gemini as a cloud provider: one key, any model.',
        ],
      },
      {
        title: 'Transcription and reliability fixes',
        items: [
          'The Hinglish model’s confidence gates are genuinely disabled now — they were gated behind a flag that was never set.',
          'The start tone no longer lands at the head of the dictation buffer, where it made the model return nothing.',
          '“nan” no longer appears in transcripts.',
          'A retention policy that deletes old meeting audio on a schedule while keeping transcripts and summaries.',
          'A diagnostics report, for bug reports.',
        ],
      },
      {
        title: 'Housekeeping',
        items: [
          'What’s New appears once after an update, and any time from Help ▸ What’s New.',
          'Settings fills the window instead of sitting in a narrow column.',
        ],
      },
    ],
  },
  {
    version: '0.4.4',
    date: '23 July 2026',
    groups: [
      {
        title: 'Changes',
        items: [
          'Meeting reminders from Apple Calendar, with a Start Recording button on the card.',
          'A Reminders tab, and Live Activity-style reminder cards.',
          'Hover-to-remove tag chips, and custom tags.',
        ],
      },
    ],
  },
  {
    version: '0.4.2',
    date: '20 July 2026',
    groups: [
      {
        title: 'Changes',
        items: [
          'Optional Gemini cloud intelligence, with your own key, off by default.',
          'Context-aware dictation that matches the app you are writing into.',
          'File @-tagging in Cursor, Windsurf, Antigravity and VS Code.',
        ],
      },
    ],
  },
  {
    version: '0.4.0',
    date: '19 July 2026',
    groups: [
      {
        title: 'Changes',
        items: [
          'MemoFlow updates itself — the first self-updating build.',
        ],
      },
    ],
  },
  {
    version: '0.2.0',
    date: '19 July 2026',
    groups: [
      {
        title: 'Changes',
        items: [
          'Hindi, English and Hinglish transcription with a locally converted Whisper model.',
          'Dictation anywhere on your Mac with a global shortcut.',
          'Ask, for questions across everything you have recorded.',
        ],
      },
    ],
  },
];

export const latestRelease = releases[0];
