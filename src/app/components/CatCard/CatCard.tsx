'use client';

import Link from 'next/link';
import Image from 'next/image';

import styles from './CatCard.module.css';

import type { Cat } from '@/types/Cats';
import useFavoriteButton from '@/app/hooks/useFavoriteButton';

interface CatCardProps {
  cat: Cat;
}

export default function CatCard({ cat }: CatCardProps) {
  const { isFavorite, toggleFavoriteCats } = useFavoriteButton(cat);

  return (
    <div className={styles.cardPhotoContainer}>
      <Link href={`/photo/${cat.id}`}>
        <div className={styles.cardImage}>
          <Image
            src={cat.url}
            alt=""
            width={cat.width}
            height={cat.height}
            style={{
              width: '200px',
              height: 'auto',
            }}
          />
        </div>
      </Link>

      <button
        className={`${styles.favoriteButton} ${
          isFavorite ? styles.active : ''
        }`}
        onClick={() => toggleFavoriteCats(cat)}
      >
        ♥
      </button>
    </div>
  );
}