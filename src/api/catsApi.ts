import { Cat } from '@/types/Cats';

export async function getCats(): Promise<Cat[]> {
  const response = await fetch(
    'https://api.thecatapi.com/v1/images/search?limit=10'
  );

  if (!response.ok) {
    throw new Error('Failed to fetch Cats');
  }

  return await response.json();
}