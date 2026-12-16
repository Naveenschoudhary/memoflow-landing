/** Silent product demo. Playback is always optional, with native controls. */
export default function DemoVideo({
  mp4, webm, poster, width, height, label,
}: {
  mp4: string;
  webm: string;
  poster: string;
  width: number;
  height: number;
  label: string;
}) {
  return (
    <video
      aria-label={label}
      poster={poster}
      width={width}
      height={height}
      muted
      playsInline
      controls
      preload="none"
      className="memo-silent-demo w-full rounded-2xl border border-[var(--line)] bg-[var(--panel)]"
    >
      <source src={webm} type="video/webm" />
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
