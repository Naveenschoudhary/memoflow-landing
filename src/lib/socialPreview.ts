import cards from './social-previews.json';

type Card = [string, string[], string, "dictation" | "meeting" | "icon"];
const previews = cards as unknown as Readonly<Record<string, Card>>;

export function socialPreview(path: string) {
  const [file, lines, note, variant] = previews[path] ?? previews["/"];
  const visual = variant === 'meeting'
    ? 'Actual MemoFlow recorder.'
    : variant === 'dictation'
      ? 'A real Hinglish dictation result.'
      : 'MemoFlow’s Mac app icon.';
  return {
    url: `/social/${file}.jpg`,
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: `${lines.join(' ')}. ${note}. ${visual}`,
  };
}
