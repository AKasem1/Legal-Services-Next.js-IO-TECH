// app/services/[slug]/metadata.ts
import { Metadata } from 'next';

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  // Fix: Unwrap params promise
  const { slug } = await params;
  
  // Format the title from the slug
  const formattedTitle = slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());

  return {
    title: `${formattedTitle} | Our Services`,
    description: `Learn more about our ${formattedTitle} service.`,
    openGraph: {
      title: `${formattedTitle} | Our Services`,
      description: `Learn more about our ${formattedTitle} service.`,
      type: 'website',
    },
  };
}
