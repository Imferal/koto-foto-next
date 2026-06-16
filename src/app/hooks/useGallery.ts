import { Cat } from '@/types/Cats';
import { useEffect, useState } from 'react';
import { getCats } from '@/api/catsApi';

export const useGallery = (initialCats: Cat[]) => {
  const [cats, setCats] = useState<Cat[]>(initialCats);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadMore = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      const newCats = await getCats();

      setCats(prev => [
        ...prev,
        ...newCats,
      ]);
    } catch {
      setError('Что-то пошло не так');
    } finally {
      setLoading(false);
    }
  };

  return { cats, loading, error, loadMore }
}