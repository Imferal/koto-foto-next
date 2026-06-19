import { Cat } from '@/types/Cats';

export async function getCats(limit: number): Promise<Cat[]> {
  const response = await fetch(
    `https://api.thecatapi.com/v1/images/search?limit=${limit}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch Cats');
  }

  return await response.json();
}

export async function getCatById(id: string): Promise<Cat> {
  const response = await fetch(
    `https://api.thecatapi.com/v1/images/${id}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch cat');
  }

  return response.json();
}