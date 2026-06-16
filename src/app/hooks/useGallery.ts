import { Cat } from '@/types/Cats';
import { useEffect, useState } from 'react';
import { getCats } from '@/api/catsApi';

export const useLoadMoreButton = () => {
  const [cats, setCats] = useState<Cat[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadCats = async (): Promise<void> => {
    try {
      const cats = await getCats();

      setCats(prev => [
        ...prev,
        ...cats,
      ]);
    } catch {
      setError('Что-то пошло не так');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCats();
  }, []);

  const loadMore = async () => {
    await loadCats();
  };

  return { cats, loading, error, loadMore }
}