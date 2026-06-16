'use client';

import CatCard from '@/app/components/CatCard/CatCard';
import LoadMoreButton from '@/app/components/LoadMoreButton/LoadMoreButton';
import styles from './Gallery.module.css';
import { useGallery } from '@/app/hooks/useGallery';
import { Cat } from '@/types/Cats';

interface GalleryProps {
  initialCats: Cat[];
}

export default function Gallery({ initialCats }: GalleryProps) {
  const { cats, loading, error, loadMore } = useGallery(initialCats);

  return (
    <section>
      <h2 className={styles.galleryHeader}>Галерея</h2>

      <div className={styles.galleryBody}>
        {cats.map(cat => (
          <CatCard
            key={cat.id}
            cat={cat}
          />
        ))}
      </div>

      {error && (
        <p>{error}</p>
      )}

      <LoadMoreButton
        loading={loading}
        onClick={loadMore}
      />
    </section>
  );
}