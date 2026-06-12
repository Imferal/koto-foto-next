import { getCats } from '@/api/catsApi';
import type { Metadata } from 'next';
import CatCard from '@/app/components/CatCard/CatCard';
import styles from './Gallery.module.css';

export const metadata: Metadata = {
  title: 'Галерея котиков',
  description: 'Самые красивые котики',
};

export default async function GalleryPage() {
  const cats = await getCats();

  return (
    <>
      <section>
        <h2 className={styles.galleryHeader}>Галерея</h2>

        <div className={styles.galleryBody}>
          {cats.map(cat => (
            <CatCard key={cat.id} cat={cat} />
          ))}
        </div>

        {/*<button onClick={loadMore}>Больше котиков!</button>*/}
      </section>
    </>
  )
}