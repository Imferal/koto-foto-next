'use client';

import CatCard from '@/app/components/CatCard/CatCard';
import LoadMoreButton from '@/app/components/LoadMoreButton/LoadMoreButton';
import styles from './Gallery.module.css';
import { useGallery } from '@/app/hooks/useGallery';
import { Cat } from '@/types/Cats';
import LimitSelect from '@/app/components/LimitSelect/LimitSelect';

interface GalleryProps {
  initialCats: Cat[];
  initialCatsLimit: number;
}

export default function Gallery({ initialCats, initialCatsLimit }: GalleryProps) {
  const { cats, loading, error, loadMore } = useGallery({ initialCats, initialCatsLimit });

  return (
    <section>
      <h2 className={styles.galleryHeader}>Галерея</h2>

      <LimitSelect initialLimit={initialCatsLimit} />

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