'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import type { Cat } from '@/types/Cats';

import styles from './PhotoModal.module.css';
import { useEffect } from 'react';

interface PhotoModalProps {
  cat: Cat;
}

export default function PhotoModal({ cat }: PhotoModalProps) {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        router.back();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [router]);


  return (
    <div
      className={styles.overlay}
      onClick={() => router.back()}
    >
      <div
        className={styles.modal}
        onClick={event => event.stopPropagation()}
      >
        <button
          className={styles.closeButton}
          onClick={() => router.back()}
        >
          ✕
        </button>

        <Image
          src={cat.url}
          alt=""
          width={cat.width}
          height={cat.height}
          className={styles.image}
        />
      </div>
    </div>
  );
}