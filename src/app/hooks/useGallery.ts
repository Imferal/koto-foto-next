import { Cat } from '@/types/Cats';
import { useState } from 'react';
import { getCats } from '@/api/catsApi';

interface UseGalleryProps {
  initialCats: Cat[];
  initialCatsLimit: number;
}

export const useGallery = ({ initialCats, initialCatsLimit }: UseGalleryProps) => {
  const [cats, setCats] = useState<Cat[]>(initialCats);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadMore = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      const newCats = await getCats(initialCatsLimit);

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