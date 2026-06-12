'use client';

import { useFavoritesStore } from '@/app/store/favoritesStore';
import CatCard from '@/app/components/CatCard/CatCard';

const FavoritesPage = () => {
  const favoriteCats = useFavoritesStore(state => state.favoriteCats);

  return (
    <section className="gallery">
      <h2 className="gallery__header">Любимые котики</h2>

      <div className="gallery__body">
        {favoriteCats.map(cat => (
          <CatCard key={cat.id} cat={cat} />
        ))}
      </div>
    </section>
  )
}

export default FavoritesPage;