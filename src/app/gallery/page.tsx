import { getCats } from '@/api/catsApi';
import type { Metadata } from 'next';
import Gallery from '@/app/components/Gallery/Gallery';

export const metadata: Metadata = {
  title: 'Галерея котиков',
  description: 'Самые красивые котики',
};

export default async function GalleryPage() {
  const cats = await getCats();

  return <Gallery initialCats={cats} />;
}