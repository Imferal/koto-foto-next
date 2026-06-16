'use client';

import { useFavoritesStore } from '@/app/store/favoritesStore';
import CatCard from '@/app/components/CatCard/CatCard';
import styles from '@/app/gallery/Gallery.module.css';

const FavoritesPage = () => {
  const favoriteCats = useFavoritesStore(state => state.favoriteCats);

  return (
    <section>
      <h2 className={styles.galleryHeader}>Любимые котики</h2>

      <div className={styles.galleryBody}>
        {favoriteCats.map(cat => (
          <CatCard key={cat.id} cat={cat} />
        ))}
      </div>
    </section>
  )
}

export default FavoritesPage;