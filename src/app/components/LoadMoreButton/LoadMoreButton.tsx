'use client';

import styles from './LoadMoreButton.module.css';

interface LoadMoreButtonProps {
  loading: boolean;
  onClick: () => void;
}

export default function LoadMoreButton(
  {
    loading,
    onClick,
  }: LoadMoreButtonProps) {
  return (
    <div className={styles.loadMoreButtonContainer}>
      <button
        className={styles.loadMoreButton}
        onClick={onClick}
        disabled={loading}
      >
        {loading ? 'Загрузка...' : 'Больше котиков'}
      </button>
    </div>
  );
}