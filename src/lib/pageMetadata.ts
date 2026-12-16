import type { Metadata } from 'next';
import { socialPreview } from './socialPreview';

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const image = socialPreview(path);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'MemoFlow',
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
