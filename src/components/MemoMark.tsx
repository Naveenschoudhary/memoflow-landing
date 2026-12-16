/** The original MemoFlow waveform. Keep its proportions and let the context set the color. */
export default function MemoMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="23" height="23" viewBox="0 0 23 23"
      fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
      aria-hidden="true" focusable="false">
      <path d="M3 8.5v6m4.25-9v12m4.25-15v18m4.25-15v12m4.25-9v6" />
    </svg>
  );
}
