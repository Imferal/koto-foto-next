'use client';

import { useRouter } from 'next/navigation';
import { ChangeEvent } from 'react';

interface LimitSelectProps {
  initialLimit: number;
}

export default function LimitSelect({ initialLimit }: LimitSelectProps) {
  const router = useRouter();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    router.push(`/gallery?limit=${event.target.value}`);
  }

  return (
    <label>
      Котиков за раз:{' '}

      <select value={initialLimit} onChange={handleChange}>
        <option value={2}>2</option>
        <option value={5}>5</option>
        <option value={10}>10</option>
      </select>
    </label>
  )
}