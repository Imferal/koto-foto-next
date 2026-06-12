import { create } from 'zustand';
import { Cat } from '@/types/Cats';
import { getFavoriteCats, saveFavoriteCats } from '@/app/storage/favoritesStorage';

interface FavoritesStore {
  favoriteCats: Cat[];
  isFavorite: (id: string) => boolean;
  toggleFavoriteCats: (cat: Cat) => void;
}

export const useFavoritesStore = create<FavoritesStore>(
  (
    set,
    get,
  ) => ({
  favoriteCats: getFavoriteCats(),

  isFavorite: (id: string): boolean => {
    return get().favoriteCats.some(cat => cat.id === id);
  },

  toggleFavoriteCats: (cat: Cat): void => {
    set(state => {
      const nextState: Cat[] = state.favoriteCats.some(element => element.id === cat.id)
        ? state.favoriteCats.filter(element => element.id !== cat.id)
        : [...state.favoriteCats, cat];

      saveFavoriteCats(nextState);

      return {
        favoriteCats: nextState,
      };
    });
  },
}));
