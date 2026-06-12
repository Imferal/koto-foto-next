import { Cat } from '@/types/Cats';

export const getFavoriteCats = (): Cat[] => {
  if (typeof window === 'undefined') {
    return [];
  }

  const favoritesJson = localStorage.getItem('favorites');

  return favoritesJson ? JSON.parse(favoritesJson) : [];
}

export const saveFavoriteCats = (cats: Cat[]) => {
  localStorage.setItem('favorites', JSON.stringify(cats) );
}