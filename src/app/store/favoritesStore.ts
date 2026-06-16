import { create } from 'zustand';
import { Cat } from '@/types/Cats';
import { persist } from 'zustand/middleware';

interface FavoritesStore {
  favoriteCats: Cat[];
  toggleFavoriteCats: (cat: Cat) => void;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set) => ({
      favoriteCats: [],

      toggleFavoriteCats: (cat: Cat): void => {
        set(state => {
          const nextState: Cat[] = state.favoriteCats.some(element => element.id === cat.id)
            ? state.favoriteCats.filter(element => element.id !== cat.id)
            : [...state.favoriteCats, cat];

          return {
            favoriteCats: nextState,
          };
        });
      },
    }),
    {
      name: 'favorites',
    }),
);
