'use client';

import { Cat } from '@/types/Cats';
import { useFavoritesStore } from '@/app/store/favoritesStore';

export default function useFavoriteButton(cat: Cat) {
  const favoriteCats = useFavoritesStore(state => state.favoriteCats);

  const toggleFavoriteCats = useFavoritesStore(
    state => state.toggleFavoriteCats
  );

  const isFavorite = favoriteCats.some(
    favoriteCat => favoriteCat.id === cat.id
  );

  return {
    isFavorite,
    toggleFavoriteCats,
  };
}