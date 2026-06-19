import { getCats } from '@/api/catsApi';
import type { Metadata } from 'next';
import Gallery from '@/app/components/Gallery/Gallery';

export const metadata: Metadata = {
  title: 'Галерея котиков',
  description: 'Самые красивые котики',
};

interface GalleryPageProps {
  searchParams: Promise<{ limit?: string }>
}

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const { limit } = await searchParams;

  const catsLimit = Number(limit) || 10;
  const cats = await getCats(catsLimit);

  return <Gallery
    initialCats={cats}
    initialCatsLimit={catsLimit}
  />;
}